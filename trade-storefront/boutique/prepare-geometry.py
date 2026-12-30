from pathlib import Path
import re,json,sys
from PIL import Image
root=Path(sys.argv[1])
audit=root/'audit'
audit.mkdir(exist_ok=True)
files=sorted(file.name for file in root.glob('*.html'))
assert len(files)==234
(audit/'files.json').write_text(json.dumps(files))
for script in ('geometry.html','viewport.html'):
 (audit/script).write_bytes(Path(__file__).with_name(script).read_bytes())
sizes={}
for file in root.glob('*.webp'):
 with Image.open(file) as im:sizes[file.name]=im.size
def image(m):
 src=re.search('src="([^"]+)"',m[0])
 if not src:return m[0]
 w,h=sizes[src[1]]
 return m[0].replace(src[0],f'width="{w}" height="{h}" style="aspect-ratio:{w}/{h}"')
pages=[]
for name in json.load(open(audit/'files.json')):
 raw=(root/name).read_text()
 body=re.search('<body[^>]*>(.*)</body>',raw,re.S)[1]
 body=re.sub('<script.*?</script>','',body,flags=re.S)
 body=re.sub('<img[^>]*>',image,body)
 body=re.sub(r'url\\?\([^)]*\)','none',body)
 pages.append([name,re.search('lang="(.*?)"',raw)[1],re.search('data-route="(.*?)"',raw)[1],''.join(re.findall('<style.*?</style>',raw,re.S))+body])
(audit/'compact.json').write_text(json.dumps(pages,ensure_ascii=False))
