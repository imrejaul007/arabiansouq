"""Run after node scripts/catalogue-recovery.mjs --test-catalogue."""
import os, json, shutil, threading, xml.etree.ElementTree as ET
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlsplit, unquote
from playwright.sync_api import sync_playwright

root = Path('public/souq-recovery')
routes = json.loads((root/'routes.json').read_text())
base = 'https://www.arabiansouq.online'
urls = [e.text for e in ET.parse(root/'sitemap.xml').iterfind('.//{*}loc')]
assert sorted(urls)==sorted(base+p for p in routes)
class Handler(SimpleHTTPRequestHandler):
    def translate_path(self,path):
        path=urlsplit(path).path
        return str(root/routes[path]) if path in routes else str(root/Path(path).name)
    def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),Handler)
threading.Thread(target=server.serve_forever,daemon=True).start()
origin='http://127.0.0.1:'+str(server.server_port)
origin=os.environ.get("SOUQ_LOOPBACK",origin)
assert urlsplit(origin).hostname=="127.0.0.1"
errors=[]
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which("chromium"),args=['--no-sandbox'])
    for w in [390,1440]:
        p=b.new_page(viewport={'width':w,'height':900},is_mobile=w==390,has_touch=w==390)
        p.set_default_timeout(20000)
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
        graph={}
        for path in routes:
            p.goto(origin+path,wait_until="domcontentloaded")
            results=p.evaluate("""()=>[document.documentElement.scrollWidth>innerWidth,document.querySelectorAll('h1').length,document.querySelector('link[rel=canonical]')?.href,Array.from(document.links).filter(a=>a.href&&a.origin===location.origin).map(a=>a.pathname),Array.from(document.querySelectorAll('script[type="application/ld+json"]')).map(s=>JSON.parse(s.textContent)).length,Array.from(document.querySelectorAll('link[hreflang]')).map(a=>a.href)]""")
            overflow,h,c,links,n,alts=results
            graph[path]=set(links)
            assert p.locator('link[hreflang=x-default]').get_attribute("href")==base+"/ar"+path[3:]
            if "/fragrances/" in path:
                direct=p.locator('a[href^="https://wa.me/"]:visible').first
                assert direct.get_attribute("href").startswith("https://wa.me/971503764345?text=")
                assert "ml" in unquote(direct.get_attribute("href"))
            if overflow or h!=1 or c!=base+path or n<1 or set(links)-routes.keys() or set(alts)!={base+path,base+('/en' if path.startswith('/ar') else '/ar')+path[3:]}:
                errors.append((w,path,overflow,h,c,set(links)-routes.keys(),alts))
        for start in ['/en','/ar']:
            seen={start}
            for _ in range(3):
                seen.update({v for k in seen for v in graph[k] if v.startswith(start+'/')})
            assert seen=={k for k in routes if k.startswith(start)}
        print(w, len(errors),errors[:2],flush=True)
        for lang in ['en','ar']:
            p.goto(origin+'/'+lang)
            counts=[]
            for term in ["oud","oudh","عود"]:
                p.fill('#scent-filter input',term)
                counts.append(p.locator('#scents a:visible').count())
            assert min(counts)>0 and len(set(counts))==1
            p.fill('#scent-filter input','Majlis')
            assert p.locator('#scents a:visible').count()==1
            p.click('#scents a:visible')
            p.fill('#quote-list input','3')
            p.click('#quote-list form button')
            p.select_option('#quote-list select[name=country]','AE')
            a=p.locator('#quote-list a')
            assert '3 × RASM AL RIH' in unquote(a.get_attribute('href'))
            p.reload()
            assert 'Majlis' in p.input_value('#quote-list textarea')
            p.click('[data-clear]')
            assert a.is_hidden()
        p.close()
    b.close()
server.shutdown()
print(len(routes)*2,'renders, 4 quote journeys, errors',len(errors),errors[:3])
assert not errors
