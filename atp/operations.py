"""Desktop-side handlers for explicitly enabled MCP controls."""
from collections import Counter
from pathlib import Path
import hashlib
import re
import threading
import time

from . import desktop as app, discovery, venues, titles

imports = threading.Lock()


def source_key(value):
    value = re.sub(r'(?i)^(doi|arxiv)\s*:\s*', '', value.strip())
    m = re.fullmatch(r'https?://(?:www\.)?arxiv\.org/(?:abs|pdf|html)/(\d{4}\.\d{4,5})(?:v\d+)?(?:\.pdf)?/?(?:[?#].*)?', value, re.I)
    if m:
        return m[1]
    key = venues.identifier(value)
    return key if not key.startswith('local:') else ''


def lookup_title(api, text):
    norm = venues.norm(text)
    if not norm or re.match(r'(?i)^(?:https?://|arxiv\s*:|doi\s*:|10\.\d+/|[a-z]:[\\/]|/)', text):
        raise ValueError('请提供论文原题、DOI 或 arXiv 编号。本地文件请使用 import_pdf。')
    with app.db() as c:
        local = [r['id'] for r in c.execute('select id,title,substr(body,1,500) body from papers')
                 if venues.norm(discovery.title(r)) == norm]
    if len(local) == 1:
        return dict(id=local[0], status='existing')
    if local:
        return dict(status='ambiguous', candidates=local[:5])
    rows = api.search_papers(text)['rows']
    exact = [r for r in rows if venues.norm(r['title']) == norm]
    if len(exact) != 1 or not exact[0].get('key'):
        return dict(status='ambiguous' if len(exact)>1 else 'unresolved',
                    candidates=[{k:r.get(k) for k in ('title','year','key','url')} for r in (exact or rows)[:4]])
    return dict(source=exact[0]['key'])


def import_one(api, value):
    key = source_key(value)
    if not key:
        match = lookup_title(api, value)
        if not match.get('source'):
            return match
        key = match['source']
    with app.db() as c:
        before = {r[0] for r in c.execute('select id from papers')}
    i = api.download(key)
    return dict(source=key, id=i, status='existing' if i in before else 'imported')


def import_file(value):
    path = Path(value)
    if (not path.is_absolute() or value.startswith(('\\\\','//')) or
            path.suffix.lower() != '.pdf' or not path.is_file() or
            path.stat().st_size > 150*1024**2):
        raise ValueError('请选择不超过 150 MB 的本地 PDF 绝对路径')
    with path.open('rb') as src:
        if b'%PDF-' not in src.read(1024):
            raise ValueError('文件不是有效 PDF')
        src.seek(0)
        digest = hashlib.file_digest(src, 'sha256').hexdigest()
    with app.db() as c:
        exists = c.execute('select 1 from papers where id=?', (digest,)).fetchone()
    if exists and (app.HOME/digest/'original.pdf').is_file():
        return dict(id=digest, status='existing')
    with app.files_lock:
        return dict(id=app.ingest(path), status='imported')


def queue_translation(api, i):
    try:
        return api.start(i, only_missing=True)
    except app.TranslationInProgress:
        return '已在队列中'
    except ValueError as exc:
        return '失败 · '+str(exc)[:160]
    except Exception:
        return '失败 · 请检查模型配置和原文'


def publications(rows):
    ids = {r['id'] for r in rows if 'id' in r}
    with app.db() as c:
        sources = {key:i for key,i in c.execute('select source,id from sources') if i in ids}
    books = [dict(id=r['id'], title=r['title'], rec=[], refs={}) for r in rows if r.get('id')]
    return app.publications.attach(books, sources)


def import_batch(api, args, local, notify, progress):
    app.reconcile_library()
    values = [args['path']] if local else args['papers']
    rows, seen, translations = [], {}, {}
    for value in values:
        item = dict(input=Path(value).name if local else value)
        rows.append(item)
        progress(dict(completed=len(rows)-1, total=len(values)))
        try:
            key = source_key(value) or value
            if key in seen:
                item.update(seen[key],status='existing')
                continue
            with imports:
                item.update(import_file(value) if local else import_one(api, value))
            if item.get('id'):
                i = item['id']
                item['title'] = discovery.title(app.paper(i))
                if args['translate']:
                    if i not in translations:
                        translations[i] = queue_translation(api, i)
                    item['translation'] = translations[i]
                seen[key] = {k:v for k,v in item.items() if k != 'input'}
        except Exception as exc:
            if local:
                raise ValueError('本地 PDF 无效或无法读取') from exc
            item.update(status='failed', reason=str(exc)[:180] if type(exc) is ValueError else '无法读取或下载 PDF')
    success = [r for r in rows if r.get('id') and r['status'] in ('existing','imported')]
    if success:
        notify('library')
        pubs = publications(success)
        if args['pin_ccf_a']:
            progress(dict(completed=len(rows), total=len(rows), stage='核对发表记录'))
            end = time.monotonic()+20
            while app.publications.active and time.monotonic()<end:
                if all(r['id'] in pubs for r in success):
                    break
                with app.publications.lock:
                    if not app.publications.waiting:
                        break
                time.sleep(.4)
                pubs = publications(success)
            pubs = publications(success)
        pinned = set()
        for row in success:
            pub = pubs.get(row['id'])
            if pub:
                row['publication'] = pub
            if args['pin_ccf_a']:
                if pub and pub.get('level') == 'A':
                    if row['id'] not in pinned:
                        api.pin_paper(row['id'], True)
                        pinned.add(row['id'])
                    row['pin_result'] = 'pinned'
                else:
                    row['pin_result'] = 'not_A' if pub and pub.get('level') else 'unverified'
        if args['pin_ccf_a']:
            notify('library')
    result = dict(summary=dict(Counter(r['status'] for r in rows)), results=rows)
    if translations:
        result['translation_summary'] = dict(Counter(status.partition(' · ')[0] for status in translations.values()))
    return result


def graph(library, args):
    rows = library['rows']
    titles = {r['id']:r['title'] for r in rows}
    by_title = {discovery.normalize(t):i for i,t in titles.items()}
    focus = args['id']
    if focus and focus not in titles:
        raise ValueError('未找到论文')
    edges = {}
    def edge(a,b,kind,**extra):
        if a == b or (focus and focus not in (a,b)):
            return
        edges.setdefault((a,b),dict(source=a,target=b,type=kind,**extra))
    for r in rows:
        for rec in r['rec']:
            key = rec.get('a') or rec.get('doi')
            if not key:
                continue
            target = library['sources'].get(key) or by_title.get(discovery.normalize(rec['title'])) or key
            titles.setdefault(target,rec['title'])
            edge(r['id'],target,'recommendation',reason=rec.get('reason',''))
        for key,t in r['refs'].items():
            target = library['sources'].get(key) or by_title.get(discovery.normalize(t)) or key
            titles.setdefault(target,t)
            edge(r['id'],target,'citation')
    for a,b,score,*_ in library['edges']:
        if (b,a) not in edges:
            edge(a,b,'similarity',weight=score)
    start = args['offset']
    chunk = list(edges.values())[start:start+args['limit']]
    included = {link[k] for link in chunk for k in ('source','target')}
    if focus:
        included.add(focus)
    else:
        included.update(r['id'] for r in rows[start:start+args['limit']])
    end = start+args['limit']
    return dict(nodes={k:titles.get(k,k) for k in included},edges=chunk,total=len(edges),
                next_offset=end if end<max(len(edges),0 if focus else len(rows)) else None)


def recommend(library, args):
    rows = [r for r in library['rows'] if not args['id'] or r['id']==args['id']]
    if not rows and args['id']:
        raise ValueError('未找到论文')
    local = {discovery.normalize(r['title']) for r in library['rows']}
    ranked, pending = {}, []
    for r in rows:
        if not r['rec'] and not r.get('error'):
            pending.append(r['id'])
        for x in r['rec']+r.get('news',[]):
            key = x.get('a') or x.get('doi')
            if not key or key in library['sources'] or discovery.normalize(x['title']) in local:
                continue
            candidate = dict(source=key, based_on=r['id'], **{
                k:x.get(k) for k in ('title','year','reason','focus','match','score','evidence')})
            if key not in ranked or (candidate['score'] or 0) > (ranked[key]['score'] or 0):
                ranked[key] = candidate
    items = sorted(ranked.values(),key=lambda x:x['score'] or 0,reverse=True)
    mem = app.discovery_queue.mem
    return dict(recommendations=items[:args['limit']],pending=len(pending),
                failed=sum(bool(r.get('error')) for r in rows),
                personalized=bool(mem and mem.config()['enabled']))


def execute(api, name, args, notify, progress):
    if name == 'search_online':
        result = api.search_papers(args['query'], args['scope'], args['page'])
        return dict(result,rows=result['rows'][:args['limit']],matched_on_page=len(result['rows']))
    if name in ('import_papers','import_pdf'):
        return import_batch(api, args, name=='import_pdf', notify, progress)
    if name == 'translate_papers':
        result = {i:queue_translation(api,i) for i in dict.fromkeys(args['ids'])}
        notify('library')
        return dict(translations=result)
    if name == 'translation_status':
        statuses = api.status()
        with app.db() as c:
            books = dict(c.execute('select id,length(zh) from papers'))
        ids = args['ids'] or list(statuses)[:100]
        return dict(translations={i:statuses.get(i, '未找到论文' if i not in books else
                    '已翻译' if books[i] else '未翻译') for i in ids})
    if name in ('get_graph','recommend_papers'):
        return (graph if name=='get_graph' else recommend)(api.library(),args)
    i = args['id']
    if name == 'update_paper_title':
        with app.db() as c:
            title = titles.update_title(c, i, args['previous_title'], args['title'])
        notify('library')
        return dict(id=i, title=title)
    app.docpath(i, 'original')
    if name == 'pin_paper':
        pinned = i in api.pin_paper(i,args['enabled'])
        notify('library')
        return dict(id=i,pinned=pinned)
    v, page = args['version'], args['page']
    if name == 'add_note':
        mid = api.put_mark(i,v,page-1,args['rect'],args['content'])
        notify('notes',id=i)
        return dict(id=i,page=page,version=v,mark_id=mid)
    if name == 'open_paper':
        if page>len(api.pages(i,v)):
            raise ValueError('页码超出范围')
        notify('open',id=i,page=page,version=v)
        return dict(id=i,page=page,version=v,opened=True)
    raise ValueError('未知操作')
