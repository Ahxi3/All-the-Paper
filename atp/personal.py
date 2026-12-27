"""Local cross-session memory. Only scores, never the personal text, leave this component."""
import re,hashlib,sqlite3,time,threading,uuid,math,json
from .semantic import Encoder

ME=('reader','signals')
CFG=('reader','control')
LIB=('library','papers')
def key(s):return hashlib.sha256(s.encode()).hexdigest()
def now():return int(time.time())

class Personal:
    def __init__(self,home,db):
        from langgraph.store.sqlite import SqliteStore
        self.db=db
        self.lock=threading.RLock()
        self.encoder=Encoder(home)
        self.conn=sqlite3.connect(home/'reader-memory.db',check_same_thread=False,isolation_level=None,timeout=25)
        self.conn.execute('pragma foreign_keys=on')
        self.conn.execute('pragma secure_delete=on')
        from langchain_core.embeddings import Embeddings
        encoder=self.encoder
        self.request=request=threading.local()
        class Adapter(Embeddings):
            def embed_query(self,text):return encoder.document(text).tolist()
            def embed_documents(self,texts):return encoder.query(texts) if getattr(request,'public',False) else encoder(texts)
        self.store=SqliteStore(self.conn,index={'dims':384,'embed':Adapter(),'text_fields':['text']})
        self.store.setup()
        self.sync()
    def close(self):
        self.conn.close()
        if self.encoder.db:self.encoder.db.close()
    def config(self):
        row=self.store.get(CFG,'options')
        return row.value if row else {'enabled':True,'watch':True,'cutoff':0,'ignored':[]}
    def all(self,ns=ME):
        return {r.key:r.value for r in self.store.search(ns,limit=100000)}
    def write(self,ident,kind,text,**extra):
        self.store.put(ME,ident,dict(kind=kind,text=text.strip()[:500],stamp=extra.pop('stamp',now()),**extra),index=['text'])
    def sync(self):
        from . import discovery
        with self.lock:
            cfg=self.config()
            # Only prune entries that existed before the library snapshot. Another
            # window can import and index new papers while this sync is running.
            known=self.all(LIB)
            old=self.all()
            with self.db() as c:
                papers=[dict(x) for x in c.execute("select id,title,abstract,substr(body,1,500) as body from papers")]
                marks=[dict(x) for x in c.execute('select paper,mid,page,question,content,created from marks where mid>?',(cfg['cutoff'],))]
            titles={r['id']:discovery.title(r) for r in papers}
            for i in known.keys()-titles.keys():self.store.delete(LIB,i)
            marks={'mark'+str(m['mid']):m for m in marks if m['paper'] in titles}
            ignored=set(cfg['ignored'])
            for k,v in old.items():
                if v['kind']=='read' and v['paper'] not in titles:self.store.delete(ME,k)
                if v['kind']=='mark' and (k not in marks or k in ignored):self.store.delete(ME,k)
            for r in papers:
                i=r['id']
                text=titles[i]+' '+r['abstract'][:540]
                if known.get(i,{}).get('text')!=text:self.store.put(LIB,i,dict(text=text,title=titles[i]),index=['text'])
            if not cfg['enabled']:return
            for ident,m in marks.items():
                if ident in ignored:continue
                text=(m['question'] or m['content']).strip()[:360]
                if old.get(ident,{}).get('text')!=text:
                    self.write(ident,'mark',text,paper=m['paper'],title=titles[m['paper']],page=m['page']+1,stamp=now() if ident in old else m['created'])
    def read(self,i,page,seconds,details=None):
        with self.lock:
            if not self.config()['enabled']:return False
            doc=self.store.get(LIB,i)
            if not doc:return False
            k='read'+i
            prev=self.store.get(ME,k)
            v=prev.value if prev else {}
            d=details or {}
            delta=max(0,min(int(seconds),30))
            total=v.get('seconds',0)+delta
            days=v.get('days',{})
            day=time.strftime('%Y-%m-%d')
            if delta:days[day]=days.get(day,0)+delta
            ver=d.get('version',v.get('version','original'))
            if ver not in ('zh','original','dual'):ver='original'
            pages=max(1,int(d.get('pages',v.get('pages',page))))
            page=max(1,min(pages,int(page)))
            self.write(k,'read',doc.value['title'],seconds=total,page=page,pages=pages,paper=i,
                       days=days,version=ver,y=min(1,max(0,float(d.get('y',0)))),
                       finished=bool(d.get('finished',v.get('finished',False))))
            return not prev or total//120!=v.get('seconds',0)//120
    def change(self,op,x):
        with self.lock:
            cfg=self.config()
            k=x.get('id','')
            if op in ('enabled','watch'):
                cfg[op]=bool(x['value'])
                if op=='enabled' and cfg[op]:
                    with self.db() as c:marks=c.execute('select mid from marks where mid>?',(cfg['cutoff'],)).fetchall()
                    known=self.all()
                    cfg['ignored']=list(set(cfg['ignored'])|{'mark'+str(r[0]) for r in marks if 'mark'+str(r[0]) not in known})
                self.store.put(CFG,'options',cfg,index=False)
            elif op=='save':
                kind=x['kind'];text=x['text'].strip()[:240]
                if kind not in ('goal','more','less','question') or not text:raise ValueError('请输入研究方向或问题')
                if k and not k.startswith('pref'):raise ValueError('无效偏好')
                for ident,v in self.all().items():
                    if v['text'].casefold()!=text.casefold() or ident==k:continue
                    if v['kind']==kind:raise ValueError('已经记住这条偏好')
                    if {v['kind'],kind}=={'more','less'}:self.store.delete(ME,ident)
                linked=x.get('papers') or (self.all().get(k) or {}).get('papers',[])
                self.write(k or 'pref'+uuid.uuid4().hex,kind,text,papers=[p for p in linked if isinstance(p,str) and re.fullmatch('[0-9a-f]{64}',p)][:8])
            elif op=='vote':
                if x['kind'] not in ('up','down'):raise ValueError('无效反馈')
                self.write('vote'+key(x['key']),x['kind'],x['text'],target=x['key'])
            elif op=='forget':
                if not k:raise ValueError('未指定记忆')
                if k.startswith('mark'):
                    cfg['ignored']=list(set(cfg['ignored'])|{k})
                    self.store.put(CFG,'options',cfg,index=False)
                self.store.delete(ME,k)
                self.encoder.one.cache_clear()
            elif op=='clear':
                with self.db() as c:cfg['cutoff']=c.execute('select coalesce(max(mid),0) from marks').fetchone()[0]
                cfg['ignored']=[]
                self.store.put(CFG,'options',cfg,index=False)
                for ident in self.all():self.store.delete(ME,ident)
                self.encoder.one.cache_clear()
            else:raise ValueError('未知操作')
    def topics(self,values):
        from collections import defaultdict
        counts=defaultdict(float)
        fixed={v['text'].casefold() for v in values if v['kind'] in ('goal','more','less')}
        for v in values:
            if v['kind'] not in ('up','read','mark'):continue
            name=v.get('title') or v['text']
            words=re.findall(r"[a-zA-Z][a-zA-Z-]{2,}",name)
            weight={'up':2,'read':min(2,v.get('seconds',0)/90),'mark':1}[v['kind']]
            skip=set('the and for are how with from against into toward through can new via based all system systems large language models integrated design perspective'.split())
            for a,b in zip(words,words[1:]):
                if a.lower() in skip or b.lower() in skip or a.lower().endswith('ing') or b.lower().endswith('ing'):continue
                counts[a+' '+b]+=weight
        return [x for x in sorted(counts,key=lambda x:-counts[x]) if x.lower() not in fixed and counts[x]>=.95][:5]
    def snapshot(self):
        with self.lock:
            values=sorted([dict(v,id=k) for k,v in self.all().items()],key=lambda r:-r['stamp'])
            return dict(items=values,topics=self.topics(values) if self.config()["enabled"] else [],**{k:v for k,v in self.config().items() if k in ('enabled','watch')})
    def matches(self,ns,text,limit):
        self.request.public=True
        try:return self.store.search(ns,query=text,limit=limit)
        finally:self.request.public=False
    def signal(self,text,aid,detail=False):
        with self.lock:
            version=(self.conn.total_changes,self.conn.execute('pragma data_version').fetchone()[0],now()//300)
            if getattr(self,'_memo_version',None)!=version:
                self._memo_version=version
                self._memo={}
            k=(key(text),aid,detail)
            if k not in self._memo:
                if len(self._memo)>4096:self._memo.clear()
                self._memo[k]=self._signal(text,aid,detail)
            return self._memo[k]
    def _signal(self,text,aid,detail=False):
        with self.lock:
            if not self.config()['enabled']:return 0,'',False
            vote=self.store.get(ME,'vote'+key(aid))
            if vote:return (.4,'已标为感兴趣',False) if vote.value['kind']=='up' else (-1,'',True)
            positive=negative=0.;label='';support=0.
            for x in self.matches(ME,text,36):
                v=x.value;kind=v['kind']
                sim=max(0.,(x.score-.21)/.79)
                if kind in ('down','less'):
                    negative=max(negative,sim*(.46 if kind=='less' else .23))
                    continue
                weight={'goal':.34,'more':.38,'question':.33,'read':.13,'mark':.18,'up':.24}[kind]
                if kind in ('mark','read'):
                    weight*=.5**(max(0,now()-v['stamp'])/(86400*50))
                    if kind=='read':weight*=min(1,math.sqrt(v['seconds']/150))
                if sim>.1:support+=weight*sim
                if weight*sim>positive:
                    positive=weight*sim
                    label={'goal':'研究目标','more':'关注方向','question':'待解问题','read':'近期阅读','mark':'笔记关联','up':'相似收藏'}[kind]
                    if detail and kind in ('more','goal','question'):
                        label+=' · '+v['text'][:32]+('…' if len(v['text'])>32 else '')
            bonus=min(.04,max(0.,support-positive)*.13)
            return positive+bonus-negative,label if positive>.019 and positive>negative else '',False
    def links(self):
        with self.lock:
            pairs=[]
            for i,v in self.all(LIB).items():
                for x in self.matches(LIB,v['text'],7):
                    if i<x.key and x.score>=.50:pairs.append([i,x.key,round(x.score,3),['语义相近']])
            return pairs

