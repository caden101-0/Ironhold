"""Smoke test: serve the game, load it in headless Chrome, check it starts and runs."""
import os, sys, threading, http.server, socketserver, functools
from playwright.sync_api import sync_playwright

ROOT = os.path.join(os.path.dirname(__file__), '..')
handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=ROOT)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a,**k): pass
handler = functools.partial(H, directory=ROOT)
srv = socketserver.TCPServer(('127.0.0.1', 0), handler)
port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()

errors, fails = [], []
def check(name, ok):
    print(('PASS ' if ok else 'FAIL ') + name)
    if not ok: fails.append(name)

with sync_playwright() as p:
    kw = dict(args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader',
                    '--enable-unsafe-swiftshader'])
    if os.environ.get('CHROME_PATH'): kw['executable_path'] = os.environ['CHROME_PATH']
    b = p.chromium.launch(**kw)
    pg = b.new_page(viewport={'width': 1100, 'height': 700})
    pg.on('pageerror', lambda e: errors.append(e.message))
    pg.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    if os.environ.get('THREE_LOCAL'):  # offline testing: serve three.js from disk
        pg.route('**/three.min.js', lambda r: r.fulfill(path=os.environ['THREE_LOCAL'], content_type='application/javascript'))
    pg.goto(f'http://127.0.0.1:{port}/index.html')
    pg.wait_for_timeout(3000)
    check('page loads with no errors', not errors)
    ok = pg.evaluate("()=>typeof __g==='object'")
    check('game started', ok)
    if ok:
        check('player has units', pg.evaluate("()=>__g.units.length>0"))
        t0 = pg.evaluate("()=>__g.time")
        pg.wait_for_timeout(3000)
        check('game clock is running', pg.evaluate("()=>__g.time")>t0)
        pg.evaluate("()=>{__g.tech.p=4}")
        pg.wait_for_timeout(800)
        check('still no errors at Tech 4', not errors)
    b.close()
if errors: print('errors:', errors[:5])
sys.exit(1 if fails else 0)
