import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, isLocale, localize } from "@/lib/catalog";
import { guides } from "@/lib/editorial";
import { pageMetadata, text } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(
    locale,
    text(locale, "The journal", "المجلّة"),
    text(
      locale,
      "Thoughtful stories about Arabian fragrance, personal style and the art of giving.",
      "حكايات مدروسة عن العطور العربية والأسلوب الشخصي وفنّ الإهداء.",
    ),
    "/journal",
  );
}

export default async function JournalPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <section className="container page-section">
      <div className="page-intro">
        <p className="eyebrow">
          {text(locale, "THE ARABIAN SOUQ JOURNAL", "مجلّة السوق العربي")}
        </p>
        <h1>{text(locale, "A little inspiration.", "قليلٌ من الإلهام.")}</h1>
        <p>
          {text(
            locale,
            "Stories for choosing thoughtfully, dressing with ease and giving with meaning.",
            "حكايات للاختيار بعناية، والأناقة براحة، والإهداء بمعنى.",
          )}
        </p>
        <p>
          <Link href={`/${locale}/research`} className="text-link">
            {text(
              locale,
              "Explore our 105 research guides",
              "اكتشف ١٠٥ أدلة بحثية",
            )}
          </Link>
        </p>
      </div>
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
    </section>
  );
}
