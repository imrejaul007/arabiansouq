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
      <div className="page-intro">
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
      </div>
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
