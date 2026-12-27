"""Exercise the native webview against a disposable single-paper library."""
import os
import tempfile
import time
import traceback
import json
import subprocess
import sys
import threading
from unittest.mock import patch


def check_themes(win):
    failures = win.evaluate_js("""(()=>{
        const original=appearance, dialog=$('dlg'), saved=[...dialog.childNodes], errors=[]
        const reader=document.createElement('div'), swatch=document.createElement('i')
        reader.className='reader'
        $('content').append(reader,swatch)
        const ctx=document.createElement('canvas').getContext('2d',{willReadFrequently:true})
        function token(name){
            swatch.style.color='var(--'+name+')'
            return getComputedStyle(swatch).color
        }
        function luminance(color,opacity){
            ctx.fillStyle=token('surface')
            ctx.fillRect(0,0,1,1)
            ctx.globalAlpha=opacity
            ctx.fillStyle=color
            ctx.fillRect(0,0,1,1)
            ctx.globalAlpha=1
            const linear=n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4
            const [r,g,b]=ctx.getImageData(0,0,1,1).data
            return .2126*linear(r/255)+.7152*linear(g/255)+.0722*linear(b/255)
        }
        function verify(selector,expected={}){
            const el=document.querySelector(selector),css=getComputedStyle(el)
            for(const [property,name] of Object.entries(expected)){
                if(css[property]!==token(name))errors.push([appearance,selector,property,css[property],token(name)])
            }
            const text=luminance(css.color,css.opacity),bg=luminance(css.backgroundColor,css.opacity)
            const ratio=(Math.max(text,bg)+.05)/(Math.min(text,bg)+.05)
            if(ratio<4.5)errors.push([appearance,selector,'contrast',ratio])
        }
        try{
            for(const tone of Object.keys(tones)){
                colorApp(tone)
                reader.innerHTML=`<section id="studio"><div id="studyBody">
                    <textarea id="textMark">提问</textarea>
                    <button class="prime full" disabled><span id="qaTimer">正在解析选区</span></button>
                </div></section>`
                dialog.innerHTML=`<div id="options"><button id="activateModel" class="prime">测试并设为默认</button>
                    <div id="pluginDetails"><button data-state="installed" disabled>已安装</button></div></div>
                    <div id="searchPane"><div id="paperFilters"><button aria-pressed="true">会议</button></div></div>
                    <div id="board"><div id="legend"><button class="picked">馆藏</button></div></div>`
                const primary={color:'on-accent',backgroundColor:'accent'}
                const selected={color:'accent-ink',backgroundColor:'active'}
                verify('#textMark',{backgroundColor:'field'})
                $('textMark').disabled=true
                verify('#textMark')
                verify('#studyBody .prime',selected)
                verify('#activateModel',primary)
                verify('#pluginDetails button',selected)
                verify('#paperFilters button',selected)
                verify('#legend .picked',selected)
                verify('#confirmDelete',{color:'on-accent',backgroundColor:'danger-fill'})
                dialog.classList.add('memory')
                dialog.innerHTML=`<div class="memTabs"><button>兴趣偏好</button><button class="selected">研读路线</button><button>×</button></div>
                    <div id="memBody"><div class="memPanel"><div class="memRow"><button>记为待解问题</button></div></div>
                    <article class="memCard"><div class="memActions"><button class="prime">下载并阅读</button></div></article></div>`
                verify('.memPanel button',selected)
                verify('.memActions .prime',primary)
                verify('.memTabs button:first-child')
                verify('.memTabs .selected',{color:'accent-ink',borderBottomColor:'accent'})
                dialog.classList.remove('memory')
            }
        }finally{
            reader.remove();swatch.remove()
            dialog.classList.remove('memory');dialog.replaceChildren(...saved)
            colorApp(original)
        }
        return errors
    })()""")
    assert failures == [], failures


def smoke():
    with tempfile.TemporaryDirectory() as root:
        os.environ.update(ATP_HOME=root, DSH_HOME=root, CODEX_HOME=root, CLAUDE_CONFIG_DIR=root)
        from atp import desktop as app

        demo = app.HOME / "demo.pdf"
        with app.pdf.open() as doc:
            doc.new_page().insert_text((100, 100), "Sample paper")
            doc.new_page().insert_text((100, 100), "Page two")
            doc.save(demo)
        paper = app.ingest(demo)
        # Run offline. Do not start the model, network or discovery workers.
        class Demo(app.Api):
            def search_papers(self, query, scope='title', page=1):
                from atp import venues
                pub = venues.label('Sample paper','NeurIPS','会议',2021,'','OpenAlex')
                row = dict(title='Sample paper',year=2021,authors=['Sample'],key='',
                           citations=25,pub=pub,url='https://openalex.org/W1',downloadable=False)
                return dict(source='OpenAlex',rows=[row],more=False)

            def memory(self):
                return {"enabled": False, "items": []}

            def make_guide(self, *args):
                return None

            def render_page(self, i, v, n, width):
                if n == 1:
                    time.sleep(.12)  # Keep the replacement pending for several frames.
                return super().render_page(i, v, n, width)

        app.discovery_queue.err = "offline test"
        api = Demo()
        win = app.window = app.webview.create_window(
            f"ATP-all the paper · {app.__version__}", html=app.html(), js_api=api,
            width=1120, height=750, frameless=True, easy_drag=False
        )
        passed = []
        from atp import bridge
        stop = threading.Event()
        server = threading.Thread(target=bridge.serve,args=(api,app.events.notify,stop),daemon=True)
        server.start()

        def check(expr):
            for _ in range(100):
                if win.evaluate_js(expr):
                    return
                time.sleep(0.15)
            raise RuntimeError(expr + " / " + win.evaluate_js("document.body.innerText.slice(-300)"))

        def inspect():
            try:
                check('!!document.getElementById("bd-topics")')
                check('!!sky && !!document.querySelector("#map canvas")')
                check('!!document.querySelector("aside svg[aria-label=ATP]")')
                check("""(()=>{
                    const groups=skyLayout([60,7,22,4,14].map(length=>({length})))
                    const [a,b,c,d,e]=groups.map(g=>g.radius)
                    return a>c&&c>e&&e>b&&b>d&&groups.every(g=>groups.every(h=>
                        g===h||Math.hypot(g.x-h.x,g.y-h.y)>g.radius+h.radius))
                })()""")
                check("""(()=>{
                    const canvas=document.querySelector('#map canvas')
                    const box=canvas.getBoundingClientRect()
                    const move=dx=>canvas.dispatchEvent(new PointerEvent('pointermove',{
                        clientX:box.left+box.width/2+dx,clientY:box.top+box.height/2+5,
                        pointerType:'mouse',bubbles:true
                    }))
                    move(0)
                    const hit=boardHover===data.rows[0].id
                    move(18)
                    return hit&&!boardHover&&!$('hint').textContent
                })()""")
                win.evaluate_js("setZoom(1.15);void 0")
                check('$("zoomLabel").textContent==="115%"')
                win.evaluate_js("setZoom(0);findNode('missing-title');void 0")
                check('$("skyCount").textContent.startsWith("0 ")')
                win.evaluate_js("findNode('');toggleTimeline();void 0")
                check('!!sky && !$("timeline").hidden')
                win.evaluate_js("toggleTimeline();void 0")
                check('!!sky && $("timeline").hidden')
                check("""(()=>{
                    const key=data.rows[0].id, saved=data.published
                    const shapes=['star','bead','square','triangle']
                    const values=['A','','B','C'].map((level,i)=>{
                        data.published=level?{[key]:{level}}:{}
                        const mark=venueMark(nodes[key])
                        return mark.shape===shapes[i]?mark.light.intensity:NaN
                    })
                    data.published=saved
                    return values.every((v,i)=>!i||v<values[i-1])
                })()""")
                check("""(()=>{
                    const key=data.rows[0].id, saved=data.published
                    applyPublications({[key]:{level:'B'}})
                    const b=document.querySelector('#gradeKey [data-grade=B]')
                    b.click()
                    const shape=()=>venueMark(nodes[key]).shape
                    const square=sky&&shape()==='square'
                    const ok=square&&b.textContent.trim()==='B 1'&&gradeFocus==='B'&&b.getAttribute('aria-pressed')==='true'
                    window.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}))
                    const reset=!gradeFocus
                    b.click()
                    applyPublications(saved)
                    return ok&&reset&&!gradeFocus&&shape()==='bead'&&document.querySelector('#gradeKey [data-grade=B]').disabled
                })()""")
                win.evaluate_js("toggleRenderer();void 0")
                check('!sky && (!!scene || !!document.querySelector("#map .mapFallback"))')
                check("""(()=>{
                    if(!scene)return true
                    if(!scene.core.model)return false
                    const key=data.rows[0].id, saved=data.published
                    const shape=()=>scene.core.model.base.nodes.find(n=>n.id===key)?.shape
                    applyPublications({[key]:{level:'B'}})
                    const square=shape()==='square'
                    applyPublications(saved)
                    return square&&shape()==='bead'
                })()""")
                win.evaluate_js("toggleRenderer();void 0")
                check('!!sky && !scene')
                win.evaluate_js("go(1);void 0")
                check('!sky && !scene')
                check('$("parallel")?.value==="2"')
                win.evaluate_js('$("parallel").value="3";$("parallel").dispatchEvent(new Event("change"));void 0')
                check('data.parallel===3&&!$("parallel").disabled')
                assert app.saved_parallel()==3
                check_themes(win)
                win.evaluate_js("settingsPage('tone');void 0")
                check('document.querySelectorAll(".tone").length===4')
                win.evaluate_js("settingsPage('plugin');void 0")
                check('!!$("pluginModes")')
                win.evaluate_js("pluginMode(true);void 0")
                check('$("pluginDetails").querySelector("textarea").value.includes("--control")')
                dsh = 'document.querySelector("#pluginDetails button[data-client=dsh]")'
                win.evaluate_js(f'{dsh}.click();void 0')
                installed = f'{dsh}?.disabled && {dsh}.textContent==="已安装"'
                check(installed)
                win.evaluate_js("settingsPage('tone');void 0")
                check('!!document.querySelector(".tone")')
                win.evaluate_js("settingsPage('plugin');void 0")
                check(installed)
                win.evaluate_js("pluginMode(false);void 0")
                check(f'!{dsh}.disabled')
                win.evaluate_js("$('dlg').close();go(3);void 0")
                check('!!document.getElementById("paperQuery")')
                win.evaluate_js("$('paperQuery').value='Sample';findPapers();void 0")
                check('!!document.querySelector(".searchItem .ccfA")')
                check('document.querySelector(".windowBtns").getBoundingClientRect().top===0')
                calls = [('update_paper_title',dict(id=paper,previous_title='Sample paper',title='Complete sample title')),
                         ('open_paper',dict(id=paper,page=2)),('add_note',dict(id=paper,page=2,content='Test note')),
                         ('pin_paper',dict(id=paper))]
                wire = ''.join(json.dumps(dict(jsonrpc='2.0',id=j,method='tools/call',
                               params=dict(name=name,arguments=args)))+'\n' for j,(name,args) in enumerate(calls))
                out = subprocess.check_output([sys.executable,str(app.ROOT/'atlas_mcp.py'),'--control'],
                                              input=wire.encode(),timeout=35)
                replies = [json.loads(line)['result'] for line in out.splitlines()]
                assert len(replies)==len(calls) and all(not r.get('isError') for r in replies), replies
                check('data.rows[0].title==="Complete sample title"')
                check('tab===2 && $("page").value==="2" && studyData.marks.length===1 && !!data.pins[sel]')
                check('!!$("pages").children[1]?.querySelector(".base img")?.naturalWidth')
                win.evaluate_js("""(()=>{
                    const sheet=()=>$('pages').children[1], image=()=>sheet()?.querySelector('.base img')
                    const probe=window.zoomProbe={image,last:image(),width:sheet().clientWidth,blank:false}
                    probe.observer=new MutationObserver(()=>{
                        const img=image()
                        if(!img?.complete||!img.naturalWidth)probe.blank=true
                    })
                    probe.observer.observe($('pages'),{subtree:true,childList:true,attributeFilter:['src']})
                    probe.replaced=direction=>{
                        const img=image()
                        if(!img?.complete||!img.naturalWidth||img===probe.last)return false
                        if((img.naturalWidth-probe.last.naturalWidth)*direction<0)return false
                        probe.last=img
                        return true
                    }
                    probe.wheel=deltaY=>{
                        const area=$('pages'),box=area.getBoundingClientRect()
                        sheet().dispatchEvent(new WheelEvent('wheel',{
                            ctrlKey:true,deltaY,bubbles:true,cancelable:true,
                            clientX:box.left+area.clientWidth/2,clientY:box.top+area.clientHeight/2
                        }))
                    }
                    $('scale').nextElementSibling.click()
                })()""")
                check('zoom>1 && zoomProbe.image()?.clientWidth>zoomProbe.width && zoomProbe.replaced(1)')
                win.evaluate_js('$("scale").previousElementSibling.click();$("scale").previousElementSibling.click();void 0')
                check('zoom<1 && zoomProbe.image()?.clientWidth<zoomProbe.width && zoomProbe.replaced(-1)')
                win.evaluate_js('$("scale").click();void 0')
                check('zoom===1 && zoomProbe.image()?.clientWidth===zoomProbe.width && zoomProbe.replaced(1)')
                win.evaluate_js('zoomProbe.wheel(-120);void 0')
                check('zoom>1 && zoomProbe.image()?.clientWidth>zoomProbe.width && zoomProbe.replaced(1)')
                win.evaluate_js('zoomProbe.wheel(120);zoomProbe.wheel(120);void 0')
                check('zoom<1 && zoomProbe.image()?.clientWidth<zoomProbe.width && zoomProbe.replaced(-1)')
                assert win.evaluate_js('!zoomProbe.blank && $("page").value==="2" && !!$("pages").children[1].querySelector(".pin")')
                win.evaluate_js('zoomProbe.observer.disconnect();delete window.zoomProbe;void 0')
                win.evaluate_js('go(1);void 0')
                check('!!document.querySelector(".deletePaper")')
                win.evaluate_js('document.querySelector(".deletePaper").click();void 0')
                check('$("removeDialog").open && $("removeTitle").textContent==="Complete sample title"')
                win.evaluate_js('$("cancelDelete").click();void 0')
                check('!$("removeDialog").open && data.rows.length===1')
                with patch('send2trash.send2trash') as recycle:
                    win.evaluate_js('document.querySelector(".deletePaper").click();$("confirmDelete").click();void 0')
                    check('!$("removeDialog").open && !data.rows.length && !$("jobs").childElementCount && !Object.keys(nodes).length')
                    recycle.assert_called_once()
                assert demo.exists() and not (app.HOME / paper / "original.pdf").exists()
                win.evaluate_js('go(2);void 0')
                check('!!$("books") && !$("books").childElementCount && !$("pages")')
                passed.append(True)
            except Exception:
                traceback.print_exc()
            finally:
                stop.set()
                server.join(timeout=2)
                win.destroy()

        app.webview.start(inspect, gui="cocoa" if app.providers.MAC else "edgechromium")
        assert passed


if __name__ == "__main__":
    smoke()
