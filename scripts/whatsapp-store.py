"""Extend the existing Arabian SouQ public static build. Run from repository root."""
import csv, json, re, sys, shutil
from pathlib import Path
from html import escape as e
from urllib.parse import quote

out=Path(sys.argv[1])
base='https://arabiansouq-sourcing.work848984.chatgpt.site/'
def read(p): return json.loads(Path(p).read_text())
def put(name,s): (out/name).write_text(s)
catalog=read(out/'catalogue.json')
assert catalog['desk']=='arabiansouq' and catalog['payments'] is False
assert len(catalog['products'])==22
studio=read('src/lib/studio-images.json')
supplier=read('src/lib/supplier-photos.json')
data={}
for filename,key in [('demo-catalogue','records'),('demo-catalogue-batch-02','products'),('merchant-catalogue-batch-01','items'),('ramadan-gift-draft-batch-2027','records'),('ramadan-gifts-20-concepts',None)]:
 rows=read('data/'+filename+'.json')
 for row in (rows[key] if key else rows):
  a=row.get('payload',row)
  data[re.sub('^demo2-','selection-',re.sub('^demo-','design-',a['slug']))]=a

items=[]
for row in csv.DictReader(open('docs/product-photo-register.csv')):
 slug=row['Page'].split('/')[-1]
 a=data[slug]
 variants={v['sku']:v['label'] for v in a.get('variants',[])}
 opts=[]
 for sku,option in zip(row['SKUs'].split(' | '),row['Options'].split(' | '),strict=True):
  label=variants.get(sku) or {'en':option,'ar':'علبة هدايا مقترحة' if option=='Proposed gift set' else 'علبة هدايا'}
  if variants: assert sku in variants,sku
  photo=None
  for directory,source in [('studio',studio),('supplier',supplier)]:
   names=source.get(a['slug'],{}).get('options',{}).get(sku,[])
   if names:
    directory='products' if names[0] in ('zura-yaumi','seyufi-salla-naqwah') else directory
    photo=Path('public/images')/directory/(names[0]+'.webp')
    if photo.exists():break
  if not photo or not photo.exists():
   src=a.get('image','')
   photo=Path('public'+src) if src.startswith('/images/') else Path('public/images/gifting.webp')
  assert photo.is_file(),photo
  dest='asq-'+photo.parent.name+'-'+photo.name
  shutil.copyfile(photo,out/dest)
  opts.append(dict(sku=sku,label=label,image=dest))
 items.append(dict(id=slug,name=a.get('name') or a['title'],category=a.get('category','gifts'),options=opts,design=not opts[0]['sku'].startswith('ASQ-'),en=slug+'.html',ar=slug+'-ar.html'))
assert len(items)==72
print('options',sum(len(x['options']) for x in items))
catalog['requestListings']=items
catalog['ordering']={'channel':'WhatsApp','requiresConfirmation':True,'payments':False,'number':'+971503764345'}
put('catalogue.json',json.dumps(catalog,ensure_ascii=False))
for name in ['order.js','order.css']: shutil.copyfile(Path('trade-storefront')/name,out/name)
assets='<link rel="stylesheet" href="order.css"><script defer src="order.js"></script>'
topics=read('src/lib/gift-decisions.json')
for lang in ('en','ar'):
 ar=lang=='ar'
 t=lambda x,y:y if ar else x
 home=t('index.html','ar.html')
 alt=t('ar','en')
 suffix=t('','-ar')
 shop='shop'+suffix+'.html'
 title=t('Shop by WhatsApp','اطلب عبر واتساب')
 nav=f'<nav class="asq-nav"><a href="{home}">Arabian SouQ</a><a href="{shop}">{title}</a></nav>'
 note=t('Send your request in WhatsApp. We’ll confirm the exact item, stock, price and delivery before accepting your order.','أرسل الطلب في واتساب. سنؤكد المنتج والتوفر والسعر والتوصيل قبل قبول الطلب.')
 def shell(slug,name,body,design=False):
  url=slug+suffix
  other=slug+t('-ar','')
  return f'''<!doctype html><html lang="{lang}" dir="{t('ltr','rtl')}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{e(name)} | Arabian SouQ</title><meta name="description" content="{e(name)} · {note}"><meta name="robots" content="{('noindex' if design else 'index')},follow"><link rel="canonical" href="{base}{url}"><link rel="alternate" hreflang="en" href="{base}{slug}"><link rel="alternate" hreflang="ar" href="{base}{slug}-ar"><link rel="alternate" hreflang="x-default" href="{base}{slug}"><link rel="alternate" type="application/json" href="catalogue.json">{assets}</head><body class="asq-page"><header>{nav}<a href="{other}.html" lang="{alt}">{t('العربية','English')}</a></header><main>{body}</main></body></html>'''
 def panel(product,name,options):
  label=t('Order via WhatsApp','اطلب عبر واتساب')
  intro=t('I would like to order. Please confirm price, availability and delivery.','أرغب في الطلب. يرجى تأكيد السعر والتوفر والتوصيل.')
  if product.get('design'):
   label=t('Request this design on WhatsApp','استفسر عن التصميم عبر واتساب')
   intro=t('Can you supply this design? Please confirm specifications, price and delivery.','هل يمكن توفير هذا التصميم؟ يرجى تأكيد المواصفات والسعر والتوصيل.')
  def line(o):return o['label'][lang]+' · '+o['sku']
  choice=''.join(f'<option data-photo="{o.get("image","")}" value="{e(line(o))}">{e(o["label"][lang])}</option>' for o in options)
  msg=intro+'\n'+name+'\n'
  qty=t('Quantity','الكمية')
  city=t('Delivery city','مدينة التوصيل')
  default=quote(msg+line(options[0])+'\n'+qty+': 1\n'+city+': …',safe='')
  return f'''<section class="asq-order" data-msg="{e(msg)}" data-qty="{qty}" data-city="{city}"><label>{t("Option","الخيار")}<select>{choice}</select></label><label>{qty}<input type="number" min="1" max="9999" value="1" required></label><label>{city} <small>{t("(optional)","(اختياري)")}</small><input type="text" maxlength="70" autocomplete="address-level2"></label><a class="asq-send" target="_blank" rel="noopener noreferrer" href="https://wa.me/971503764345?text={default}">{label}</a><small role="status">{note}</small></section>'''
 cats={'perfume':t('Perfumes','العطور'),'oud':t('Oud & incense','العود والبخور'),'fragrance':t('Oils & attars','الدهون والعطور الزيتية'),'fashion':t('Clothing','الملابس'),'jewellery':t('Jewellery','المجوهرات'),'gifts':t('Gift ideas','أفكار هدايا')}
 cards=[]
 for p in catalog['products']:
  page=out/p[lang]
  s=page.read_text()
  name=p['house']+' · '+p['name']
  if 'class="asq-order"' not in s:
   pat=r'<p><a href="https://wa.me/971503764345\?text=[^"]+"[^>]*>[^<]*</a></p>'
   s,n=re.subn(pat,lambda _:panel(p,name,[dict(label={lang:p['size']},sku=p['id'])]),s)
   assert n==1,p['id']
   s=s.replace('</head>',assets+'</head>').replace('</h1>','</h1>'+f'<a href="{shop}">{title}</a>',1)
   page.write_text(s)
  cards.append(('perfume',f'<a href="{p[lang]}"><small>{p["house"]}</small><b>{p["name"]}</b>{p["size"]}</a>'))
 for p in items:
  name=p['name'][lang]
  cat=p['category']
  a=data[p['id']]
  info=a.get('proposedContents') or a.get('contents') or {}
  detail=info.get(lang,'') if isinstance(info,dict) else ''
  if isinstance(detail,list):detail=' · '.join(detail)
  status=t('Design reference','تصميم مقترح') if p['design'] else t('Availability on request','التوفر عند الطلب')
  img=p['options'][0]['image']
  cards.append((cat,f'<a href="{p[lang]}"><img alt="" loading="lazy" src="{img}"><small>{status}</small><b>{e(name)}</b></a>'))
  related=[x for x in items if x['category']==cat and x!=p]
  i=items.index(p)%len(related)
  links=''.join(f'<a href="{x[lang]}">{e(x["name"][lang])}</a>' for x in (related+related)[i:i+3])
  question=topics[{'oud':0,'fragrance':1,'fashion':3,'gifts':5,'jewellery':2}[cat]]
  body=f'''<div class="asq-feature"><figure><img src="{img}" alt="{e(name)}"><figcaption>{t("Reference image. Confirm the actual item and packaging.","صورة توضيحية. تأكد من المنتج والتغليف الفعليين.")}</figcaption></figure><article><a href="{shop}#{cat}">{cats[cat]}</a> · {status}<h1>{e(name)}</h1><p>{e(detail)}</p>{panel(p,name,p["options"])}</article></div><h2>{question[int(ar)]}</h2><p>{question[2+int(ar)]}</p><h2>{t("Compare alternatives","قارن الخيارات")}</h2><div class="asq-grid">{links}</div>'''
  put(p[lang],shell(p['id'],name,body,p['design']))
 menu=''.join(f'<a href="#{k}">{v}</a>' for k,v in cats.items())
 groups=''.join(f'<section id="{k}"><h2>{v}</h2><div class="asq-grid">'+''.join(card for cat,card in cards if cat==k)+'</div></section>' for k,v in cats.items())
 put(shop,shell('shop',title,f'<h1>{title}</h1><p>{note}</p><label>{t("Search all 94 listings","ابحث في ٩٤ منتجاً وتصميماً")}<input id="asq-find" type="search"></label><output aria-live="polite"></output><nav class="asq-nav">{menu}</nav>{groups}'))
 for file in [home]+[s['path'] for s in next(x for x in catalog['pages'] if x['lang']==lang)['services']]:
  s=(out/file).read_text()
  if 'class="asq-shop"' not in s:
   s=s.replace('</head>',assets+'</head>').replace('</h1>',f'</h1><a class="asq-shop" href="{shop}">{title} · 94</a>',1)
   put(file,s)
xml=(out/'sitemap.xml').read_text()
for slug in ['shop','zura-yaumi','seyufi-salla-naqwah']:
 for tail in ['','-ar']:
  loc=base+slug+tail
  if '<loc>'+loc+'</loc>' not in xml:xml=xml.replace('</urlset>',f'<url><loc>{loc}</loc></url></urlset>')
put('sitemap.xml',xml)
