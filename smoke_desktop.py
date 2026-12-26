"""Exercise the native webview against a disposable single-paper library."""
import os
import tempfile
import time
import traceback


def smoke():
    with tempfile.TemporaryDirectory() as root:
        os.environ["PAPERATLAS_HOME"] = root
        import atlas as app

        demo = app.HOME / "demo.pdf"
        with app.pdf.open() as doc:
            doc.new_page().insert_text((100, 100), "Sample paper")
            doc.save(demo)
        paper = app.ingest(demo)
        # Run offline. Do not start the model, network or discovery workers.
        class Demo(app.Api):
            def memory(self):
                return {"enabled": False, "items": []}

            def make_guide(self, *args):
                return None

        app.discovery_queue.err = "offline test"
        win = app.window = app.webview.create_window(
            "Paper Atlas", html=app.html(), js_api=Demo(),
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
                check('!!document.querySelector("#map canvas,#map .mapFallback")')
                print("WebGL graph", win.evaluate_js('!!document.querySelector("#map canvas")'))
                win.evaluate_js("settingsPage('tone');void 0")
                check('document.querySelectorAll(".tone").length===4')
                win.evaluate_js(f"$('dlg').close();read('{paper}');void 0")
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
