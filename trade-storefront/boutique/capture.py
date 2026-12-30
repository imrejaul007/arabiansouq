"""Screenshot export. --live uses only the file names as the production route manifest. Pass a static directory and an empty result directory. Resume with --tiles for long pages."""
import sys,json,os
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image,ImageStat
tiled='--tiles' in sys.argv
batch=1 if tiled else 5
root,out=map(lambda x:Path(x).resolve(),sys.argv[1:3])
live='--live' in sys.argv
base='https://arabiansouq-sourcing.work848984.chatgpt.site/'
ref='--reference' in sys.argv
paths=sorted(root.glob('*.html'),key=lambda x:(x.stat().st_size,x.name))
if live and root.is_file():
 import csv,re
 with root.open() as stream:
  routes=[r['Canonical'] for r in csv.DictReader(stream)]
 assert len(routes)==len(set(routes))==234
 assert all(u.startswith(base) and re.fullmatch(r'[a-z0-9-]*',u[len(base):]) for u in routes)
 paths=[Path((u[len(base):] or 'index')+'.html') for u in routes]
if '--sample' in sys.argv:
 paths=[p for p in paths if p.stem in ['index','ar','just-us-couples-gift-box','returns','cart','fashion','search','buyers','privacy','service-0','gifts-ar','rasm-al-rih-majlis-ar']]
out.mkdir(parents=True,exist_ok=True)
def render(page,path,width,dest):
 errors=[]
 handler=lambda err:errors.append(str(err)[:150])
 page.on('pageerror',handler)
 url=base+('' if path.stem=='index' else path.stem) if live else path.as_uri()
 response=page.goto(url,wait_until='load',timeout=60000)
 if live:
  assert response and response.status==200 and page.url==url,(url,response.status,page.url)
  if path.stem in ('jewellery','jewellery-ar'):
   assert page.locator('#tenstone article').count()==37
   assert page.locator('#ts-scent option').count()==23
  assert page.locator('footer .concierge').count()==1, 'Stale or missing footer'
  assert page.evaluate("getComputedStyle(document.querySelector('.concierge')).display")=='flex','Missing stylesheet'
 data=page.evaluate("""async ()=>{
 const all=[...document.images];
 if(!document.querySelector('meta[http-equiv="Content-Security-Policy"]')) for(let k=0;k<all.length;k+=5) await Promise.all(all.slice(k,k+5).map(async x=>{x.loading='eager';if(!x.complete)await new Promise(resolve=>{x.onload=x.onerror=resolve})}))
 await document.fonts.ready
 const box=s=>{let a=document.querySelector(s)?.getBoundingClientRect();return a?[a.x,a.y,a.width,a.height].map(Math.round):null}
 const d=document.documentElement
 return {route:document.body.dataset.route||'',lang:d.lang,height:d.scrollHeight,overflow:d.scrollWidth-innerWidth,images:all.length,broken:all.filter(x=>!x.naturalWidth&&x.getBoundingClientRect().width).length,main:box('main'),title:box('main h1'),card:box('.listing .grid .card,main .card'),footer:box('footer'),hero:box('main .hero,main .sections-slide-show'),product:box('.detail #product,main .halo-productView-left'),buy:box('main #add,main .product-form__submit')};
 }""")
 page.remove_listener("pageerror",handler)
 data.update(url=page.url if live else '',status=response.status if live else None,file=path.name,width=width,errors=errors)
 if tiled or data['height']>6200:
  import io
  tiles=[]
  for y in range(0,data["height"],2400):
   tile=page.screenshot(full_page=True,clip={"x":0,"y":y,"width":width,"height":min(2400,data["height"]-y)},type="png",animations="disabled",timeout=60000)
   tiles.append((tile,y))
  frame=Image.new("RGB",(width,data["height"]))
  for tile,y in tiles:
   with Image.open(io.BytesIO(tile)) as part:
    assert part.size==(width,min(2400,data['height']-y)),part.size
    frame.paste(part,(0,y))
  frame.save(dest,quality=84)
  del frame,tiles
 else:
  page.screenshot(path=str(dest),full_page=True,type='jpeg',quality=84,animations='disabled',timeout=60000)
 with Image.open(dest) as im:
  im.load()
  assert im.width==width and abs(im.height-data['height'])<=1,(dest,im.size,data['height'])
  assert ImageStat.Stat(im.resize((40,80))).stddev[0]>3,dest
  if not ref:
   if live:
    assert data['lang']==('ar' if path.stem=='ar' or path.stem.endswith('-ar') else 'en'),data
    assert data['overflow']==0,data
   assert data['footer'] and sum(data['footer'][1::2])<=im.height+2,data
   assert not data['broken'] and not errors,data
 return data
def open_page(p,w,h):
 b=p.chromium.launch(proxy={'server':os.environ['HTTPS_PROXY']} if live and os.getenv('HTTPS_PROXY') else None,executable_path=os.getenv("CHROMIUM"),args=['--disable-gpu','--disable-software-rasterizer','--single-process','--no-zygote','--disable-dev-shm-usage','--disable-extensions','--disable-background-networking','--disable-accelerated-2d-canvas','--js-flags=--max-old-space-size=96','--disable-features=BackForwardCache','--renderer-process-limit=1'],timeout=180000)
 return b,b.new_page(ignore_https_errors=False,viewport={'width':w,'height':h},device_scale_factor=1,locale='en-US',reduced_motion='reduce')

with sync_playwright() as p:
 for w,h in [(390,844),(1440,900)]:
  if os.getenv('WIDTH') and w!=int(os.environ['WIDTH']):continue
  folder=out/str(w);folder.mkdir(exist_ok=True)
  pending=[f for f in paths if not all((folder/(f.stem+s)).exists() for s in ('.jpg','.json'))]
  for start in range(0,len(pending),batch):
   b=None
   for path in pending[start:start+batch]:
    dest=folder/(path.stem+'.jpg');record=dest.with_suffix('.json')
    if record.exists() and dest.exists():continue
    print('render',w,path.name,flush=True)
    try:
     if not b or not b.is_connected() or page.is_closed():
      b,page=open_page(p,w,h)
     data=render(page,path,w,dest);record.write_text(json.dumps(data))
    except Exception as e:
     print('ERROR',w,path.name,str(e)[:410],flush=True)
     if b and b.is_connected():b.close()
     b=None
   if b and b.is_connected():b.close()
   print(w,len(list(folder.glob('*.json'))),flush=True)
  if len(list(folder.glob('*.json')))!=len(paths):print('Incomplete',w,flush=True)
