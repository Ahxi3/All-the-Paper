let memState,memTab=0,memFocus='',memEdit='',memFilter='',memChanged=false,memCards=[],memBusy=false
const mKinds={goal:'研究目标',more:'多推荐',less:'少推荐',question:'待解问题',up:'感兴趣',down:'不感兴趣',read:'阅读',mark:'批注'}
const prefKinds=['goal','more','less','question']
const paperKey=x=>x.a||x.doi
function memError(err){if($('memError'))$('memError').textContent=String(err.message||err).slice(0,140)}
async function openMemory(t=0){
 memFocus=t===3?'all':(cur()?.id||data.rows[0]?.id||'');memFilter='';memEdit='';memChanged=false
 const d=$('dlg')
 d.classList.add('memory');d.innerHTML='<div id="memError"></div><div id="memBody">正在读取研究记忆…</div>'
 d.showModal()
 d.addEventListener('close',()=>{d.classList.remove('memory');if(memChanged&&tab===0)go(0)},{once:true})
 try{
  memState=await api.memory()
  if(data.discovery.join()!==(await api.discovery_state()).join()){await load();memChanged=true}
  if(d.open&&d.classList.contains('memory'))memDraw(t)
 }catch(err){memError(err);if($('memBody'))$('memBody').innerHTML='<button onclick="$(\'dlg\').close()">关闭</button>'}
}
function memDraw(t,keep=false){
 const y=keep?$('memBody').scrollTop:0
 if(t!==memTab){memEdit='';memFilter=''}
 if(t===3&&t!==memTab)memFocus='all';if(t===2&&memFocus==='all')memFocus=cur()?.id||data.rows[0]?.id||'';memTab=t;memCards=[]
 let d=$('dlg')
 d.innerHTML=`<div class="memTabs">${['兴趣偏好','阅读记忆','研读路线','新论文'].map((s,j)=>`<button class="${t===j?'selected':''}" onclick="memDraw(${j})">${s}</button>`).join('')}<button aria-label="关闭" onclick="$('dlg').close()">×</button></div><div id="memError"></div><div id="memBody">${t===0?preferences():t===1?episodes():routes(t===3)}</div>`
 $('memBody').scrollTop=y
}
function memRecord(x){
 const j=memState.items.indexOf(x),edit=prefKinds.includes(x.kind)
 const meta=x.kind==='read'?`读到第 ${x.page} 页 · ${x.seconds<60?x.seconds+' 秒':Math.floor(x.seconds/60)+' 分钟'}`:x.kind==='mark'?`${e(x.title)} · 第 ${x.page} 页`:''
 return `<div class="memRow memItem"><span class="memType">${mKinds[x.kind]}</span><div class="memText">${e(x.text)}${meta?`<div><small>${meta} · ${new Date(x.stamp*1000).toLocaleDateString()}</small></div>`:''}</div>
 ${edit?`<button class="weak" onclick="editMemory(${j})">编辑</button>`:''}
 ${x.paper?`<button class="weak" onclick="readMemory(${j})">定位</button>`:''}
 <button class="weak" onclick="memAct('forget',{id:memState.items[${j}].id})">${['up','down'].includes(x.kind)?'撤销':'忘记'}</button></div>`
}
function preferences(){
 let item=memState.items.find(x=>x.id===memEdit)
 let prefs=memState.items.filter(x=>prefKinds.includes(x.kind)),votes=memState.items.filter(x=>x.target)
 return `<div class="memRow"><b>长期记忆</b><label><input type="checkbox" ${memState.enabled?'checked':''} onchange="memAct('enabled',{value:this.checked})">记录阅读并用于推荐</label></div>
 <p class="memNote">${memState.enabled?'偏好、阅读和批注在本机参与排序。':'已暂停自动记录和个性化排序。'} 偏好可随时修改。</p>
 <form class="memActions" onsubmit="event.preventDefault();saveMemory()"><select id="mKind">${prefKinds.map(k=>`<option value="${k}" ${item?.kind===k?'selected':''}>${mKinds[k]}</option>`).join('')}</select>
 <input id="mText" type="text" required maxlength="240" value="${e(item?.text||'')}" placeholder="例如，关注智能体的权限隔离与可复现实验">
 <button class="prime" type="submit">${item?'保存':'记住'}</button>${item?'<button type="button" onclick="memEdit=String();memDraw(0)">取消</button>':''}</form>
 ${prefs.map(memRecord).join('')}
 ${memState.topics?.length?`<h3>从阅读中发现的主题</h3><div class="memActions">${memState.topics.map((x,j)=>`<button onclick="memAct('save',{kind:'more',text:memState.topics[${j}]})">＋ ${e(x)}</button>`).join('')}</div>`:''}
 <h3>推荐反馈 · ${votes.length}</h3>
 ${votes.map(memRecord).join('')||'<p class="memNote">在研读路线或新论文中标记兴趣后，可在这里撤销。</p>'}
 <h3>记忆管理</h3><div class="memRow"><small>清空偏好、反馈和阅读记忆，保留论文、导读和原始笔记。</small><button class="memDanger" onclick="clearMemories()">清空记忆</button></div>`
}
function editMemory(j){memEdit=memState.items[j].id;memDraw(0);$('mText').focus()}
function saveMemory(){let text=$('mText').value.trim();if(text)memAct('save',{id:memEdit,kind:$('mKind').value,text})}
function clearMemories(){if(confirm('确定清空全部研究记忆？此操作不可撤销。论文、导读和原始笔记会保留。'))memAct('clear',{})}
function readMemory(j){
 let x=memState.items[j];$('dlg').close()
 positions[x.paper]=Math.max(0,x.page-1);delete readY[x.paper];read(x.paper)
}
function episodes(){
 const list=memState.items.filter(x=>['mark','read'].includes(x.kind))
 return `<div class="memRow"><b>阅读与批注 · ${list.length}</b><small>${memState.enabled?'近期阅读权重更高':'已暂停记录'}</small></div><p class="memNote">“忘记”仅移除这条推荐依据，原始笔记仍可在论文中查看。</p>${list.map(memRecord).join('')||'<p>尚无阅读记忆</p>'}`
}
async function memAct(op,payload){
 if(memBusy)return
 memBusy=true
 try{
  memState=await api.adjust(op,payload);memEdit='';memChanged=true
  await load()
  if($('dlg').open&&$('memBody'))memDraw(memTab,true)
 }catch(err){memError(err)}finally{memBusy=false}
}
function vote(j,kind){let x=memCards[j];memAct('vote',{kind,key:paperKey(x),text:x.title})}
function recCard(x){
 const j=memCards.push(x)-1,k=paperKey(x)
 const local=data.sources[k]||data.rows.find(r=>r.title.toLowerCase()===x.title.toLowerCase())?.id
 const up=memState.items.some(y=>y.target===k&&y.kind==='up')
 let info=[x.date||x.year,x.origin,k,x.cites!=null?'引用 '+x.cites+' 次':''].filter(Boolean)
 return `<article class="memCard"><div class="memRow"><span class="memType">${e([x.category,x.tag].filter(Boolean).join(' · ')||'推荐')}</span><span class="memMark">${e(x.match||'')}</span></div>
 <h4>${e(x.title)}</h4>${pubLine(local||k,"fullLink")}<small>${e(info.join(' · '))}</small><p>${e(x.reason)}</p>
 ${x.live?`<p class="memTopic">关联　${e(x.fromTitle||'')}</p>`:`<p>研读问题　${e(x.focus)}</p>`}
 ${x.evidence?`<div class="memNote">依据与局限　${e(x.evidence)}</div>`:''}
 ${x.abstract?`<details><summary>查看摘要 ${x.signals?.length?' · '+e(x.signals.join(' / ')):''}</summary><p>${e(x.abstract)}</p></details>`:''}
 <div class="memActions"><button class="prime" onclick="openResearch(${j})">${local?'阅读':'下载并阅读'}</button><button class="${up?'activeVote':''}" onclick="vote(${j},'up')">${up?'✓ ':''}感兴趣</button><button class="weak" onclick="vote(${j},'down')">不感兴趣</button></div></article>`
}
async function openResearch(j){
 let x=memCards[j],k=paperKey(x);$('dlg').close()
 let id=data.sources[k]||data.rows.find(r=>r.title.toLowerCase()===x.title.toLowerCase())?.id
 if(id)return read(id)
 if(active.has(k))return
 active.add(k);msg('正在下载 PDF…')
 try{id=await api.download(k);await load();read(id)}finally{active.delete(k)}
}
function routes(fresh){
 let rows=data.rows,r=rows.find(x=>x.id===memFocus)||rows[0]
 if(!r)return '<p>请先导入论文</p>'
 let html=`<div class="memRow"><select class="memSelect" onchange="memFocus=this.value;memFilter='';memDraw(memTab)">${fresh?'<option value="all">全部研究方向</option>':''}${rows.map(a=>`<option value="${a.id}" ${memFocus===a.id?'selected':''}>${e(a.title)}</option>`).join('')}</select>
 ${fresh?`<label><input type="checkbox" ${memState.watch?'checked':''} onchange="memAct('watch',{value:this.checked})">自动追踪</label>`:''}</div>`
 if(fresh){
  if(!memState.watch)return html+'<p class="memNote">已暂停新论文追踪。</p>'
  let seen=new Set(),items=[]
  for(let a of (memFocus==='all'?rows:[r]))for(let x of a.news||[]){
   let k=paperKey(x);if(seen.has(k)||data.sources[k]||seen.has(x.title.toLowerCase()))continue
   seen.add(k);seen.add(x.title.toLowerCase());items.push({...x,fromTitle:a.title})
  }
  items.sort((x,y)=>y.score-x.score||y.date.localeCompare(x.date))
  html+=`<div class="memNote">近 120 天 · ${items.length} 篇 · 运行期间每天检查，按相关性和偏好排序</div>`
  if(memFocus!=='all')html+=sourceState(r)
  else if(rows.some(a=>a.error||Object.values(a.stats||{}).some(n=>n<0)))html+='<small>部分来源暂不可用，已保留缓存。可选择馆藏论文查看。</small>'
  return html+(items.map(recCard).join('')||'<p>当前没有匹配的新论文</p>')
 }
 let cards=r.rec.filter(x=>!x.live)
 html+=pubLine(r.id,'fullLink')+sourceState(r)
 if(r.gap)html+=`<div class="memPanel"><div class="memRow"><b>待验证的研究问题</b>${memState.items.some(x=>x.text===r.gap)?'<small>已记住</small>':`<button onclick="pinGap()">＋ 记为待解问题</button>`}</div><div>${e(r.gap)}</div></div>`
 const cats=['',...new Set(cards.map(x=>x.category).filter(Boolean))]
 if(!cats.includes(memFilter))memFilter=''
 html+=`<div class="memActions">${cats.map(k=>`<button class="${memFilter===k?'on':''}" onclick="memFilter=this.textContent==='全部'?'':this.textContent;memDraw(2)">${e(k||'全部')}</button>`).join('')}</div>`
 return html+(cards.filter(x=>!memFilter||x.category===memFilter).map(recCard).join('')||'<p class="memNote">暂无匹配推荐</p>')
}
function pinGap(){
 let r=data.rows.find(x=>x.id===memFocus)||data.rows[0]
 if(r?.gap)memAct('save',{kind:'question',text:r.gap})
}
function sourceState(r){
 let stats=Object.entries(r.stats||{}).map(([k,v])=>k+' '+(v<0?'暂不可用':v))
 return `<div class="memNote">${e([r.stamp?new Date(r.stamp*1000).toLocaleDateString():'检索中',...stats,r.error?'等待重试 · '+r.error:''].filter(Boolean).join(' · '))}</div>`
}

let readTick=0,readSession='',userActive=Date.now(),readQueue=Promise.resolve(),saveLocationTimer
const finishedBooks={}
for(let event of ['keydown','pointerdown','wheel','focus','pointermove'])window.addEventListener(event,()=>{userActive=Date.now()},{passive:true})
let readerEnabled=true
async function prepareReading(){
 const id=sel,button=$('markDone')
 if(desk&&!desk.warming){readerEnabled=desk.enabled;updateDone();return}
 readerEnabled=false;updateDone()
 try{
   const m=await api.memory()
   if(sel!==id||button!==$('markDone'))return
   readerEnabled=m.enabled
   finishedBooks[id]=!!m.items.find(x=>x.paper===id&&x.kind==='read')?.finished
   updateDone()
   if(readerEnabled)positionChanged()
 }catch{}
}
function updateDone(){
 const b=$('markDone')
 if(b){b.hidden=!readerEnabled;b.textContent=finishedBooks[sel]?'✓ 已读完':'标为读完'}
}
function markDone(){finishedBooks[sel]=!finishedBooks[sel];updateDone();saveLocation(true)}
function saveLocation(force=false){
 clearTimeout(saveLocationTimer);saveLocationTimer=null
 const area=$('pages')
 if(!area?.children.length||area.dataset.paper!==sel||!readerEnabled)return
 const id=sel,t=Date.now(),page=(positions[id]||0)+1
 const secs=readSession===id&&readTick?Math.max(0,Math.min(20,Math.floor((t-readTick)/1000))):0
 const versionInfo={version:area.dataset.version||version,pages:area.children.length,y:readY[id]||0}
 if(finishedBooks[id]!=null)versionInfo.finished=finishedBooks[id]
 if(secs||force){
   readQueue=readQueue.then(()=>api.reading(id,page,secs,versionInfo)).catch(()=>{})
   if(readTick)readTick=t
 }
}
function readerLeaving(){
 if(tab===2&&$('pages'))saveLocation(true)
 readTick=0;readSession=''
}
function positionChanged(){
 clearTimeout(saveLocationTimer)
 saveLocationTimer=setTimeout(()=>{if(tab===2&&document.hasFocus()&&!$('dlg').open)saveLocation(true)},950)
}
function readingClock(){
 const live=tab===2&&$('pages')?.children.length&&document.hasFocus()&&!document.hidden&&!$('dlg').open&&Date.now()-userActive<120000
 if(!live){if(readTick)saveLocation();readTick=0;return}
 if(readSession!==sel||!readTick){readSession=sel;readTick=Date.now();return}
 if(Date.now()-readTick>=14000)saveLocation()
}
window.addEventListener('blur',()=>{if(tab===2&&(readTick||saveLocationTimer))saveLocation(true);readTick=0})
setInterval(readingClock,1800)
