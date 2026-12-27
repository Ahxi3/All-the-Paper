import json
import os
import tempfile
import unittest
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from unittest.mock import patch

import yaml

class PluginTests(unittest.TestCase):
    def setUp(self):
        global mcp
        tmp=self.enterContext(tempfile.TemporaryDirectory())
        self.enterContext(patch.dict(os.environ,dict(CODEX_HOME=tmp,CLAUDE_CONFIG_DIR=tmp,DSH_HOME=tmp)))
        from atp import integrations as mcp
        self.enterContext(patch.object(mcp,'HOME',Path(tmp)/'app'))
        self.run_cli=self.enterContext(patch.object(mcp.subprocess,'run'))
        self.run_cli.return_value.returncode=0
        self.enterContext(patch.object(mcp,'locate',return_value='cli'))
        self.codex=Path(tmp)/'config.toml'
        self.claude=Path(tmp)/'.claude.json'
        self.dsh=Path(tmp)/'cordis.patch.yml'

    def write_codex(self,control=False,enabled=True):
        ident,args=mcp.server(control)
        self.codex.write_text(
            f'[mcp_servers.{ident}]\ncommand={json.dumps(mcp.PYTHON)}\nargs={json.dumps(args)}\n'
            f'enabled={json.dumps(enabled)}\n[mcp_servers.{ident}.env]\nsecret="not-for-ui"',
            encoding='utf-8-sig')

    def test_reads_current_config_per_mode_without_exposing_contents(self):
        self.write_codex()
        self.claude.write_text(mcp.manifest(True),encoding='utf8')
        status=mcp.status()
        self.assertEqual(status['codex'],dict(readonly='installed',control='missing'))
        self.assertEqual(status['claude'],dict(readonly='missing',control='installed'))
        self.assertNotIn('not-for-ui',json.dumps(status))
        self.codex.unlink()
        self.assertEqual(mcp.status()['codex']['readonly'],'missing')
        self.run_cli.assert_not_called()

    def test_existing_entries_are_not_overwritten(self):
        self.write_codex(enabled=False)
        for args in (['missing.py','--control'],[mcp.SCRIPT]):
            obj=json.loads(mcp.manifest(True))
            obj['mcpServers']['atp-control']['args']=args
            self.claude.write_text(json.dumps(obj),encoding='utf8')
            self.assertEqual(mcp.status()['claude']['control'],'conflict')
            with self.assertRaises(ValueError):mcp.install('claude',control=True)
        self.assertEqual(mcp.status()['codex']['readonly'],'disabled')
        with self.assertRaises(ValueError):mcp.install('codex')
        self.run_cli.assert_not_called()

    def test_dsh_persists_both_modes_without_duplicate_entries(self):
        self.dsh.write_text('# atp-control, atp-all-the-paper\n',encoding='utf8')
        for mode in (True,False,True,False):mcp.install('dsh',control=mode)
        self.assertEqual(mcp.status()['dsh'],dict(readonly='installed',control='installed'))
        data=yaml.safe_load(self.dsh.read_text('utf8'))
        self.assertEqual(len(data),2)
        data[0]['insert'][0]['disabled']=True
        self.dsh.write_text(yaml.safe_dump(data),encoding='utf8')
        self.assertEqual(mcp.status()['dsh']['control'],'disabled')
        self.run_cli.assert_not_called()

    def test_invalid_config_does_not_affect_other_clients(self):
        for client,path in [('codex',self.codex),('claude',self.claude),('dsh',self.dsh)]:
            path.write_text('[',encoding='utf8')
            self.assertEqual(mcp.status()[client]['readonly'],'unreadable')
            with self.assertRaises(ValueError):mcp.install(client)
            self.assertEqual(path.read_text('utf8'),'[')
            path.unlink()
        self.run_cli.assert_not_called()

    def test_concurrent_installs_recheck_under_lock(self):
        def register(*args,**kwargs):
            self.write_codex(control=True)
            return self.run_cli.return_value
        self.run_cli.side_effect=register
        with ThreadPoolExecutor(max_workers=2) as pool:
            list(pool.map(lambda _:mcp.install('codex',control=True),range(2)))
        self.assertEqual(self.run_cli.call_count,1)
        self.assertIn('--control',self.run_cli.call_args.args[0])

    def test_cli_success_without_persisted_config_is_not_success(self):
        with self.assertRaisesRegex(ValueError,'未确认安装'):mcp.install('claude')
        self.assertEqual(self.run_cli.call_count,1)


if __name__=='__main__':
    unittest.main()
