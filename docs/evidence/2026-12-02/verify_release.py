import concurrent.futures
import json
import pathlib
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from html.parser import HTMLParser

BASE = 'https://arabiansouq.vercel.app'
GUIDES = [
    'ramadan-gifts-abu-dhabi-guide', 'choosing-abaya-gift-size',
    'jalabiya-fabrics-and-fit', 'choosing-jewellery-gift',
    'attar-and-dehn-al-oud', 'oud-chips-and-bakhoor',
    'choosing-tasbih-gift', 'packing-fragrance-clothes-jewellery',
    'corporate-ramadan-gift-planning', 'arabic-ramadan-gift-messages',
]

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.lang = self.direction = self.title = self.h1 = ''
        self.meta = {}
        self.links = []
        self.anchor_hrefs = []
        self.in_title = self.in_h1 = self.in_schema = False
        self.schema_text = ''
        self.schemas = []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'html': self.lang, self.direction = a.get('lang', ''), a.get('dir', '')
        if tag == 'meta': self.meta[a.get('name', a.get('property', ''))] = a.get('content', '')
        if tag == 'link': self.links.append(a)
        if tag == 'a': self.anchor_hrefs.append(a.get('href', ''))
        if tag == 'title': self.in_title = True
        if tag == 'h1': self.in_h1 = True
        if tag == 'script' and a.get('type') == 'application/ld+json':
            self.in_schema, self.schema_text = True, ''
    def handle_endtag(self, tag):
        if tag == 'title': self.in_title = False
        if tag == 'h1': self.in_h1 = False
        if tag == 'script' and self.in_schema:
            self.in_schema = False
            try: self.schemas.append(json.loads(self.schema_text))
            except ValueError: self.schemas.append({'invalid_json': True})
    def handle_data(self, data):
        if self.in_title: self.title += data
        if self.in_h1: self.h1 += data
        if self.in_schema: self.schema_text += data

def fetch(path):
    request = urllib.request.Request(BASE + path, headers={'User-Agent': 'ArabianSouQ-release-verification/1.0'})
    try:
        response = urllib.request.urlopen(request, timeout=45)
    except urllib.error.HTTPError as response:
        return {'path': path, 'status': response.code, 'headers': dict(response.headers), 'body': response.read().decode('utf-8'), 'url': response.url}
    return {'path': path, 'status': response.status, 'headers': dict(response.headers), 'body': response.read().decode('utf-8'), 'url': response.url}

def schema_types(value):
    if isinstance(value, list): return [kind for child in value for kind in schema_types(child)]
    if not isinstance(value, dict): return []
    own=value.get('@type', [])
    if isinstance(own,str): own=[own]
    return own + schema_types(value.get('@graph', []))

expected = {f'/{locale}{path}' for locale in ['en', 'ar'] for path in ['/ramadan-gifts', '/journal'] + ['/journal/' + slug for slug in GUIDES]}
extra = ['/en', '/ar', '/en/shop', '/ar/shop', '/en/gifts', '/en/gift-builder',
         '/en/research', '/ar/research', '/en/research/abaya-fit-and-length-guide', '/ar/research/abaya-fit-and-length-guide',
         '/en/ramadan-gifts?recipient=for-her', '/en/ramadan-gifts?after=invalid',
         '/en/ramadan-gifts/for-her', '/en/shop?after=invalid',
         '/feeds/google/en', '/feeds/google/ar', '/sitemap.xml', '/robots.txt',
         '/api/health', '/api/commerce/status', '/api/admin/editorial', '/api/admin/status']
paths = sorted(expected) + extra
results = []
failures = []
with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
    for response in pool.map(fetch, paths):
        path, body = response['path'], response.pop('body')
        headers = {k.lower(): v for k,v in response['headers'].items()}
        response['headers'] = {k: v for k,v in headers.items() if k in ['content-type', 'cache-control', 'retry-after', 'x-robots-tag', 'location']}
        if path.startswith(('/en', '/ar')):
            page = Page(); page.feed(body)
            response.update(lang=page.lang, direction=page.direction, title=page.title, h1=page.h1,
                            robots=page.meta.get('robots'), canonical=next((v.get('href') for v in page.links if v.get('rel') == 'canonical'), None),
                            alternates={v.get('hreflang'): v.get('href') for v in page.links if v.get('hreflang')},
                            schema_types=schema_types(page.schemas),
                            product_links=len({v for v in page.anchor_hrefs if '/products/' in v}))
            if path in expected:
                if response['status'] != 200 or 'noindex' in (response['robots'] or ''): failures.append(path + ': published page is not indexable HTTP200')
                if response['canonical'] != BASE + path: failures.append(path + ': canonical mismatch')
                if response['lang'] != path.split('/')[1]: failures.append(path + ': language mismatch')
                if response['direction'] != ('rtl' if path.startswith('/ar') else 'ltr'): failures.append(path + ': direction mismatch')
                if not page.h1 or not page.title: failures.append(path + ': missing heading/title')
                if '/journal/' in path and 'Article' not in response['schema_types']: failures.append(path + ': missing Article schema')
                if any(v.get('invalid_json') for v in page.schemas if isinstance(v,dict)): failures.append(path + ': invalid JSON-LD')
            elif 'noindex' not in (response['robots'] or ''): failures.append(path + ': expected noindex')
            if path in ['/en/shop', '/ar/shop'] and response['product_links'] == 0: failures.append(path + ': sample browsing disappeared')
        elif path == '/sitemap.xml':
            if response['status'] != 200: failures.append('sitemap: not HTTP200')
            root=ET.fromstring(body)
            urls={el.text for el in root.findall('{http://www.sitemaps.org/schemas/sitemap/0.9}url/{http://www.sitemaps.org/schemas/sitemap/0.9}loc')}
            response['url_count']=len(urls)
            response['urls']=sorted(urls)
            if urls != {BASE+p for p in expected}: failures.append('sitemap: unexpected or missing URLs')
        elif path == '/robots.txt':
            response['body']=body
            if BASE+'/sitemap.xml' not in body: failures.append('robots: missing sitemap')
        elif path.startswith('/feeds/'):
            if response['status'] != 503 or not headers.get('retry-after'): failures.append(path + ': incomplete commerce feed must fail retryably')
        elif path == '/api/admin/editorial':
            if response['status'] not in [401,403]: failures.append('editorial API: signed-out access not rejected')
            if 'no-store' not in headers.get('cache-control',''): failures.append('editorial API: missing no-store')
        else:
            data=json.loads(body); response['data']=data
            if response['status'] != 200: failures.append(path + ': not HTTP200')
            if path == '/api/health' and not data.get('database',{}).get('reachable'): failures.append('health: database unreachable')
            if path == '/api/commerce/status' and data.get('checkoutEnabled'): failures.append('checkout unexpectedly enabled')
            if path == '/api/admin/status' and data.get('setupAvailable'): failures.append('owner setup unexpectedly reopened')
        results.append(response)

report={'base':BASE,'checks':len(results),'failures':failures,'results':results}
target=pathlib.Path(__file__).with_name('live-release-checks.json'); target.write_text(json.dumps(report,ensure_ascii=False,indent=2))
print(json.dumps({'checks':len(results),'failures':failures,'report':str(target)},ensure_ascii=False,indent=2))
raise SystemExit(bool(failures))
