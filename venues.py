"""Resolve public scholarly identifiers to publication records and CCF venue ranks."""
from pathlib import Path
from collections import defaultdict
from urllib.parse import quote
from xml.etree import ElementTree
import datetime,html,json,queue,re,threading,time,unicodedata
import httpx

catalog=json.loads(Path(__file__).with_name('ccf7.json').read_text(encoding='utf8'))
AX=r'\d{4}\.\d{4,5}'
DOI=r'10\.\d{4,9}/[^\s?#]+'
YEAR=r'(?:19|20)\d{2}'
exclude=re.compile(r'\b(?:workshops?|findings|companion|adjunct|posters?|demos?|demonstrations?|short papers?|technical briefs?|summaries|summary|doctoral (?:consortium|symposium)|extended abstracts?|industry track|student research|tutorials?|late.breaking|satellite|panels?)\b',re.I)
preprint=re.compile(r'\b(?:arxiv|biorxiv|medrxiv|ssrn|zenodo|preprints?|research square|corr|figshare|openreview|techrxiv|hal archives?|working papers?|repository|osf|authorea|engrXiv)\b',re.I)
def plain(s):
    return ' '.join(html.unescape(re.sub(r'<[^>]*>',' ',str(s or ''))).split())
def norm(s):
    return re.sub(r'[\W_]+','',unicodedata.normalize('NFKC',plain(s)).lower().replace('&','and'))
def canonical(s):
    s=re.sub(r"^[A-Za-z0-9+&. /-]{2,30}\s*['’]\d{2}:\s*","",s)
    t=re.sub(r'^(?:proceedings of (?:the )?|the )','',plain(s),flags=re.I)
    t=re.sub(r'\b(?:19|20)\d{2}\b|\b\d+(?:st|nd|rd|th)\b',' ',t,flags=re.I)
    t=re.sub(r'\s*\([A-Za-z0-9 &+./-]{2,21}\)\s*$','',t)
    t=re.sub(r'(Neural Information Processing Systems)\s+\d{1,3}$',r'\1',t,flags=re.I)
    return norm(t)
def mode(s):return '会议' if re.search(r'conference|symposium|workshop|meeting|congress',s,re.I) else '期刊'
names=defaultdict(list)
shorts=defaultdict(list)
for entry in catalog['venues']:
    domain,kind,rank,abbr,name,path=entry
    names[kind,canonical(name)].append(entry)
    if abbr:shorts[kind,norm(abbr)].append(entry)
def alias(abbr,*labels):
    rows=shorts['会议',norm(abbr)]
    if len(rows)==1:
        for v in labels:names['会议',canonical(v)]=rows
alias('CCS','ACM SIGSAC Conference on Computer and Communications Security','ACM Conference on Computer and Communications Security')
alias('ASE','IEEE/ACM International Conference on Automated Software Engineering','IEEE International Conference on Automated Software Engineering')
alias('ICSE','IEEE/ACM International Conference on Software Engineering')
alias('NeurIPS','Advances in Neural Information Processing Systems','Neural Information Processing Systems','NIPS')
alias('S&P','IEEE Symposium on Security and Privacy','IEEE S&P')
alias('NDSS','Network and Distributed System Security','Annual Network and Distributed System Security Symposium')
alias('USENIX Security','USENIX Security Symposium','USENIX Security')
alias('CVPR','IEEE/CVF Conference on Computer Vision and Pattern Recognition','IEEE Conference on Computer Vision and Pattern Recognition')
alias('ICCV','IEEE/CVF International Conference on Computer Vision','IEEE International Conference on Computer Vision')
alias('SIGKDD','ACM SIGKDD International Conference on Knowledge Discovery and Data Mining','KDD')
alias('EMNLP','Conference on Empirical Methods in Natural Language Processing')
alias('CHI','CHI Conference on Human Factors in Computing Systems')
alias('ACL','Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers)')
alias('WWW','ACM Web Conference','International World Wide Web Conference')
alias('AAAI','Proceedings of the AAAI Conference on Artificial Intelligence')
def match(venue,kind,track=''):
    v=canonical(venue)
    rows=names[kind,v]
    if kind=='会议':
        standalone=bool(rows and all('workshop' in r[4].lower() for r in rows))
        if exclude.search(track) or (exclude.search(venue) and not standalone):return None
    if not rows:rows=shorts[kind,norm(venue)]
    return rows[0] if len({(r[2],norm(r[4])) for r in rows})==1 else None

def identifier(k):
    k=re.sub('^https?://(?:dx\\.)?doi\\.org/','',str(k or '').strip().lower())
    k=re.sub('^(?:10\\.48550/arxiv\\.|arxiv:)','',k)
    if re.fullmatch(r'local:[a-f0-9]{64}',k):return k
    if re.fullmatch(AX+r'v\d+',k):k=k.split('v')[0]
    if re.fullmatch(AX+'|'+DOI,k):return k
    return ''
def label(title,venue,kind,year,doi,source,track='',url=''):
    v=plain(venue)
    if not plain(title) or not v or preprint.search(v) or not re.fullmatch(YEAR,str(year)):return
    if int(year)>datetime.date.today().year:return
    if doi and not re.fullmatch(DOI,doi):return
    if norm(v) in {'proceedingsofmachinelearningresearch','lecturenotesincomputerscience','proceedings','acminternationalconferenceproceedingseries'}:return
    if doi.startswith(('10.48550/','10.21203/','10.20944/','10.2139/','10.1101/','10.5281/','10.31234/')):return
    if kind=='期刊' and not names[kind,canonical(v)] and (mode(v)=='会议' or names['会议',canonical(v)]):kind='会议'
    t=re.sub(r'^\s*(?:19|20)\d{2}\s+','',v)
    if re.search(r'\.(?:findings|short|demo|demos|workshop|poster)[-.]|-(?:short|demo|demos|findings)\.',doi,re.I):track='short paper'
    item=match(v,kind,track)
    alt=re.search(r'\(([a-zA-Z0-9+&.-]{2,17})\)\s*$',t)
    pref=re.match(r"^([A-Za-z0-9+&. /-]{2,20})\s*['’]\d{2}:\s*",t)
    abbr=item[3] if item else (alt[1] if alt else (pref[1].strip() if pref else ''))
    if pref:t=t[pref.end():]
    return dict(venue=t,track=track,short=abbr or t,kind=kind,year=int(year),doi=doi,source=source,
                level=item[2] if item else '',area=catalog['domains'][item[0]-1] if item else '',
                url='https://doi.org/'+doi if doi else url,title=plain(title))
def past(date):
    try:
        parts=date['date-parts'][0]
        return datetime.date(*((parts+[1,1])[:3]))<=datetime.date.today()
    except (TypeError,IndexError,KeyError,ValueError):return False
def cross(x):
    typ=x.get('type')
    if typ not in ('proceedings-article','journal-article') or x.get('update-to'):return
    kind='会议' if typ=='proceedings-article' else '期刊'
    event=x.get('event') or {}
    container=(x.get('container-title') or [''])[0]
    name=event.get('name') or container
    if kind=='会议' and exclude.search(container) and not exclude.search(name):name=container
    issued=x.get('issued')
    if not past(issued):return
    year=issued['date-parts'][0][0]
    if kind=='会议' and past(event.get('start')):year=event['start']['date-parts'][0][0]
    doi=identifier(x.get('DOI'))
    if not doi:return
    return label((x.get('title') or [''])[0],name,kind,year,doi,'Crossref',x.get('subtype','') or '')
def openalex(x):
    if x.get('is_retracted') or x.get('type') not in ('article','conference-paper','proceedings-article','journal-article'):return
    if (x.get('publication_date') or '')>datetime.date.today().isoformat():return
    loc=x.get('primary_location') or {}
    s=loc.get('source') or {}
    if s.get('type') not in ('conference','journal') or s.get('is_suspected_hijacked'):return
    doi=identifier(x.get('doi'))
    url=x.get('id') or ''
    if re.fullmatch(AX,doi):
        if loc.get('version')!='publishedVersion' or not loc.get('is_published'):return
        doi=''
    if not doi and not (re.fullmatch(r'https://openalex.org/W\d+',url) and loc.get('is_published')):return
    k='会议' if s['type']=='conference' or 'conference' in x['type'] else '期刊'
    return label(x.get('title'),s.get('display_name'),k,x.get('publication_year'),doi,'OpenAlex',url=url)

class Bibliography:
    def __init__(self,db):
        self.db=db
        self.active=False
        self.waiting=set()
        self.lock=threading.RLock()
        self.jobs=queue.PriorityQueue()
        self.last={}
        self.revision=0
        self.http=httpx.Client(timeout=6,follow_redirects=True,headers={'User-Agent':'ATP-all-the-paper/1 (academic metadata lookup)'})
        with db() as c:
            c.execute('create table if not exists publication25(id text primary key, result text, stamp integer, retry integer)')
            self.cache={k:(json.loads(s),t) for k,s,t in c.execute('select id,result,retry from publication25')}
        for k,(v,t) in list(self.cache.items()):
            if v:
                self.cache[k]=(label(v['title'],v['venue'],v['kind'],v['year'],v['doi'],v['source'],v.get('track',''),v['url']),t)
                if self.cache[k][0] and v['short']!=v['venue'] and self.cache[k][0]['short']==self.cache[k][0]['venue']:self.cache[k][0]['short']=v['short']
    def get(self,key):
        with self.lock:return self.cache.get(identifier(key),(None,0))[0]
    def save(self,k,v,seconds):
        with self.lock:
            old=self.get(k)
            if not v:
                if old:v=old
                else:
                    with self.db() as c:exists=c.execute("select result,retry from publication25 where id=? and result<>'null'",(k,)).fetchone()
                    if exists:
                        self.cache[k]=json.loads(exists[0]),exists[1]
                        self.revision+=1
                        return
            ts=int(time.time())
            with self.db() as c:
                c.execute('insert or replace into publication25 values(?,?,?,?)',(k,json.dumps(v,ensure_ascii=False),ts,ts+seconds))
            self.cache[k]=v,ts+seconds
            if v!=old:self.revision+=1
    def request(self,url,params=None):
        host=url.split('/')[2]
        gap={'api.crossref.org':1.15,'export.arxiv.org':3.2}.get(host,.45)
        delay=self.last.get(host,0)-time.monotonic()
        if delay>5:raise ValueError('limited')
        if delay>0:time.sleep(delay)
        self.last[host]=time.monotonic()+gap
        r=self.http.get(url,params=params)
        if r.status_code==429:self.last[host]=time.monotonic()+30
        r.raise_for_status()
        return r
    def by_doi(self,k):
        path=quote(k,safe='/')
        try:
            v=cross(self.request('https://api.crossref.org/works/'+path).json()['message'])
            if v and v['doi']==k:return v
        except Exception:pass
        x=self.request('https://api.openalex.org/works/https://doi.org/'+path).json()
        v=openalex(x)
        if v and v['doi']==k:return v
    def by_title(self,t):
        target=norm(t)
        if len(target)<18:return
        ok=False
        for which in ['oa','cr']:
            try:
                if which=='oa':
                    r=self.request('https://api.openalex.org/works',{'filter':'title.search:'+re.sub(r'[^\w ]',' ',t)[:210],'per_page':6,'select':'id,doi,title,publication_year,publication_date,type,primary_location,is_retracted'})
                    rows=[openalex(x) for x in r.json()['results']]
                else:
                    r=self.request('https://api.crossref.org/works',{'query.title':t[:220],'rows':5,'select':'DOI,title,container-title,issued,type,event'})
                    rows=[cross(x) for x in r.json()['message']['items']]
                ok=True
                results={v['doi'] or v['url']:v for v in rows if v and norm(v['title'])==target}
                if len(results)==1:return next(iter(results.values()))
                if results:return
            except Exception:continue
        if not ok:raise ValueError('unavailable')
    def linked(self,ids):
        r=self.http.post('https://api.semanticscholar.org/graph/v1/paper/batch',
             params={'fields':'title,externalIds,venue,year,publicationTypes,publicationVenue'},
             json={'ids':['ARXIV:'+k for k in ids]})
        r.raise_for_status()
        return dict(zip(ids,r.json()))
    def formal_link(self,k,x):
        if not x:return
        ids=x.get('externalIds') or {}
        if identifier(ids.get('ArXiv'))!=k:return
        doi=identifier(ids.get('DOI'))
        if doi.startswith('10.'):
            try:
                v=self.by_doi(doi)
                if v and norm(x.get('title'))==norm(v['title']):return v
            except Exception:pass
        path=ids.get('DBLP') or ''
        m=re.fullmatch(r'conf/([a-z0-9_-]+)/[A-Za-z0-9_-]+?(\d{2})[a-z]?',path)
        venue=x.get('venue') or ''
        if m and venue and not exclude.search(venue) and '@' not in venue:
            year=2000+int(m[2])
            if not int(k[:2])+2000-1<=year<=datetime.date.today().year:return
            entry=match(venue,'会议')
            if entry and entry[5] and entry[5]!='conf/'+m[1]:return
            return label(x.get('title'),venue,'会议',year,'','DBLP',url='https://dblp.org/rec/'+path+'.html')
    def proceedings(self,t):
        # Require a DBLP proceedings record. Submissions and review decisions do not qualify.
        if len(norm(t))<18:return
        try:
            r=self.request('https://api2.openreview.net/notes/search',dict(term=t[:240],content='title',limit=6))
            hits={}
            for n in r.json().get('notes',[]):
                if n.get('domain')!='DBLP.org' or n.get('ddate') or not 0<(n.get('pdate') or 0)<=time.time()*1000:continue
                content=n['content']
                read=lambda key:(content.get(key) or {}).get('value','')
                if norm(read('title'))!=norm(t):continue
                record=re.match(r'@inproceedings\{DBLP:(conf/[a-z0-9_-]+/[A-Za-z0-9_-]+),',read('_bibtex'),re.I)
                official=re.fullmatch(r'dblp.org/conf/([a-z0-9_-]+)/(\d{4})',read('venueid'),re.I)
                if not record or not official:continue
                venue=read('venue')
                abbr=official[1]
                entry=match(abbr,'会议')
                if not entry or exclude.search(venue) or '@' in venue:continue
                if entry[5]!=record[1].rsplit('/',1)[0]:continue
                if canonical(venue) not in (norm(abbr),canonical(entry[4])):continue
                x=label(t,entry[4],'会议',official[2],'','DBLP',url='https://dblp.org/rec/'+record[1]+'.html')
                if x:hits[record[1]]=x
            if len(hits)==1:return next(iter(hits.values()))
        except Exception:pass
    def atom(self,ids):
        r=self.request('https://export.arxiv.org/api/query',dict(id_list=','.join(ids),max_results=len(ids)))
        out={}
        for x in ElementTree.fromstring(r.content).findall('{*}entry'):
            aid=identifier(x.findtext('{*}id','').split('/')[-1])
            out[aid]=(plain(x.findtext('{*}title')),identifier(x.findtext('{*}doi')))
        return out
    def lookup(self,k,t='',doi=''):
        if k.startswith('10.'):return self.by_doi(k)
        if doi and doi.startswith('10.'):
            try:
                v=self.by_doi(doi)
                if v:return v
            except Exception:pass
        if k.startswith('local:'):
            with self.db() as c:
                row=c.execute('select substr(body,1,4200) from papers where id=?',(k[6:],)).fetchone()
            if row:
                candidates=re.findall(r'(?i)(?:https?://(?:dx\.)?doi\.org/|\bdoi\s*:\s*)(10\.\d{4,9}/[-a-z0-9._;()/+:]+)',row[0])
                for candidate in candidates[:2]:
                    value=identifier(candidate.rstrip('.,;'))
                    if not value.startswith('10.'):continue
                    try:v=self.by_doi(value)
                    except Exception:continue
                    if v and norm(v['title'])==norm(t):return v
        return self.proceedings(t) or self.by_title(t)
    def submit(self,key,title='',priority=1):
        if not self.active:return
        k=identifier(key)
        if not k:return
        with self.lock:
            if k in self.waiting or self.cache.get(k,(None,0))[1]>time.time():return
            self.waiting.add(k)
            self.jobs.put((priority,time.monotonic_ns(),k,title))
    def start(self):
        with self.lock:
            if self.active:return
            self.active=True
        threading.Thread(target=self.run,daemon=True).start()
    def run(self):
        while True:
            batch=[self.jobs.get()]
            time.sleep(.12)
            while len(batch)<12 and not self.jobs.empty():batch.append(self.jobs.get_nowait())
            ids=[k for _,_,k,t in batch if re.fullmatch(AX,k)]
            try:links=self.linked(ids) if ids else {}
            except Exception:links={}
            try:meta=self.atom(ids) if ids else {}
            except Exception:meta={}
            for priority,serial,k,t in batch:
                if priority>0 and not self.jobs.empty():
                    with self.jobs.mutex:urgent=self.jobs.queue and self.jobs.queue[0][0]==0
                    if urgent:
                        self.jobs.put((priority,serial,k,t))
                        self.jobs.task_done()
                        continue
                try:
                    try:
                        link=links.get(k)
                        v=self.formal_link(k,link)
                        if v:
                            self.save(k,v,75*86400)
                            continue
                        title,doi=meta.get(k,(t or (link or {}).get('title',''),''))
                        if not title and not k.startswith('10.'):raise ValueError('no record')
                        v=self.lookup(k,title,doi)
                        self.save(k,v,86400*(75 if v else 6))
                    except Exception:self.save(k,None,3*3600)
                finally:
                    with self.lock:self.waiting.discard(k)
                    self.jobs.task_done()
    def open_record(self,k):
        v=self.get(k)
        if not v or not re.fullmatch(r'https://(?:doi\.org/10\.\d{4,9}/[^\s]+|openalex\.org/W\d+|dblp\.org/rec/conf/[a-z0-9_-]+/[A-Za-z0-9_-]+\.html)',v['url']):return False
        import os
        __import__('webbrowser').open(v['url'])
        return True
    def attach(self,rows,sources):
        keys=defaultdict(list)
        for k,i in sources.items():keys[i].append(k)
        result={}
        def include(k,t='',priority=1):
            if not k:return
            self.submit(k,t,priority)
            v=self.get(k)
            if v:result[k]=dict(v,key=k)
        for r in rows:
            if not keys[r['id']] and len(norm(r['title']))>=18 and not re.match('(?i)^(?:arxiv:|untitled|microsoft word|https?:)',r['title']):
                keys[r['id']].append('local:'+r['id'])
            for k in keys[r['id']]:
                include(k,r['title'],0)
                if k in result:result[r['id']]=dict(result[k],key=k)
        for r in rows:
            for x in r['rec']+r.get('news',[]):
                k=x.get('a') or x.get('doi')
                include(k,x['title'],1 if (k or '').startswith('10.') else 2)
            for k in r['refs']:include(k,'',3)
        return result
