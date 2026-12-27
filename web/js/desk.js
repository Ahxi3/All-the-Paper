let desk=null,boardToken=0,boardTimer,boardHover='',tipHover=false,holdRelease,waitingBoard=null
let cleanView=false,chosenTheme='',ideaIndex=0,ideaOpen=false,yearCut=0,timeOpen=false,heroLayer='lib'
let graphItems=[],currentIds=[],themeMap={},yearList=[],trace=[],homeRequest=0
const palette=['#6ce2c5','#8daeff','#f5bc75','#bc9bf9','#7fdaee','#ef97b1']
const icons={
 pause:'M8 5v14M16 5v14',play:'M6 4l13 8-13 8z',search:'M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-2 6 6 6',
 list:'M8 6h13M8 12h13M8 18h13M3 6h.2M3 12h.2M3 18h.2',
 route:'M5 19h12a4 4 0 1 0 0-8H7a3 3 0 0 1 0-6h12M16 2l3 3-3 3',
 stats:'M4 19V9m6 10V4m6 15v-7m5 7H2',topics:'M12 2a10 10 0 1 1-10 10H12ZM2 9a8 8 0 0 1 7-7v7Z',
 recent:'M4 4v6h6M4 10a9 9 0 1 1 2 8M12 7v5l3 2',
 insights:'M10 3Q9 11 2 12q7 1 8 9 1-8 8-9-7-1-8-9ZM19 2v6m-3-3h6',
 clean:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',back:'M9 3v6H3m12-6v6h6m0 6h-6v6M3 15h6v6',
 left:'m14 6-6 6 6 6',right:'m10 6 6 6-6 6',minus:'M5 12h14',plus:'M5 12h14M12 5v14',
 group:'M7 8l4 8m6-8-4 8M8 6h8M8 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm14 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm-7 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Zm-9-5v5l4 2',
 close:'m6 6 12 12M6 18 18 6',arrow:'M4 12h16m-6-6 6 6-6 6'
}
function symbol(name,size=16){return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`}
function prettyTime(t){
 t=Math.max(0,t||0)
 return t<60?t+' 秒':t<3600?Math.floor(t/60)+' 分':Math.floor(t/3600)+' 时 '+Math.floor(t/60)%60+' 分'
}
const closedTools=new Set(['topics','insights'])
function upperTool(k){return k==='topics'||k==='insights'}
function boardCard(key,name,inner){
 const folded=upperTool(key)?closedTools.has(key):desk.options.hidden.includes(key)
 return `<section id="bd-${key}" class="floatCard ${folded?'folded':''}"><div class="cardLine">${symbol(key,17)}<b>${name}</b><button class="foldBtn" aria-label="${folded?'展开':'折叠'}${name}" aria-expanded="${!folded}" onclick="foldCard('${key}')">${symbol(folded?'plus':'minus')}</button></div>${folded?'':`<div class="cardInside">${inner}</div>`}</section>`
}
function rememberLayout(){api.display_settings(desk.options).catch(x=>msg(x.message))}
function foldCard(k){
 if(upperTool(k)){
   if(closedTools.has(k))closedTools.delete(k);else closedTools.add(k)
   if(k==='insights'&&ideaOpen){toggleIdea();return}
 }else{
   const a=desk.options.hidden
   desk.options.hidden=a.includes(k)?a.filter(x=>x!==k):[...a,k]
   rememberLayout()
 }
 paintCards()
}
function statsCard(){
 const counter=[[data.rows.length,'馆藏'],[desk.finished,'已读完'],[desk.notes,'笔记']]
 let cells=desk.days.map(d=>`<i title="${d.date}${d.seconds===0&&d.activity?' · 有阅读或批注记录':d.seconds>=0?' · '+prettyTime(d.seconds):''}" data-l="${d.seconds<0?'future':!d.seconds?(d.activity?'record':'0'):d.seconds<300?1:d.seconds<900?2:d.seconds<1800?3:4}"></i>`).join('')
 return boardCard('stats','科研概览',`<div class="metrics">${counter.map(([n,s])=>`<div><b>${n}</b><span>${s}</span></div>`).join('')}</div><div class="period"><span>本周 ${prettyTime(desk.week)}</span><span>累计 ${prettyTime(desk.total)}</span></div><div class="heat">${cells}</div>`)
}
function topicCard(){
 let total=desk.themes.reduce((a,t)=>a+t.weight,0),sum=0
 return boardCard('topics',desk.enabled?'研究兴趣':'馆藏方向',`<div class="topicRows" title="综合馆藏、阅读、笔记和偏好计算">${desk.themes.map((t,i)=>{
  let amount=Math.min(100-sum,Math.round(t.weight*100/total)),w=i===desk.themes.length-1?100-sum:amount
  sum+=amount
  return `<button style="--ink:${palette[i%6]};--amount:${w}%" class="topic ${chosenTheme===t.name?'picked':''}" onclick="focusTopic(${i})" aria-pressed="${chosenTheme===t.name}" title="${e(t.name)} · ${t.papers.length} 篇馆藏"><span>${e(t.name)}</span><small>${w}%</small><i></i></button>`
 }).join('')}</div>`)
}
function percent(b){return b?.finished?100:!b?.pages?0:Math.min(99,Math.max(1,Math.round(100*b.page/b.pages)))}
function resumeCard(){
 let recent=data.rows.filter(r=>desk.books[r.id]?.stamp&&!desk.books[r.id].finished).sort((a,b)=>desk.books[b.id].stamp-desk.books[a.id].stamp).slice(0,2)
 return boardCard('recent','继续阅读',recent.length?recent.map(r=>{
  const v=desk.books[r.id],p=percent(v),pub=venueData(r.id)
  return `<button class="readAgain" onclick="resumeBook('${r.id}')" title="${e(r.title)}"><strong>${e(r.title)}</strong><div class="readLine"><span>${e(v.stage||vname(v.version))}</span>${pub?.level?`<b class="ccf ccf${pub.level}">CCF-${pub.level}</b>`:''}</div><div class="readLine"><small>第 ${v.page} 页${v.pages?' / '+v.pages:''}${v.questions?' · 待解 '+v.questions:''}</small><em>${p}%</em></div><i class="progressLine" style="--amount:${p}%"></i></button>`
 }).join(''):`<button class="blankRead" onclick="${desk.enabled?'go(2)':'openMemory(0)'}">${desk.enabled?'打开论文库':'阅读记录已暂停'} ${symbol('arrow')}</button>`)
}
function resumeBook(id){
 const b=desk.books[id]
 if(!b)return
 positions[id]=Math.max(0,b.page-1);readY[id]=b.y||0
 read(id,b.version)
}
function insightCard(){
 let a=desk.ideas
 if(!a.length)return boardCard('insights','AI 科研洞察',`<div class="noInsight">${desk.pending?'正在分析馆藏论文…':desk.error?'暂时无法分析馆藏':'添加第二篇论文后生成跨论文洞察'}</div>`)
 ideaIndex%=a.length
 const v=a[ideaIndex]
 return boardCard('insights','AI 科研洞察',`<div class="ideaNav"><small>关联 ${v.papers.length} 篇</small><button aria-label="上一个洞察" onclick="cycleIdea(-1)">${symbol('left',14)}</button><small>${ideaIndex+1} / ${a.length}</small><button aria-label="下一个洞察" onclick="cycleIdea(1)">${symbol('right',14)}</button></div>
 <h4>${e(v.title)}</h4><p>${e(v.summary)}</p>
 ${ideaOpen?`<div class="testPlan"><b>验证思路</b><p>${e(v.test)}</p></div>
 <div class="ideaPapers">${v.papers.map((id,i)=>`<button onclick="read('${id}')"><b>${i+1}</b><div><strong>${e(nodes[id]?.title)}</strong><small>${e(v.links[i])}</small></div></button>`).join('')}</div>`:''}
 <div class="ideaActions"><button onclick="toggleIdea()">${ideaOpen?'返回全图':'查看关联'} ${symbol(ideaOpen?'close':'arrow',14)}</button><button ${v.saved?'disabled':''} onclick="saveIdea(this)">${v.saved?'✓ 已记住':'＋ 待解问题'}</button></div>`)
}
async function saveIdea(btn){
 let v=desk.ideas[ideaIndex];btn.disabled=true
 try{await api.adjust('save',{kind:'question',text:v.summary,papers:v.papers});v.saved=true
 for(let i of v.papers)if(desk.books[i])desk.books[i].questions++
 paintCards();msg('已加入研究记忆')}catch(x){msg(x.message);btn.disabled=false}
}
function paintCards(){
 if(!$('widgets')||!desk)return
 $('widgets').innerHTML=topicCard()+insightCard()+statsCard()+resumeCard()
 if(ideaOpen)$('widgets').scrollTop=0
 $('widgets').classList.toggle('exploring',ideaOpen)
 $('clusterBtn').classList.toggle('on',desk.options.cluster)
 $('clusterBtn').setAttribute('aria-pressed',String(desk.options.cluster))
}
function toggleIdea(){
 ideaOpen=!ideaOpen;chosenTheme='';yearCut=0;timeOpen=false
 redrawBoard()
}
function cycleIdea(inc){
 ideaIndex=(ideaIndex+inc+desk.ideas.length)%desk.ideas.length
 if(ideaOpen)redrawBoard();else paintCards()
}
function focusTopic(j){
 let name=desk.themes[j].name
 chosenTheme=chosenTheme===name?'':name;ideaOpen=false;yearCut=0;timeOpen=false
 redrawBoard()
}
function toggleClean(){
 cleanView=!cleanView
 $('board').classList.toggle('clean',cleanView)
 $('cleanBtn').innerHTML=symbol(cleanView?'back':'clean',17)
 $('cleanBtn').title=cleanView?'退出沉浸模式 · Esc':'沉浸模式'
 $('cleanBtn').setAttribute('aria-label',$('cleanBtn').title)
 fit()
}
function toggleClusters(){if(!desk)return;desk.options.cluster=!desk.options.cluster;rememberLayout();redrawBoard()}
function toggleTimeline(){timeOpen=!timeOpen;yearCut=0;chosenTheme='';ideaOpen=false;redrawBoard()}
function timeline(){
 const area=$('timeline')
 $('timeBtn').classList.toggle('on',timeOpen)
 area.hidden=!timeOpen
 if(!timeOpen)return
 if(!yearList.length){area.textContent='暂无可用年份';return}
 const n=yearCut?yearList.indexOf(yearCut):yearList.length
 area.innerHTML=`<span>${yearList[0]}</span><input id="yearRange" aria-label="查看截至所选年份的论文" type="range" min="0" max="${yearList.length}" value="${n}" oninput="changeYear(+this.value)"><b id="yearNow">${yearCut||'全部'}</b><small id="yearCount"></small>`
}
let cutDelay
function changeYear(idx){
 yearCut=yearList[idx]||0;$('yearNow').textContent=yearCut||'全部'
 clearTimeout(cutDelay);cutDelay=setTimeout(()=>{if(timeOpen&&$('board'))renderGraph()},90)
}
function boardKeys(evt){
 if(tab!==0||!$('board')||$('dlg').open||evt.key!=='Escape')return
 if(gradeFocus)focusGrade('')
 else if(cleanView)toggleClean()
 else if(ideaOpen)toggleIdea()
 else if(timeOpen)toggleTimeline()
 else if(chosenTheme){chosenTheme='';redrawBoard()}
}
window.addEventListener('keydown',boardKeys)

function nodeYear(n){
 let k=pubNode(n)||'',aid=n.local?'':k
 return Number(venueData(k)?.year||desk?.books[n.id]?.year||n.why[0]?.year||(/^\d\d\d\d\./.test(aid)?2000+(+aid.slice(0,2)):0))
}
function arrange(){
 const groups=desk?.themes||[]
 themeMap={}
 groups.forEach((a,j)=>a.papers.forEach(id=>themeMap[id]=j))
 let neighbours={}
 for(const {source,target} of data.relations){
  if(nodes[source]?.local)(neighbours[target]??=[]).push(source)
 }
 for(const n of Object.values(nodes)){
  const parents=neighbours[n.id]||[]
  if(themeMap[n.id]==null){
   let counts={}
   for(let id of parents){let t=themeMap[id]??0;counts[t]=(counts[t]||0)+1}
   themeMap[n.id]=+Object.keys(counts).sort((a,b)=>counts[b]-counts[a])[0]||0
  }
  n.degree=parents.length+n.next.length;n.year=nodeYear(n)
 }
 yearList=[...new Set(Object.values(nodes).map(n=>n.year).filter(y=>y>=1900&&y<=new Date().getFullYear()))].sort((a,b)=>a-b)
}
// Rank affects the node's light, not its position, topic hue or hit radius.
const venueLights={
 A:{intensity:1.42,halo:1.85},
 neutral:{intensity:1.03,halo:1.03},
 B:{intensity:.78,halo:.68},
 C:{intensity:.46,halo:.32}
}
const gradeStyles={A:{shape:'star'},B:{shape:'square'},C:{shape:'triangle'},neutral:{shape:'bead'}}
const gradePaths={
 A:'M0 -9 L2.5 -3.4 8.6 -2.8 4 1.3 5.3 7.3 0 4.2 -5.3 7.3 -4 1.3 -8.6 -2.8 -2.5 -3.4 Z',
 B:'M-4.6 -4.6 H4.6 V4.6 H-4.6 Z',
 C:'M0 -6.5 L6 4.5 H-6 Z'
}
let gradeFocus=''
function gradeOf(n){
 const level=venueData(pubNode(n))?.level
 return /^[ABC]$/.test(level)?level:'neutral'
}
function updateGradeKey(){
 const key=$('gradeKey')
 if(!key)return
 const counts={A:0,B:0,C:0,neutral:0}
 for(const n of graphItems){n.grade=gradeOf(n);counts[n.grade]++}
 if(!counts[gradeFocus])gradeFocus=''
 key.innerHTML='CCF'+Object.entries(counts).map(([k,count])=>{
   const label=k==='neutral'?'未评级':k
   const icon=gradePaths[k]?`<svg aria-hidden="true" viewBox="-10 -10 20 20"><path d="${gradePaths[k]}"/></svg>`:'<i aria-hidden="true"></i>'
   return `<button data-grade="${k}" aria-pressed="${gradeFocus===k}" ${count?'':'disabled'} onclick="focusGrade('${k}')">${icon}${label} ${count}</button>`
 }).join('')
}
function focusGrade(k){
 gradeFocus=gradeFocus===k?'':k
 for(const b of document.querySelectorAll('#gradeKey button'))b.setAttribute('aria-pressed',b.dataset.grade===gradeFocus)
 scene?.core.invalidate();sky?.filter()
}
function venueMark(n){
 const k=gradeOf(n),level=k==='neutral'?'':k
 return {
  light:venueLights[k],shape:gradeStyles[k].shape,
  label:(level?'CCF-'+level+' · ':'')+labelFor(n)
 }
}
function refreshVenueLights(){
 updateGradeKey();sky?.filter()
 if(!scene||!$('board'))return
 const m=scene.core.model
 if(!m)return
 let changed=false
 m.base.nodes.forEach(({id},i)=>{
  const p=m.layout.nodes.get(id),n=nodes[id]
  if(!p||!n)return
  const mark=venueMark(n)
  if(p.venueLight===mark.light&&m.specs[i].label===mark.label&&m.base.nodes[i].shape===mark.shape)return
  m.base.nodes[i].shape=mark.shape
  m.specs[i].shape=mark.shape
  p.venueLight=mark.light
  m.specs[i].label=mark.label
  changed=true
 })
 if(changed)scene.core.invalidate()
}
function themeLayout(input,opts){
 const layout=groupedLayout(input,opts)
 for(const [id,p] of layout.nodes){
   if(nodes[id])p.venueLight=venueMark(nodes[id]).light
   if(!nodes[id]?.isolated||nodes[id].highlighted)continue
   const distance=Math.hypot(p.x,p.z)/(layout.radii[p.layer]||1)
   const t=Math.min(1,distance/.94)
   p.restAlpha=1-.79*t*t*(3-2*t)
 }
 return layout
}
function groupedLayout(input,opts){
 let layout=spreadLayout(input,opts)
 const count=desk?.themes.length||0
 if(!desk?.options.cluster||count<2)return layout
 layout.radii.forEach((radius,k)=>{
   const sections=Array.from({length:count},()=>[])
   for(let [id,p] of layout.nodes)if(p.layer===k)sections[themeMap[id]||0]?.push(p)
   sections.forEach((group,j)=>{
     let angle=2*Math.PI*j/count-.32,dist=radius*(count<3?.46:.56),extent=radius*Math.min(.36,1.72/count)
     group.forEach((p,i)=>{
       const a=2.39996*i+angle+k*.65,rad=group.length===1?0:extent*Math.sqrt((i+.32)/group.length)
       p.x=dist*Math.cos(angle)+rad*Math.cos(a);p.z=dist*Math.sin(angle)+rad*Math.sin(a)
     })
   })
 })
 return layout
}
function resumeMotion(s){
 if(!s||scene!==s||boardHover||tipHover)return
 const rig=s.renderer.rig
 rig.idleSince=0
 s.setIdleRotate(true)
}
function freezeGraph(){
 if(!scene)return
 scene.setIdleRotate(false)
 const rig=scene.renderer?.rig,control=rig?.controls
 if(rig?.flying)rig.t=1
 if(control){
   control.autoRotate=false
   if(control._sphericalDelta){control._sphericalDelta.theta=0;control._sphericalDelta.phi=0}
   control._panOffset?.set(0,0,0)
 }
}
function liftHold(){
 clearTimeout(holdRelease)
 boardHover='';tipHover=false
 hint(null)
 sky?.invalidate();resumeMotion(scene)
 if(waitingBoard&&$('board')){const d=waitingBoard;waitingBoard=null;installBoard(d)}
}
function leaveHover(){
 if(sky){liftHold();return}
 clearTimeout(holdRelease)
 if(!tipHover)holdRelease=setTimeout(()=>{if(!tipHover&&boardHover)liftHold()},220)
}
function nodeHover(info){
 if(!info||!nodes[info.id]){if(boardHover)leaveHover();return}
 clearTimeout(holdRelease)
 if(boardHover===info.id)return
 boardHover=info.id
 sky?.invalidate();freezeGraph()
 hint(info)
}
function disposeBoard(){
 boardToken++;homeRequest++;gradeFocus=''
 clearTimeout(holdRelease);clearTimeout(cutDelay);clearTimeout(boardTimer)
 boardHover='';tipHover=false;waitingBoard=null
 sky?.dispose();sky=null
 if(scene){scene.dispose();scene=null}
}
function legendFocus(k){
 if(sky){skyLayer=skyLayer===k?'':k;sky.filter();k=skyLayer}
 else{heroLayer=k;scene?.setHero(k)}
 document.querySelectorAll('.layerChip').forEach(b=>b.classList.toggle('picked',b.dataset.layer===k))
}
function renderGraph(){
 const map=$('map')
 if(!map)return
 clearTimeout(holdRelease);boardHover='';tipHover=false;hint(null)
 if(scene){scene.dispose();scene=null}
 sky?.dispose();sky=null
 const three=!!desk?.options.three
 $('board').classList.toggle('three',three)
 $('rendererBtn').textContent=three?'星图':'三维'
 $('locate').value=skyQuery
 motionButton()
 $('zoomLabel').textContent='100%'
 map.replaceChildren()
 const all=Object.values(nodes)
 const filtered=all.filter(n=>!yearCut||n.year&&n.year<=yearCut)
 const colors={lib:'#70ebcd',rec:'#ffc276',cite:'#90aaff'},names={lib:'馆藏',rec:'推荐',cite:'引文'}
 const keys=['rec','lib','cite'].filter(k=>filtered.some(n=>n.layer===k))
 if(!keys.includes(skyLayer))skyLayer=''
 if(!keys.includes(heroLayer))heroLayer=keys.includes('lib')?'lib':keys[0]
 $('legend').classList.toggle('themed',!!desk?.options.cluster&&desk.themes.length>1)
 $('legend').innerHTML=keys.map(k=>`<button data-layer="${k}" class="layerChip ${(three?heroLayer:skyLayer)===k?'picked':''}" onclick="legendFocus('${k}')"><i class="dot" style="background:${colors[k]}"></i>${names[k]} ${filtered.filter(x=>x.layer===k).length}</button>`).join('')
 graphItems=filtered
 if(filtered.length){
   $('legend').insertAdjacentHTML('beforeend','<div id="gradeKey"></div>')
   updateGradeKey()
 }else $('orbits').getContext('2d').clearRect(0,0,$('orbits').width,$('orbits').height)
 if($('yearCount'))$('yearCount').textContent=filtered.length+' 篇'
 if(!filtered.length){
  $('skyCount').textContent='暂无该年份的论文'
  return
 }
 let allowed=new Set(filtered.map(n=>n.id))
 let links=data.relations.filter(x=>allowed.has(x.source)&&allowed.has(x.target))
 let themeIdx=desk?.themes?.findIndex(t=>t.name===chosenTheme)??-1
 trace=ideaOpen?(desk?.ideas[ideaIndex]?.papers||[]):[]
 const spot=new Set(trace.length?trace:themeIdx<0?[]:filtered.filter(n=>themeMap[n.id]===themeIdx).map(n=>n.id))
 if(themeIdx>=0&&!trace.length)trace=desk.themes[themeIdx].papers
 try{
  if(!three){
   sky=starChart(map,filtered,links,spot)
   return
  }
  const themed=!!desk?.options.cluster&&desk.themes.length>1
  const group=themed?'topic':'kind'
  let grouping=[{id:'kind',groups:keys.map(id=>({id,name:names[id],color:colors[id]}))}]
  if(themed)grouping.push({id:'topic',groups:desk.themes.map((t,j)=>({id:'t'+j,name:t.name,color:palette[j%6]}))})
  const s=scene=new Strata(map,{layout:themeLayout,nodeStyles:gradeStyles,hero:heroLayer,secondaryScale:.95,heroMix:{lib:1,rec:.96,cite:.51},locale:'zh-CN',labels:{mode:'auto',layers:{lib:'always',rec:spot.size?'hover':'auto',cite:'hover'},maxWidth:174},theme:graphTheme()})
  // Count both ends of all visible relations, including citations and similarity.
  const connected=new Set()
  for(const edge of links){
    if(edge.source===edge.target)continue
    connected.add(edge.source);connected.add(edge.target)
  }
  const specs=filtered.map(x=>{
    x.isolated=!connected.has(x.id)
    x.highlighted=spot.has(x.id)
    const importance=x.local?.79+Math.min(.21,x.degree*.024):x.layer==='rec'?.63+Math.min(.29,x.degree*.13):.23+Math.min(.37,.065*x.degree)
    let groups={kind:x.layer}
    if(themed)groups.topic='t'+(themeMap[x.id]||0)
    const label=venueMark(x).label
    return {id:x.id,label,type:x.grade,layer:x.layer,groups,importance:spot.size?(spot.has(x.id)?1:.09):importance}
  })
  s.renderer.bloom.enabled=false
  s.setData({version:2,layers:keys.map(id=>({id,name:names[id],grouping:group})),groupings:grouping,nodes:specs,relations:links})
  s.on('select',ev=>{let id=ev.pointer?.hit||ev.node?.id;if(ev.source==='pointer'&&id)setTimeout(()=>{if(scene===s)access(Object.keys(nodes).indexOf(id))},0)})
  const control=s.renderer.rig.controls
  control.addEventListener('end',()=>requestAnimationFrame(()=>resumeMotion(s)))
  for(const event of ['pointerup','pointercancel','lostpointercapture']){
   s.renderer.gl.domElement.addEventListener(event,()=>requestAnimationFrame(()=>resumeMotion(s)))
  }
  s.on('hover',info=>{if(scene===s)nodeHover(info)})
  if(themed&&themeIdx>=0)s.highlightGroup('topic/t'+themeIdx)
  fit()
  s.ready().then(()=>{if(scene!==s)return
   currentIds=s.core?.model?.base?.nodes?.map(n=>n.id)||specs.map(n=>n.id)
   refreshVenueLights()
   paintOrbit(s,spot)
  })
 }catch(x){map.innerHTML='<div class="mapFallback">'+nodeButtons()+'</div>';msg(x.message)}
}
function paintOrbit(s,spot){
 const canvas=$('orbits'),ctx=canvas.getContext('2d')
 // Ignore dimmed papers when several nodes overlap under the pointer.
 const pick=s.renderer.pick.bind(s.renderer)
 s.renderer.pick=(x,y,looks,touch)=>{
   if(!gradeFocus)return pick(x,y,looks,touch)
   const matches=looks.nodes.map((item,i)=>nodes[currentIds[i]]?.grade===gradeFocus?item:null)
   return pick(x,y,{nodes:matches},touch)
 }
 const render=s.renderer.frame.bind(s.renderer)
 s.renderer.frame=(...args)=>{
  const active=render(...args)
  step(performance.now())
  return active
 }
 function step(ms){
  if(scene!==s||!canvas.isConnected)return
  if(document.hidden)return
  const r=s.renderer,w=canvas.clientWidth,h=canvas.clientHeight,ratio=Math.min(window.devicePixelRatio||1,1.25)
  if(!r?.points||!w||!h)return
  if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){
   canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);ctx.setTransform(ratio,0,0,ratio,0,0)
  }
  ctx.clearRect(0,0,w,h)
  const pts={}
  currentIds.forEach((k,i)=>{const p=r.points[i];if(p?.depth>0)pts[k]=p})
  if(gradeFocus){
    ctx.save();ctx.fillStyle=tones[appearance][1];ctx.globalAlpha=.78;ctx.fillRect(0,0,w,h)
    ctx.globalAlpha=1;ctx.globalCompositeOperation='destination-out'
    for(const id of currentIds){
      const p=pts[id]
      if(!p||!nodes[id]||nodes[id].grade!==gradeFocus)continue
      ctx.beginPath();ctx.arc(p.x,p.y,Math.max(6,p.radius+2),0,Math.PI*2);ctx.fill()
    }
    ctx.restore()
  }else if(spot.size){
    ctx.save();ctx.fillStyle=appearance==='dawn'?'rgba(242,245,250,.64)':'rgba(5,13,26,.56)';ctx.fillRect(0,0,w,h)
    ctx.globalCompositeOperation='destination-out'
    for(let id of spot){let p=pts[id];if(!p)continue
      let g=ctx.createRadialGradient(p.x,p.y,10,p.x,p.y,65)
      g.addColorStop(0,'#000');g.addColorStop(1,'transparent')
      ctx.fillStyle=g;ctx.fillRect(p.x-66,p.y-66,132,132)
    }
    ctx.restore()
  }
  const still=boardHover||s.reducedMotion
  if(!gradeFocus&&trace.length>1&&ideaOpen){
    ctx.save();ctx.lineWidth=2.2;ctx.shadowBlur=12;ctx.shadowColor='#77ffe2';ctx.strokeStyle='#83f6d8'
    for(let i=1;i<trace.length;i++){
     const p=pts[trace[i-1]],q=pts[trace[i]];if(!p||!q)continue
     ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.quadraticCurveTo((p.x+q.x)/2,(p.y+q.y)/2-28,q.x,q.y);ctx.stroke()
    }
    ctx.restore()
  }
  for(let id of currentIds){
    const n=nodes[id],p=pts[id]
    if(!n||!p)continue
    const grade=n.grade
    if(gradeFocus&&grade!==gradeFocus)continue
    const b=desk?.books[id],rad=Math.max(6,Math.min(32,p.radius+4))
    function circle(distance,color,stroke,end=1){
      ctx.beginPath();ctx.strokeStyle=color;ctx.lineWidth=stroke;ctx.arc(p.x,p.y,distance,-Math.PI/2,Math.PI*2*end-Math.PI/2);ctx.stroke()
    }
    ctx.globalAlpha=!gradeFocus&&n.isolated&&boardHover!==id?(s.core.model.layout.nodes.get(id)?.restAlpha??1):1
    if(gradeFocus)continue
    if(n.local&&b?.pages&&(!spot.size||spot.has(id))){
      circle(rad,'#bce8ff66',2.3);circle(rad,'#b8fff0',2.6,percent(b)/100)
    }
    if(!spot.size&&!n.local&&n.why.some(x=>x.live)){
      const wave=still?.36:(ms%2800)/2800
      circle(rad+wave*8,`rgba(255,197,113,${.7*(1-wave)})`,1.3)
    }
    if(spot.has(id)){
      if(n.local)circle(rad+4,palette[themeMap[id]%6]||'#7aefd3',2)
      else if(n.layer==='rec')circle(rad+1,'#d6e9ff99',1)
      if(n.local){
       let index=trace.indexOf(id)
       if(ideaOpen&&index>=0){
        ctx.fillStyle='#8debd7';ctx.beginPath();ctx.arc(p.x+rad+6,p.y-9,10,0,2*Math.PI);ctx.fill()
        ctx.fillStyle='#051422';ctx.textAlign='center';ctx.font='bold 12px Segoe UI';ctx.fillText(index+1,p.x+rad+6,p.y-5)
       }
      }
    }
  }
  ctx.globalAlpha=1
 }
 step(performance.now())
}
function redrawBoard(){
 if(!desk||!$('widgets'))return
 arrange();paintCards();timeline();renderGraph()
}
function installBoard(d){
 if(boardHover){waitingBoard=d;return}
 const old=desk
 desk=d
 for(let [k,v] of Object.entries(d.books))finishedBooks[k]=v.finished
 if(!d.themes.some(x=>x.name===chosenTheme))chosenTheme=''
 if(!d.ideas.length)ideaOpen=false
 if((!sky&&!scene)||!old||old.version!==d.version||old.pending!==d.pending||JSON.stringify(old.themes)!==JSON.stringify(d.themes))redrawBoard()
 else paintCards()
 if(d.pending||d.warming){clearTimeout(boardTimer);boardTimer=setTimeout(getDesk,3200)}
}
async function getDesk(){
 if(tab!==0||!$('board'))return
 const call=++homeRequest
 try{
  await readQueue
  const d=await api.dashboard()
  if(call===homeRequest&&tab===0&&$('board'))installBoard(d)
 }catch(err){if(call===homeRequest)msg(err.message)}
}
function home(){
 if(!data.rows.length){$('content').innerHTML='<div class="center panel"><h2>建立你的论文图谱</h2><button onclick="openMemory(0)">研究记忆</button> <button onclick="add(false)">导入论文</button></div>';return}
 const request=++boardToken
 $('content').innerHTML=`<div id="board" class="${cleanView?'clean':''}"><div id="map"></div><canvas id="orbits"></canvas><div id="skyTop">
 <label class="locator">${symbol('search',16)}<input type="search" id="locate" aria-label="定位论文或研究方向" placeholder="定位论文或研究方向" oninput="findNode(this.value)"><kbd>Ctrl K</kbd></label>
 <div id="skyViews"><button id="motionBtn" onclick="toggleMotion()"></button><button id="rendererBtn" onclick="toggleRenderer()">三维</button><button onclick="nodeList()">${symbol('list',16)}列表</button></div></div>
 <div id="legend"></div><small id="skyCount"></small>
 <div id="skyZoom"><button title="放大" onclick="setZoom(1.15)">${symbol('plus')}</button><button id="zoomLabel" title="恢复初始视图" onclick="setZoom(0)">100%</button><button title="缩小" onclick="setZoom(1/1.15)">${symbol('minus')}</button></div><div id="widgets"></div>
 <div id="timeline" hidden></div><span id="autoState"></span>
 <div id="cmdBar"><button class="camera" onclick="scene?.shot('overview')">全景</button><button class="camera" onclick="scene?.shot('top')">俯视</button>
 <button id="clusterBtn" title="按研究方向聚类" onclick="toggleClusters()">${symbol('group')}聚类</button><button id="timeBtn" title="按发表年份或预印本年份查看" onclick="toggleTimeline()">${symbol('clock')}时间轴</button>
 <i></i><button onclick="openMemory(0)">研究记忆</button><button onclick="openMemory(2)">${symbol('route',16)}研读路线</button><button onclick="openMemory(3)">${symbol('insights',16)}新论文</button><i></i>
 <button id="cleanBtn" onclick="toggleClean()" title="${cleanView?'退出沉浸模式 · Esc':'沉浸模式'}" aria-label="沉浸模式">${symbol(cleanView?'back':'clean',17)}</button></div><div id="hint"></div></div>`
 discoveryLabel()
 const tip=$('hint')
 tip.onpointerenter=()=>{if(boardHover){tipHover=true;clearTimeout(holdRelease);freezeGraph()}}
 tip.onpointerleave=()=>{tipHover=false;leaveHover()}
 $('map').addEventListener('pointermove',()=>{
  if(tipHover){tipHover=false;leaveHover()}
 },true)
 $('map').addEventListener('pointerdown',()=>{if(boardHover&&!sky)liftHold()},true)
 $('board').onpointerleave=()=>{tipHover=false;if(boardHover)leaveHover()}
 if(desk)redrawBoard()
 else setTimeout(()=>{if(request===boardToken&&!scene&&!sky&&$('board')){arrange();renderGraph()}},550)
 getDesk()
}
function fit(){
 if(!scene||!$('board'))return
 const reserved=cleanView?0:$('board').clientWidth-$('widgets').offsetLeft
 const edge=Math.min(72,Math.round(($('board').clientWidth-reserved)*.048))
 scene.setInset({left:edge,right:reserved+edge,top:cleanView?20:56,bottom:cleanView?20:82})
 scene.setSpread(.76)
 scene.shot('overview',{duration:0})
}

