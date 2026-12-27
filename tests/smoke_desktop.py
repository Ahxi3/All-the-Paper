"""Exercise the native webview against a disposable single-paper library."""
import os
import tempfile
import time
import traceback


def smoke():
    with tempfile.TemporaryDirectory() as root:
        os.environ["ATP_HOME"] = root
        from atp import desktop as app

        demo = app.HOME / "demo.pdf"
        with app.pdf.open() as doc:
            doc.new_page().insert_text((100, 100), "Sample paper")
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

        app.discovery_queue.err = "offline test"
        win = app.window = app.webview.create_window(
            f"ATP-all the paper · {app.__version__}", html=app.html(), js_api=Demo(),
            width=1120, height=750, frameless=True, easy_drag=False
        )
        passed = []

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
                win.evaluate_js("settingsPage('tone');void 0")
                check('document.querySelectorAll(".tone").length===4')
                win.evaluate_js("$('dlg').close();go(3);void 0")
                check('!!document.getElementById("paperQuery")')
                win.evaluate_js("$('paperQuery').value='Sample';findPapers();void 0")
                check('!!document.querySelector(".searchItem .ccfA")')
                check('document.querySelector(".windowBtns").getBoundingClientRect().top===0')
                win.evaluate_js(f"read('{paper}');void 0")
                check('!!document.querySelector("#pages img")?.naturalWidth')
                win.evaluate_js('document.querySelector(".sheet").dispatchEvent(new WheelEvent("wheel",{ctrlKey:true,deltaY:-120,bubbles:true,cancelable:true}));void 0')
                check('zoom>1')
                passed.append(True)
            except Exception:
                traceback.print_exc()
            finally:
                win.destroy()

        app.webview.start(inspect, gui="cocoa" if app.providers.MAC else "edgechromium")
        assert passed


if __name__ == "__main__":
    smoke()
