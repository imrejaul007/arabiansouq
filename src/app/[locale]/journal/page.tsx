import { GuideLinks } from "@/components/collection-guide-links";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, isLocale, localize } from "@/lib/catalog";
import { ramadanGuidebookBase } from "@/lib/content/ramadan-guidebook";
import { getPublishedGuides } from "@/lib/editorial-store";
import { launchReady, pageMetadata, text } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const metadata = pageMetadata(
    locale,
    text(locale, "The journal", "المجلّة"),
    text(
      locale,
      "Thoughtful stories about Arabian fragrance, personal style and the art of giving.",
      "حكايات مدروسة عن العطور العربية والأسلوب الشخصي وفنّ الإهداء.",
    ),
    "/journal",
  );
  return {
    ...metadata,
    robots: {
      index: launchReady() && (await getPublishedGuides()).length > 0,
      follow: launchReady(),
    },
  };
}

export default async function JournalPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const guides = await getPublishedGuides();

  return (
    <section className="container page-section">
      {locale==="ar"?<><style>{`
 .ed-68 { box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);align-items:center;gap:22px 4%;position:relative;isolation:isolate;width:100%;margin:0 auto 28px;background:#f6ead6;color:#3e2c22;padding:clamp(24px,4.4vw,84px) clamp(20px,6vw,112px);text-align:start;font:normal 17px/1.55 Arial,sans-serif;overflow-wrap:anywhere}
 .ed-68 *{box-sizing:border-box;min-width:0}
 .ed-68 .ed-cap{font:700 13px/1.45 "Courier New",monospace;color:#895939;letter-spacing:.11em;text-transform:uppercase}
 .ed-68 .ed-title{font:470 clamp(38px,5.2vw,90px)/1.03 Georgia,serif;color:#3e2c22;letter-spacing:-.042em;text-wrap:balance;margin:17px 0;max-width:21ch;text-transform:none}
 .ed-68 .ed-text{font:normal clamp(16px,1.35vw,22px)/1.5 Arial,sans-serif;color:#3e2c22;max-width:50ch;margin:0}
 .ed-68 .ed-plate{width:100%;max-width:470px;height:auto;display:block;color:#895939;justify-self:center;align-self:center}
 .ed-68 .ed-links{display:grid;grid-column:1/-1;grid-template-columns:repeat(auto-fit,minmax(min(100%,192px),1fr));gap:12px;align-items:stretch}
 .ed-68 .ed-links :is(a,label){display:flex;align-items:center;gap:13px;padding:15px 6px;color:#3e2c22;background:transparent;border:0;border-top:1px solid #895939;text-decoration:none;min-height:52px;margin:0;cursor:pointer;text-align:start}
 .ed-68 .ed-links span{color:#895939;font:700 14px/1.4 "Courier New",monospace}
 .ed-68 small{font:14px/1.5 Arial,sans-serif;grid-column:1/-1;color:#3e2c22}
 .ed-68 input[type=checkbox]{width:21px;height:21px;accent-color:#3e2c22;cursor:pointer}
 .ed-68 .ed-links strong{font:600 17px/1.36 Arial,sans-serif;letter-spacing:normal;color:#3e2c22}
 .ed-68 .ed-links a:after{content:"";width:8px;height:8px;margin-inline-start:auto;margin-inline-end:6px;border:solid #895939;border-width:2px 2px 0 0;transform:rotate(45deg);flex:none}
 .ed-68 .ed-links :is(a,label):hover strong{text-decoration:underline;text-underline-offset:4px}
 .ed-68 .ed-links :is(a:focus-visible,label:focus-within){outline:3px solid #895939;outline-offset:3px}
 .ed-68 .ed-links label:has(:checked) strong{text-decoration:line-through}
 .ed-68 {border-bottom:5px double #895939}.ed-68 .ed-cap{letter-spacing:.19em}.ed-68 .ed-links strong{font:400 24px/1.22 Georgia}@media(max-width:800px){.ed-68{display:flex;flex-direction:column;align-items:stretch;gap:16px;padding:24px 20px}.ed-68 .ed-plate{order:0;max-height:135px;height:auto}.ed-68 .ed-links{display:grid;grid-template-columns:1fr;gap:3px;margin:0}.ed-68 .ed-links :is(a,label){flex-direction:row;align-items:center;padding:10px;min-height:50px;border-width:1px}.ed-68 .ed-links span{font-size:14px}.ed-68 .ed-links strong{font-size:17px}.ed-68 .ed-title{letter-spacing:-.04em;margin:12px 0;font-size:clamp(32px,9vw,54px)}}.ed-68 .ed-title,.ed-68 .ed-cap,.ed-68 .ed-text,.ed-68 .ed-links strong{font-family:Tahoma,Arial,sans-serif;letter-spacing:normal;line-height:1.55}.ed-68 .ed-links a:after{transform:rotate(225deg)}`}</style><section className="ed-68" lang="ar" dir="rtl"><div><div className="ed-cap">مجلّة السوق العربي</div><h1 className="ed-title">هدايا رمضان</h1><p className="ed-text">اختَر العطر أو ابدأ برسالة قصيرة تعبّر عن المناسبة. تصفّح الأدلة قبل اختيار الهدية.</p></div><svg className="ed-plate" viewBox="0 0 360 260" aria-hidden="true" stroke="currentColor" strokeWidth="1.55" fill="none"><path d="M45 236V131Q45 80 180 14Q315 80 315 131V236"/><path d="M52 236V131Q52 85 180 20Q308 85 308 131V236"/><path d="M59 236V131Q59 90 180 26Q301 90 301 131V236"/><path d="M66 236V131Q66 95 180 32Q294 95 294 131V236"/><path d="M73 236V131Q73 100 180 38Q287 100 287 131V236"/><path d="M80 236V131Q80 105 180 44Q280 105 280 131V236"/><path d="M87 236V131Q87 110 180 50Q273 110 273 131V236"/><path d="M94 236V131Q94 115 180 56Q266 115 266 131V236"/><path d="M101 236V131Q101 120 180 62Q259 120 259 131V236"/><path d="M108 236V131Q108 125 180 68Q252 125 252 131V236"/><path fill="currentColor" d="M204 127A42 42 0 1 0 222 184A38 38 0 0 1 204 127Z"/></svg><div className="ed-links"><a href="/ar/ramadan-gifts/guidebook"><span>01</span><strong>دليل الهدايا</strong></a><a href="/ar/journal/arabic-ramadan-gift-messages"><span>02</span><strong>عبارات الإهداء</strong></a><a href="/ar/journal/attar-and-dehn-al-oud"><span>03</span><strong>العطر ودهن العود</strong></a></div><a className="text-link" href="/ar/research">تصفّح الأدلة البحثية</a></section></>:<div className="page-intro">
        <p className="eyebrow">
          {text(locale, "THE ARABIAN SOUQ JOURNAL", "مجلّة السوق العربي")}
        </p>
        <h1>
          {text(
            locale,
            "Ramadan gifts, thoughtfully chosen.",
            "هدايا رمضان، باختيار مدروس.",
          )}
        </h1>
        <p>
          {text(
            locale,
            "Practical guides to Ramadan gifts in Abu Dhabi: abayas, jalabiyas, jewellery, attar, oud and tasbih, with advice on fit, presentation and the words to include.",
            "أدلة عملية لاختيار هدايا رمضان في أبوظبي: العبايات والجلابيات والمجوهرات والعطور والعود والسبح، مع نصائح للمقاس والتغليف وكلمات الإهداء.",
          )}
        </p>
        <p>
          <Link
            className="text-link"
            href={`/${locale}${ramadanGuidebookBase}`}
          >
            {text(
              locale,
              "Read the Ramadan gift questions",
              "اقرأ الأسئلة عن هدايا رمضان",
            )}
          </Link>
        </p>
        <p>
          <Link href={`/${locale}/research`} className="text-link">
            {text(
              locale,
              "Explore reviewed research guides",
              "تصفّح الأدلة البحثية المراجعة",
            )}
          </Link>
        </p>
      </div>}
      {guides.length === 0 && (
        <p>
          {text(
            locale,
            "Our gift guides are being prepared. Please visit again soon.",
            "نعمل على إعداد أدلة الهدايا. تفضّل بزيارتنا قريباً.",
          )}
        </p>
      )}
      <div className="journal-grid">
        {guides.map((guide) => {
          const category = categories.find(
            (item) => item.id === guide.category,
          )!;
          return (
            <article className="journal-card" key={guide.slug}>
              <Link
                href={`/${locale}/journal/${guide.slug}`}
                className="journal-card-image"
                style={{ display: "block" }}
                aria-label={localize(guide.title, locale)}
              >
                <Image
                  src={guide.image}
                  alt=""
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw"
                />
              </Link>
              <p className="eyebrow">
                {localize(category.name, locale)} · {guide.readingMinutes}{" "}
                {text(locale, "MIN READ", "دقائق للقراءة")}
              </p>
              <h2>
                <Link href={`/${locale}/journal/${guide.slug}`}>
                  {localize(guide.title, locale)}
                </Link>
              </h2>
              <p>{localize(guide.excerpt, locale)}</p>
              <Link
                className="text-link"
                href={`/${locale}/journal/${guide.slug}`}
              >
                {text(locale, "Read the story", "اقرأ الحكاية")}
              </Link>
            </article>
          );
        })}
      </div>
      <GuideLinks locale={locale} />
    </section>
  );
}
