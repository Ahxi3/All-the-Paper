"""User-triggered MCP installation and client paths."""
import json,os,shutil,subprocess,time
from pathlib import Path
from providers import PYTHON,FLAGS,command,locate
SCRIPT=str(Path(__file__).with_name('atlas_mcp.py').resolve())
def manifest():
    return json.dumps({'mcpServers':{'paper-atlas':{'command':PYTHON,'args':['-X','utf8',SCRIPT]}}},ensure_ascii=False,indent=2)
def install(name,path=''):
    args=[PYTHON,'-X','utf8',SCRIPT]
    if name=='dsh':
        import yaml
        file=Path(os.environ.get('DSH_HOME') or Path.home()/'.dsh')/'cordis.patch.yml'
        text=file.read_text('utf-8-sig') if file.exists() else ''
        if 'paper-atlas' in text:raise ValueError('已有 paper-atlas 配置，请核对路径。')
        if text and not isinstance(yaml.safe_load(text),list):raise ValueError('现有 DSH 配置需手动合并。')
        entry=[{'insert':[{'id':'paper-atlas','name':'@deepseek-ai/dsh-mcp-client','config':{'serverName':'paper-atlas','transport':'stdio','command':args[0],'args':args[1:],'env':{}}}]}]
        merged=text+'\n'+yaml.safe_dump(entry,allow_unicode=True,sort_keys=False)
        yaml.safe_load(merged)
        file.parent.mkdir(parents=True,exist_ok=True)
        if file.exists():shutil.copy2(file,file.with_suffix('.bak-'+str(time.time_ns())))
        tmp=file.with_suffix('.tmp-'+str(time.time_ns()))
        tmp.write_text(merged,encoding='utf8')
        tmp.replace(file)
        return
    if name not in ('codex','claude'):raise ValueError()
    env=os.environ.copy()
    cmd=command(locate(name,path),env)
    cmd+=['mcp','add']+(['--scope','user'] if name=='claude' else [])+['paper-atlas','--',*args]
    if subprocess.run(cmd,capture_output=True,env=env,creationflags=FLAGS,timeout=20).returncode:
        raise ValueError('注册失败，请检查 CLI 和已有 MCP 配置。')

