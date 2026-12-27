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
        self.assertIn('ATP-all the paper · 1.1.0',text)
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

