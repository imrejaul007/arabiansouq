import { cityGuidance } from "@/lib/city-guidance";
import { activeCoverage } from "@/lib/destination-coverage";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { categories, isLocale } from "@/lib/catalog";
import { cities } from "@/lib/shopping";
import { CityLinks, ShoppingLinks } from "@/components/shopping";
import { ProductCard } from "@/components/product-card";
import { getCatalogPage } from "@/lib/store-catalog";
import { isStoreIndexable } from "@/lib/site-indexing";
import { pageMetadata, launchReady, text } from "@/lib/site";
type Props = { params: Promise<{ locale: string; place?: string[] }> };
async function details(params: Props["params"]) {
  const { locale, place = [] } = await params;
  const city = cities.find((c) => c[0] === place[0]);
  if (!isLocale(locale) || place.length > 1 || (place.length && !city))
    notFound();
  const t = (en: string, ar: string) => text(locale, en, ar);
  const name = city ? t(city[1], city[2]) : t("the UAE", "الإمارات");
  const title = t("Plan a gift for " + name, "خطّط لهدية في " + name);
  const description = city
    ? t(city[3], city[4])
    : t(
        "Select a destination to plan a personal or company gift. Ask about the area, date and total cost before arranging a visit.",
        "اختر الوجهة لتنسيق هدية شخصية أو هدايا للشركات. استفسر عن المنطقة والموعد والتكلفة الإجمالية قبل ترتيب الزيارة.",
      );
  return { locale, city, title, description, t };
}
export async function generateMetadata({ params }: Props) {
  const { locale, city, title, description } = await details(params);
  return {
    ...pageMetadata(
      locale,
      title,
      description,
      "/locations" + (city ? "/" + city[0] : ""),
    ),
    robots: {
      index: launchReady() && (!city || (await activeCoverage()).has(city[0])),
      follow: launchReady(),
    },
  };
}
export default async function Locations({ params }: Props) {
  const { locale, city, title, description, t } = await details(params);
  const coverage = city ? (await activeCoverage()).get(city[0]) : undefined;
  const ready = await isStoreIndexable();
  const products = ready
    ? (await getCatalogPage({ locale, first: 8, availableOnly: true })).products
    : [];
  const query = city ? "city=" + city[0] : "";
  return (
    <article className="container page-section">
      <section className="destination">
        <div>
          <p className="eyebrow">
            {t("UAE gift planning", "تنسيق الهدايا في الإمارات")}
          </p>
          <h1>{title}</h1>
          <p>{description}</p>
          {coverage && <p>{coverage[locale]}</p>}
          <p>
            {t(
              "A destination enquiry does not reserve a delivery slot. Confirm coverage, fees and timing for your area.",
              "الاستفسار عن الوجهة لا يحجز موعداً. تأكّد من التغطية والرسوم والموعد لمنطقتك.",
            )}
          </p>
          <Link
            className="button dark"
            href={`/${locale}/contact?topic=gift-advice&${query}#gift-enquiry`}
          >
            {t("Ask about a gift", "استفسر عن هدية")}
          </Link>{" "}
          <Link
            className="text-link"
            href={`/${locale}/corporate-gifting${query ? "?" + query : ""}#gift-enquiry`}
          >
            {t("Company enquiry", "استفسار للشركات")}
          </Link>
        </div>
        <Image
          src="/images/gifting.webp"
          alt=""
          width={720}
          height={600}
          priority
        />
      </section>
      {!city && <CityLinks locale={locale} />}
      {(city ? [city] : cities).map(([slug, en, ar]) => {
        const [question, answer] = cityGuidance[slug][locale];
        return (
          <section key={slug} className="prose-card" id={slug}>
            <h2>{question}</h2>
            <p>{answer}</p>
            {!city && (
              <Link className="text-link" href={`/${locale}/locations/${slug}`}>
                {t("Plan a gift for " + en, "خطّط لهدية في " + ar)}
              </Link>
            )}
          </section>
        );
      })}
      {city && <CityLinks locale={locale} />}
      {products.length > 0 && (
        <section className="section">
          <h2>{t("Explore the collection", "اكتشف المجموعة")}</h2>
          <div className="product-grid">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} locale={locale} />
            ))}
          </div>
        </section>
      )}
      <div className="category-grid">
        {categories.map((c) => (
          <Link
            className="category-card"
            key={c.id}
            href={`/${locale}/collections/${c.id}`}
          >
            <Image
              src={c.image}
              alt=""
              fill
              sizes="(max-width:600px) 45vw,20vw"
            />
            <div>
              <h3>{c.name[locale]}</h3>
            </div>
          </Link>
        ))}
      </div>
      <ShoppingLinks locale={locale} ready={products.length > 0} />
    </article>
  );
}
