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
 if r['AED estimate']=='Enquiry':
  assert o['sku']=='just-us-couples-gift-box' and o['componentFils']==13800 and not o.get('priceFils')
 else:
  assert Decimal(r['AED estimate'])*100==o['priceFils'],o['sku']
 for name in o.get('views',[]) or [o['image']]:
  assert (root/name).read_bytes()[8:12]==b'WEBP',name
for p in items:
 first=p['options'][0]
 for lang in ('en','ar'):
  s=Soup((root/p[lang]).read_text(),'html.parser')
  assert [img['src'] for img in s.select('.thumbs img')]==first.get('views',p.get('gallery',[]))
  assert first['sku'] in unquote(s.select_one('#direct')['href'])
  assert len(s.select('#choice option'))==len(p['options'])
print(len(options),'options checked against register')
