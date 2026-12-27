// Screen-space chart. Keep node identities across discoveries and layout changes.
let sky=null, skyQuery='', skyLayer='', previousSky=new Map()
const skyColors=['#3975f5','#9161ed','#0cae97','#e96389','#ea9222','#289dc4']
const skyPatterns={
 1:[[0,0]],2:[[-.49,-.12],[.49,.12]],3:[[0,-.48],[-.5,.39],[.5,.39]],
 4:[[-.49,-.46],[.49,-.46],[-.49,.46],[.49,.46]],
 5:[[0,0],[-.57,-.54],[.57,-.54],[-.57,.54],[.57,.54]],
 6:[[-.61,-.46],[0,-.46],[.61,-.46],[-.61,.46],[0,.46],[.61,.46]]
}
function skyLayout(groups){
 const pattern=skyPatterns[groups.length]
 const largest=Math.max(1,...groups.map(g=>g.length))
 // Area tracks paper count, with some space left for very small groups.
 const weights=groups.map(g=>Math.sqrt(.07+.93*g.length/largest))
 let scale=.87
 for(let i=0;i<groups.length;i++){
  const [x,y]=pattern[i]
  for(let j=0;j<i;j++){
   const [u,v]=pattern[j]
   scale=Math.min(scale,.95*Math.hypot(x-u,y-v)/(weights[i]+weights[j]))
  }
 }
 // Recenter the occupied bounds so a large off-center theme can use more room.
 const radii=weights.map(w=>scale*w)
 const bounds=[0,1].map(axis=>{
  const lo=Math.min(...pattern.map((c,i)=>c[axis]-radii[i]))
  const hi=Math.max(...pattern.map((c,i)=>c[axis]+radii[i]))
  return {center:(lo+hi)/2,span:hi-lo}
 })
 const fit=Math.min(1,1.84/Math.max(bounds[0].span,bounds[1].span))
 return pattern.map(([x,y],i)=>({
  x:(x-bounds[0].center)*fit,y:(y-bounds[1].center)*fit,radius:radii[i]*fit
 }))
}
const motionMedia=matchMedia('(prefers-reduced-motion: reduce)')
function skyMotion(){return desk?.options.motion!==false&&!motionMedia.matches}
function motionButton(){
 const b=$('motionBtn')
 if(!b)return
 b.title=motionMedia.matches?'已跟随系统减少动态效果':skyMotion()?'暂停动效':'开启动效'
 b.disabled=motionMedia.matches
 b.setAttribute('aria-label',b.title)
 b.setAttribute('aria-pressed',String(skyMotion()))
 b.innerHTML=symbol(skyMotion()?'pause':'play')
}
function toggleMotion(){
 if(!desk)return
 desk.options.motion=!skyMotion()
 rememberLayout();motionButton();sky?.invalidate()
}
function toggleRenderer(){
 if(!desk)return
 desk.options.three=!desk.options.three
 skyQuery=skyLayer='';$('locate').value=''
 rememberLayout();renderGraph()
}
motionMedia.addEventListener('change',()=>{motionButton();sky?.invalidate()})
function setZoom(v){sky?.zoom(v)}
function findNode(value){
 skyQuery=value.trim().toLowerCase()
 sky?.filter()
}
window.addEventListener('keydown',ev=>{
 if(tab!==0||!sky||$('dlg').open)return
 if(ev.key==='Escape'&&skyQuery){$('locate').value='';findNode('')}
 if((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==='k'){
  ev.preventDefault();$('locate').select()
 }
})
function starChart(map,items,links,spot){
 const canvas=document.createElement('canvas')
 canvas.setAttribute('aria-label','论文关系图，拖动平移，滚轮缩放')
 map.replaceChildren(canvas)
 const ctx=canvas.getContext('2d')
 const points=new Map(), groups=[], edges=[], abort=new AbortController()
 const all=Object.keys(nodes),index=new Map(all.map((id,i)=>[id,i]))
 const clustered=!timeOpen&&desk?.options.cluster&&desk.themes.length>1
 const count=clustered?desk.themes.length:1
 const years=[...new Set(items.map(n=>n.year||0))].sort((a,b)=>(a||Infinity)-(b||Infinity))
 const light=appearance==='dawn',colors=light?skyColors:palette
 let zoom=1,dx=0,dy=0,drag=null,frame=0,previous=0,age=0,orbit=0
 let dirty=true,width=0,height=0,ratio=1,shown=0,showEdges=0
 const duration=850,initial=!previousSky.size,hoverScale=1.35
 for(let j=0;j<count;j++)groups.push([])
 for(const n of items){
  const j=themeMap[n.id]||0
  const p={n,id:n.id,g:j,color:colors[j%6],near:new Set(),from:previousSky.get(n.id),
   search:(n.title+' '+(desk?.themes[j]?.name||'')+' '+n.why.map(x=>x.tag).join(' ')).toLowerCase()}
  points.set(n.id,p);groups[clustered?j:0].push(p)
 }
 for(const link of links){
  const a=points.get(link.source),b=points.get(link.target)
  if(!a||!b||a===b)continue
  a.near.add(b);b.near.add(a)
  edges.push({a,b,bend:((edges.length*7)%11-5)*.025,rec:link.type==='推荐'})
 }
 const priority=p=>(p.n.local?10000:p.n.layer==='rec'?1000:0)+p.near.size
 const order=[...points.values()].sort((a,b)=>priority(b)-priority(a))
 const byYear=new Map()
 const layout=skyLayout(groups)
 groups.forEach((group,j)=>{
  group.sort((a,b)=>priority(b)-priority(a))
  const center=layout[j]
  group.forEach((p,i)=>{
   const a=i*2.399963+j*1.62
   const distance=i ? .28+.72*Math.sqrt(i/group.length) : 0
   const r=center.radius*distance
   p.center=center
   p.root=!timeOpen&&i===0
   p.phase=a+j;p.u=center.x+r*Math.cos(a);p.v=center.y+r*Math.sin(a)
   if(timeOpen){
    const y=p.n.year||0,col=years.indexOf(y),row=byYear.get(y)||0
    byYear.set(y,row+1)
    p.u=yearX(col)+.88/years.length*Math.sin(row*2.4)
    p.v=1.64*((row*.618034+.5)%1)-.82
   }
   p.faint=!p.near.size?Math.max(.22,1-.82*(p.u*p.u+p.v*p.v)):1
   if(timeOpen)p.base=p.n.local?8:p.n.layer==='rec'?6:3+Math.min(3,p.near.size*.6)
   else p.base=p.root?Math.min(14,9+Math.sqrt(group.length)):9-6.6*distance**1.4
   p.title=p.root&&clustered?desk.themes[j].name:p.n.title.split(':')[0]
   p.badge=desk?.books[p.id]
   if(!p.from){
    const angle=p.u||p.v?Math.atan2(p.v,p.u):p.phase
    p.start=initial?{u:p.u*1.14,v:p.v*1.14}:{u:1.18*Math.cos(angle),v:1.18*Math.sin(angle)}
   }
  })
 })
 const labelOrder=[...order].sort((a,b)=>Number(b.root)-Number(a.root))
 function yearX(i){return ((i+.5)/years.length-.5)*1.92}
 function filter(){
  shown=showEdges=0
  for(const p of order){
   p.match=(!gradeFocus||p.n.grade===gradeFocus)&&(!skyLayer||p.n.layer===skyLayer)&&(!skyQuery||p.search.includes(skyQuery))&&(!spot.size||spot.has(p.id))
   if(p.match)shown++
  }
  for(const edge of edges)if(edge.a.match&&edge.b.match)showEdges++
  $('skyCount').textContent=shown+' 篇论文  ·  '+showEdges+' 条关联'
  if(boardHover&&!points.get(boardHover)?.match)liftHold()
  invalidate()
 }
 function fitChart(){
  width=canvas.clientWidth;height=canvas.clientHeight
  ratio=Math.min(devicePixelRatio||1,items.length>700?1.25:2)
  canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio)
  ctx.setTransform(ratio,0,0,ratio,0,0);invalidate()
 }
 function on(el,name,fn){el.addEventListener(name,fn,{signal:abort.signal})}
 function schedule(){if(!frame&&!document.hidden&&!abort.signal.aborted)frame=requestAnimationFrame(tick)}
 function invalidate(){dirty=true;schedule()}
 function tick(now){
  frame=0
  if(document.hidden||!canvas.isConnected)return
  const moving=skyMotion()&&!$('dlg').open
  const resting=!!(boardHover||tipHover||drag)
  const elapsed=previous?now-previous:0
  if(!dirty&&elapsed<(items.length>700?48:31)){schedule();return}
  const dt=Math.min(65,elapsed);previous=now;dirty=false
  if(moving&&!resting)orbit+=dt
  if(!skyMotion())age=duration
  else if(!resting&&moving)age+=dt
  draw(moving?now:0)
  if(moving&&(!resting||points.get(boardHover)?.near.size))schedule()
 }
 function zoomTo(z,x=width/2,y=height/2){
  const v=Math.min(2.8,Math.max(.55,z))
  dx=x-width/2+(dx-x+width/2)*v/zoom
  dy=y-height/2+(dy-y+height/2)*v/zoom
  zoom=v;$('zoomLabel').textContent=Math.round(zoom*100)+'%';invalidate()
 }
 function canvasPoint(e){
  // Use the same viewport units on scaled WebViews, including fractional zoom.
  const rect=canvas.getBoundingClientRect()
  return [(e.clientX-rect.left)*canvas.width/(rect.width*ratio),
          (e.clientY-rect.top)*canvas.height/(rect.height*ratio)]
 }
 function hit(e){
  const [x,y]=canvasPoint(e)
  // Test in front-to-back paint order. Canvas hit coordinates are device pixels.
  for(const p of order){
   if(!p.match||!p.radius||p.alpha<.15)continue
   if(Math.abs(p.x-x)>1.5*p.radius||Math.abs(p.y-y)>1.5*p.radius)continue
   glyphPath(p)
   if(ctx.isPointInPath(x*ratio,y*ratio))return p
  }
  return null
 }
 on(canvas,'wheel',ev=>{
  ev.preventDefault();if(boardHover)liftHold()
  zoomTo(zoom*(ev.deltaY<0?1.1:1/1.1),...canvasPoint(ev))
 })
 on(canvas,'pointerdown',ev=>{
  if(ev.button!==0)return
  drag={x:ev.clientX,y:ev.clientY,dx,dy,p:hit(ev)}
  canvas.setPointerCapture(ev.pointerId);invalidate()
 })
 on(canvas,'pointermove',ev=>{
  if(drag){
   if(boardHover&&Math.hypot(ev.clientX-drag.x,ev.clientY-drag.y)>5)liftHold()
   dx=drag.dx+ev.clientX-drag.x;dy=drag.dy+ev.clientY-drag.y;invalidate();return
  }
  const p=hit(ev)
  canvas.style.cursor=p?'pointer':'grab'
  const gap=p ? Math.ceil(p.base*Math.sqrt(zoom)*hoverScale*1.5)+8 : 0
  nodeHover(p?{id:p.id,pointer:{x:p.x,y:p.y,gap}}:null)
 })
 on(canvas,'pointerleave',()=>{if(boardHover)leaveHover()})
 on(canvas,'pointerup',ev=>{
  const start=drag;drag=null;invalidate()
  if(start?.p&&Math.hypot(ev.clientX-start.x,ev.clientY-start.y)<5)access(index.get(start.p.id))
 })
 on(canvas,'lostpointercapture',()=>{drag=null;invalidate()})
 on(document,'visibilitychange',()=>{previous=0;invalidate()})
 const modalObserver=new MutationObserver(invalidate)
 modalObserver.observe($('dlg'),{attributes:true,attributeFilter:['open']})
 const resize=new ResizeObserver(fitChart)
 resize.observe(canvas)
 function dispose(){
  previousSky=new Map(order.map(p=>[p.id,{u:p.posX??p.u,v:p.posY??p.v}]))
  abort.abort();cancelAnimationFrame(frame);resize.disconnect();modalObserver.disconnect()
 }
 function meteor(){
  const t=(orbit+4600)%6400/1450
  if(t>1||!skyMotion())return
  const cycle=Math.floor((orbit+4600)/6400)
  const x=(.47+.44*((cycle*.61+.67)%1)-t*.29)*width
  const y=(.05+.42*((cycle*.39+.12)%1)+.26*t)*height
  const tint=light?'80,135,247':'175,208,255'
  const g=ctx.createLinearGradient(x,y,x+104,y-50)
  g.addColorStop(0,'rgba('+tint+',.8)');g.addColorStop(1,'rgba('+tint+',0)')
  ctx.globalAlpha=.65*Math.sin(Math.PI*t)
  ctx.lineWidth=1.4;ctx.strokeStyle=g;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+104,y-50);ctx.stroke()
  ctx.fillStyle=light?'#70a6ff':'#dbf2ff';ctx.beginPath();ctx.arc(x,y,2,0,2*Math.PI);ctx.fill()
 }
 function glyphPath(p){
  const x=p.x,y=p.y,r=p.radius
  ctx.beginPath()
  switch(p.n.grade){
   case 'A':
    for(let i=0;i<10;i++){
     const a=i*Math.PI/5-Math.PI/2,v=r*(i%2?.63:1.49)
     ctx.lineTo(x+Math.cos(a)*v,y+Math.sin(a)*v)
    }
    break
   case 'B':ctx.rect(x-r,y-r,2*r,2*r);break
   case 'C':ctx.moveTo(x,y-r*1.3);ctx.lineTo(x+r*1.22,y+r);ctx.lineTo(x-r*1.22,y+r);break
   default:ctx.arc(x,y,r,0,Math.PI*2)
  }
 }
 function draw(now){
  const hover=points.get(boardHover),ox=width/2+dx,oy=height/2+dy+5
  const sx=(width-62)*.5*zoom,sy=(height-(timeOpen?280:212))*.5*zoom
  const a=timeOpen?0:orbit*.000065,cos=Math.cos(a),sin=Math.sin(a)
  const angle=Math.sin(a)*.16,tiltX=Math.cos(angle),tiltY=Math.sin(angle)
  const f=1-(1-Math.min(1,age/duration))**3
  ctx.clearRect(0,0,width,height)
  ctx.textBaseline='alphabetic'
  meteor()
  for(const p of order){
   const center=p.center
   const x=p.u-center.x,y=p.v-center.y
   const u=center.x*tiltX-center.y*tiltY+x*cos-y*sin
   const v=center.x*tiltY+center.y*tiltX+x*sin+y*cos
   const start=p.from||p.start
   p.posX=start.u*(1-f)+u*f;p.posY=start.v*(1-f)+v*f
   const drift=timeOpen?0:Math.min(1,orbit/600)*3
   p.x=ox+sx*p.posX+drift*Math.sin(orbit*.00078+p.phase)
   p.y=oy+sy*p.posY+drift*Math.cos(orbit*.00062+p.phase)
   p.radius=p.base*Math.sqrt(zoom)*(hover===p?hoverScale:1)
   p.alpha=(p.from?1:Math.min(1,f*1.4))*(p.match?hover&&p!==hover&&!hover.near.has(p)?.27:p===hover?1:p.faint:.085)
   if(p.root){
    const r=Math.max(42,Math.min(sx,sy)*center.radius*1.4)
    const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,r)
    g.addColorStop(0,p.color+(light?'24':'30'));g.addColorStop(1,p.color+'00')
    ctx.globalAlpha=spot.size&&!p.match?.12:.95
    ctx.fillStyle=g;ctx.fillRect(p.x-r,p.y-r,2*r,2*r)
   }
  }
  if(timeOpen){
   ctx.font='600 14px Segoe UI, Microsoft YaHei UI';ctx.textAlign='center'
   ctx.fillStyle=light?'#506687':'#bbceed';ctx.globalAlpha=1
   const step=Math.max(1,Math.ceil(58*years.length/(sx*1.92)))
   years.forEach((y,i)=>{if(!(i%step))ctx.fillText(y||'未知',ox+yearX(i)*sx,119)})
  }
  let pulse=0
  for(const {a,b,bend,rec} of edges){
   const hot=hover&&(hover===a||hover===b)
   const mx=(a.x+b.x)/2+(b.y-a.y)*bend,my=(a.y+b.y)/2-(b.x-a.x)*bend
   ctx.globalAlpha=hot?.87:Math.min(a.alpha,b.alpha)*(rec?.46:.3)
   ctx.strokeStyle=(hot?hover:a).color;ctx.lineWidth=hot?1.8:rec?1.15:.86
   ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.quadraticCurveTo(mx,my,b.x,b.y);ctx.stroke()
   if(hot&&now&&pulse<16){
    const t=(now/1750+pulse++*.17)%1,u=hover===a?t:1-t,v=1-u
    const x=v*v*a.x+2*u*v*mx+u*u*b.x,y=v*v*a.y+2*u*v*my+u*u*b.y
    ctx.fillStyle=hover.color;ctx.beginPath();ctx.arc(x,y,3.2,0,2*Math.PI);ctx.fill()
    ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,y,1.7,0,2*Math.PI);ctx.fill()
   }
  }
  if(ideaOpen&&trace.length>1){
   ctx.strokeStyle=light?'#335adb':'#83f6d8';ctx.lineWidth=2;ctx.globalAlpha=.85;ctx.beginPath()
   for(const id of trace){const p=points.get(id);if(p)ctx.lineTo(p.x,p.y)}
   ctx.stroke()
  }
  for(let i=order.length-1;i>=0;i--){
   const p=order[i]
   ctx.globalAlpha=p.alpha*({A:1,neutral:.93,B:.85,C:.74}[p.n.grade]||1)
   ctx.fillStyle=p.color;glyphPath(p);ctx.fill()
   if(p.badge?.pages){
    ctx.strokeStyle=p.color;ctx.lineWidth=2;ctx.beginPath()
    ctx.arc(p.x,p.y,p.radius*1.55+4,-Math.PI/2,Math.PI*(percent(p.badge)/50-.5));ctx.stroke()
   }
   if(ideaOpen&&spot.has(p.id)){
    ctx.font='bold 14px Segoe UI';ctx.fillStyle=light?'#21395c':'#ffffff'
    ctx.fillText(trace.indexOf(p.id)+1,p.x+18,p.y-12)
   }
  }
  const boxes=order.filter(p=>p.root&&p.match).map(p=>({x:p.x,y:p.y,w:p.radius*1.45}))
  const names=new Set()
  ctx.lineJoin='round';ctx.textAlign='center';ctx.textBaseline='middle'
  const limit=boxes.length+Math.floor(width*height*zoom/54000)+3
  for(const p of labelOrder){
   if(boxes.length>=limit)break
   if(names.has(p.title)||!p.match||p.alpha<.19||(!p.root&&!p.n.local&&p.n.layer!=='rec'&&zoom<1.28&&!skyQuery&&!gradeFocus))continue
   const big=p.root&&clustered
   const size=big?Math.max(15,Math.min(19,width/48)):p.n.local?14:12
   ctx.font='600 '+size+'px Segoe UI, Microsoft YaHei UI, sans-serif'
   let text=p.title
   const max=big?190:p.n.local?162:124
   if(!p.label||p.font!==ctx.font){
    if(ctx.measureText(text).width>max){
     text=text.slice(0,32)
     while(text.length>2&&ctx.measureText(text+'…').width>max)text=text.slice(0,-1)
     text+='…'
    }
    p.label=text;p.tw=ctx.measureText(text).width;p.font=ctx.font
   }
   const x=p.x,w=p.tw/2+5
   if(x-w<5||x+w>width-5)continue
   for(const dir of [1,-1]){
    const y=p.y+dir*(p.radius*1.5+size*.75+4)
    if(y<(timeOpen?140:111)||y>height-(timeOpen?140:88)||boxes.some(b=>Math.abs(x-b.x)<b.w+w&&Math.abs(y-b.y)<size+8))continue
    boxes.push({x,y,w});names.add(p.title)
    ctx.globalAlpha=p.alpha;ctx.strokeStyle=light?'#f8faff':'#111c31'
    ctx.lineWidth=4;ctx.strokeText(p.label,x,y)
    ctx.fillStyle=light?(big?'#1e304d':'#455d83'):(big?'#eef4ff':'#ccdaef')
    ctx.fillText(p.label,x,y);break
   }
  }
  ctx.globalAlpha=1
 }
 fitChart();filter()
 return {dispose,invalidate,filter,zoom(v){if(!v){dx=dy=0;zoomTo(1);dx=dy=0}else zoomTo(zoom*v)}}
}
