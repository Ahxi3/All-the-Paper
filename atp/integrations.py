"""User-triggered MCP installation and client paths."""
import json,os,shutil,subprocess,time,tomllib
from pathlib import Path
import yaml
from . import ROOT
from .discovery import exclusive
from .providers import HOME,PYTHON,FLAGS,command,locate
SCRIPT=str(ROOT/'atlas_mcp.py')
CLIENTS=('codex','claude','dsh')
MODES={'readonly':False,'control':True}


def server(control):
    name = 'atp-control' if control else 'atp-all-the-paper'
    args = ['-X','utf8',SCRIPT]+(['--control'] if control else [])
    return name,args


def manifest(control=False):
    name,args=server(control)
    return json.dumps({'mcpServers':{name:{'command':PYTHON,'args':args}}},ensure_ascii=False,indent=2)


def _config_file(name):
    home=Path.home()
    if name=='codex':return Path(os.environ.get('CODEX_HOME') or home/'.codex')/'config.toml'
    if name=='claude':return Path(os.environ.get('CLAUDE_CONFIG_DIR') or home)/'.claude.json'
    if name=='dsh':return Path(os.environ.get('DSH_HOME') or home/'.dsh')/'cordis.patch.yml'
    raise ValueError('未知 MCP 客户端。')


def _entries(name,text):
    if name=='codex':return tomllib.loads(text).get('mcp_servers',{})
    if name=='claude':return json.loads(text).get('mcpServers',{})
    patches=yaml.safe_load(text)
    if patches is None and not any(line.partition('#')[0].strip() for line in text.splitlines()):return {}
    if not isinstance(patches,list):raise ValueError('现有 DSH 配置需手动合并。')
    entries={}
    for patch in patches:
        for entry in patch.get('insert',[]):
            cfg=entry.get('config',{})
            ident=entry.get('id')
            if entry.get('name')!='@deepseek-ai/dsh-mcp-client':
                entries[ident]=None
                continue
            if cfg.get('serverName',ident)!=ident:
                entries[ident]=None
                ident=cfg['serverName']
            if entry.get('disabled') or entry.get('enabled') is False:cfg=dict(cfg,disabled=True)
            entries[ident]=cfg if ident not in entries else None
    return entries


def _state(entries,control):
    ident,args=server(control)
    if not control and ident not in entries and 'paper-atlas' in entries:ident='paper-atlas'
    if ident not in entries:return 'missing'
    cfg=entries[ident]
    if not isinstance(cfg,dict):return 'conflict'
    if cfg.get('disabled') or cfg.get('enabled') is False:return 'disabled'
    if cfg.get('type','stdio')!='stdio' or cfg.get('transport','stdio')!='stdio' or 'url' in cfg:return 'conflict'
    exe=cfg.get('command')
    params=cfg.get('args')
    if not isinstance(exe,str) or not isinstance(params,list) or not all(isinstance(a,str) for a in params):return 'conflict'
    if Path(exe)!=Path(PYTHON) or not Path(PYTHON).is_file():return 'conflict'
    if params[:2]==args[:2]:params=params[2:]
    if not params or Path(params[0])!=Path(SCRIPT) or not Path(SCRIPT).is_file() or params[1:]!=args[3:]:return 'conflict'
    return 'installed'


def _client_status(name):
    try:
        try:text=_config_file(name).read_text('utf-8-sig')
        except FileNotFoundError:return dict.fromkeys(MODES,'missing')
        entries=_entries(name,text)
        if not isinstance(entries,dict):raise ValueError()
        return {mode:_state(entries,control) for mode,control in MODES.items()}
    except (OSError,ValueError,AttributeError,TypeError,RecursionError,yaml.YAMLError):
        return dict.fromkeys(MODES,'unreadable')


def status():
    return {name:_client_status(name) for name in CLIENTS}


def install(name,path='',control=False):
    if name not in CLIENTS:raise ValueError('未知 MCP 客户端。')
    mode='control' if control else 'readonly'
    HOME.mkdir(parents=True,exist_ok=True)
    try:
        with exclusive(HOME,'mcp-install-'+name,22):
            state=_client_status(name)[mode]
            if state=='installed':return
            if state=='disabled':raise ValueError('插件已配置，请在客户端中启用。')
            if state!='missing':raise ValueError('请先检查客户端中的 MCP 配置和路径。')
            _register(name,path,control)
            if _client_status(name)[mode]!='installed':raise ValueError('未确认安装，请检查客户端的 MCP 配置。')
    except TimeoutError:
        raise ValueError('另一个窗口正在安装插件，请稍后重试。') from None
    except yaml.YAMLError:
        raise ValueError('现有 DSH 配置需手动合并。') from None


def _register(name,path,control):
    ident,params=server(control)
    args=[PYTHON,*params]
    if name=='dsh':
        file=_config_file(name)
        text=file.read_text('utf-8-sig') if file.exists() else ''
        if text.strip()=='[]':text=''
        entry=[{'insert':[{'id':ident,'name':'@deepseek-ai/dsh-mcp-client','config':{'serverName':ident,'transport':'stdio','command':args[0],'args':args[1:],'env':{}}}]}]
        merged=text+'\n'+yaml.safe_dump(entry,allow_unicode=True,sort_keys=False)
        if _state(_entries(name,merged),control)!='installed':raise ValueError('现有 DSH 配置需手动合并。')
        file.parent.mkdir(parents=True,exist_ok=True)
        if file.exists():shutil.copy2(file,file.with_suffix('.bak-'+str(time.time_ns())))
        tmp=file.with_suffix('.tmp-'+str(time.time_ns()))
        tmp.write_text(merged,encoding='utf8')
        tmp.replace(file)
        return
    env=os.environ.copy()
    cmd=command(locate(name,path),env)
    cmd+=['mcp','add']+(['--scope','user'] if name=='claude' else [])+[ident,'--',*args]
    if subprocess.run(cmd,capture_output=True,env=env,creationflags=FLAGS,timeout=20).returncode:
        raise ValueError('注册失败，请检查 CLI 和已有 MCP 配置。')

