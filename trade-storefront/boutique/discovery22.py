"""Generate bilingual shopping guides and linked data after the supplier import."""
import sys,json,re
from pathlib import Path
from html import escape as e
from bs4 import BeautifulSoup as Soup
import xml.etree.ElementTree as ET
root=Path(sys.argv[1])
base='https://arabiansouq-sourcing.work848984.chatgpt.site/'
items=json.JSONDecoder().raw_decode((root/'items.js').read_text().removeprefix('const items='))[0]
byid={p['id']:p for p in items}
# Each entry is a buyer question, a direct answer and related routes.
guides={
'home':('How do I choose an Arabian gift in Dubai?','كيف أختار هدية عربية في دبي؟','For a personal scent, compare spray perfumes and attars. For a host who burns incense, choose oud by weight. For a wedding or company event, start with the number of recipients and your budget per gift.','للعطور الشخصية قارن بين العطر البخاخ والدهن العطري. لمحبي التبخير اختر العود حسب الوزن. لهدايا الأعراس والشركات ابدأ بعدد المستلمين وميزانية الهدية الواحدة.','perfume oud fragrance service-4 buyers'),
'all':('What does an AED estimate include?','ماذا يشمل السعر التقديري بالدرهم؟','The estimate is for the selected option. Check the bottle size, wood weight or set contents before comparing prices. Ask for delivery and any custom packaging separately.','السعر التقديري خاص بالخيار المحدد. تحقق من حجم الزجاجة أو وزن العود أو محتويات المجموعة قبل مقارنة الأسعار. اطلب تكلفة التوصيل والتغليف الخاص بشكل منفصل.','gifts perfume oud jewellery delivery'),
'perfume':('Which perfume should I give someone?','أي عطر أختار هدية؟','For a fresh floral scent, compare Barjeel with the woody floral notes of Taif. For a warmer gift, Majlis combines coffee and cardamom with amber. The Just Us box pairs two 30 ml perfumes.','لعطر زهري منعش، قارن بارجيل بطابع الطائف الزهري الخشبي. ولمحبي الدفء يجمع مجلس بين القهوة والهال والعنبر. تضم علبة جست أس عطرين سعة كل منهما ٣٠ مل.','rasm-al-rih-barjeel rasm-al-rih-taif rasm-al-rih-majlis just-us-couples-gift-box service-1'),
'oud':('How do I compare oud wood and bakhoor?','كيف أقارن بين خشب العود والبخور؟','Oud chips are pieces of aromatic wood. Bakhoor can include perfumed blends. Compare net weight in grams and request a close-up of the current batch. For a gift, check whether the burner is included.','رقائق العود قطع من الخشب العطري، وقد يتكون البخور من خلطات معطرة. قارن الوزن الصافي بالغرام واطلب صورة مقرّبة للدفعة الحالية. عند شراء هدية تحقق من وجود المبخرة ضمن المجموعة.','service-0 fragrance gifts delivery'),
'fragrance':('Is attar the same as a spray perfume?','هل الدهن العطري هو العطر البخاخ نفسه؟','Attar is an oil fragrance, while a spray uses an atomiser. Compare the volume in millilitres and ask about the applicator, concentration and intended use of the exact product.','الدهن العطري عطر زيتي، أما العطر البخاخ فيوزع الرذاذ عبر المرش. قارن الحجم بالملليلتر واسأل عن أداة الاستخدام والتركيز والاستعمال المخصص للمنتج.','perfume oud service-0 terms'),
'gifts':('What should I confirm in a gift set?','كيف أتحقق من محتويات طقم الهدية؟','Request one photo of the complete box, a list of pieces and the size of each bottle. For personalised sets, confirm the spelling of each name and the date the boxes must arrive.','اطلب صورة للعلبة كاملة وقائمة بالقطع وحجم كل زجاجة. للهدايا المخصصة تأكد من تهجئة كل اسم وموعد وصول العلب.','service-4 service-5 just-us-couples-gift-box buyers'),
'fashion':('How do I choose an abaya or jalabiya as a gift?','كيف أختار عباية أو جلابية هدية؟','Measure a garment that fits well from shoulder to hem. Compare its length, chest width and sleeve length with the selected style. Confirm fabric, colour and lining before adding perfume or jewellery.','قِس قطعة مناسبة من الكتف حتى الحافة، وقارن الطول وعرض الصدر وطول الكم بالموديل المختار. تأكد من القماش واللون والبطانة قبل إضافة العطر أو المجوهرات.','service-3 jewellery gifts returns'),
'jewellery':('How much does a jewellery and perfume pairing cost?','كم تبلغ تكلفة هدية تجمع بين المجوهرات والعطر؟','10STONE lists jewellery in Indian rupees. Perfume estimates are in UAE dirhams. Select a piece and an optional scent to request one AED quote including delivery. A restock enquiry does not reserve a piece.','تعرض تن ستون أسعار المجوهرات بالروبية الهندية وأسعار العطور التقديرية بالدرهم الإماراتي. اختر قطعة وعطراً اختيارياً لطلب عرض واحد بالدرهم يشمل التوصيل. الاستفسار عن عودة المنتج لا يحجز القطعة.','service-2 perfume gifts terms'),
'buyers':('How do I request a quote for corporate gifts?','كيف أطلب عرض سعر لهدايا الشركات؟','Send the quantity, target cost per box, delivery cities and deadline. List logo placement and any name cards. Ask for an itemised quote separating the products, artwork, packing and transport.','أرسل الكمية والميزانية للعلبة ومدن التوصيل والموعد النهائي. حدد موضع الشعار وبطاقات الأسماء المطلوبة. اطلب عرضاً يفصل تكلفة المنتجات والتصميم والتعبئة والنقل.','service-4 service-5 gifts delivery contact')}
services=['oud','perfume','jewellery','fashion','gifts','gifts']
labels={}
pages=[]
for f in sorted(root.glob('*.html')):
 raw=f.read_text()
 head=Soup(raw.split('</head>')[0].split('<head>')[1],'html.parser')
 lang=re.search(r'<html[^>]*lang="(en|ar)"',raw)[1]
 key=re.search('data-route="([^"]+)"',raw)[1]
 url=head.select_one('link[rel=canonical]')['href']
 if key.startswith('p/'):key=key[2:]
 label=Soup(re.search('<h1[^>]*>.*?</h1>',raw,re.S)[0],'html.parser').get_text(' ',strip=True)
 labels[key,lang]=(url,label)
 pages.append((f,key,lang,url,head,raw))
assert len(labels)==len(pages)==234
sitemap=[]
for f,key,lang,url,h,raw in pages:
 ar=lang=='ar'
 def tr(en,arabic):return arabic if ar else en
 def add(tag,attrs):
  n=h.new_tag(tag,attrs=attrs);h.append(n);return n
 def meta(k,v):
  attr='property' if k.startswith('og:') else 'name'
  n=h.find('meta',attrs={attr:k}) or add('meta',{attr:k})
  n['content']=v
 title=labels[key,lang][1]
 p=byid.get(key)
 eligible='noindex' not in (h.select_one('meta[name=robots]') or {}).get('content','')
 if eligible:sitemap.append(url)
 meta('robots',('index,follow,max-image-preview:large' if eligible else 'noindex,follow'))
 for n in h.select('link[hreflang]'):n.decompose()
 for code in ('en','ar','x-default'):
  add('link',{'rel':'alternate','hreflang':code,'href':labels[key,'ar' if code=='ar' else 'en'][0]})
 graph=[]
 for n in h.select('script[type="application/ld+json"]'):
  data=json.loads(n.string);n.decompose()
  for obj in data.get('@graph',[data]):
   if obj.get('@type') not in ('WebPage','CollectionPage','BreadcrumbList','ItemList'):
    obj.pop('@context',None);graph.append(obj)
   if obj.get('mainEntity',{}).get('@type')=='Product':graph.append(obj['mainEntity'])
 org={'@type':'Organization','@id':base+'#organization','name':'Arabian SouQ','url':base,'contactPoint':{'@type':'ContactPoint','contactType':'customer service','url':'https://wa.me/971503764345','availableLanguage':['English','Arabic']}}
 site={'@type':'WebSite','@id':base+'#website','url':base,'name':'Arabian SouQ','publisher':{'@id':org['@id']},'inLanguage':['en','ar']}
 desc=h.select_one('meta[name=description]')['content']
 q=answer=''
 links=[]
 if key in guides:
  en,arab,txt,arabtxt,related=guides[key]
  q,answer,links=tr(en,arab),tr(txt,arabtxt),related.split()
  if key not in ('home','all'):
   h.title.string=title+tr(' in Dubai | Arabian SouQ',' في دبي | السوق العربي')
   desc=answer if len(answer)<=170 else answer.rsplit('. ',1)[0]+'.'
   if len(desc)>175:desc=answer.split('. ')[0]+'.'
 elif key.startswith('service-'):
  cat=services[int(key[-1])]
  links=[cat,'buyers','delivery','terms']
 elif p:
  sizes=' / '.join(x['label'][lang] for x in p['options'])
  q=tr(f'How do I request {title}?',f'كيف أطلب {title}؟')
  answer=tr(f'Choose {sizes} and enter the quantity. Send the WhatsApp draft with your delivery city for a current photo, availability and final AED quote.',f'اختر {sizes} وحدد الكمية. أرسل مسودة واتساب مع مدينة التوصيل لطلب صورة حديثة وتأكيد التوفر والسعر النهائي بالدرهم.')
  cat=p['category']
  links=[cat,'delivery','returns','contact']
  if p.get('house'):
   peers=[i['id'] for i in items if i.get('house')==p['house']]
   if len(peers)>1:links.insert(1,peers[(peers.index(key)+1)%len(peers)])
  for product in graph:
   if product.get('@type')=='Product':
    product.update(url=url,description=p['info'][lang],**{'@id':url+'#product'})
    if len(p['options'])==1 and not p['options'][0]['sku'].startswith(('DEMO','CONCEPT')):product['sku']=p['options'][0]['sku']
 elif key=='contact':links=['buyers','delivery','returns','privacy']
 elif key in ('delivery','terms','privacy','returns'):links=['contact','buyers','all']
 meta('description',desc)
 for k,v in {'og:title':h.title.text,'og:description':desc,'og:url':url,'og:type':'website','og:site_name':'Arabian SouQ','og:locale':tr('en_AE','ar_AE'),'twitter:card':'summary_large_image'}.items():meta(k,v)
 if not h.select_one('meta[property="og:image"]'):meta('og:image',base+(p['options'][0].get('art') or p['options'][0]['image'] if p else 'hero.webp'))
 kind='CollectionPage' if key in guides and key!='buyers' else 'ContactPage' if key=='contact' else 'WebPage'
 page={'@type':kind,'@id':url+'#page','url':url,'name':h.title.text,'description':desc,'inLanguage':lang,'isPartOf':{'@id':site['@id']},'publisher':{'@id':org['@id']}}
 if kind=='CollectionPage':
  group=[i for i in items if (i.get('house') if key=='home' else key=='all' or i['category']==key)]
  page['mainEntity']={'@type':'ItemList','numberOfItems':len(group),'itemListElement':[{'@type':'ListItem','position':j,'name':i['name'][lang],'url':labels[i['id'],lang][0]} for j,i in enumerate(group,1)]}
 for obj in graph:
  if obj.get('@type') in ('Service','Product'):
   obj.setdefault('@id',url+'#service' if obj['@type']=='Service' else url+'#product')
   page['mainEntity']={'@id':obj['@id']}
 if key!='home':
  trail=['home']+([p['category']] if p else [])+[key]
  page['breadcrumb']={'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':j,'name':'Arabian SouQ' if k=='home' else labels[k,lang][1],'item':labels[k,lang][0]} for j,k in enumerate(trail,1)]}
 node=add('script',{'type':'application/ld+json'})
 node.string=json.dumps({'@context':'https://schema.org','@graph':[org,site,page,*graph]},ensure_ascii=False).replace('<','\\u003c')
 body=raw.split('</head>',1)[1]
 if links:
  nav=''.join(f'<a href="{labels[k,lang][0]}">{e(labels[k,lang][1])}</a>' for k in links)
  block='<aside class="asq-guide" aria-label="'+tr('Shopping guide','دليل التسوق')+'">'+(f'<h2>{e(q)}</h2><p>{e(answer)}</p>' if q else '')+'<div>'+nav+'</div></aside>'
  body=body.replace('<footer',block+'<footer',1)
 f.write_text(raw.split('<head>')[0]+'<head>'+str(h)+'</head>'+body)
assert len(set(sitemap))==len(sitemap)==88
(root/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join('<url><loc>'+u+'</loc></url>' for u in sorted(sitemap))+'</urlset>')
