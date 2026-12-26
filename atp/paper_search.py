"""Scholarly title and keyword lookup, with source-specific citation counts."""
import re
import time
import threading
from collections import OrderedDict
import httpx
from . import venues

LIMIT = 100
FIELDS = ('id,title,doi,publication_year,publication_date,type,cited_by_count,'
          'primary_location,authorships,is_retracted,best_oa_location')
CR_FIELDS = 'DOI,title,container-title,author,is-referenced-by-count,issued,type,event'
cache = OrderedDict()
lock = threading.Lock()


def item(title, authors, year, citations, key, url, pub, downloadable):
    if not title or not url:
        return
    names = [venues.plain(a) for a in authors if a]
    return dict(title=venues.plain(title), authors=names[:5], truncated=len(names)>5,
                year=year if isinstance(year, int) else None,
                citations=citations if isinstance(citations, int) and citations >= 0 else None,
                key=key, url=url, pub=pub, downloadable=bool(key and downloadable))


def from_openalex(x):
    if x.get('is_retracted') or not re.fullmatch(r'https://openalex.org/W\d+', x.get('id') or ''):
        return
    key = venues.identifier(x.get('doi'))
    authors = [(a.get('author') or {}).get('display_name') for a in (x.get('authorships') or [])[:6]]
    oa = x.get('best_oa_location') or {}
    if not key:
        arxiv = re.search(r'^https?://(?:www\.)?arxiv.org/(?:pdf|abs)/('+venues.AX+r')', oa.get('pdf_url') or '')
        if arxiv:
            key = arxiv[1]
    pub = venues.openalex(x)
    return item(x.get('title'),authors,x.get('publication_year'),x.get('cited_by_count'),key,
                (pub or {}).get('url') or x['id'],pub,re.fullmatch(venues.AX,key) or oa.get('pdf_url'))


def from_crossref(x):
    key = venues.identifier(x.get('DOI'))
    if not key:
        return
    authors = [' '.join(filter(None,[a.get('given'),a.get('family')])) or a.get('name') for a in (x.get('author') or [])[:6]]
    issued = (x.get('issued') or {}).get('date-parts') or [[]]
    year = issued[0][0] if issued[0] else None
    return item((x.get('title') or [''])[0],authors,year,x.get('is-referenced-by-count'),key,
                'https://doi.org/'+x['DOI'],venues.cross(x),re.fullmatch(venues.AX,key))


def ordered(rows):
    seen = set()
    result = []
    for r in sorted(filter(None,rows),key=lambda r: -(r['citations'] if r['citations'] is not None else -1)):
        key = r['key'] or r['url']
        if key not in seen:
            seen.add(key)
            result.append(r)
    return result


def lookup(query, scope='title', page=1):
    q = ' '.join(str(query).split())
    if not q or len(q)>350 or scope not in ('title','abstract') or type(page)!=int or not 1<=page<=100:
        raise ValueError('请填写不超过 350 字的论文标题或关键词。')
    terms = re.sub(r'[,|:，：\x00-\x1f]+',' ',q).strip()
    if not re.search(r'\w',terms):
        raise ValueError('请输入论文标题或关键词。')
    k = (terms.casefold(),scope,page)
    with lock:
        prior = cache.get(k)
        if prior and time.monotonic()<prior[0]:
            return prior[1]
    field = 'title' if scope=='title' else 'title_and_abstract'
    headers = {'User-Agent':'ATP-all-the-paper/1 (scholarly search)'}
    try:
        r = httpx.get('https://api.openalex.org/works',headers=headers,timeout=12,
                      params={'filter':field+'.search:'+terms+',is_retracted:false',
                              'sort':'cited_by_count:desc','per_page':LIMIT,'page':page,'select':FIELDS})
        body = r.raise_for_status().json()
        rows = ordered(from_openalex(x) for x in body['results'])
        more = page<100 and (body.get('meta',{}).get('count') or 0)>LIMIT*page
        result = dict(source='OpenAlex',rows=rows,more=more)
    except (httpx.HTTPError,KeyError,ValueError,TypeError):
        # Never blend citation counts from different indexes or swap search scope.
        if page!=1 or scope!='title':
            raise ValueError('OpenAlex 暂时不可用，请稍后重试。') from None
        try:
            r = httpx.get('https://api.crossref.org/works',headers=headers,timeout=12,
                          params={'query.title':q,'rows':LIMIT,'select':CR_FIELDS})
            hits = r.raise_for_status().json()['message']['items']
            result = dict(source='Crossref',rows=ordered(from_crossref(x) for x in hits),more=False)
        except (httpx.HTTPError,KeyError,ValueError,TypeError):
            raise ValueError('暂时无法访问文献索引，请检查网络并重试。') from None
    with lock:
        cache[k] = (time.monotonic()+(600 if result['source']=='OpenAlex' else 60),result)
        if len(cache)>24:
            cache.popitem(last=False)
    return result
