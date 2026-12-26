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
        os.environ['PAPERATLAS_HOME']=tmp.name
        import atlas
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
    def test_web(self):
        text=self.a.html()
        self.assertIn('activateModel',text)
        self.assertIn('resumeMotion',text)
        self.assertNotIn('/*APPJS*/',text)
if __name__=='__main__':unittest.main()

