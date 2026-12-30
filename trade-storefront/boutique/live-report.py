import csv,json,sys
from html import escape
from pathlib import Path
from PIL import Image
folder=Path(sys.argv[1])
docs=[]
for record in sorted(folder.glob('*.json')):
 data=json.loads(record.read_text())
 image=record.with_suffix('.jpg')
 with Image.open(image) as im:
  im.verify()
  assert im.size==(data['width'],data['height'])
 assert not data['errors'] and not data['broken'] and not data['overflow'] and data['status']==200
 docs.append(data)
for image in folder.glob('*.jpg'):
 if not image.with_suffix('.json').exists():image.unlink()
keys=['file','url','lang','status','width','height','images','broken','overflow','errors','main','hero','title','card','product','buy','footer']
with (folder/'checks.csv').open('w') as stream:
 w=csv.DictWriter(stream,fieldnames=keys,extrasaction='ignore')
 w.writeheader()
 w.writerows(docs)
links=''.join(f'<option value="{Path(d["file"]).stem}.jpg">{escape(d["file"])}</option>' for d in docs)
(folder/'index.html').write_text(f'<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Arabian SouQ</title><style>body{{margin:0;text-align:center;background:#eee}}header{{position:sticky;top:0;padding:14px;color:white;background:#192f24;font:16px Georgia}}select{{padding:10px;max-width:70vw}}img{{max-width:100%}}</style><header>Arabian SouQ · {len(docs)} / 234 <select onchange="show()">{links}</select></header><a><img></a><script>function show(){{document.querySelector("a").href=document.querySelector("img").src=document.querySelector("select").value;scrollTo(0,0)}}show()</script>')
assert len(set(d['url'] for d in docs))==234,len(docs)
