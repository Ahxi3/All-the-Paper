"""User-triggered MCP installation and client paths."""
import json,os,shutil,subprocess,time
from pathlib import Path
from . import ROOT
from .providers import PYTHON,FLAGS,command,locate
SCRIPT=str(ROOT/'atlas_mcp.py')
def server(control):
    name = 'atp-control' if control else 'atp-all-the-paper'
    args = ['-X','utf8',SCRIPT]+(['--control'] if control else [])
    return name,args


def manifest(control=False):
    name,args=server(control)
    return json.dumps({'mcpServers':{name:{'command':PYTHON,'args':args}}},ensure_ascii=False,indent=2)
def install(name,path='',control=False):
    ident,params=server(control)
    args=[PYTHON,*params]
    if name=='dsh':
        import yaml
        file=Path(os.environ.get('DSH_HOME') or Path.home()/'.dsh')/'cordis.patch.yml'
        text=file.read_text('utf-8-sig') if file.exists() else ''
        if ident in text or (not control and 'paper-atlas' in text):raise ValueError('已有 '+ident+' 配置，请核对路径。')
        if text and not isinstance(yaml.safe_load(text),list):raise ValueError('现有 DSH 配置需手动合并。')
        entry=[{'insert':[{'id':ident,'name':'@deepseek-ai/dsh-mcp-client','config':{'serverName':ident,'transport':'stdio','command':args[0],'args':args[1:],'env':{}}}]}]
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
    cmd+=['mcp','add']+(['--scope','user'] if name=='claude' else [])+[ident,'--',*args]
    if subprocess.run(cmd,capture_output=True,env=env,creationflags=FLAGS,timeout=20).returncode:
        raise ValueError('注册失败，请检查 CLI 和已有 MCP 配置。')

