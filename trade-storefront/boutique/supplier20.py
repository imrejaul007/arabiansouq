"""Run after build.py with the output directory. Optionally supply a verified JPEG cache."""
import hashlib, json, sys, re, urllib.request
from pathlib import Path
from html import escape
root=Path(sys.argv[1])
manifest={'visa-muri': [['https://cdn.shopify.com/s/files/1/0990/1096/9883/files/IMG_0306.jpg?v=1795284679', 'c705565942f339f8a034512b90a2adb4a60154659314e4d641ff8c72320b0209'], ['https://cdn.shopify.com/s/files/1/0990/1096/9883/files/o28.jpg?v=1767623070', 'c40009dced572d4d3398405e189e40448af74e1ad18e85640d2ed665b718a8e3'], ['https://cdn.shopify.com/s/files/1/0990/1096/9883/files/o30.jpg?v=1767623070', 'fbfb564a1033c599e71edc295029cf3d56c9a0b979689aaef9fa812ac91363c7'], ['https://cdn.shopify.com/s/files/1/0990/1096/9883/files/o29.jpg?v=1765580406', '95d3d2e8f019e724ec5651e43493be73c3904087b2e0c48ee85ed763cae0a5fa']], 'manipur-zura-triple-super': [['https://cdn.shopify.com/s/files/1/0990/1096/9883/files/IMG_0351.jpg?v=1795464572', 'c663d3640799029f385a4d0318134383b5aadd177eb3eadeec63b93254d4dcf6'], ['https://cdn.shopify.com/s/files/1/0990/1096/9883/files/o16.jpg?v=1765579607', '227c00943d7e8a0626065f2838cd39d05837107e178257bab050ef4666b3fb3d'], ['https://cdn.shopify.com/s/files/1/0990/1096/9883/files/o17.jpg?v=1765579607', '88ad9e819020bdfb05c784185fd57747fe0964b1d8a32582d19d88c8d7c1c64f'], ['https://cdn.shopify.com/s/files/1/0990/1096/9883/files/o18.jpg?v=1765579606', '2c274ff605ac896c6163efd15ab5189ca6ee67407241ab55ba7f1495032ba7bd']]}
path=root/'items.js'
data,tail=path.read_text().split(';\nconst support',1)
items=json.loads(data.split('=',1)[1])
for handle,photos in manifest.items():
    slug='selection-'+('visa-muri' if handle=='visa-muri' else 'zura-malaki-imphal')
    p=next(x for x in items if x['id']==slug)
    old=p['options'][0]['image']
    files=[]
    for i in [1,0,2,3]:
        url,digest=photos[i]
        name=f'{handle}-{i}.jpg'
        raw=(Path(sys.argv[2])/name).read_bytes() if len(sys.argv)>2 else urllib.request.urlopen(url,timeout=30).read()
        if hashlib.sha256(raw).hexdigest()!=digest:raise ValueError(name)
        (root/name).write_bytes(raw)
        files.append(name)
    p.update(photoRole='Supplier reference',design=False,caption={'en':'Raees Al Oud supplier photo. Confirm current batch and packaging.','ar':'صورة مرجعية من رئيس العود. تأكد من الدفعة الحالية والتغليف.'})
    for o in p['options']:
        o.update(image=files[0],views=files)
    for html in root.glob('*.html'):
        s=html.read_text()
        if old not in s:continue
        lang='ar' if html.stem=='ar' or html.stem.endswith('-ar') else 'en'
        badge='Reference' if lang=='en' else 'صورة مرجعية'
        s=re.sub('('+re.escape(old)+r'[^>]*><small>)[^<]+',lambda m:m[1]+badge,s)
        s=s.replace(old,files[0])
        if html.name==p[lang]:
            label=escape(p['caption'][lang])
            buttons=''.join(f'<button type="button" aria-label="{label} · {n+1}" aria-current="{str(n==0).lower()}" onclick="showPhoto(this)" data-caption="{label}"><img alt="" src="{file}"></button>' for n,file in enumerate(files))
            s,n=re.subn(r'<div class="views">.*?</small></div>',f'<div class="views"><div class="thumbs">{buttons}</div><small aria-live="polite">{label}</small></div>',s,count=1,flags=re.S)
            assert n==1
        html.write_text(s)
path.write_text('const items='+json.dumps(items,ensure_ascii=False)+';\nconst support'+tail)
