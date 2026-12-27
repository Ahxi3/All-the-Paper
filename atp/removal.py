"""Remove managed copies and their catalog entries without touching import sources."""
import json
import os
import re
import tempfile
from pathlib import Path


MANAGED = ('original.pdf', 'zh.pdf', 'dual.pdf', 'translation.status')


def install(c):
    c.execute('''create table if not exists removed_papers(
        id text primary key, title text, sources text, recovery text)''')


def valid(i):
    return isinstance(i, str) and re.fullmatch('[a-f0-9]{64}', i) is not None


def missing(home, i):
    if not valid(i):
        return False
    try:
        (home / i).lstat()
    except FileNotFoundError:
        return True
    except OSError:
        pass  # A permission or disk error is not a deletion.
    return False


def checked_folder(home, i):
    if not valid(i):
        raise ValueError('无效的论文编号')
    folder = home / i
    if folder.is_symlink() or folder.is_junction() or folder.resolve() != home.resolve() / i:
        raise ValueError('论文目录指向其他位置，已取消删除')
    return folder


def _snapshot(c, row):
    i = row['id']
    sources = [x[0] for x in c.execute('select source from sources where id=?', (i,))]
    marks = [dict(x) for x in c.execute('select * from marks where paper=?', (i,))]
    guide = c.execute('select payload from guides where paper=?', (i,)).fetchone()
    return dict(paper=dict(row), sources=sources, marks=marks, guide=guide[0] if guide else None)


def _forget(c, saved, lost):
    paper = saved['paper']
    i = paper['id']
    recovery = None
    if lost:
        recovery = json.dumps(dict(notes=paper['notes'], marks=saved['marks'], guide=saved['guide']))
    c.execute('insert or replace into removed_papers values(?,?,?,?)',
              (i, paper['title'], json.dumps(saved['sources']), recovery))
    c.execute('delete from marks where paper=?', (i,))
    c.execute('delete from guides where paper=?', (i,))
    c.execute('delete from sources where id=?', (i,))
    c.execute('delete from research24 where id=?', (i,))
    c.execute('delete from publication25 where id=?', ('local:' + i,))
    c.execute('delete from papers where id=?', (i,))
    c.execute('update atlas_revision set rev=rev+1 where k=1')
    c.execute("""insert into prefs28 values('library.removals',1)
                 on conflict(k) do update set v=cast(v as integer)+1""")


def remove(db, home, i, lost=False):
    folder = checked_folder(home, i)
    stage = None
    moved = []
    try:
        with db() as c:
            c.execute('begin immediate')
            row = c.execute('select * from papers where id=?', (i,)).fetchone()
            if not row or (lost and not missing(home, i)):
                return None
            saved = _snapshot(c, row)
            root = home / ('backups' if lost else 'removed')
            root.mkdir(exist_ok=True)
            if root.resolve() != home.resolve() / root.name:
                raise ValueError('备份目录不可用，已取消删除')
            stage = Path(tempfile.mkdtemp(prefix='ATP-' + i[:12] + '-', dir=root))
            with (stage / 'paper.json').open('x', encoding='utf8') as f:
                json.dump(saved, f, ensure_ascii=False)
                f.flush()
                os.fsync(f.fileno())
            if not lost:
                for name in MANAGED:
                    path = folder / name
                    if path.is_file() and not path.is_symlink():
                        path.rename(stage / name)
                        moved.append(name)
            _forget(c, saved, lost)
    except Exception:
        if stage:
            for name in reversed(moved):
                (stage / name).rename(folder / name)
            (stage / 'paper.json').unlink(missing_ok=True)
            stage.rmdir()
        raise
    return stage


def recycle(stage):
    try:
        from send2trash import send2trash
        send2trash(str(stage))
        return True
    except Exception:
        # The transaction committed. Keep the staged copy if the OS refuses it.
        return False


def reimport(c, i):
    row = c.execute('select sources,recovery from removed_papers where id=?', (i,)).fetchone()
    if not row:
        return
    if row[1]:
        saved = json.loads(row[1])
        c.execute('update papers set notes=? where id=?', (saved['notes'], i))
        for mark in saved['marks']:
            c.execute('''insert into marks(paper,version,page,rect,quote,question,content,created)
                         values(:paper,:version,:page,:rect,:quote,:question,:content,:created)''', mark)
        if saved['guide']:
            c.execute('insert or ignore into guides values(?,?)', (i, saved['guide']))
    c.executemany('insert or ignore into sources values(?,?)', [(s, i) for s in json.loads(row[0])])
    c.execute('delete from removed_papers where id=?', (i,))


def hidden(c):
    """Match graph-only candidates. Keep original reference lists intact on disk."""
    from .venues import identifier, norm
    keys, titles = set(), set()
    for title, sources in c.execute('select title,sources from removed_papers'):
        titles.add(norm(title))
        keys.update(identifier(s) for s in json.loads(sources))
    if not keys and not titles:
        return lambda key, title: False
    live = {identifier(s) for s, in c.execute('select source from sources')}
    titles.difference_update(norm(t) for t, in c.execute('select title from papers'))
    keys.discard('')
    titles.discard('')
    live.discard('')
    def blocked(key, title):
        value = identifier(key)
        return value not in live and (value in keys or norm(title) in titles)
    return blocked


def visible_cards(cards, blocked):
    def visible(card):
        keys = {k for k in (card.get('a'), card.get('doi')) if k}
        return not any(blocked(k, card.get('title', '')) for k in keys or [''])
    return [card for card in cards if visible(card)]
