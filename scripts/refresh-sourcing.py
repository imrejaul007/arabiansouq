"""Build the bilingual static storefront from a pristine hosted export.
Run with Python 3.11 and beautifulsoup4: python scripts/refresh-sourcing.py dist preview
Writes a new directory only. Failed builds must never be published.
"""
import json
import sys
import shutil
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree
from bs4 import BeautifulSoup

src, out = map(Path, sys.argv[1:])
if out.exists() or src.resolve() in out.resolve().parents:
    raise ValueError("Choose an unused sibling directory")
def read(p):
    return BeautifulSoup(p.read_text(encoding="utf8"), "html.parser")

files = list(src.glob("*.html"))
assert len(files) == 58
pages = {p.name: read(p) for p in files}
shutil.copytree(src, out)
(out/"collection.css").write_text(Path(__file__).with_name("collection.css").read_text())
topics = [
 ("Choose oud chips, bakhoor or oil. Specify the weight per pack and ask if a burner is included.", "حدّد رقائق العود أو البخور أو الدهن والوزن لكل عبوة واسأل عن المبخرة."),
 ("Compare the fragrance family and bottle size. For a duo, check both bottle sizes.", "قارن العائلة العطرية والحجم وتأكّد من سعة كل زجاجة في الطقم الثنائي."),
 ("Include metal, finish, measurements and ring size system.", "اذكر المعدن والتشطيب والأبعاد ونظام قياس الخواتم."),
 ("Include fabric, colour and the quantity for each size.", "حدّد القماش واللون والكمية لكل مقاس."),
 ("Count wedding favours by guest or family. Add the event date, city and budget per box.", "حدّد توزيعات الزفاف لكل شخص أو عائلة وتاريخ الحفل والمدينة والميزانية لكل علبة."),
 ("Separate family boxes from individual Eid gifts and give the last acceptable arrival date.", "حدّد العلب العائلية والهدايا الفردية للعيد وآخر موعد مناسب للوصول.")
]
catalog = {}
for key in ("index.html", "ar.html"):
    for card in pages[key].select("#scents a"):
        catalog[card["href"]] = (card["data-house"], card.bdi.text, card["data-pack"], card.select("small")[-1].text)
assert len(catalog)==44
artwork=dict(zip(catalog,[0,1,2,3,4,5,6,3,1,4,5,6,7,2,4,1,8,2,3,4,7,8]*2,strict=True))
def art(page,key):
    n=artwork[key]
    return page.new_tag("span",attrs={"class":"art","aria-hidden":"true","style":f"--x:{n%3*50}%;--y:{n//3*50}%"})
assert (src/"accords.webp").exists()
for file, page in pages.items():
    ar = page.html["lang"]=="ar"
    def tr(en,arabic):
        return arabic if ar else en
    home = tr("index.html","ar.html")
    main = page.main
    caption=tr("Images illustrate the scent or occasion. Confirm packaging and availability by quotation.","الصور تعبّر عن الطابع العطري أو المناسبة. يُرجى تأكيد التغليف والتوافر بعرض سعر.")
    meta = page.select_one("meta[name=description]")
    script = page.select_one("script[type='application/ld+json']")
    data = json.loads(script.string)
    url = page.select_one("link[rel=canonical]")["href"]
    if home==file:
        page.body["class"] = ["collection"]
        page.title.string = tr("Perfumes, oud and Arabian gifts | Arabian SouQ","عطور وعود وهدايا عربية | Arabian SouQ")
        meta["content"] = tr("Compare 22 fragrances by family, brand and size. Request a quote for wedding favours, oud or Eid gifts.","قارن 22 عطراً حسب العائلة والعلامة والحجم. اطلب عرض سعر لتوزيعات الزفاف والعود وهدايا العيد.")
        page.select_one(".rail").decompose()
        hero = main.select_one(".hero")
        hero.img["fetchpriority"]="high"
        hero.h1.string=tr("Fragrance & gifts","عطور وهدايا")
        hero.select_one(".cta")["href"]="#perfumes"
        hero.select_one(".cta").string=tr("Explore 22 fragrances","تصفّح 22 عطراً")
        for link in hero.select("a:not(.cta)"):
            link.decompose()
        section = page.new_tag("section",attrs={"class":"desk collection-grid"})
        # Move entire original nodes, including all links and data attributes.
        for selector in ("#perfumes","#scent-filter","#scent-count","#scents"):
            section.append(page.select_one(selector).extract())
        section.h2.string=tr("Compare fragrances","قارن العطور")
        hero.insert_after(section)
        notice=page.new_tag("p",attrs={"class":"caption"})
        notice.string=caption
        section.h2.insert_after(notice)
        for card in section.select("#scents a"):
            card.insert(0,art(page,card["href"]))
            card["data-key"]+=" "+read(src/card["href"].replace("-ar.html",".html")).main.p.text
            label=page.new_tag("span",attrs={"class":"open-product"})
            label.string=tr("View & enquire","التفاصيل والسعر")
            card.append(label)
        for js in page.select("script:not([type])"):
            js.string=js.text.replace("document.querySelector('form')","document.querySelector('main > form[action]')")
        assert page.select_one("main > form[action]")
    else:
        nav=page.new_tag("nav",attrs={"class":"browse"})
        for fragment,label in [("#perfumes",tr("Fragrances","العطور")),("#range",tr("Gift enquiry","طلب هدايا")),("#quote-list",tr("Quote list","قائمة التسعير"))]:
            a=page.new_tag("a",href=home+fragment)
            a.string=label
            nav.append(a)
        main.h1.insert_before(nav)
        if file in catalog:
            house,name,size,family=catalog[file]
            page.title.string=f"{house} · {name} · {size} · {family} | Arabian SouQ"
            meta["content"]=f"{house} {name} · {size} · {family}. "+tr("Ask for a price and stock check for your destination.","اطلب تأكيد السعر والتوافر لوجهتك.")
            data["mainEntity"]={"@type":"Product","name":name,"brand":{"@type":"Brand","name":house},"size":size,"category":family,"url":url,"description":meta["content"]}
            panel=page.new_tag("section",attrs={"class":"feature"})
            fig=page.new_tag("figure")
            fig.append(art(page,file))
            note=page.new_tag("figcaption")
            note.string=caption
            fig.append(note)
            panel.append(fig)
            info=page.new_tag("div")
            panel.append(info)
            main.h1.insert_before(panel)
            for child in list(panel.next_siblings):
                if child.name in ("section","script","h2"): break
                info.append(child.extract())
            main.select_one("form[action]")["class"]=["destination"]
        else:
            meta["content"]=main.p.string=topics[int(file[8])][ar]
    data.update(name=page.title.text,description=meta["content"],url=url)
    script.string=json.dumps(data,ensure_ascii=False).replace("</","<\\/")
    page.head.append(page.new_tag("link",rel="stylesheet",href="collection.css"))
    page.head.append(page.new_tag("link",rel="alternate",hreflang="x-default",href=page.select_one("link[hreflang=en]")["href"]))
    for prop,value in [("title",page.title.text),("description",meta["content"]),("url",url),("image",url.rsplit("/",1)[0]+"/hero.webp")]:
        page.head.append(page.new_tag("meta",attrs={"property":"og:"+prop,"content":value}))
    (out/file).write_text(str(page),encoding="utf8")

# Validate serialized output, independent of the in-memory tree.
built={key: read(out/key) for key in pages}
urls={node.text for node in ElementTree.parse(out/"sitemap.xml").iter() if node.tag.endswith("}loc")}
assert len(urls)==len(built)
for key,doc in built.items():
    assert doc.select_one("link[rel=canonical]")["href"] in urls
    assert len(doc.select("h1"))==1
    assert len(doc.select("select[name=dest] option"))==197
    if key in ("ar.html","index.html"):
        links=[a["href"] for a in doc.select("#scents a[data-house]")]
        assert len(links)==len(set(links))==22 and all(p in catalog for p in links)
        assert doc.select_one("#scent-filter") and doc.select_one("#quote-list")
    if key in catalog:
        assert doc.select_one("a[href*='wa.me/']")
        assert json.loads(doc.select_one("script[type='application/ld+json']").text)["mainEntity"]["@type"]=="Product"
    for link in doc.select("a[href]"):
        target=urlsplit(link["href"])
        if target.netloc or target.scheme: continue
        dest=built[target.path or key]
        assert not target.fragment or dest.find(id=target.fragment),(key,target)
print("Checked all 58 pages and 44 localized product links.")
