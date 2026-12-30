"""Keep enquiry data, option links and server-rendered pages aligned."""
import json,re,sys
from html import escape
from pathlib import Path
from urllib.parse import quote
root=Path(sys.argv[1])
base='https://arabiansouq-sourcing.work848984.chatgpt.site/'
items=json.JSONDecoder().raw_decode((root/'items.js').read_text().removeprefix('const items='))[0]
by_id={p['id']:p for p in items}
def url(f):
    return base+('' if f=='index.html' else f.removesuffix('.html'))
def option(p,o,l):
    return url(p[l])+'?sku='+quote(o['sku'],safe='')
feed=root/'catalogue.json'
d=json.loads(feed.read_text())
records=d['products']+d['requestListings']
assert len(records)==len(by_id)==94 and not d['payments']
pages={}
for row in records:
    p=by_id[row['id']]
    if 'options' in row:
        row.update(p)
    row.update(availability='confirmation_required',priceStatus='estimate',currency='AED',
               caption=p['caption'],urls={l:url(p[l]) for l in ('en','ar')})
    row['packLinks']=[]
    for o in p['options']:
        assert (root/o['image']).is_file()
        row['packLinks'].append(dict(sku=o['sku'],labels=o['label'],estimateFils=o.get('priceFils'),
            urls={l:option(p,o,l) for l in ('en','ar')}))
    for l in ('en','ar'):
        pages[p[l]]=(p,l)
feed.write_text(json.dumps(d,ensure_ascii=False))
js=root/'boutique.js'
code=js.read_text()
before='p[lang] === b.parentNode.querySelector("a").getAttribute("href")'
assert before in code
code=code.replace(before,'new URL(p[lang], location.href).pathname.replace(/\\.html$/, "") === b.parentNode.querySelector("a").pathname.replace(/\\.html$/, "")')
code+="""
// Keep dynamically rendered cards and language links on canonical routes.
function cleanRouteLinks(scope) {
  for (const a of scope.querySelectorAll('a[href*=".html"]')) {
    const raw = a.getAttribute('href');
    if (/^[a-z0-9-]+[.]html([?#]|$)/i.test(raw))
      a.setAttribute('href', '/' + raw.replace(/^index[.]html/, '').replace(/[.]html/, ''));
  }
}
cleanRouteLinks(document);
new MutationObserver(records => {
  for (const r of records) if (r.addedNodes.length) cleanRouteLinks(r.target);
}).observe(document.body,{childList:true,subtree:true});
"""
js.write_text(code)
for f in root.glob('*.html'):
    html=f.read_text()
    def canonical(m):
        assert (root/m[2]).is_file(), m[2]
        return m[1]+url(m[2])
    html=re.sub(r'(<a\b[^>]*?\bhref=")([a-zA-Z0-9-]+\.html)(?=["?#])',canonical,html)
    if f.name in pages:
        p,l=pages[f.name]
        ar=l=='ar'
        def t(en,arabic): return arabic if ar else en
        chunks=[]
        for o in p['options']:
            label=escape(o['label'][l])
            amount=o.get('priceFils')
            price=t('On request','عند الطلب') if not amount else t('Est. AED ','تقديري بالدرهم ')+format(amount/100,',.2f')
            chunks.append(f'<li><a href="{option(p,o,l)}">{label}</a><span>{price}</span><bdi>{escape(o["sku"])}</bdi></li>')
        title=t('Which option should I include in my request?','ما الخيار الذي أذكره في طلب التسعير؟')
        tip=t('Use the reference beside your preferred option. Include the quantity and delivery city on WhatsApp to confirm the current photo, stock and total including delivery.','استخدم الرمز بجانب الخيار المطلوب. أرسل الكمية ومدينة التوصيل عبر واتساب لتأكيد الصورة الحالية والتوفر والإجمالي مع التوصيل.')
        section=f'<section class="pack-list"><h2>{title}</h2><ul>{"".join(chunks)}</ul><p>{tip}</p></section>'
        marker='<aside class="asq-guide"'
        assert marker in html
        html=html.replace(marker,section+marker)
        html=re.sub(r'(<aside class="asq-guide"[^>]*><h2>.*?</h2><p>).*?</p>',lambda m:m[1]+escape(p['caption'][l])+'</p>',html)
        html=html.replace('How do I request ','What does the image show for ').replace('كيف أطلب ', 'ماذا تعرض صورة ')
    f.write_text(html)
