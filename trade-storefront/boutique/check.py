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
