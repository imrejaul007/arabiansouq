"""Build from an unmodified release 7 dist plus repository product assets."""
import json,sys,shutil,subprocess
from pathlib import Path
import tenstone
from bs4 import BeautifulSoup as Soup
from html import escape as e
here=Path(__file__).resolve().parent
images=here.parents[1]/'public/images'
old,out=map(Path,sys.argv[1:3])
assert old.resolve()!=out.resolve()
out.mkdir(exist_ok=True,parents=True)
base='https://arabiansouq-sourcing.work848984.chatgpt.site/'
def read(path):return json.loads(path.read_text())
def parse(file):return Soup((old/file).read_text(),'html.parser')
def put(f,s):(out/f).write_text(s)
catalog=read(old/'catalogue.json')
studio=read(here.parents[1]/'src/lib/studio-images.json')
supplier=read(here.parents[1]/'src/lib/supplier-photos.json')
support=read(here/'support.json')
items=catalog['requestListings']+catalog['products']
assert len(items)==94 and not catalog['payments']
for f in old.iterdir():
 if f.suffix in ['.webp','.json','.txt']:shutil.copyfile(f,out/f.name)
for name in ['hero','architecture','fashion','jewellery','oud','fragrance','gifting']:
 shutil.copyfile(images/(name+'.webp'),out/(name+'.webp'))
shutil.copyfile(old/'hero.webp',out/'perfume.webp')
for f in ['theme.css','boutique.js','Poppins-OFL.txt',*[p.name for p in here.glob('poppins-*.woff2')]]:shutil.copyfile(here/f,out/f)
tiles={a['href']:a.span['style'] for a in parse('index.html').select('#scents a')}
# Storefront reference amounts only. Never reserve stock or take payment.
estimates={'RASM AL RIH':49900,'The Atom':11014,'Whiff Theory':6900,'NAYELOR':4900}
for p in items:
 if p['en'] in tiles:p['tile']=tiles[p['en']]
 if 'house' in p:
  p['options']=[dict(label=dict(en=p['size'],ar=p['size']),sku=p['id'],image='perfume.webp')]
  if p['house'] in estimates:
   file=p['id']+'.webp'
   shutil.copyfile(here/'images'/file,out/file)
   p.pop('tile',None)
   p['options'][0].update(image=file,priceFils=9900 if p['id']=='whiff-theory-whiff-couple' else estimates[p['house']])
  p['category']='perfume'
  p['name']=dict(en=p['name'],ar=p['name'])
  p['caption']=dict(en='Fragrance illustration',ar='صورة تعبيرية للعطر')
 else:
  k=p['id'].replace('selection-','demo2-').replace('design-','demo-')
  for o in p['options']:
   for v in studio.get(k,{}).get('options',{}).get(o['sku'],[]):
    path='asq-studio-'+v+'.webp'
    if (out/path).exists() and p['category']=='gifts' and path!=o['image']:o['art']=path
   refs=supplier.get(k,{}).get('options',{}).get(o['sku'],[])
   if refs and o.get('art'):
    files=['asq-'+('products' if name in ('seyufi-salla-naqwah','zura-yaumi') else 'supplier')+'-'+name+'.webp' for name in refs]
    assert files[0]==o['image'] and all((out/file).is_file() for file in files),o
    o['views']=[o['art'],*files]
 p['info']={}
 for l in ['en','ar']:
  s=parse(p[l])
  p['info'][l]=s.article.p.text if 'house' not in p else s.title.text.split(' | ')[0].split(' · ')[-1]+' · '+s.h1.find_next('p').text
# LULVY-JUST-US-COUPLES-GIFT-BOX, 2 × 30 ml, AED 49.00 per set.
duo=next(p for p in items if p['id']=='just-us-couples-gift-box')
duo.pop('tile',None)
duo['gallery']=[f'just-us-{n}.webp' for n in range(1,6)]
for file in duo['gallery']:shutil.copyfile(here/'images'/file,out/file)
duo['options'][0]['image']=duo['gallery'][0]
assert duo['size']=='2 × 30 ml'
duo['options'][0].update(priceFils=4900,reference='https://lulvy.com/products/just-us-couples-gift-box')
duo['info']={'en':'Whiff Him and Whiff Her, 30 ml each, with a personal note. The estimate covers the complete Just Us gift box. Confirm packaging and delivery on WhatsApp.','ar':'تضم علبة جست أس عطري ويف هيم وويف هير، ٣٠ مل لكل منهما، مع بطاقة شخصية. السعر التقديري للعلبة كاملة. تأكد من التغليف والتوصيل عبر واتساب.'}
duo['caption']={'en':'Just Us gift box concept','ar':'تصور لعلبة جست أس'}
feed=read(old/'catalogue.json')
for item,p in zip(feed['requestListings'],items[:-22],strict=True):
 assert item['id']==p['id']
 for dest,src in zip(item['options'],p['options'],strict=True):
  if 'views' in src:dest['componentReferences']=src['views'][1:]
for item,p in zip(feed['products'],items[-22:],strict=True):
 assert item['id']==p['id']
 if 'priceFils' in p['options'][0]:item.update(p['options'][0],imageKind='brand illustration',priceStatus='estimate')
 next_step=p.get('gallery')
 if next_step:item.update(image=next_step[0],gallery=next_step,imageKind='brand illustration',priceStatus='estimate')
put('catalogue.json',json.dumps(feed,ensure_ascii=False))
put('items.js','const items='+json.dumps(items,ensure_ascii=False)+';\nconst support='+json.dumps(support,ensure_ascii=False)+';')
routes=[]
def path(k,l):
 if k=='home':return 'index.html' if l=='en' else 'ar.html'
 return ('shop' if k=='all' else k.removeprefix('p/'))+('-ar' if l=='ar' else '')+'.html'
def url(f):return base+('' if f=='index.html' else f[:-5])
for lang in ['en','ar']:
 for key in ['home','all','cart','search','saved','buyers','perfume','oud','fragrance','fashion','jewellery','gifts',*support,*['service-'+str(i) for i in range(6)],*['p/'+p['id'] for p in items]]:
  routes.append([path(key,lang),key,lang])
assert len(set(r[0] for r in routes))==len(routes)
rendered=json.loads(subprocess.check_output(['node',here/'render.cjs',out],input=json.dumps(routes).encode()))
xml=(old/'sitemap.xml').read_text()
for file,key,l in routes:
 ar=l=='ar'
 tr=lambda a,b:b if ar else a
 header,body,footer,cat=rendered[file]
 extra=''
 legacy=key=='buyers' or key.startswith('service-')
 if (old/file).exists():
  s=parse(file)
  for n in s.head.select('style,link[rel=stylesheet],script[src]'):n.decompose()
  if key.startswith('p/'):
   product=next(p for p in items if p[l]==file)
   opt=product['options'][0]
   if 'house' in product and opt.get('priceFils'):
    description=s.head.select_one('meta[name=description]')
    if description:description['content']=product['name'][l]+' · '+product['size']+' · '+tr('Estimate','سعر تقديري')+f" AED {opt['priceFils']/100:,.2f}. "+tr('Confirm availability via WhatsApp.','تأكد من التوفر عبر واتساب.')
    for oldtag in s.head.select('meta[property="og:image"]'):oldtag.decompose()
    s.head.append(Soup(f'<meta property="og:image" content="{base}{opt["image"]}">','html.parser'))
    if description:
     summary=product['house']+' · '+description['content']
     description['content']=summary
     for tag in s.head.select('meta[property="og:description"],meta[name="twitter:description"]'):
      tag['content']=summary
     for tag in s.head.select('script[type="application/ld+json"]'):
      node=json.loads(tag.string)
      node['description']=summary
      if isinstance(node.get('mainEntity'),dict):
       node['mainEntity'].update(description=summary,image=base+opt['image'])
      tag.string=json.dumps(node,ensure_ascii=False).replace('<',r'\u003c')
  head=s.head.decode_contents()
  if key.startswith('p/'):
   answers=[]
   for h in s.main.select('h2'):
    if h.find_next_sibling() and h.find_next_sibling().name=='p':answers.append((h.text,h.find_next_sibling().text))
   body+='<section class="answers">'+''.join('<details><summary>'+e(q)+'</summary><p>'+e(a)+'</p></details>' for q,a in answers)+'</section>'
 else:
  utility={'cart':tr('Shopping cart','سلة التسوق'),'search':tr('Search','بحث'),'saved':tr('Favourites','المفضلة')}
  title=utility.get(key) or (support[key][l][0] if key in support else cat or tr('Trade enquiries & gift planning','طلبات التجارة وتخطيط الهدايا'))
  desc=support[key][l][1] if key in support else title+tr(' at Arabian SouQ Dubai. Compare options and request a WhatsApp quotation.',' من السوق العربي دبي. قارن الخيارات واطلب عرض سعر عبر واتساب.')
  head=f'<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{e(title)} | Arabian SouQ</title><meta name="description" content="{e(desc)}"><link rel="canonical" href="{url(file)}">'+''.join(f'<link rel="alternate" hreflang="{v}" href="{url(path(key,v))}">' for v in ['en','ar'])
  if key in utility:head+='<meta name="robots" content="noindex,follow">'
  else:xml=xml.replace('</urlset>',f'<url><loc>{url(file)}</loc></url></urlset>')
  if key in support:
   title,*ps=support[key][l]
   pic=dict(delivery='architecture',returns='gifting',privacy='oud',terms='fragrance',contact='architecture')[key]
   body=f'<div class="support"><article><h1>{title}</h1>'+''.join('<p>'+e(x)+'</p>' for x in ps)+'<a class="btn" href="https://wa.me/971503764345">WhatsApp</a></article></div>'
 if legacy:
  s=parse(path('home',l) if key=='buyers' else file)
  styles=' '.join(a.text for a in s.head.select('style'))+' '+(old/'collection.css').read_text()
  head+='<style>@scope (.legacy){'+styles+'}</style>'
  for n in s.main.select('section.hero,.asq-shop'):n.decompose()
  if key=='buyers':
   s.main.insert(0,Soup('<h1>'+title+'</h1>','html.parser'))
   extra=''.join(str(a) for a in s.body.find_all('script',recursive=False))
  for a in s.main.select('a[href]'):
   for x in ['en','ar']:
    if a['href'].startswith(path('home',x)+'#'):a['href']=a['href'].replace(path('home',x),path('buyers',x))
  body='<div class="legacy collection">'+str(s.main)+'</div>'
 else:body='<main>'+body+'</main>'
 head+='<link rel="stylesheet" href="theme.css"><script defer src="items.js"></script><script defer src="boutique.js"></script>'
 if key=='jewellery': body=tenstone.section(out,ar,items)+body
 put(file,f'<!doctype html><html lang="{l}" dir="{tr("ltr","rtl")}"><head>{head}</head><body data-route="{key}"><header>{header}</header>{body}<footer>{footer}</footer><dialog></dialog>{extra}</body></html>')
put('sitemap.xml',xml)
print(len(routes),'pages')

# Use the verified supplier originals for both static and interactive listings.
subprocess.run([sys.executable, str(here / "supplier20.py"), str(out)], check=True)
subprocess.run([sys.executable, str(here / "discovery22.py"), str(out)], check=True)
subprocess.run([sys.executable, str(here / "discover23.py"), str(out)], check=True)
subprocess.run([sys.executable, str(here / "detail25.py"), str(out)], check=True)
