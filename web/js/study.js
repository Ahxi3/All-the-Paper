let guideErrors=new Map()
let studyData={marks:[],guide:null},panel='guide',studioVisible=true,edit=null,chosen=null,grip=null,guideTasks=new Set(),drafts=new Map(),readY={},stepNow=-1,readSerial=0
const vname=v=>({original:'原文',zh:'中文',dual:'双语'}[v]),clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
function initStudy(){
 const id=sel,serial=++readSerial
 studyData={marks:[],guide:null};chosen=null;edit=drafts.get(id+"edit")||drafts.get(id+"qa")||null;panel=edit?edit.kind:'guide';stepNow=-1
 $('studio').hidden=!studioVisible
 $('pages').addEventListener('pointerdown',beginBox)
 $('pages').addEventListener('pointermove',moveBox)
 $('pages').addEventListener('pointerup',endBox)
 $('pages').addEventListener('pointercancel',clearBox)
 $('studyBody').innerHTML='<small>读取导读与批注…</small>'
 api.study(id).then(s=>{if(id===sel&&tab===2&&serial===readSerial){studyData=s;paintMarks();showStudy();trackStage(true);if(!studyData.guide)generateGuide()}})
}
function pointAt(){
 let area=$('pages'),p=positions[sel]||0,row=area?.children[p]
 if(!row)return [p,readY[sel]??0]
 let b=row.getBoundingClientRect()
 return [p,clamp((area.getBoundingClientRect().top+area.clientHeight*.32-b.top)/b.height,0,1)]
}
function seek(page,y,x=null){
 const area=$('pages'),row=area?.children[clamp(page,0,area.children.length-1)];if(!row)return
 const a=area.getBoundingClientRect(),r=row.getBoundingClientRect()
 area.scrollTop+=r.top-a.top+y*r.height-area.clientHeight*.32
 if(x!==null&&area.scrollWidth>area.clientWidth)area.scrollLeft+=r.left-a.left+x*r.width-area.clientWidth/2
 area.onscroll()
}
function showPane(which){
 if(!$('studio'))return
 const resize=$('studio').hidden
 if(which==='edit'||which==='qa'){edit=drafts.get(sel+which)||null;panel=which}
 else if(which)panel=which
 studioVisible=true;$('studio').hidden=false
 if(resize)draw();else paintMarks()
 showStudy()
}
function hidePane(){studioVisible=false;$('studio').hidden=true;draw()}
function showStudy(){
 if(!$('studyBody'))return
 $('markCount').textContent=studyData.marks.length
 for(let b of document.querySelectorAll('[data-panel]'))b.classList.toggle('on',b.dataset.panel===(panel==='edit'?'notes':panel))
 let body=$('studyBody');body.scrollTop=0
 if(panel==='guide')guidePanel()
 else if(panel==='notes')listNotes()
 else if(edit)editor()
 else body.innerHTML='<h3>框选问 AI</h3><p>在论文上拖出一个框，选择「问 AI」。也可直接点击公式或图片，解释该点附近的内容。</p>'
}
function guidePanel(){
 let g=studyData.guide,busy=guideTasks.has(sel)
 let action=busy?'<div class="row"><span class="spinning"></span><small>正在整理全文，可继续阅读</small></div>':guideErrors.has(sel)?`<p role="alert">${e(guideErrors.get(sel))}</p><button onclick="generateGuide()">重试</button>`:''
 $('studyBody').innerHTML=g?`<div class="overview"><div class="studyTitle">核心思路</div><p>${e(g.summary)}</p><details><summary>主要证据与局限</summary><p>${e(g.finding)}</p><p>${e(g.limit)}</p></details></div><div class="row"><h3>阅读流程</h3><small id="stepCounter" class="push"></small></div><div id="flow">${g.steps.map((s,j)=>`<div class="flowStep" id="flow${j}"><span class="number">${j+1}</span><button onclick="followStep(${j})"><div class="row"><strong class="grow">${e(s.title)}</strong><small>第 ${s.page} 页</small></div><div class="detail"><p>${e(s.detail)}</p><small>${e(s.focus)}</small></div></button></div>`).join('')}</div>${action}<p><small>按原文页序定位 · AI 导读仅供参考</small></p>`:`<div class="overview"><div class="studyTitle">阅读导引</div><h3 style="margin-top:10px">${e(cur().title)}</h3><p>提炼核心问题、方法和实验依据，按阅读位置高亮对应阶段。</p></div>${action}<p><small>将论文文本发送至当前模型，生成后保存在本机。长文会按页摘取。</small></p>`
 trackStage(true)
}
async function generateGuide(){
 let id=sel
 if(guideTasks.has(id))return
 if(studyData.guide)return
 guideErrors.delete(id);guideTasks.add(id);if(panel==='guide')guidePanel()
 try{
  let g=await api.make_guide(id)
  if(sel===id&&tab===2)studyData.guide=g
  if(sel===id&&tab===2){trackStage(true);if(panel!=='guide')msg('论文导读已生成')}
 }catch(err){
  guideErrors.set(id,String(err.message||err).slice(0,150))
 }finally{guideTasks.delete(id);if(sel===id&&tab===2&&panel==='guide')guidePanel()}
}
function trackStage(force=false){
 let g=studyData.guide
 if(!g||!$('pages'))return
 let [p,y]=pointAt(),i=0
 for(let j=1;j<g.steps.length;j++){let s=g.steps[j];if(p+1>s.page||p+1===s.page&&100*y+.3>=s.y)i=j}
 if(!force&&stepNow===i)return
 stepNow=i
 $('stageName').textContent=(i+1)+' / '+g.steps.length+'　'+g.steps[i].title
 if(!$('flow'))return
 $('stepCounter').textContent=(i+1)+' / '+g.steps.length
 for(let el of document.querySelectorAll('.flowStep'))el.classList.toggle('activeStep',el.id==='flow'+i)
 let item=$('flow'+i),b=$('studyBody')
 if(item&&studioVisible){
 let r=item.getBoundingClientRect(),a=b.getBoundingClientRect()
 if(i===0)b.scrollTop=0
 else if(r.top<a.top||r.bottom>a.bottom)b.scrollTop+=r.top-a.top-b.clientHeight*.25
 }
}
function followStep(j){let s=studyData.guide.steps[j];seek(s.page-1,s.y/100)}
function clearBox(){
 grip=null;$('contextMenu')?.remove();document.querySelectorAll('.areaBox').forEach(n=>n.remove())
}
function coords(ev,row){let b=row.getBoundingClientRect();return [clamp((ev.clientX-b.left)/b.width,0,1),clamp((ev.clientY-b.top)/b.height,0,1)]}
function place(el,[x,y,w,h]){Object.assign(el.style,{left:x*100+'%',top:y*100+'%',width:w*100+'%',height:h*100+'%'})}
function beginBox(ev){
 if(ev.button!==0||ev.target.closest('.pin'))return
 clearBox()
 let row=ev.target.closest('.sheet');if(!row)return
 if(ev.pointerType==='touch')return
 ev.preventDefault()
 let box=document.createElement('div');box.className='areaBox';row.append(box)
 let [x,y]=coords(ev,row)
 grip={row,x,y,box,pointer:ev.pointerId}
 if(row.hasPointerCapture(ev.pointerId)||ev.isTrusted)row.setPointerCapture(ev.pointerId)
 moveBox(ev)
}
function moveBox(ev){
 if(!grip||ev.pointerId!==grip.pointer)return
 let {row,x,y,box}=grip,[u,v]=coords(ev,row)
 grip.rect=[Math.min(x,u),Math.min(y,v),Math.abs(x-u),Math.abs(y-v)]
 place(box,grip.rect)
}
function endBox(ev){
 if(!grip||ev.pointerId!==grip.pointer)return
 moveBox(ev)
 let {row,x,y,box,rect}=grip;grip=null
 if(rect[2]*row.clientWidth<5||rect[3]*row.clientHeight<5){rect=[x,y,0,0];box.style.cssText='left:'+100*x+'%;top:'+100*y+'%;width:11px;height:11px;border-radius:50%;transform:translate(-50%,-50%)'}
 let menu=document.createElement('div');menu.id='contextMenu'
 menu.innerHTML='<button class="prime">✧ 问 AI</button><button>＋ 写笔记</button><button title="取消">×</button>'
 $('content').append(menu)
 menu.style.left=clamp(ev.clientX-40,6,innerWidth-menu.offsetWidth-8)+'px'
 menu.style.top=(ev.clientY+68>innerHeight?ev.clientY-56:ev.clientY+9)+'px'
 let loc={version,page:+row.dataset.i,rect}
 menu.children[0].onclick=()=>newEdit('qa',loc)
 menu.children[1].onclick=()=>newEdit('edit',loc)
 menu.children[2].onclick=clearBox
}
document.addEventListener('keydown',ev=>{if(ev.key==='Escape')clearBox()
 if(tab===2&&panel==='edit'&&ev.ctrlKey&&ev.key.toLowerCase()==='s'&&$('textMark')){ev.preventDefault();commitMark()}})
document.addEventListener('pointerdown',ev=>{if($('contextMenu')&&!ev.target.closest('#contextMenu'))clearBox()})
function paintMarks(){
 if(!$('pages'))return
 document.querySelectorAll('#pages .zone,#pages .pin').forEach(x=>x.remove())
 let list=studyData.marks.map((m,j)=>({...m,num:j+1}))
 if(edit&&!edit.mid&&panel===edit.kind)list.push({...edit,num:'+',mid:'draft'})
 let used={}
 for(let m of list){
  if(m.version!==version)continue
  let page=$('pages').children[m.page];if(!page)continue
  let [x,y,w,h]=m.rect,cls=(m.question?' ai':'')+(chosen===m.mid||m.mid==='draft'?' focused':'')
  if(w&&h){let zone=document.createElement('div');zone.className='zone'+cls;place(zone,m.rect);page.append(zone)}
  let pin=document.createElement('button');pin.className='pin'+cls;pin.textContent=m.num
  pin.title=(m.content||m.question||'正在编辑').slice(0,160)
  let px=clamp(x+w,.018,.982),py=clamp(y,.016,.984)
  let prev=used[m.page]??=[]
  for(let k=0;k<prev.length+1&&prev.some(([u,v])=>Math.abs(px-u)*page.clientWidth<24&&Math.abs(py-v)*page.clientHeight<24);k++)py=(py+26/page.clientHeight)>.99?.02:py+26/page.clientHeight
  prev.push([px,py])
  pin.style.left=px*100+'%';pin.style.top=py*100+'%'
  pin.onclick=()=>{if(m.mid==='draft')return showPane(edit.kind);chosen=m.mid;showPane('notes');paintMarks();focusNote()}
  page.append(pin)
 }
}
function focusNote(){let el=$('mark'+chosen);if(el)el.scrollIntoView({block:'nearest'})}
function listNotes(){
 let a=studyData.marks
 $('studyBody').innerHTML=`<div class="row"><button class="prime" onclick="quickNote()">＋ 此处笔记</button><button class="link push" onclick="note()">整篇笔记</button></div>${drafts.has(sel+'edit')?`<p><button class="link" onclick="showPane('edit')">返回笔记草稿 →</button></p>`:''}${drafts.has(sel+'qa')?`<p><button class="link" onclick="showPane('qa')">${drafts.get(sel+'qa').busy?'AI 正在解释…':'查看提问 →'}</button></p>`:''}${cur().notes?'<div class="noteTile"><small>整篇笔记</small><p>'+e(cur().notes)+'</p></div>':''}${a.map((m,j)=>`<div class="noteTile ${chosen==m.mid?'chosen':''}" id="mark${m.mid}"><button class="link tagNote" onclick="locateMark(${j})">#${j+1}　${vname(m.version)} · 第 ${m.page+1} 页 ↗</button>${m.quote?'<div class="snippet">'+e(m.quote)+'</div>':''}${m.question?'<strong>'+e(m.question)+'</strong>':''}<p>${e(m.content)}</p><div class="row"><button class="link" onclick="editMark(${j})">编辑</button><button class="link push danger" onclick="erase(${j})">删除</button></div></div>`).join('')||'<p>单击页面任意位置，或框选一段内容，即可添加笔记。</p>'}`
}
async function locateMark(j){
 let m=studyData.marks[j];chosen=m.mid
 if(m.version!==version){version=m.version;lastVersions[sel]=version;$('ver').value=version;await draw()}
 if(!$('pages'))return
 seek(m.page,m.rect[1],m.rect[0]+m.rect[2]/2);paintMarks()
 document.querySelectorAll('.noteTile').forEach(n=>n.classList.toggle('chosen',n.id==='mark'+chosen))
}
async function editMark(j){let m=studyData.marks[j];await locateMark(j);newEdit('edit',m)}
async function erase(j){
 let m=studyData.marks[j],id=sel
 if(!confirm('删除这条笔记及其页面标记？'))return
 await api.erase_mark(id,m.mid)
 if(id!==sel||tab!==2)return
 if(drafts.get(id+'edit')?.mid===m.mid){if(edit?.mid===m.mid)edit=null;drafts.delete(id+'edit')}
 studyData.marks=studyData.marks.filter(x=>x.mid!==m.mid);chosen=null;showStudy();paintMarks()
}
function quickNote(){let [p,y]=pointAt();newEdit('edit',{page:p,rect:[.96,y,0,0],version})}
function newEdit(kind,loc){
 let previous=drafts.get(sel+kind)
 if(previous?.busy||previous?.saving)return msg('正在处理上一条请求，请稍后再试。')
 if(previous&&(previous.content||previous.question)&&!confirm('当前草稿尚未保存，放弃并新建？'))return
 clearBox();chosen=loc.mid||null
 edit={paper:sel,kind,content:'',question:'',...loc};drafts.set(sel+kind,edit)
 showPane(kind);paintMarks();$('textMark')?.focus()
}
function editor(){
 let m=edit,isQA=m.kind==='qa'
 $('studyBody').innerHTML=`<div class="row"><h3>${isQA?'选区解释':m.mid?'编辑笔记':'新建笔记'}</h3><button class="link push" onclick="previewMark()">${vname(m.version)} · 第 ${m.page+1} 页 ↗</button></div><br><div id="preview"></div>${m.question&&!isQA?'<p>'+e(m.question)+'</p>':''}<textarea id="textMark" rows="${isQA?3:8}" placeholder="${isQA?'想问什么？留空则简短解释选区。':'在此记录思路…'}" ${m.busy?'disabled':''}>${e(isQA?m.question:m.content)}</textarea>
 ${isQA?`<button class="prime full" onclick="explain()" ${m.busy?'disabled':''}>${m.busy?'<span id="qaTimer">正在解析选区…</span>':m.content?'重新解释':'✧ 简短解释'}</button>${m.error?`<p role="alert" style="color:#ffb39a">${e(m.error)}</p>`:''}${m.content&&!m.busy?`<div class="answer"><span class="studyTitle">AI 解释</span><p>${e(m.content)}</p><button class="prime" onclick="commitMark()">存为笔记</button> <button class="link" onclick="editAnswer()">编辑</button></div>`:''}<p><small>发送选区截图、附近文字与摘要至当前模型。</small></p>`:'<button class="prime" onclick="commitMark()">保存笔记</button>'}
 <button class="link" onclick="cancelEdit()">${m.busy?'后台等待':'取消'}</button>`
 $('textMark').oninput=ev=>{m[isQA?'question':'content']=ev.target.value}
 if(isQA&&!m.busy)$('textMark').onkeydown=ev=>{if(ev.key==='Enter'&&!ev.shiftKey){ev.preventDefault();explain()}}
 let im=$('pages').children[m.page]?.querySelector('img')
 if(m.version===version&&im?.naturalWidth&&m.rect[2]){
 let [x,y,w,h]=m.rect,c=document.createElement('canvas');c.className='preview'
 c.width=Math.max(1,w*im.naturalWidth);c.height=Math.max(1,h*im.naturalHeight)
 c.getContext('2d').drawImage(im,x*im.naturalWidth,y*im.naturalHeight,c.width,c.height,0,0,c.width,c.height)
 $('preview').append(c)
 }
}
async function previewMark(){let m=edit;if(m.version!==version){version=m.version;lastVersions[sel]=version;$('ver').value=version;await draw()}seek(m.page,m.rect[1],m.rect[0]+m.rect[2]/2)}
function cancelEdit(){if(!edit.busy){drafts.delete(sel+edit.kind);edit=null}showPane('notes');paintMarks()}
function editAnswer(){
 if(drafts.has(sel+'edit')&&!confirm('替换尚未保存的笔记草稿？'))return
 drafts.delete(sel+'qa');edit.kind='edit';edit.question=edit.asked;drafts.set(sel+'edit',edit);showPane('edit')
}
async function explain(){
 let m=edit
 if(!m||m.busy)return
 m.busy=true;m.error='';m.started=Date.now();let q=m.question.trim()||'请简短解释这部分内容。';editor()
 try{let r=await api.explain_region(m.paper,m.version,m.page,m.rect,q);m.content=r.answer;m.quote=r.quote;m.asked=q
 if(edit!==m||panel!=='qa'||tab!==2||!studioVisible)msg('AI 解释已生成，可在问 AI 中查看')}
 catch(err){m.error=String(err.message||err).slice(0,170);msg(m.error)}
 finally{m.busy=false;if(edit===m&&panel==='qa'&&tab===2)editor()}
}
async function commitMark(){
 let m=edit
 if(!m?.content.trim())return msg('请先填写笔记')
 if(m.saving)return
 m.saving=true
 try{
 let mid=await api.put_mark(m.paper,m.version,m.page,m.rect,m.content,m.asked||m.question,m.mid||null)
 let s=await api.study(m.paper)
 drafts.delete(m.paper+m.kind)
 if(tab===2&&m.paper===sel){studyData=s;chosen=mid;if(edit===m){edit=null;showPane('notes');focusNote()}paintMarks()}
 msg('笔记已保存')
 }finally{m.saving=false}
}

setInterval(()=>{
 let badge=$('qaTimer')
 if(badge&&edit?.busy)badge.textContent='正在解析选区 · '+Math.floor((Date.now()-edit.started)/1000)+' 秒'
},500)
