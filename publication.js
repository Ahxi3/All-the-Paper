function venueData(k){
 return data?.published?.[k]||null
}
function pubContent(v,style){
 if(!v)return ''
 const level=/^[ABC]$/.test(v.level)?`<span class="ccf ccf${v.level}" title="${e('CCF 第七版 · '+v.area+' · '+v.kind+'等级')}">CCF-${v.level}</span>`:''
 const short=style==='compact'||style==='link'
 const name=short?v.short:v.venue
 const content=`<span class="venueKind">${e(v.kind)}</span><span class="venueName">${e(name)}</span><span class="venueYear">${e(v.year)}</span>${level}`
 const tip=e([v.venue,v.source,v.doi,level?'CCF 第七版 · '+v.area:''].filter(Boolean).join(' · '))
 return (style==='fullLink'||style==='link')?
 `<button type="button" class="venueLink" onclick="event.stopPropagation();viewPublication(this)" title="${tip} · 查看发表记录">${content}<span aria-hidden="true">↗</span></button>`:
 `<span class="venueText" title="${tip}">${content}</span>`
}
function pubLine(k,style='compact'){
 return `<span class="pubLine" data-pub="${e(k)}" data-style="${style}">${pubContent(venueData(k),style)}</span>`
}
async function viewPublication(el){
 const v=venueData(el.closest('[data-pub]').dataset.pub)
 if(v&&!await api.open_publication(v.key))msg('发表记录暂时无法打开')
}
function pubNode(n){return n.local?n.id:n.key}
function applyPublications(map){
 data.published=map
 for(const n of Object.values(nodes))if(!n.local&&map[n.key]?.title)n.title=map[n.key].title
 document.querySelectorAll('[data-pub]').forEach(el=>{
  const next=pubContent(venueData(el.dataset.pub),el.dataset.style)
  if(el.innerHTML!==next)el.innerHTML=next
 })
 if($('pubFilter'))filterNodes()
 refreshVenueLights()
}
function filterNodes(){
 let group=$('pubFilter').value
 let items=Object.values(nodes).map((n,j)=>({n,j,v:venueData(pubNode(n))}))
 const show=items.filter(({v})=>!group||(v&&(group==='published'||v.kind===group||v.level===group)))
 $('pubCount').textContent=show.length+' 篇'
 $('pubNodes').innerHTML=show.map(({n,j,v})=>`<article class="pubNode">
  <button class="book" onclick="$('dlg').close();access(${j})"><span class="tag">${n.local?'阅读':'下载'}</span>　<strong>${e(n.title)}</strong></button>
  ${pubLine(pubNode(n),'fullLink')}${reasons(n)}</article>`).join('')||'<p>没有匹配的论文</p>'
}
function nodeList(){
 modal(`<div class="pubHead"><strong>论文节点</strong>
 <select id="pubFilter" aria-label="按发表来源筛选" onchange="filterNodes()">
 <option value="">全部</option><option value="published">已发表</option><option>会议</option><option>期刊</option><option value="A">CCF-A</option><option value="B">CCF-B</option><option value="C">CCF-C</option></select><small id="pubCount"></small></div>
 <div id="pubNodes"></div>`)
 filterNodes()
}
