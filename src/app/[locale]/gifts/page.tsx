import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { cache } from "react";
import { isLocale, type Locale } from "@/lib/catalog";
import { getCatalogPage } from "@/lib/store-catalog";
import { ProductCard } from "@/components/product-card";
import { text, pageMetadata, launchReady } from "@/lib/site";
import { isStoreIndexable } from "@/lib/site-indexing";
const loadGifts = cache(async (locale: Locale) => {
  const indexable = await isStoreIndexable();
  const result = await getCatalogPage({
    locale,
    first: 8,
    query: "category:gifts",
    includeSamples: !indexable,
  });
  return result.products;
});
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const products = await loadGifts(locale);
  const indexable =
    products.some((product) => !product.sample) && (await isStoreIndexable());
  return {
    ...pageMetadata(
      locale,
      text(locale, "The gift edit", "عالم الهدايا"),
      text(
        locale,
        "Thoughtful fragrance, jewellery and fashion gifts for meaningful moments.",
        "هدايا عطور ومجوهرات وأزياء للحظات التي تستحقّ.",
      ),
      "/gifts",
    ),
    robots: { index: indexable, follow: launchReady() },
  };
}
export default async function Gifts({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const products = await loadGifts(locale);
  return (
    <>
      <section className="gift-feature">
        <div className="gift-feature-copy">
          <p className="eyebrow">
            {text(
              locale,
              "FOR THE PEOPLE WHO MEAN THE MOST",
              "لمن يعني لك الكثير",
            )}
          </p>
          <h1>
            {text(locale, "A gift.", "هدية.")}
            <br />
            <em>{text(locale, "A little of your heart.", "وشيءٌ من قلبك.")}</em>
          </h1>
          <p>
            {text(
              locale,
              "For Ramadan, Eid, a celebration or an ordinary day made special. Discover thoughtful combinations from our houses.",
              "لرمضان والعيد والمناسبات السعيدة، أو ليوم عادي يصبح مميّزًا. اكتشف مجموعات مختارة من علاماتنا.",
            )}
          </p>
          <Link className="button light" href={`/${locale}/gift-builder`}>
            {text(locale, "Create your own selection", "كوّن اختياراتك")}
          </Link>
          <Link className="text-link" href={`/${locale}/ramadan-gifts`}>
            {text(
              locale,
              "Explore Ramadan gift ideas",
              "اكتشف أفكار هدايا رمضان",
            )}
          </Link>
          <Link
            className="text-link"
            href={`/${locale}/ramadan-gifts#gift-concepts`}
          >
            {text(
              locale,
              "Preview Ramadan gift-box designs",
              "شاهد تصوّرات صناديق هدايا رمضان",
            )}
          </Link>
        </div>
        <div className="gift-feature-image">
          <Image
            src="/images/gifting.webp"
            alt={text(
              locale,
              "Beautifully wrapped Arabian gift concepts",
              "تصوّرات لهدايا عربية بتغليف أنيق",
            )}
            fill
            priority
            sizes="(max-width:600px) 100vw,50vw"
          />
        </div>
      </section>
      <section className="section container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              {text(locale, "THOUGHTFULLY TOGETHER", "اختيارات تتكامل")}
            </p>
            <h2>
              {text(
                locale,
                "The curated gift collection.",
                "مجموعة الهدايا المختارة.",
              )}
            </h2>
          </div>
          <Link className="text-link" href={`/${locale}/collections/gifts`}>
            {text(locale, "All gift sets", "كلّ مجموعات الهدايا")}
          </Link>
        </div>
        {products.length ? (
          <div className="product-grid">
            {products
              .filter((p) => p.category === "gifts")
              .map((p) => (
                <ProductCard locale={locale} product={p} key={p.id} />
              ))}
          </div>
        ) : (
          <p className="bag-status">
            {text(
              locale,
              "Gift sets will appear here as our collection becomes available.",
              "ستظهر مجموعات الهدايا هنا عند توفّر مجموعتنا.",
            )}
          </p>
        )}
      </section>
      <section className="container info-grid" style={{ paddingBottom: 70 }}>
        <div className="info-card">
          <p className="eyebrow">{text(locale, "PERSONAL", "شخصيّة")}</p>
          <h2>{text(locale, "A note that matters.", "رسالة لها معنى.")}</h2>
          <p>
            {text(
              locale,
              "Write a personal message at checkout to accompany your selection.",
              "اكتب رسالة شخصيّة عند إتمام الطلب لترافق اختياراتك.",
            )}
          </p>
        </div>
        <div className="info-card">
          <p className="eyebrow">{text(locale, "CONSIDERED", "مدروسة")}</p>
          <h2>{text(locale, "Their size. Their style.", "مقاسهم. ذوقهم.")}</h2>
          <p>
            {text(
              locale,
              "Choose the right garment size and jewellery option for each piece.",
              "اختر مقاس الملابس وخيار المجوهرات المناسب لكلّ قطعة.",
            )}
          </p>
          <Link className="text-link" href={`/${locale}/size-guide`}>
            {text(locale, "Explore sizing", "اكتشف المقاسات")}
          </Link>
        </div>
        <div className="info-card">
          <p className="eyebrow">
            {text(locale, "FOR YOUR BUSINESS", "لشركتك")}
          </p>
          <h2>{text(locale, "A meaningful gesture.", "لفتة تحمل التقدير.")}</h2>
          <p>
            {text(
              locale,
              "Explore the planning details for gifts to colleagues, clients and teams.",
              "تعرّف إلى تفاصيل تخطيط الهدايا للزملاء والعملاء والفِرق.",
            )}
          </p>
          <Link className="text-link" href={`/${locale}/corporate-gifting`}>
            {text(locale, "Corporate gifting", "هدايا الشركات")}
          </Link>
        </div>
      </section>
    </>
  );
}
