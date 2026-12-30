"""Render localized enquiry details and keep pack estimates in sync."""
from pathlib import Path
import json,sys
from html import escape
root=Path(sys.argv[1])
items=json.JSONDecoder().raw_decode((root/'items.js').read_text().removeprefix('const items='))[0]
tips={
'gifts':('Confirm the pieces, presentation box and any clothing sizes before choosing a delivery date.','تأكد من محتويات الهدية والعلبة ومقاسات الملابس قبل تحديد موعد التوصيل.'),
'perfume':('Check the bottle size and presentation. For gifts, ask whether the box shown is included.','تأكد من حجم الزجاجة والتغليف. للهدايا، اسأل إن كانت العلبة المعروضة مشمولة.'),
'oud':('For gifting, confirm the container and presentation box. Ask whether accessories are included.','للهدايا، تأكد من العبوة وعلبة التقديم واسأل عن الملحقات المشمولة.'),
'jewellery':('Check the dimensions, finish and fastening against a current photo of the selected piece.','تحقق من الأبعاد والطلاء ونوع الإغلاق بمراجعة صورة حديثة للقطعة المختارة.'),
'fashion':('Request garment measurements and a daylight photo of the fabric before confirming the size.','اطلب قياسات القطعة وصورة للقماش في ضوء النهار قبل تأكيد المقاس.'),
'fragrance':('Confirm the fill size, bottle and intended use of the selected fragrance.','تأكد من سعة العبوة وشكل الزجاجة والاستخدام المقصود للعطر المختار.')}
for item in items:
 for lang in ('en','ar'):
  f=root/item[lang]
  s=f.read_text()
  def t(en,ar): return ar if lang=='ar' else en
  a=s.index('<article><h1>',s.index('class="detail"'))+len('<article>')
  b=s.index('<label>',a)
  c=s.index('</label>',b)+len('</label>')
  o=item['options'][0]
  estimate=s.split('<p id="amount">')[1].split('</p>')[0]
  facts='<div class="pack-facts">'+s[a:b]
  facts+=f'<p><strong>{t("Before you order","قبل الطلب")}</strong><br>{t(*tips[item["category"]])}</p>'
  facts+=f'<p><strong>{t("Image","الصورة")}</strong> · {escape(item["caption"][lang])}</p>'
  facts+=s[b:c]+f'<div class="pack-ref">{t("Reference","الرمز")} · <bdi id="packCode">{escape(o["sku"])}</bdi></div></div>'
  facts+=f'<div class="pack-unit"><span id="unitEstimate">{estimate}</span> <small>{t("each","للوحدة")}</small></div>'
  s=s[:a]+facts+s[c:]
  s=s.replace('<p id="amount">'+estimate+'</p>',f'<div class="pack-total" aria-live="polite">{t("Subtotal","المجموع الفرعي")} · <span id="amount">{estimate}</span></div>')
  s=s.replace('<label>Quantity</label>','<label for="qty">Quantity</label>').replace('<label>الكمية</label>','<label for="qty">الكمية</label>')
  if lang=='ar':s=s.replace('aria-label="Decrease"','aria-label="تقليل الكمية"').replace('aria-label="Increase"','aria-label="زيادة الكمية"')
  f.write_text(s)
js=root/'boutique.js'
s=js.read_text()
key='const v = p.options[sel.value];'
assert s.count(key)==1
js.write_text(s.replace(key,key+"""
    if ($("#unitEstimate")) {
      $("#unitEstimate").textContent = price(v);
      $("#packCode").textContent = v.sku;
    }"""))
