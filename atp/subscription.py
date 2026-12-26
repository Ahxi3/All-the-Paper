import json,threading
from . import providers
current={}
def run(prompt):
    return providers.cli(current,prompt)
import time
pending=[]
gate=threading.Lock()
failed=threading.Event()
def solve(group):
    # BabelDOC paragraph requests share the same instructions. Flatten the
    # id space to avoid JSON-inside-JSON and restore original IDs on return.
    delim="## Here is the input:"
    if all(delim in x[0] for x in group):
        try:
            rows=[json.loads(x[0].split(delim,1)[1]) for x in group]
            flat=[dict(row,id=j) for j,row in enumerate(row for part in rows for row in part)]
            prompt=group[0][0].split(delim,1)[0]+delim+json.dumps(flat,ensure_ascii=False)
            v=run(prompt)
            if '[' not in v:raise KeyError()
            result=json.loads(v[v.index('['):v.rindex(']')+1])
            byid={int(x['id']):x['output'] for x in result if str(x.get('id','')).isdigit()}
            if set(byid)!=set(range(len(flat))) or not all(isinstance(x,str) and x.strip() for x in byid.values()):raise KeyError()
            it=iter(byid[j] for j in range(len(flat)))
            return [json.dumps([dict(id=row['id'],output=next(it)) for row in part],ensure_ascii=False) for part in rows]
        except (json.JSONDecodeError,KeyError,TypeError,IndexError):
            if len(group)>1:return [run(x[0]) for x in group]
    if len(group)==1:return [run(group[0][0])]
    prompt='Handle each independent BabelDOC translation request. Output academic Simplified Chinese and preserve every placeholder, ID and inner output format. Return a JSON array of strings, one string per request in order. If a request needs JSON, serialize that JSON as a string. No comments. Requests: '+json.dumps([x[0] for x in group],ensure_ascii=False)
    v=run(prompt)
    try:
        result=json.loads(v[v.index('['):v.rindex(']')+1])
        if len(result)!=len(group) or not all(result):raise ValueError()
        return [a if isinstance(a,str) else json.dumps(a,ensure_ascii=False) for a in result]
    except ValueError:
        return [run(item[0]) for item in group]

# Drain a single bounded queue. A network failure wakes all waiters.
def batch(text):
    global leader
    item=[text,threading.Event(),None]
    with gate:
        if failed.is_set():raise ValueError('模型已停止')
        pending.append(item)
        first=not leader
        if first:leader=True
    def drain():
        global leader
        time.sleep(.45)
        while True:
            with gate:
                if not pending:
                    leader=False
                    break
                group=pending[:4]
                del pending[:len(group)]
            try:
                print('ATLAS_BATCH',len(group),flush=True)
                result=solve(group)
                for entry,value in zip(group,result):
                    if not value.strip():raise ValueError('模型未返回完整译文。')
                    entry[2]=value
                print('ATLAS_DONE',len(group),flush=True)
            except Exception as exc:
                with gate:
                    failed.set()
                    group+=pending
                    pending.clear()
                why=str(exc) if type(exc)==ValueError and str(exc).startswith(('Codex','请重新登录')) else '翻译服务未返回有效结果。'
                print('ATLAS_CODEX_FAILED',why,flush=True)
            finally:
                for entry in group:entry[1].set()
    if first:threading.Thread(target=drain,daemon=True).start()
    item[1].wait()
    if not item[2]:raise ValueError('模型返回不完整')
    return item[2]
leader=False
