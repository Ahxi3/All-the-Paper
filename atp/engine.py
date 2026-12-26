import sys,json
if __name__=='__main__':
    import babeldoc.main as m
    cfg=json.loads(sys.stdin.readline())
    sys.argv=['babeldoc','--files',cfg['file'],'--output',cfg['out'],'--lang-in','en','--lang-out','zh','--openai','--openai-model',cfg['model'],'--openai-base-url',cfg['url'],'--openai-api-key',cfg['key'] or 'local','--qps','3']
    if cfg.get("mode","api")!="api":
        from . import subscription as sub
        sub.current=cfg
        sys.argv[-1]="12"
        sys.argv+=['--no-auto-extract-glossary','--pool-max-workers','8']
        class Desktop(m.OpenAITranslator):
            def do_llm_translate(self,text,rate_limit_params=None):
                if text is None:return None
                return sub.batch(text)
            def do_translate(self,text,rate_limit_params=None):
                return sub.batch(self.prompt(text)[1]['content'])
        m.OpenAITranslator=Desktop
    else:sys.argv.append("--no-send-temperature")
    orig=m.babeldoc.format.pdf.high_level.async_translate
    async def track(config):
        async for e in orig(config):
            if e['type']=='finish':
                r=e['translate_result']
                print('ATLAS_RESULT',json.dumps([str(r.mono_pdf_path),str(r.dual_pdf_path)]),flush=True)
            elif 'overall_progress' in e:print('ATLAS_PERCENT',e['overall_progress'],flush=True)
            yield e
    m.babeldoc.format.pdf.high_level.async_translate=track
    m.cli()
