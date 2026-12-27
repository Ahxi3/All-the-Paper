const clients={codex:'Codex',claude:'Claude Code',dsh:'DeepSeek Harness',agy:'Antigravity',api:'OpenAI 兼容 API'}
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden&&scene){
  if(boardHover)liftHold()
  else resumeMotion(scene)
 }
})
const tones={night:['深海','#10192c','#89acff'],jade:['松林','#0a1a18','#83e2ae'],iris:['暮紫','#191428','#c8acff'],dawn:['纸白','#f8faff','#3567ed']}
let appearance='night',prefs,found={},testing=false
function graphTheme(){return {scheme:appearance==='dawn'?'light':'dark',background:tones[appearance][1]}}
function colorApp(key){
 appearance=tones[key]?key:'night'
 document.body.dataset.tone=appearance
 let [_,bg,accent]=tones[appearance]
 document.body.style.setProperty('--bg',bg)
 document.body.style.setProperty('--accent',accent)
}
async function chooseTone(key){
 await api.appearance(key)
 colorApp(key);data.theme=key
 scene?.setTheme(graphTheme())
 if(sky)renderGraph()
 for(let b of document.querySelectorAll('.tone'))b.classList.toggle('chosen',key===b.dataset.key)
}
async function settingsPage(section='model'){
 prefs=await api.preferences(section==='plugin')
 let html=`<div id="options"><div class="settingsNav">${[['model','模型连接'],['tone','配色'],['plugin','MCP 插件']].map(([k,t])=>`<button class="${section===k?'on':''}" onclick="settingsPage('${k}')">${t}</button>`).join('')}</div>`
 if(section==='tone'){
  html+=`<div class="tones">${Object.entries(tones).map(([k,[t,b,a]])=>`<button data-key="${k}" class="tone ${appearance===k?'chosen':''}" onclick="chooseTone('${k}')"><span style="background:${b};color:${a}">◉ ┈ ● ┈ ◌</span>${t}</button>`).join('')}</div>`
 }else if(section==='plugin'){
  html+=`<div id="pluginModes" class="settingsNav">
   <button class="on" onclick="pluginMode(false)">只读检索</button>
   <button onclick="pluginMode(true)">可操作</button></div>
   <div id="pluginDetails"></div>`
 }else{
  html+=`<small>当前连接　${clients[prefs.current]||clients.api} · ${e(prefs.models[prefs.current]||prefs.api.model&&prefs.current==='api'&&prefs.api.model||'客户端默认')}</small>
  <div class="clientGrid">${Object.keys(clients).map(k=>`<button id="client-${k}" onclick="selectClient('${k}')">${clients[k]}</button>`).join('')}</div>
  <div id="clientForm"></div>`
 }
 modal(html+'<div id="settingResult" role="status"></div><small class="brand">ATP-all the paper · '+e(prefs.version)+'</small></div>')
 if(section==='plugin')pluginMode(pluginControl)
 if(section==='model'){
  selectClient(clients[prefs.current]?prefs.current:'api')
  found=await api.detect();clientStatus()
 }
}
function clientStatus(){
 const x=$('clientStatus');if(!x)return
 x.textContent=found[x.dataset.name]===undefined?'检测中…':found[x.dataset.name]?'已找到本机 CLI':'未找到 CLI · 安装并登录后重试'
}
function selectClient(k){
 for(let b of document.querySelectorAll('.clientGrid button'))b.classList.toggle('on',b.id==='client-'+k)
 $('settingResult').textContent=''
 $('clientForm').innerHTML=(k==='api'?`<label>Base URL<input id="baseURL" type="url" value="${e(prefs.api.url)}"></label><label>API Key<input id="apiSecret" type="password" autocomplete="new-password" placeholder="留空沿用相同地址的已存密钥"></label>`:`<div class="providerRow"><small id="clientStatus" data-name="${k}"></small><button onclick="selectExe('${k}')">选择 CLI</button></div>`)+
 `<label>默认模型<input id="preferred" value="${e(k==='api'?prefs.api.model:prefs.models[k])}" placeholder="${k==='api'?'填写模型 ID':'留空使用客户端默认模型'}"></label>
 <small>${k==='api'?'密钥存入系统钥匙串。':'沿用客户端登录和计费。'}测试会发送一次简短请求。</small>
 <button class="prime" id="activateModel" onclick="activateModel('${k}',this)">测试并设为默认</button>`
 clientStatus()
}
async function selectExe(k){try{if(await api.choose_cli(k)){found[k]=true;clientStatus()}}catch(ex){$('settingResult').textContent=ex.message}}
async function activateModel(k,btn){
 if(testing)return
 testing=true;btn.disabled=true;btn.textContent='正在测试…'
 try{
  const active=await api.connect_model(k,$('preferred').value,$('baseURL')?.value||'',$('apiSecret')?.value||'')
  data.mode=config.mode=active
  if(tab===1)translate()
  if(btn.isConnected)$('dlg').close()
  msg('默认连接已更新 · '+clients[active])
 }catch(ex){if($('settingResult'))$('settingResult').textContent=ex.message;else msg(ex.message)}
 finally{testing=false;btn.disabled=false;btn.textContent='测试并设为默认'}
}
let pluginControl=false
const pluginBusy=new Set()
function pluginMode(control){
 pluginControl=control
 document.querySelectorAll('#pluginModes button').forEach((b,i)=>b.classList.toggle('on',i===Number(control)))
 $('pluginDetails').innerHTML=`<p>${control?'允许可信客户端读写论文库、添加笔记、控制阅读器和提交翻译。导入默认自动翻译并推荐，翻译及导读可能消耗模型额度。':'允许客户端检索馆藏、原文、译文、笔记和推荐。'}</p>
 ${['codex','claude','dsh'].map(k=>`<div class="providerRow">${clients[k]}<button data-client="${k}" onclick="registerPlugin('${k}',this,${control})"></button></div>`).join('')}
 <details><summary>其他 MCP 客户端配置</summary><textarea readonly rows="7">${e(control?prefs.control_manifest:prefs.manifest)}</textarea></details>
 <small>重启客户端后生效。${control?'可直接说「把本次对话中提到的论文导入 ATP」。':''}</small>`
 $('settingResult').textContent=''
 updatePluginButtons()
}
function updatePluginButtons(){
 const labels={installed:'已安装',disabled:'已安装 · 已停用',conflict:'请核对配置',unreadable:'无法读取配置',busy:'安装中…'}
 for(const b of document.querySelectorAll('#pluginDetails button[data-client]')){
  const k=b.dataset.client
  const state=pluginBusy.has(k+pluginControl)?'busy':prefs.plugins[k][pluginControl?'control':'readonly']
  b.dataset.state=state
  b.disabled=state!=='missing'
  b.textContent=labels[state]||`安装${pluginControl?'控制':'只读'}插件`
  b.title=state==='disabled'?'请在客户端启用插件':state==='conflict'?'请检查同名服务的命令及脚本路径':''
 }
}
async function registerPlugin(k,b,control){
 if(b.disabled||pluginBusy.has(k+control))return
 pluginBusy.add(k+control)
 $('settingResult').textContent=''
 updatePluginButtons()
 try{
  await api.register_mcp(k,control)
  if(prefs.plugins[k])prefs.plugins[k][control?'control':'readonly']='installed'
 }catch(ex){
  if($('pluginDetails')&&pluginControl===control)$('settingResult').textContent=ex.message
  else msg(ex.message)
 }finally{
  pluginBusy.delete(k+control)
  updatePluginButtons()
 }
}
function createPageBuffer(area,id,v,sizes){
 const nearby=new Set(),loading=new Set()
 let disposed=false,settle=0,pixels
 function layout(){
  const w=Math.max(1,Math.round((area.clientWidth-38)*zoom))
  area.style.setProperty('--sheet-width',w+'px')
  $('scale').textContent=zoom===1?'适宽':Math.round(zoom*100)+'%'
  pixels=Math.round(w*Math.max(1.6,devicePixelRatio))
 }
 area.dataset.paper=id
 area.dataset.version=v
 $('total').textContent='/ '+sizes.length
 layout()
 area.innerHTML=sizes.map(([w,h],i)=>`<div class="sheet" data-i="${i}" data-label="第 ${i+1} 页" style="--page-ratio:${h/w}"><div class="base" data-label="第 ${i+1} 页"></div></div>`).join('')

 async function render(row,width){
  const base=row.firstElementChild
  // A late result can fill an empty page, but never replace a newer zoom level.
  const usable=()=>!disposed&&nearby.has(row)&&(pixels===width||!base.firstChild)
  try{
   const url=await api.render_page(id,v,+row.dataset.i,width)
   if(!usable())return
   const back=new Image()
   back.src=url
   await back.decode()
   if(!usable())return
   base.replaceChildren(back)
   row.rendered=width
  }catch{
   if(!disposed&&nearby.has(row)&&pixels===width){
    row.failed=width
    if(!base.firstChild)base.dataset.label='加载失败'
   }
  }finally{
   loading.delete(row)
   pump()
  }
 }
 function pump(){
  if(disposed||loading.size>=2)return
  const current=positions[id]||0
  const wanted=[...nearby].filter(row=>!loading.has(row)&&row.failed!==pixels&&
   (!row.rendered||(!settle&&row.rendered!==pixels)))
  wanted.sort((a,b)=>Math.abs(a.dataset.i-current)-Math.abs(b.dataset.i-current))
  for(const row of wanted.slice(0,2-loading.size)){
   loading.add(row)
   render(row,pixels)
  }
 }
 const observer=new IntersectionObserver(entries=>{
  if(disposed)return
  for(const entry of entries){
   const row=entry.target
   if(entry.isIntersecting)nearby.add(row)
   else if(nearby.delete(row)){
    row.firstElementChild.replaceChildren()
    row.firstElementChild.dataset.label=row.dataset.label
    row.rendered=row.failed=0
   }
  }
  pump()
 },{root:area,rootMargin:'700px 0px'})
 for(const row of area.children)observer.observe(row)

 function resize(pointer){
  const row=pointer?.target.closest('.sheet')||area.children[positions[id]||0]||area.firstElementChild
  if(!row)return
  const view=area.getBoundingClientRect(),before=row.getBoundingClientRect()
  const x=pointer?.clientX??(view.left+area.clientWidth/2)
  const y=pointer?.clientY??(view.top+area.clientHeight*.32)
  const u=(x-before.left)/before.width,t=(y-before.top)/before.height
  layout()
  const after=row.getBoundingClientRect()
  area.scrollLeft+=after.left+u*after.width-x
  area.scrollTop+=after.top+t*after.height-y
  area.onscroll?.()
  clearTimeout(settle)
  settle=setTimeout(()=>{
   settle=0
   for(const page of nearby)page.failed=0
   pump()
   paintMarks()
  },150)
 }
 function dispose(){
  disposed=true
  clearTimeout(settle)
  observer.disconnect()
  nearby.clear()
  area.onscroll=null
 }
 return {resize,dispose}
}
function zoomPaper(next,pointer){
 next=clamp(next,.45,2.5)
 if(next===zoom)return
 zoom=next
 clearBox()
 pageBuffer?.resize(pointer)
}
document.addEventListener('wheel',ev=>{
 const a=$('pages')
 if(!a||!(ev.ctrlKey||ev.metaKey)||!a.contains(ev.target)||!ev.deltaY)return
 ev.preventDefault();ev.stopPropagation()
 const step=Math.min(.18,Math.abs(ev.deltaY)*(ev.deltaMode ? .075 : .0015))
 zoomPaper(zoom*Math.exp(-Math.sign(ev.deltaY)*step),ev)
},{passive:false,capture:true})
const sizeGripControl=$('resizeGrip')
sizeGripControl.onpointerdown=ev=>{
 sizeGripControl.setPointerCapture(ev.pointerId)
 const w=innerWidth,h=innerHeight
 let raf
 sizeGripControl.onpointermove=v=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>api.frame('size',w+v.screenX-ev.screenX,h+v.screenY-ev.screenY))}
 sizeGripControl.onlostpointercapture=()=>sizeGripControl.onpointermove=null
}



let controlChain=Promise.resolve()
function drainControl(){
 if(!api||!data)return
 controlChain=controlChain.catch(()=>{}).then(async()=>{
  for(;;){
   const req=await api.control_event()
   if(!req)return
   let ok=false
   try{
    if(req.action==='notes'){
     if(tab===2&&sel===req.id){
      const updated=await api.study(req.id)
      if(tab===2&&sel===req.id){
       studyData=updated;paintMarks()
       if(!edit)showStudy()
       else $('markCount').textContent=studyData.marks.length
      }
     }
    }else{
     await load()
     if(req.action==='open'){
      if($('dlg').open||!data.rows.some(r=>r.id===req.id))continue
      positions[req.id]=req.page-1;delete readY[req.id]
      await go(2,{id:req.id,v:req.version})
      if(tab!==2||sel!==req.id||version!==req.version||!$('pages')?.children[req.page-1])continue
      scrollPage(req.page-1)
     }else if(tab===0){
      if(boardHover||$('dlg').open)graphDirty=true
      else await go(0)
     }else if(tab===1)jobs()
     else if(tab===2){
      if(!$('pages')&&cur())await go(2)
      else if($('query')?.value)librarySearch($('query').value)
      else books()
     }
    }
    ok=true
   }finally{await api.control_ack(req.token,ok)}
  }
 })
}
