import json
import sqlite3
import tempfile
import threading
import unittest
from contextlib import contextmanager
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import Mock, patch


class RemovalTests(unittest.TestCase):
    def setUp(self):
        from atp import study
        self.conn = sqlite3.connect(':memory:')
        self.addCleanup(self.conn.close)
        self.conn.row_factory = sqlite3.Row
        self.conn.executescript("""
            create table papers(id text primary key,title,abstract,body);
            create table sources(id,source);
            insert into papers values('live','Example','Abstract','Body');
        """)
        study.install(self.conn)
        self.db = lambda: self.conn

    def test_memory_cleanup_in_both_modes(self):
        from atp.personal import Personal, LIB, ME
        self.conn.execute("insert into marks values(1,'live','original',0,'[]','','','keep',1)")
        for enabled in (False, True):
            with self.subTest(enabled=enabled):
                mem = Personal.__new__(Personal)
                mem.lock, mem.store = threading.RLock(), Mock()
                mem.config = lambda: dict(enabled=enabled, cutoff=0, ignored=[])
                entries = {
                    LIB: {'live': dict(text='Example Abstract'), 'gone': dict(text='Removed')},
                    ME: {'readlive': dict(kind='read', paper='live'),
                         'readgone': dict(kind='read', paper='gone'),
                         'mark1': dict(kind='mark', paper='live', text='keep'),
                         'mark2': dict(kind='mark', paper='gone'),
                         'pref': dict(kind='question', papers=['gone','live']),
                         'vote': dict(kind='up', target='gone')}}
                mem.store.search.side_effect = lambda ns, **_: [
                    SimpleNamespace(key=k, value=v) for k, v in entries[ns].items()]
                mem.store.delete.side_effect = lambda ns, k: entries[ns].pop(k)

                @contextmanager
                def concurrent_import():
                    yield self.conn
                    entries[LIB]['new'] = dict(text='Added after snapshot')
                    entries[ME]['mark3'] = dict(kind='mark', paper='new')

                mem.db = concurrent_import
                mem.sync()
                self.assertEqual(set(entries[LIB]), {'live','new'})
                self.assertEqual(set(entries[ME]), {'readlive','mark1','pref','vote','mark3'})
                mem.store.put.assert_not_called()

    def test_reader_does_not_write_after_removal(self):
        from atp import study
        import pymupdf as pdf
        with pdf.open() as doc:
            doc.new_page().insert_text((70,70), 'Sample paper')
            content = doc.tobytes()
        fake_pdf = Mock()
        fake_pdf.open.side_effect = lambda _: pdf.open(stream=content, filetype='pdf')

        def ask(*_):
            with self.conn:
                self.conn.execute("delete from papers where id='live'")
            return json.dumps(dict(summary='s',finding='f',limit='l',
                                   steps=[dict(title='s',detail='d',focus='f',page=1)]))

        reader = study.build_reader(self.db, Mock(), fake_pdf, ask, dict)()
        with self.assertRaisesRegex(ValueError,'论文已删除'):
            reader.make_guide('live')
        with self.assertRaisesRegex(ValueError,'论文已删除'):
            reader.put_mark('live','original',0,[0,0,0,0],'late')
        self.assertIsNone(self.conn.execute('select * from guides').fetchone())
        self.assertIsNone(self.conn.execute('select * from marks').fetchone())

    def test_discovery_results_and_errors_cannot_restore_removed_record(self):
        from atp import discovery, research
        home = Path(self.enterContext(tempfile.TemporaryDirectory()))
        (home/'live').mkdir()
        worker = discovery.Discovery(home, self.db, Mock(), Mock(), Mock())
        worker.mem = Mock()
        worker.mem.config.return_value = dict(watch=False)

        def remove(*_):
            self.conn.execute("delete from papers where id='live'")
            return [], {}

        with patch.object(research, 'collect', remove), patch.object(research, 'rank', return_value=[]), \
             patch.object(research, 'curate') as curate:
            worker.refresh('live')
            curate.assert_not_called()
        self.assertIsNone(self.conn.execute('select * from research24').fetchone())
        worker.pending = Mock()
        worker.pending.get.side_effect = ['live', StopIteration]
        with patch('atp.personal.Personal', return_value=worker.mem), \
             patch.object(worker, 'refresh', side_effect=ValueError('late error')), \
             self.assertRaises(StopIteration):
            worker.run()
        self.assertIsNone(self.conn.execute('select * from research24').fetchone())
