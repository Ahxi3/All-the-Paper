"""Local MCP mailbox. Only the desktop owns the translation workers and window."""
import contextlib
import json
import os
import sqlite3
import subprocess
import threading
import time
import uuid
import psutil
from . import ROOT, providers
from .actions import validate

MAIL = providers.HOME / 'control.db'
WAIT = 8
STARTUP = 20


@contextlib.contextmanager
def mailbox():
    MAIL.parent.mkdir(exist_ok=True, parents=True)
    with contextlib.closing(sqlite3.connect(MAIL, timeout=5, isolation_level=None)) as c:
        c.row_factory = sqlite3.Row
        c.execute("""create table if not exists operations(
            token text primary key, created real, name text, args text,
            state text, result text, owner integer)""")
        yield c


def launch():
    exe = ROOT/'ATP.exe'
    command = [str(exe)] if providers.WIN and exe.is_file() else [providers.PYTHON, '-X', 'utf8', str(ROOT/'atlas.py')]
    with open(os.devnull, 'r+b') as dev:
        subprocess.Popen(command, cwd=ROOT, stdin=dev, stdout=dev, stderr=dev,
                         creationflags=providers.FLAGS, start_new_session=not providers.WIN)


def snapshot(c, token):
    row = c.execute('select state,result,owner from operations where token=?', (token,)).fetchone()
    if not row:
        raise ValueError('任务不存在或结果已过期')
    state = row['state']
    if state == 'failed':
        raise ValueError(row['result'])
    if state == 'done':
        return json.loads(row['result'])
    if state == 'running':
        if not psutil.pid_exists(row['owner']):
            raise ValueError('ATP 已退出，请先检查馆藏与翻译状态后再试')
    return dict(task_id=token, state=state, progress=json.loads(row['result'] or '{}'),
                next='Call translation_status with this task_id. Do not resubmit.')


def send(name, args):
    args = validate(name, args)
    with mailbox() as c:
        if name == 'translation_status' and args['task_id']:
            return snapshot(c, args['task_id'])
        token = uuid.uuid4().hex
        c.execute('insert into operations values(?,?,?,?,?,null,null)',
                  (token, time.time(), name, json.dumps(args), 'waiting'))
        start = time.monotonic()
        boot = None
        checked = False
        try:
            while True:
                state = c.execute('select state from operations where token=?', (token,)).fetchone()[0]
                elapsed = time.monotonic()-start
                if state != 'waiting':
                    if state != 'running' or elapsed >= WAIT:
                        result = snapshot(c, token)
                        if state == 'done':
                            c.execute('delete from operations where token=?', (token,))
                        return result
                elif elapsed >= STARTUP:
                    if c.execute("delete from operations where token=? and state='waiting'", (token,)).rowcount:
                        raise ValueError('ATP 未响应，请打开桌面端并确认版本为 1.2.0 或更高')
                elif elapsed >= 1.5 and not checked:
                    checked = True
                    if any(psutil.pid_exists(r[0]) for r in c.execute(
                            "select distinct owner from operations where state='running'")):
                        continue
                    boot = (MAIL.parent/'control.lock').open('a+b')
                    try:
                        boot.seek(0)
                        providers.lock(boot)
                    except OSError:
                        pass  # Another MCP process is starting the desktop.
                    else:
                        launch()
                time.sleep(.1)
        finally:
            if boot:
                boot.close()
            c.execute("delete from operations where token=? and state='waiting'", (token,))


def claim(c):
    # An operation can be claimed once, even with two desktop windows.
    with c:
        c.execute('begin immediate')
        row = c.execute("""select token,name,args from operations
            where state='waiting' and created>? order by created limit 1""",
                        (time.time()-STARTUP,)).fetchone()
        if row:
            c.execute("update operations set state='running',owner=?,args=null where token=?",
                      (os.getpid(), row['token']))
        c.commit()
    return row


def run_one(row, api, notify):
    from .operations import execute
    with mailbox() as c:
        def progress(info):
            c.execute('update operations set result=? where token=?',
                      (json.dumps(info), row['token']))
        try:
            args = validate(row['name'], json.loads(row['args']))
            result = execute(api, row['name'], args, notify, progress)
            state, payload = 'done', json.dumps(result, ensure_ascii=False)
        except Exception as exc:
            state = 'failed'
            payload = str(exc)[:300] if type(exc) is ValueError else 'ATP 操作失败，请检查文件、网络或模型配置'
        c.execute('update operations set state=?,result=? where token=?',
                  (state, payload, row['token']))


def serve(api, notify, stop):
    slots = threading.BoundedSemaphore(3)

    def worker(row):
        try:
            run_one(row, api, notify)
        finally:
            slots.release()

    while not stop.wait(.25):
        if not MAIL.exists():
            continue
        try:
            with mailbox() as c:
                cleanup = 0
                while not stop.is_set():
                    if time.monotonic() >= cleanup:
                        c.execute("""delete from operations where created<?
                                  or (state='waiting' and created<?)""",
                                  (time.time()-86400,time.time()-STARTUP-60))
                        cleanup = time.monotonic()+3600
                    if not c.execute("select 1 from operations where state='waiting' and created>? limit 1",
                                     (time.time()-STARTUP,)).fetchone():
                        stop.wait(.25)
                        continue
                    if not slots.acquire(timeout=.25):
                        continue
                    try:
                        row = claim(c)
                    except Exception:
                        slots.release()
                        raise
                    if row:
                        threading.Thread(target=worker, args=(row,), daemon=True).start()
                    else:
                        slots.release()
        except sqlite3.Error:
            stop.wait(1)
