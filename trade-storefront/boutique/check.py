from pathlib import Path
import json,sys
from bs4 import BeautifulSoup as Soup
import xml.etree.ElementTree as ET
root=Path(sys.argv[1])
urls=[n.text for n in ET.parse(root/'sitemap.xml').iter() if n.tag.endswith('loc')]
assert len(urls)==len(set(urls))
pages=[p for p in root.glob('*.html') if p.name not in ('qa8.html','mob8.html')]
assert len(pages)==234
for f in pages:
 s=Soup(f.read_text(),'html.parser')
 assert len(s.select('h1'))==1 and s.header and s.footer,f
 for a in s.select('a[href],img[src],script[src]'):
  h=a.get('href',a.get('src')).split('#')[0].split('?')[0]
  if h and not h.startswith(('http','tel:','mailto:','/')):assert (root/h).is_file(),(f,h)
 assert 'stripe' not in str(s).lower()
 canonical=s.select_one('link[rel=canonical]')['href']
 robot=s.select_one('meta[name=robots]')
 assert (canonical in urls)==(not robot or 'noindex' not in robot['content']),f
 if s.body['data-route'].startswith('p/'):
  assert s.select_one('#proof')['href'].startswith('https://wa.me/971503764345?text=')
  assert s.select_one('#direct')['href'].startswith('https://wa.me/971503764345?text=')
 for node in s.select('script[type="application/ld+json"]'):json.loads(node.string)
print(len(pages),'pages',len(urls),'indexed candidates')

# Treat the register as a consistency check, not external price approval.
import csv
from decimal import Decimal
from urllib.parse import unquote
register=list(csv.DictReader((Path(__file__).parent/'inventory.csv').open()))
items=json.JSONDecoder().raw_decode((root/'items.js').read_text().removeprefix('const items='))[0]
options=[o for p in items for o in p['options']]
assert len(items)==94 and len(register)==len(options)==161
for o,r in zip(options,register,strict=True):
 assert o['sku']==r['SKU']
 assert Decimal(r['AED estimate'])*100==o['priceFils']>0,o['sku']
 if o['sku']=='just-us-couples-gift-box':
  assert o['priceFils']==4900 and 'componentFils' not in o
 for name in o.get('views',[]) or [o['image']]:
  from PIL import Image
  with Image.open(root/name) as image:
   assert image.format=={'.webp':'WEBP','.jpg':'JPEG'}[Path(name).suffix],name
   image.load()
for p in items:
 first=p['options'][0]
 for lang in ('en','ar'):
  s=Soup((root/p[lang]).read_text(),'html.parser')
  assert [img['src'] for img in s.select('.thumbs img')]==first.get('views',p.get('gallery',[]))
  assert first['sku'] in unquote(s.select_one('#direct')['href'])
  assert len(s.select('#choice option'))==len(p['options'])
print(len(options),'options checked against register')

import PIL.Image
references=list(csv.DictReader((Path(__file__).parent/'price-sources.csv').open()))
assert len(references)==len({r['Product'] for r in references})==22
for r in references:
 item=next(p for p in items if p['id']==r['Product'])
 assert item['options'][0]['priceFils']==Decimal(r['AED reference on 2026-12-30'])*100
for f in root.glob('*.webp'):
 with PIL.Image.open(f) as im: im.load()
for item in items:
 if 'house' not in item:continue
 for lang in ('en','ar'):
  s=Soup((root/item[lang]).read_text(),'html.parser')
  summary=s.select_one('meta[name=description]')['content']
  assert summary==s.select_one('meta[property="og:description"]')['content']
  graph=json.loads(s.select_one('script[type="application/ld+json"]').string)['@graph']
  assert summary==next(n['description'] for n in graph if n.get('@type')=='WebPage')
print('44 fragrance metadata checks passed')
known={}
links={}
for f in pages:
 s=Soup(f.read_text(),'html.parser')
 url=s.select_one('link[rel=canonical]')['href']
 assert url not in known
 alt={a['hreflang']:a['href'] for a in s.select('link[hreflang]')}
 assert set(alt)=={'ar','en','x-default'} and alt['x-default']==alt['en'] and alt[s.html['lang']]==url
 known[url]=alt
 graph=json.loads(s.select_one('script[type="application/ld+json"]').string)['@graph']
 page=next(n for n in graph if n.get('@id')==url+'#page')
 assert page['description']==s.select_one('meta[name=description]')['content']
 assert page['inLanguage']==s.html['lang'] and page['url']==url and s.title.text==page['name']
 assert s.select_one('meta[property="og:url"]')['content']==url
 assert (root/s.select_one('meta[property="og:image"]')['content'].split('/')[-1]).is_file(),f
 links[url]=[a['href'] for a in s.select('.asq-guide a')]
for url,alt in known.items():
 assert known[alt['ar']]==known[alt['en']]==alt
 assert all(u in known for u in links[url])
assert set(urls)<=known.keys()
print(len(known),'canonical pages and reciprocal language sets,',sum(map(len,links.values())),'guide links')
