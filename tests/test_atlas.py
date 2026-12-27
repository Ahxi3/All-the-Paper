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
        self.assertEqual(len(tools),15)
        schemas={t['name']:t['inputSchema'] for t in tools}
        for name in ('import_papers','import_pdf'):
            self.assertIs(schemas[name]['properties']['translate']['default'],True)
        self.assertIn('--control',integrations.manifest(True))
        self.assertNotIn('--control',integrations.manifest())
        denied=mcp.handle(dict(id=2,method='tools/call',params=dict(name='import_pdf',arguments=dict(path=str(local)))))
        self.assertTrue(denied['result']['isError'])
        with patch.object(bridge,'launch',side_effect=AssertionError('desktop already running')):
            call('import_pdf',True,path='relative.pdf')
            call('import_papers',True,papers=['x'],translate='false')
            call('pin_paper',True,id='../invalid')
            call('import_papers',True,papers=[],command='ignored')
            with patch.object(self.api,'start',return_value='已提交') as submit:
                item=call('import_pdf',path=str(local))['results'][0]
                i=item['id']
                self.assertEqual(item['translation'],'已提交')
                self.assertEqual(call('import_pdf',path=str(local),translate=False)['summary'],{'existing':1})
                submit.assert_called_once_with(i,only_missing=True)
            with patch.dict(a.leases,{i:object()}):
                queued=call('import_pdf',path=str(local))['results'][0]
                self.assertEqual(queued['translation'],'已在队列中')
            updated=call('update_paper_title',id=i,previous_title='A new paper',title='A complete title')
            self.assertEqual(updated['title'],'A complete title')
            self.assertEqual(call('read_paper',id=i)['title'],'A complete title')
            call('update_paper_title',True,id=i,previous_title='A new paper',title='Stale correction')
            self.assertTrue(call('pin_paper',id=i)['pinned'])
            self.assertFalse(call('pin_paper',id=i,enabled=False)['pinned'])
            call('add_note',True,id=i,content='out of bounds',page=2)
            call('add_note',id=i,content='first')
            call('add_note',id=i,content='second')
            self.assertEqual([x['content'] for x in call('paper_notes',id=i)['annotations']],['first','second'])
            call('open_paper',True,id=i,version='zh')
            call('open_paper',id=i)
            self.assertEqual(events[-1],('open',dict(id=i,version='original',page=1)))
            with patch.object(self.api,'start',return_value='已提交') as submit:
                call('translate_papers',ids=[i,i])
                submit.assert_called_once_with(i,only_missing=True)
            self.assertEqual(call('translation_status',ids=[i])['translations'][i],'未翻译')
            with a.db() as c:
                rec=[dict(a='2501.01234',title='Future work',reason='example',base=1.)]
                c.execute('update papers set rec=? where id=?',(json.dumps(rec),i))
            with patch.object(a,'links',return_value=[]):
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
        from atp import actions, operations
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
        args=actions.validate('import_papers',dict(
            papers=['https://arxiv.org/pdf/2404.12345v2.pdf','arXiv:2404.12345','Ambiguous',
                    'https://doi.org/10.1111/closed','https://example.invalid/no.pdf'],
            pin_ccf_a=True))
        with patch.object(self.api,'download',side_effect=download) as fetch, \
             patch.object(self.api,'search_papers',side_effect=lookup),patch.object(self.api,'start',return_value='已提交') as start:
            a.publications.save('2404.12345',dict(level='A'),600)
            result=operations.import_batch(self.api,args,False,lambda *_:None,lambda *_:None)
            self.assertEqual(result['summary'],dict(imported=1,existing=1,ambiguous=1,failed=2))
            self.assertEqual(result['translation_summary'],{'已提交':1})
            self.assertEqual(fetch.call_count,2)
            item=result['results'][0]
            start.assert_called_once_with(item['id'],only_missing=True)
            self.assertEqual(item['translation'],'已提交')
            self.assertEqual(item['pin_result'],'pinned')
            self.assertEqual(operations.lookup_title(self.api,'A matched exact title')['source'],'2404.12345')
            self.assertEqual(operations.source_key('10.48550/arXiv.2404.12345v2'),'2404.12345')

        def reimport(**options):
            args=actions.validate('import_papers',dict(papers=['2404.12345'],**options))
            return operations.import_batch(self.api,args,False,lambda *_:None,lambda *_:None)['results'][0]
        with a.reserve(item['id']),patch.object(a,'config',return_value={'model':'mock'}):
            self.assertEqual(reimport()['translation'],'已在队列中')
        with patch.object(a,'config',side_effect=ValueError('请配置模型')) as config:
            self.assertEqual(reimport(translate=False)['status'],'existing')
            config.assert_not_called()
            retry=reimport()
            self.assertEqual(retry['status'],'existing')
            self.assertEqual(retry['translation'],'失败 · 请配置模型')
        def finish_during_check():
            with a.db() as c:
                c.execute('update papers set zh=? where id=?',('已翻译',item['id']))
            (a.HOME/item['id']/'zh.pdf').write_bytes(pdf.read_bytes())
            return dict(model='mock')
        with patch.object(a,'config',side_effect=finish_during_check) as config:
            self.assertEqual(reimport()['translation'],'已翻译，跳过')
            self.assertEqual(reimport()['translation'],'已翻译，跳过')
            config.assert_called_once_with()
            self.assertNotIn(item['id'],a.leases)
            with a.reserve(item['id']):pass


    def test_model(self):
        a=self.a
        with patch.object(a.providers,'locate',return_value='test'),patch.object(a.providers,'check'),patch.object(a.providers,'cli',return_value='OK') as run:
            for k in a.providers.NAMES:
                self.api.connect_model(k,'preferred')
                self.assertEqual(a.config()['default'],'preferred')
                self.assertEqual(a.config()['mode'],k)
            self.assertEqual(run.call_count,4)
    def test_codex_failure_labels(self):
        for raw, label in [(b'HTTP 429 Too Many Requests','限流'),(b'401 Unauthorized','重新登录'),
                           (b'stream disconnected before completion','连接中断'),
                           (b'unexpected status 503','服务暂时不可用'),(b'unexpected failure','退出码 1')]:
            result=subprocess.CompletedProcess([],1,stderr=b'private prompt\n'+raw)
            message=self.a.providers._cli_error('codex',result)
            self.assertIn(label,message)
            self.assertNotIn('private prompt',message)
    def test_locks(self):
        a=self.a
        (a.HOME/'abc').mkdir(exist_ok=True)
        with a.reserve('abc'):self.assertRaises(ValueError,a.reserve,'abc')
        with a.reserve('abc'):pass
    def sample_paper(self,name,source):
        a=self.a
        path=a.HOME/(name+'.pdf')
        with a.pdf.open() as doc:
            doc.new_page().insert_text((76,86),name,fontsize=17)
            doc.save(path)
        return path,a.ingest(path,source=source)

    def test_remove_library_and_graph(self):
        from atp import mcp
        a=self.a
        api=self.api
        source='2304.99991'
        file,i=self.sample_paper('Target paper',source)
        _,other=self.sample_paper('Citing paper','2304.99992')
        folder=a.HOME/i
        (folder/'extra.txt').write_text('untouched')
        for name in ('zh.pdf','dual.pdf'):(folder/name).write_bytes(file.read_bytes())
        (folder/'translation.status').write_text('[0,0,"done"]')
        api.pin_paper(i,True)
        api.put_mark(i,'original',0,[0,0,0,0],'my note')
        with a.db() as c:
            c.execute("insert into guides values(?,'{}')",(i,))
            c.execute("insert into research24(id) values(?)",(i,))
            c.execute("update papers set refs=?,rec=? where id=?",
                      (json.dumps({source+'v2':'short title','2402.99993':'Another record'}),
                       json.dumps([dict(doi='10.1234/alternate',title='TARGET Paper!')]),other))
        rev=api.discovery_state()[6]
        with patch('send2trash.send2trash') as recycle:
            self.assertEqual(api.delete_paper(i),dict(removed=True,recycled=True))
            stage=Path(recycle.call_args.args[0])
            self.assertEqual({p.name for p in stage.iterdir()},set(a.removal.MANAGED)|{'paper.json'})
            self.assertEqual(json.loads((stage/'paper.json').read_text('utf8'))['marks'][0]['content'],'my note')
            self.assertFalse(api.delete_paper(i)['removed'])
            recycle.assert_called_once()
        self.assertTrue(file.exists())
        self.assertEqual([p.name for p in folder.iterdir()],['extra.txt'])
        lib=api.library()
        self.assertEqual(lib['discovery'][6],rev+1)
        self.assertNotIn(i,lib['jobs'])
        self.assertNotIn(i,lib['pins'])
        self.assertNotIn(i,lib['sources'].values())
        self.assertNotIn(i,[r['id'] for r in lib['rows']])
        self.assertFalse(any(i in e[:2] for e in lib['edges']))
        citing=next(x for x in lib['rows'] if x['id']==other)
        self.assertEqual(citing['refs'],{'2402.99993':'Another record'})
        self.assertFalse(citing['rec'])
        self.assertEqual(mcp.query('related_papers',dict(id=other))['references'],citing['refs'])
        with a.db() as c:
            for table,key in [('marks','paper'),('guides','paper'),('research24','id')]:
                self.assertFalse(c.execute(f'select 1 from {table} where {key}=?',(i,)).fetchone())
        self.assertEqual(a.ingest(file),i)
        self.assertEqual(api.download(source),i)
        self.assertFalse(api.study(i)['marks'])
        self.assertIn(source+'v2',next(x for x in api.library()['rows'] if x['id']==other)['refs'])

    def test_removed_folder_reimport(self):
        from atp import mcp
        a=self.a
        file,i=self.sample_paper('Manually removed','2304.99994')
        self.api.note(i,'saved')
        self.api.put_mark(i,'original',0,[0,0,0,0],'important')
        (a.HOME/i).rename(a.HOME/'moved')
        self.assertFalse(mcp.query('search_papers',dict(query='Manually removed')))
        with patch('send2trash.send2trash') as trash:
            self.assertNotIn(i,[r['id'] for r in self.api.library()['rows']])
            trash.assert_not_called()
        self.assertTrue((a.HOME/'moved'/'original.pdf').exists())
        self.assertEqual(len(list((a.HOME/'backups').glob('ATP-'+i[:12]+'-*/paper.json'))),1)
        self.assertEqual(a.ingest(file),i)
        self.assertEqual(a.paper(i)['notes'],'saved')
        self.assertEqual(self.api.study(i)['marks'][0]['content'],'important')

    def test_remove_safety(self):
        a=self.a
        for value in ('..','../backups','','z'*64,None):
            self.assertRaises(ValueError,self.api.delete_paper,value)
        file,i=self.sample_paper('Keep me','2304.99995')
        path=a.HOME/i/'original.pdf'
        with a.reserve(i):
            self.assertRaisesRegex(ValueError,'另一窗口',self.api.delete_paper,i)
        with patch.object(a.removal,'_forget',side_effect=OSError('disk')):
            self.assertRaises(ValueError,self.api.delete_paper,i)
        self.assertEqual(file.read_bytes(),path.read_bytes())
        self.assertEqual(a.paper(i)['title'],'Keep me')
        with patch('send2trash.send2trash',side_effect=OSError()):
            self.assertEqual(self.api.delete_paper(i),dict(removed=True,recycled=False))
        self.assertEqual(len(list((a.HOME/'removed').glob('ATP-'+i[:12]+'-*/original.pdf'))),1)

    def test_remove_while_queued_or_running(self):
        a=self.a
        _,i=self.sample_paper('Running task','2304.99996')
        _,j=self.sample_paper('Waiting task','2304.99997')
        begun=threading.Event()
        release=threading.Event()
        seen=[]
        def run(paper,cfg,lease):
            seen.append(paper)
            begun.set()
            release.wait(6)
            a.report(paper,'late progress',lease)
        if not any(t.name.endswith('(worker)') for t in threading.enumerate()):a.start_workers()
        self.api.set_parallel(1)
        with patch.object(a,'config',return_value={'model':'mock'}),patch.object(a,'translate',run),patch('send2trash.send2trash'):
            try:
                self.api.start(i)
                self.assertTrue(begun.wait(3))
                self.api.start(j)
                self.assertTrue(self.api.delete_paper(j)['removed'])
                self.assertTrue(self.api.delete_paper(i)['removed'])
            finally:
                release.set()
                self.api.set_parallel(2)
                with a.slots:self.assertTrue(a.slots.wait_for(lambda:not a.active and not a.q.unfinished_tasks,5))
        self.assertEqual(seen,[i])
        for paper in (i,j):
            self.assertNotIn(paper,a.leases)
            self.assertNotIn(paper,a.jobs)
            self.assertFalse((a.HOME/paper).exists())
    def test_parallel(self):
        from atp import actions, operations
        a=self.a
        ids=['one','two','three','four']
        for i in ids:(a.HOME/i).mkdir()
        with a.db() as c:
            c.executemany("insert into papers(id,title,zh,refs) values(?,?,'','{}')",[(i,i) for i in ids])
        def remove_fixtures():
            with a.db() as c:c.executemany('delete from papers where id=?',[(i,) for i in ids])
        self.addCleanup(remove_fixtures)
        begun={i:threading.Event() for i in ids}
        release={i:threading.Event() for i in ids}
        def run(i,cfg,lease):
            begun[i].set()
            if not release[i].wait(10):raise TimeoutError()
            if i=='two':raise ValueError('test')
        for value in (0,5,1.5,True):self.assertRaises(ValueError,self.api.set_parallel,value)
        a.start_workers()
        inputs = ['2301.0000'+str(j) for j in range(len(ids))]
        args = actions.validate('import_papers',dict(papers=inputs))
        with patch.object(a,'config',return_value={'model':'mock'}),patch.object(a,'translate',run), \
             patch.object(self.api,'download',side_effect=dict(zip(inputs,ids)).get):
            try:
                result=operations.import_batch(self.api,args,False,lambda *_:None,lambda *_:None)
                self.assertEqual(result['translation_summary'],{'已提交':4})
                self.assertTrue(begun['one'].wait(3) and begun['two'].wait(3))
                self.assertEqual(operations.queue_translation(self.api,'one'),'已在队列中')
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

