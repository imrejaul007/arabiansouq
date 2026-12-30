"""Render the 10STONE public catalogue without substituting designs for other SKUs."""
from pathlib import Path
from html import escape as esc
from urllib.parse import quote
import json,shutil
here=Path(__file__).parent
def section(out,ar,items):
 def tr(en,arabic):return arabic if ar else en
 rows=json.loads((here/'tenstone/products.json').read_text())
 cards=[]
 for row in sorted(rows,key=lambda p:not p['available']):
  f=row["file"]
  shutil.copyfile(here/'tenstone'/f,out/f)
  name=esc(row['title'])
  sku=esc(row['sku'])
  category=row['type']
  msg=tr('Please confirm the AED price, photo and availability for ','يرجى تأكيد السعر بالدرهم والصورة والتوفر للقطعة ')+row['title']+' · 10STONE '+row['sku']+' · '+row['source']
  action=tr('Order via WhatsApp','اطلب عبر واتساب') if row['available'] else tr('Ask about restocking','استفسر عن التوفر')
  status='' if row['available'] else '<small>'+tr('Out of stock','غير متوفر')+'</small>'
  label=tr(category,'سوار' if category=='Bracelet' else 'قلادة')
  cards.append(f'''<article data-kind="{category}" id="stone-{row['id']}"><a href="{f}" aria-label="{name}"><img src="{f}" alt="{name}" loading="lazy" width="400" height="500"></a><span>{label} · <bdi>{sku}</bdi></span><h3 dir="auto">{name}</h3><a href="{row['source']}" class="ts-source">10STONE · INR {row['price']}</a>{status}<a class="ts-order" data-stone="{esc(msg)}" href="https://wa.me/971503764345?text={quote(msg,safe='')}">{action}</a></article>''')
 options=[]
 for p in items:
  if not p.get('house'):continue
  o=p['options'][0]
  title=p['house']+' · '+p['name']['en']+' · AED '+format(o['priceFils']/100,'.2f')
  options.append(f'<option value="{esc(title+" · "+o["sku"])}">{esc(title)}</option>')
 assert len(options)==22
 return f'''<section id="tenstone" class="wrap"><style>{(here/'tenstone.css').read_text()}</style>
 <h2>10STONE</h2><p>{tr("Prices shown in INR are from 10STONE India. Ask us for an AED quote including delivery. Perfumes are priced separately.","الأسعار بالروبية الهندية من متجر تن ستون الهندي. اطلب عرض سعر بالدرهم يشمل التوصيل. العطر بسعر منفصل.")}</p>
 <div class="ts-filters"><label>{tr('Jewellery','المجوهرات')}<select id="ts-kind"><option value="">{tr('All pieces','جميع القطع')}</option><option value="Pendant">{tr('Pendants','القلادات')}</option><option value="Bracelet">{tr('Bracelets','الأساور')}</option></select></label>
 <label>{tr('Pair with a perfume','أضف عطراً')}<select id="ts-scent"><option value="">{tr('Jewellery only','مجوهرات فقط')}</option>{''.join(options)}</select></label></div>
 <div class="ts-grid">{''.join(cards)}</div>
 <script>{(here/'tenstone.js').read_text()}</script>
 <h2>{tr('Arabian SouQ design concepts','تصاميم مقترحة من أرابيان سوق')}</h2></section>'''
