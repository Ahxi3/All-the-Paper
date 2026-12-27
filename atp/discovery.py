"""Background discovery for the local paper library."""
from contextlib import contextmanager
import json, re, threading, time, queue
from . import providers

@contextmanager
def exclusive(folder, name, wait):
    with (folder/(name+'.lock')).open('a+b') as f:
        deadline=time.monotonic()+wait
        while True:
            try:
                f.seek(0)
                providers.lock(f)
                break
            except OSError:
                if time.monotonic()>deadline:raise TimeoutError('另一个窗口仍在处理这篇论文。')
                time.sleep(.6)
        yield

def title(r):
    if re.match(r'(?i)arxiv\s*:',r['title']):
        lines=r['body'].splitlines()
        if lines:return ' '.join(lines[:2] if (lines[0].endswith(':') or (len(lines)>1 and 3<len(lines[1])<45 and re.search(r'(?i)\b(systems?|models?|agents?|attacks?|networks?|learning|security|inference)\b',lines[1]))) else lines[:1]).strip()[:220]
    return r['title']

def normalize(t):
    return re.sub(r'[\W_]+','',t.lower())

def encode(x):return json.dumps(x,ensure_ascii=False)

class Discovery:
    def __init__(self,home,db,paper,ask,config):
        self.home,self.db,self.paper,self.ask,self.config=home,db,paper,ask,config
        self.pending=queue.Queue()
        self.seen=set()
        self.lock=threading.RLock()
        self.working=False
        self.mem=None
        self.err=''
        self.prepared=threading.Event()
        with db() as c:
            c.execute("""create table if not exists research24(
             id text primary key,cards text default '[]',feed text default '[]',gap text default '',
             stamp integer default 0,stats text default '{}',error text default '')""")
            c.execute("create table if not exists atlas_revision(k integer primary key,rev integer)")
            c.execute('insert or ignore into atlas_revision values(1,0)')
    def touch(self):
        with self.db() as c:c.execute('update atlas_revision set rev=rev+1 where k=1')
    def start(self):
        with self.lock:
            if self.working:return
            self.working=True
        threading.Thread(target=self.run,daemon=True).start()
        self.scan()
        threading.Thread(target=self.periodic,daemon=True).start()
    def periodic(self):
        while True:
            time.sleep(1800)
            self.scan()
    def scan(self):
        with self.db() as c:
            rows=c.execute("""select p.id from papers p left join research24 r on p.id=r.id
              where r.id is null or (r.cards='[]' and r.stamp<?) or r.stamp<? order by p.rowid desc""",(time.time()-3600,time.time()-86400)).fetchall()
        for r in rows:self.submit(r[0])
    def submit(self,i):
        with self.lock:
            if not self.working or i in self.seen:return
            if i=='sync':
                threading.Thread(target=self.sync,daemon=True).start()
                return
            self.seen.add(i)
            self.pending.put(i)
    def sync(self):
        self.ready().sync()
        self.touch()
    def ready(self):
        self.prepared.wait(35)
        if not self.mem:raise ValueError(self.err or '正在启动本地记忆')
        return self.mem
    def run(self):
        try:
            from .personal import Personal
            self.mem=Personal(self.home,self.db)
            self.touch()
        except Exception as ex:self.err='本地记忆启动失败 · '+type(ex).__name__+'，请检查网络与模型文件后重启'
        finally:self.prepared.set()
        while True:
            i=self.pending.get()
            try:
                if not self.mem or not (self.home/i).is_dir():continue
                with exclusive(self.home/i,'discovery',420):
                    self.refresh(i)
            except Exception as ex:
                with self.db() as c:
                    c.execute('insert or ignore into research24(id) select id from papers where id=?',(i,))
                    reason=str(ex)[:90] if type(ex)==ValueError else type(ex).__name__
                    if not c.execute('update research24 set error=?,stamp=? where id=?',(reason,int(time.time()),i)).rowcount:continue
                self.touch()
            finally:
                with self.lock:self.seen.discard(i)
                self.pending.task_done()
    def refresh(self,i):
        from . import research as rs
        self.mem.sync()
        row=self.paper(i)
        with self.db() as c:
            old=c.execute('select * from research24 where id=?',(i,)).fetchone()
            ids=[v[0] for v in c.execute('select source from sources where id=?',(i,))]
            local=[(r["source"],title(r),r["abstract"]) for r in c.execute("select source,title,abstract,substr(body,1,500) as body from sources join papers using(id) where id<>?",(i,))]
            g=c.execute('select payload from guides where paper=?',(i,)).fetchone()
        update=bool(old and old['cards']!='[]')
        watch=self.mem.config()['watch']
        if old and time.time()-old['stamp']<(86400 if update else 3600):return
        if update and not watch:return
        pool,stats=rs.collect(row,ids,local,watch,self.ask,self.config,update)
        scored=rs.rank(self.mem,row,pool)
        feed=rs.front(scored) if watch else []
        with self.db() as c:
            c.execute('insert or ignore into research24(id) select id from papers where id=?',(i,))
            if update and not pool and any(v<0 for v in stats.values()):raise ValueError('前沿检索暂不可用')
            if old and any(v<0 for v in stats.values()):
                found={rs.code(x) for x in feed}
                feed.extend(x for x in json.loads(old['feed']) if rs.code(x) not in found and 0<=rs.age(x)<=120)
            if not c.execute('update research24 set feed=?,stats=? where id=?',(encode(feed[:12]),encode(stats),i)).rowcount:return
        self.touch()
        if not update:
            cards,gap=rs.curate(row,scored,json.loads(g[0]) if g else {},self.ask,self.config)
            with self.db() as c:c.execute('update research24 set cards=?,gap=? where id=?',(encode(cards),gap,i))
        with self.db() as c:c.execute("update research24 set stamp=?,error='' where id=?",(int(time.time()),i))
        self.touch()
    def state(self):
        with self.db() as c:
            count,ready,failed,version=c.execute("""select count(*),count(case when cards<>'[]' then 1 end),
              count(case when cards='[]' and error<>'' then 1 end),(select rev from atlas_revision where k=1)
              from papers p left join research24 r on p.id=r.id""").fetchone()
        return [count,ready,failed,version,self.err]
    def present(self,rows):
        from . import research as rs, removal

        with self.db() as c:
            store={r['id']:r for r in c.execute('select * from research24')}
            blocked=removal.hidden(c)
            titles={r['source']:title(r) for r in c.execute("select source,title,substr(body,1,500) as body from sources join papers using(id)")}
        cfg=self.mem.config() if self.mem else {'watch':False}
        for row in rows:
            rec=store.get(row['id'])
            row['refs']={key:t for key,t in row['refs'].items() if not blocked(key,t)}
            cards=json.loads(rec['cards']) if rec else []
            feed=json.loads(rec['feed']) if rec and cfg['watch'] else []
            def ordered(seq):
                res=[]
                for j,x in enumerate(removal.visible_cards(seq,blocked)):
                    if rs.code(x) in titles:x['title']=titles[rs.code(x)]
                    val,label,skip=self.mem.signal(rs.feature(x),rs.code(x),detail=True) if self.mem else (0,'',False)
                    if skip:continue
                    x['match']=label
                    x['score']=round(val+.30*x.get('base',0)-.027*j,4)
                    res.append(x)
                return sorted(res,key=lambda x:-x['score'])
            row['rec']=ordered(cards or row['rec'])[:5]
            row['news']=ordered([x for x in feed if 0<=rs.age(x)<=120])
            if rec:row.update(gap=rec['gap'],stats=json.loads(rec['stats']),stamp=rec['stamp'],error=rec['error'])
            seen={rs.code(x) for x in row['rec']}
            extra=next((x for x in row['news'] if rs.code(x) not in seen),None)
            if extra:row['rec'].append(extra)
        if not self.mem:return []
        ids={r['id'] for r in rows}
        return [x for x in self.mem.links() if x[0] in ids and x[1] in ids]
