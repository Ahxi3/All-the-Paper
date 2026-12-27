"""Offline integration tests, with an isolated data directory and no provider keys."""
import contextlib,http.server,json,os,sys,threading,tempfile,subprocess,unittest
from pathlib import Path
from unittest.mock import patch
class Handler(http.server.BaseHTTPRequestHandler):
    def log_message(self,*args):pass
    def do_POST(self):
        d=json.loads(self.rfile.read(int(self.headers['Content-Length'])))
        if self.path!='/v1/chat/completions' or self.headers['Authorization']!='Bearer test-local' or d['model']!='atlas-test':
            self.send_error(401);return
        self.server.calls.append(d)
        b=json.dumps(dict(id='response',created=1,model=d['model'],object='chat.completion',choices=[dict(index=0,message=dict(role='assistant',content='OK'),finish_reason='stop')])).encode()
        self.send_response(200)
        self.send_header('Content-Type','application/json')
        self.send_header('Content-Length',str(len(b)))
        self.end_headers()
        self.wfile.write(b)
class Atlas(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        tmp=tempfile.TemporaryDirectory()
        cls.addClassCleanup(tmp.cleanup)
        os.environ['ATP_HOME']=tmp.name
        from atp import desktop as atlas
        assert atlas.HOME==Path(tmp.name)
        cls.a=atlas
        cls.api=atlas.Api()
    def test_api(self):
        a=self.a
        with http.server.ThreadingHTTPServer(('127.0.0.1',0),Handler) as srv,patch.object(a.keyring,'get_password',return_value='test-local'),patch.object(a.keyring,'set_password') as store:
            srv.calls=[]
            threading.Thread(target=srv.serve_forever,daemon=True).start()
            url='http://127.0.0.1:%s/v1'%srv.server_port
            self.api.connect_model('api','atlas-test',url+'/chat/completions','test-local')
            store.assert_called_once_with('PaperAtlas',url,'test-local')
            self.assertEqual(a.ask(a.config(),'hi',b'demo'),'OK')
            self.assertEqual(len(srv.calls),2)
            self.assertRaises(ValueError,self.api.connect_model,'api','bad-model',url,'test-local')
            self.assertEqual(a.config()['model'],'atlas-test')
            self.assertNotIn('test-local',json.dumps(self.api.preferences()))
            srv.shutdown()
    def test_plugin(self):
        a=self.a
        with a.db() as c:
            c.execute("insert into papers(id,title,body,abstract,author,zh,refs) values('abc','Demo','Example','Summary','A','中文','{}')")
            c.execute("insert into marks(paper,version,page,content,rect,created) values('abc','original',0,'Note','[]',1)")
        calls=[('initialize',{}),('tools/list',{})]+[('tools/call',dict(name=k,arguments=args)) for k,args in [('search_papers',{}),('read_paper',dict(id='abc',version='zh')),('paper_notes',dict(id='abc')),('related_papers',dict(id='abc'))]]
        wire=''.join(json.dumps(dict(jsonrpc='2.0',id=i,method=k,params=p))+'\n' for i,(k,p) in enumerate(calls))
        out=subprocess.check_output([sys.executable,str(a.ROOT/'atlas_mcp.py')],input=wire.encode())
        results=[json.loads(line)['result'] for line in out.splitlines()]
        self.assertEqual(len(results),6)
        self.assertEqual(len(results[1]['tools']),4)
        for r in results:self.assertFalse(r.get('isError'))
        self.assertIn('中文',results[3]['content'][0]['text'])
        self.assertIn('Note',results[4]['content'][0]['text'])
    def test_control_mcp(self):
        from atp import bridge, mcp, integrations
        from unittest.mock import Mock
        a = self.a
        with a.pdf.open() as doc:
            doc.new_page().insert_text((80,80),'A new paper')
            doc.set_metadata({'title':'A new paper'})
            local=a.HOME/'sample.pdf'
            doc.save(local)
        events=[]
        stop=threading.Event()
        def notify(event,**args):events.append((event,args))
        control=threading.Thread(target=bridge.serve,args=(self.api,notify,stop),daemon=True)
        control.start()
        self.addCleanup(control.join,3)
        self.addCleanup(stop.set)

        def call(name,fail=False,**args):
            req=dict(method='tools/call',id=9,params=dict(name=name,arguments=args))
            body=mcp.handle(req,True)['result']
            self.assertEqual(bool(body.get('isError')),fail,body)
            if not fail:return json.loads(body['content'][0]['text'])
        tools=mcp.handle(dict(id=1,method='tools/list'),True)['result']['tools']
        self.assertEqual(len(tools),14)
        self.assertIn('--control',integrations.manifest(True))
        self.assertNotIn('--control',integrations.manifest())
        denied=mcp.handle(dict(id=2,method='tools/call',params=dict(name='import_pdf',arguments=dict(path=str(local)))))
        self.assertTrue(denied['result']['isError'])
        with patch.object(bridge,'launch',side_effect=AssertionError('desktop already running')):
            call('import_pdf',True,path='relative.pdf')
            call('import_papers',True,papers=['x'],translate='false')
            call('pin_paper',True,id='../invalid')
            call('import_papers',True,papers=[],command='ignored')
            i=call('import_pdf',path=str(local))['results'][0]['id']
            self.assertEqual(call('import_pdf',path=str(local))['summary'],{'existing':1})
            self.assertTrue(call('pin_paper',id=i)['pinned'])
            self.assertFalse(call('pin_paper',id=i,enabled=False)['pinned'])
            call('add_note',True,id=i,content='out of bounds',page=2)
            call('add_note',id=i,content='first')
            call('add_note',id=i,content='second')
            self.assertEqual([x['content'] for x in call('paper_notes',id=i)['annotations']],['first','second'])
            call('open_paper',True,id=i,version='zh')
            call('open_paper',id=i)
            self.assertEqual(events[-1],('open',dict(id=i,version='original',page=1)))
            with patch.object(self.api,'start') as submit:
                call('translate_papers',ids=[i,i])
                submit.assert_called_once_with(i)
            self.assertEqual(call('translation_status',ids=[i])['translations'][i],'未翻译')
            with a.db() as c:
                rec=[dict(a='2501.01234',title='Future work',reason='example',base=1.)]
                c.execute('update papers set rec=? where id=?',(json.dumps(rec),i))
            self.assertEqual(call('recommend_papers',id=i)['recommendations'][0]['source'],'2501.01234')
            self.assertEqual(call('get_graph',id=i)['edges'][0]['type'],'recommendation')
            with patch.object(self.api,'search_papers',return_value=dict(source='OpenAlex',rows=[])):
                self.assertEqual(call('search_online',query='test')['rows'],[])
            with patch.object(bridge,'WAIT',0):
                task=call('translation_status',ids=[i])
            if 'task_id' in task:
                import time
                time.sleep(.4)
                self.assertIn('translations',call('translation_status',task_id=task['task_id']))

    def test_conversation_batch(self):
        from atp import operations
        a=self.a
        pdf=a.HOME/'remote.pdf'
        with a.pdf.open() as doc:
            doc.new_page().insert_text((70,100),'Paper imported from conversation')
            doc.save(pdf)
        def download(key):
            if key=='10.1111/closed':raise ValueError('没有开放版')
            return a.ingest(pdf,source=key)
        def lookup(text):
            rows=[dict(title=text,key='2404.12345')]
            if text=='Ambiguous':rows.append(dict(title=text,key='10.1111/b'))
            return dict(rows=rows)
        args=dict(papers=['https://arxiv.org/pdf/2404.12345v2.pdf','arXiv:2404.12345','Ambiguous',
                          'https://doi.org/10.1111/closed','https://example.invalid/no.pdf'],
                  translate=True,pin_ccf_a=True)
        with patch.object(self.api,'download',side_effect=download) as fetch, \
             patch.object(self.api,'search_papers',side_effect=lookup),patch.object(self.api,'start') as start:
            a.publications.save('2404.12345',dict(level='A'),600)
            result=operations.import_batch(self.api,args,False,lambda *_:None,lambda *_:None)
            self.assertEqual(result['summary'],dict(imported=1,existing=1,ambiguous=1,failed=2))
            self.assertEqual(fetch.call_count,2)
            item=result['results'][0]
            start.assert_called_once_with(item['id'])
            self.assertEqual(item['pin_result'],'pinned')
            self.assertEqual(operations.lookup_title(self.api,'A matched exact title')['source'],'2404.12345')
            self.assertEqual(operations.source_key('10.48550/arXiv.2404.12345v2'),'2404.12345')


    def test_model(self):
        a=self.a
        with patch.object(a.providers,'locate',return_value='test'),patch.object(a.providers,'check'),patch.object(a.providers,'cli',return_value='OK') as run:
            for k in a.providers.NAMES:
                self.api.connect_model(k,'preferred')
                self.assertEqual(a.config()['default'],'preferred')
                self.assertEqual(a.config()['mode'],k)
            self.assertEqual(run.call_count,4)
    def test_locks(self):
        a=self.a
        (a.HOME/'abc').mkdir(exist_ok=True)
        with a.reserve('abc'):self.assertRaises(ValueError,a.reserve,'abc')
        with a.reserve('abc'):pass
    def test_parallel(self):
        a=self.a
        ids=['one','two','three','four']
        for i in ids:(a.HOME/i).mkdir()
        begun={i:threading.Event() for i in ids}
        release={i:threading.Event() for i in ids}
        def run(i,cfg):
            begun[i].set()
            if not release[i].wait(10):raise TimeoutError()
            if i=='two':raise ValueError('test')
        for value in (0,5,1.5,True):self.assertRaises(ValueError,self.api.set_parallel,value)
        a.start_workers()
        with patch.object(a,'paper'),patch.object(a,'config',return_value={'model':'mock'}),patch.object(a,'translate',run):
            try:
                for i in ids:self.api.start(i)
                self.assertTrue(begun['one'].wait(3) and begun['two'].wait(3))
                self.api.start('one')
                self.assertEqual(a.q.unfinished_tasks,4)
                self.assertEqual(a.jobs['three'],'排队中')
                self.api.set_parallel(3)
                self.assertEqual(a.saved_parallel(),3)
                self.assertTrue(begun['three'].wait(3))
                self.api.set_parallel(1)
                release['two'].set()
                release['three'].set()
                with a.slots:
                    self.assertTrue(a.slots.wait_for(lambda:a.active==1,3))
                    self.assertFalse(begun['four'].is_set())
                release['one'].set()
                self.assertTrue(begun['four'].wait(3))
            finally:
                for event in release.values():event.set()
                with a.slots:self.assertTrue(a.slots.wait_for(lambda:not a.leases,5))
                self.api.set_parallel(2)
        self.assertEqual(a.jobs['two'],'失败 · test')
        self.assertEqual(a.jobs['four'],'已译并入库')
        self.assertEqual(a.q.unfinished_tasks,0)
        with a.reserve('two'):pass
    def test_web(self):
        text=self.a.html()
        self.assertIn('activateModel',text)
        self.assertIn('resumeMotion',text)
        self.assertNotIn('/*APPJS*/',text)
        self.assertNotIn('/*SEARCHJS*/',text)
        self.assertIn('ATP-all the paper · 1.2.0',text)
        self.assertIn('function starChart(',text)
        self.assertIn('aria-label="ATP"',text)
        for marker in ('/*SKYJS*/','/*SKYCSS*/','<!--ATP-->','/*VERSION*/'):
            self.assertNotIn(marker,text)

    def test_graph_options(self):
        workspace=self.a.workspace
        original=workspace.settings()
        try:
            self.api.display_settings(dict(hidden=['topics','stats'],cluster=False,motion=False,three=True))
            self.assertEqual(workspace.settings(),dict(hidden=['stats'],cluster=False,motion=False,three=True))
            self.api.display_settings(dict(hidden=[],cluster=True))
            self.assertTrue(workspace.settings()['motion'])
            self.assertFalse(workspace.settings()['three'])
        finally:
            self.api.display_settings(original)

    def test_search(self):
        from atp import paper_search as search
        from unittest.mock import Mock
        record=dict(id='https://openalex.org/W1',title='Sample',type='conference-paper',
                    publication_year=2021,cited_by_count=3,doi='10.48550/arxiv.2101.12345',
                    primary_location=dict(is_published=True,version='publishedVersion',
                                          source=dict(type='conference',display_name='NeurIPS')))
        draft=dict(record,id='https://openalex.org/W2',type='preprint',
                   doi='10.48550/arxiv.2101.12346',cited_by_count=18)
        withdrawn=dict(draft,is_retracted=True,cited_by_count=70)
        with patch.object(search.httpx,'get') as fetch:
            fetch.return_value.raise_for_status.return_value.json.return_value={
                'results':[record,withdrawn,draft,record],'meta':{'count':111}}
            result=search.lookup('Sample paper','abstract')
            self.assertEqual([r['citations'] for r in result['rows']],[18,3])
            self.assertIsNone(result['rows'][0]['pub'])
            self.assertEqual(result['rows'][1]['pub']['level'],'A')
            self.assertTrue(result['more'])
            self.assertIn('title_and_abstract.search',fetch.call_args.kwargs['params']['filter'])
            self.assertRaises(ValueError,search.lookup,' ')
            response=Mock()
            paper=dict(type='journal-article',title=['Demo'],DOI='10.1234/demo',
                       issued={'date-parts':[[2020]]},**{'container-title':['Nature'],'is-referenced-by-count':8})
            response.raise_for_status.return_value.json.return_value={'message':{'items':[paper]}}
            fetch.side_effect=[search.httpx.ReadTimeout('test'),response]
            backup=search.lookup('Fallback sample')
            self.assertEqual(backup['source'],'Crossref')
            self.assertEqual(backup['rows'][0]['pub']['kind'],'期刊')
            self.assertEqual(backup['rows'][0]['citations'],8)
if __name__=='__main__':unittest.main()

