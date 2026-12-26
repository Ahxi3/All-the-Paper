const librarySearchState={
 query:'',draft:'',scope:'title',draftScope:'title',page:0,serial:0,top:0,rows:[],source:'',
 kind:'',level:'',more:false,error:'',busy:false,limit:20,history:[]
}
function rememberSearch(){
 const s=librarySearchState
 if(!$('paperQuery'))return
 s.draft=$('paperQuery').value;s.draftScope=$('paperScope').value
 s.top=$('searchScroll').scrollTop
}
function searchPage(){
 const s=librarySearchState
 $('content').innerHTML=`<section id="searchPane">
 <div id="searchTop">
 <h2>论文搜索</h2>
 <form id="paperForm">
 <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
 <input id="paperQuery" type="search" maxlength="350" placeholder="输入论文标题或关键词" aria-label="论文标题或关键词" autocomplete="off" required value="${e(s.draft)}">
 <select id="paperScope" aria-label="检索范围"><option value="title">标题</option><option value="abstract">标题和摘要</option></select>
 <button class="prime">搜索</button></form>
 <div id="paperFilters"></div></div>
 <div id="searchScroll" class="scroll"><div id="searchHits"></div></div>
 </section>`
 $('paperScope').value=s.draftScope
 $('paperForm').onsubmit=ev=>{ev.preventDefault();findPapers()}
 renderPapers()
 $('searchScroll').scrollTop=s.top
 if(!s.rows.length)$('paperQuery').focus()
}
async function findPapers(more=false){
 const s=librarySearchState
 if(more&&s.busy)return
 const q=more?s.query:$('paperQuery').value.trim()
 if(!q){$('paperQuery').focus();return}
 let scope=more?s.scope:$('paperScope').value,page=more?s.page+1:1
 if(!more){
  if(s.busy&&s.query===q&&s.scope===scope)return
  Object.assign(s,{query:q,draft:q,scope,draftScope:scope,kind:'',level:'',page:0,rows:[],more:false,limit:20,top:0})
  $('searchScroll').scrollTop=0
 }
 const call=++s.serial
 s.busy=true;s.error='';renderPapers()
 try{
  const result=await api.search_papers(q,scope,page)
  if(call!==s.serial)return
  const items=new Map(s.rows.map(r=>[r.key||r.url,r]))
  for(const row of result.rows)if(!items.has(row.key||row.url))items.set(row.key||row.url,row)
  s.rows=Array.from(items.values()).sort((a,b)=>(b.citations??-1)-(a.citations??-1))
  s.more=result.more;s.source=result.source;s.page=page
  if(more)s.limit+=20
  s.history=[q,...s.history.filter(x=>x!==q)].slice(0,5)
 }catch(ex){if(call===s.serial)s.error=ex.message||'检索未完成'}
 finally{if(call===s.serial){s.busy=false;renderPapers()}}
}
function filterPapers(k,v){
 const s=librarySearchState
 s[k]=v;s.limit=20;$('searchScroll').scrollTop=0
 renderPapers()
}
function searchMore(){
 const s=librarySearchState
 if(s.filtered>s.limit){s.limit+=20;renderPapers()}
 else findPapers(true)
}
function localPaper(r){
 const id=data.sources[r.key]
 if(id)return id
 const title=r.title.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
 if(title.length>=14)return data.rows.find(x=>x.title.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')===title)?.id
}
async function openHit(i,getPDF=false){
 const r=librarySearchState.rows[i]
 if(!r)return
 const own=localPaper(r)
 if(own)return read(own)
 if(!getPDF)return api.search_record(r.url)
 if(active.has(r.key))return
 active.add(r.key);renderPapers()
 try{
  const id=await api.download(r.key)
  await load()
  if(tab===3&&librarySearchState.rows.includes(r))read(id)
  else msg('已下载并加入论文库')
 }catch(ex){msg(ex.message||'无法获取开放版 PDF')}
 finally{active.delete(r.key);renderPapers()}
}
function renderPapers(){
 if(tab!==3||!$('searchHits'))return
 const s=librarySearchState,hits=$('searchHits'),filters=$('paperFilters')
 $('searchPane').classList.toggle('landing',!s.query)
 filters.replaceChildren()
 if(!s.query){
  const samples=s.history.length?s.history:['Prompt injection','Agent safety','Attention Is All You Need']
  hits.innerHTML=`<div class="examples"><small>${s.history.length?'最近搜索':'试试'}</small>${samples.map(x=>`<button>${e(x)}</button>`).join('')}</div>`
  hits.querySelectorAll('button').forEach(b=>b.onclick=()=>{$('paperQuery').value=b.textContent;findPapers()})
  return
 }
 const status=s.busy?'<div role="status" class="findStatus">正在检索…</div>':s.error?`<div role="alert" class="findStatus">${e(s.error)} <button onclick="findPapers(${s.page>0})">重试</button></div>`:''
 if(!s.rows.length){
  hits.innerHTML=status||'<div class="findStatus">没有找到匹配的论文，试试缩短关键词或选择「标题和摘要」。</div>'
  return
 }
 const shown=[]
 s.rows.forEach((r,i)=>{
  if(s.kind&&r.pub?.kind!==s.kind||s.level&&r.pub?.level!==s.level)return
  shown.push(i)
 })
 s.filtered=shown.length
 const choices=(k,items)=>items.map(([v,t])=>`<button aria-pressed="${s[k]===v}" onclick="filterPapers('${k}','${v}')">${t}</button>`).join('')
 filters.innerHTML=choices('kind',[['','全部'],['会议','会议'],['期刊','期刊']])+
 '<i></i>'+choices('level',[['','全部等级'],['A','CCF-A'],['B','CCF-B'],['C','CCF-C']])+
 `<small>${s.source} · ${shown.length} / ${s.rows.length} 篇　被引量 ↓</small>`
 hits.innerHTML=shown.slice(0,s.limit).map((i,rank)=>{
  const r=s.rows[i],own=localPaper(r),busy=active.has(r.key)
  const writers=r.authors.join(', ')+(r.truncated?' 等':'')
  return `<article class="searchItem">
   <span class="resultIndex">${String(rank+1).padStart(2,'0')}</span>
   <div class="searchMeta">
    <button class="resultTitle" onclick="openHit(${i})" title="${own?'打开馆藏':'查看来源'}">${e(r.title)} ${own?'':'<span>↗</span>'}</button>
    <small>${e([writers,r.year].filter(Boolean).join(' · '))}</small>
    ${r.pub?pubContent(r.pub,'compact'):''}
   </div>
   <div class="searchNumbers"><b>${r.citations==null?'—':r.citations.toLocaleString('en-US')}</b> <small>被引</small>
    <button onclick="openHit(${i},${r.downloadable})" ${busy?'disabled':''}>${own?'阅读馆藏':busy?'下载中…':r.downloadable?'下载入库':'查看来源 ↗'}</button>
   </div></article>`
 }).join('')+(shown.length?'':'<div class="findStatus">当前筛选下没有匹配的论文。</div>')+
 (status||((shown.length>s.limit||s.more)?'<button class="loadPapers" onclick="searchMore()">加载更多</button>':''))
}
