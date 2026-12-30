"""Check a static WhatsApp build locally. Never sends a message."""
from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from pathlib import Path
from urllib.parse import unquote
import sys,json,shutil,threading,os
os.chdir(sys.argv[1])
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),Handler)
threading.Thread(target=server.serve_forever,daemon=True).start()
origin='http://127.0.0.1:'+str(server.server_port)+'/'
catalog=json.load(open('catalogue.json'))
errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
 for width in [390,1440]:
  p=b.new_page(viewport=dict(width=width,height=890),is_mobile=width==390,has_touch=width==390)
  p.set_default_timeout(20000)
  p.on("pageerror",lambda x:errors.append(str(x)))
  p.on("response",lambda r:errors.append(r.url) if r.status>=400 else None)
  for lang in ['en','ar']:
   count=0
   p.goto(origin+('index.html' if lang=='en' else 'ar.html'))
   p.locator('.asq-shop').click()
   assert p.locator('.asq-grid a').count()==94
   p.fill('#asq-find','Majlis' if lang=='en' else 'مجلس')
   assert 0<p.locator('.asq-grid a:visible').count()<94
   p.fill('#asq-find','')
   assert p.locator('.asq-grid a:visible').count()==94
   for index,item in enumerate(catalog["products"]+catalog["requestListings"]):
    if index%15==0:
     p.close()
     p=b.new_page(viewport=dict(width=width,height=890),is_mobile=width==390,has_touch=width==390)
     p.on("pageerror",lambda x:errors.append(str(x)))
     p.on("response",lambda r:errors.append(r.url) if r.status>=400 else None)
    path=item[lang]
    p.goto(origin+path)
    assert p.locator('h1').count()==1,path
    assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"),path
    result=p.evaluate("""()=>{
      const box=document.querySelector('.asq-order'),sel=box.querySelector('select'),q=box.querySelector('input[type=number]'),city=box.querySelector('input[type=text]'),a=box.querySelector('a');
      const fire=()=>q.dispatchEvent(new Event('input',{bubbles:true}));
      q.value='0';fire();if(a.hasAttribute('href'))throw Error('zero quantity');
      q.value='3';city.value='Dubai';
      return Array.from(sel.options,(o,i)=>{sel.selectedIndex=i;fire();return a.href})
    }""")
    opts=item.get('options',[{'sku':item['id']}])
    assert len(result)==len(opts)
    for url,opt in zip(result,opts):
     assert url.startswith('https://wa.me/971503764345?text=') and all(x in unquote(url) for x in [opt['sku'],'Dubai',': 3']),path
     if 'priceFils' in opt:
      assert f"AED {opt['priceFils']*3/100:,.2f}" in unquote(url),path
     count+=1
   print(width,lang,count,len(errors),errors[:2],flush=True)
  p.close()
 b.close()
server.shutdown()
assert not errors,errors[:5]
