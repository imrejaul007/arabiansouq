import { quickAnswers } from "@/lib/quick-answers";
import { CatalogueReferences } from "@/components/catalogue-references";
import { readingFor } from "@/lib/research-links";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, isLocale } from "@/lib/catalog";
import { findCollectionGuide, guidePath } from "@/lib/collection-guides";
import { getSiteUrl, pageMetadata, safeJsonLd, text } from "@/lib/site";
import { getCatalogPage } from "@/lib/store-catalog";
import { isStoreIndexable } from "@/lib/site-indexing";
import { ProductCard } from "@/components/product-card";
import { productPath } from "@/lib/product-presentation";
import { GuideLinks } from "@/components/collection-guide-links";
type Props = {
  params: Promise<{ locale: string; category: string; guide: string }>;
};
async function resolve(params: Props["params"]) {
  const { locale, category, guide } = await params;
  const g = findCollectionGuide(category, guide),
    parent = categories.find((c) => c.id === category);
  if (!isLocale(locale) || !g || !parent) notFound();
  return { locale, g, parent };
}
export async function generateMetadata({ params }: Props) {
  const { locale, g } = await resolve(params);
  return pageMetadata(locale, g.title[locale], g.intro[locale], guidePath(g));
}
export default async function GuidePage({ params }: Props) {
  const { locale, g, parent } = await resolve(params);
  const t = (en: string, ar: string) => text(locale, en, ar);
  const base = getSiteUrl(),
    home = "/" + locale,
    path = home + guidePath(g),
    category = home + "/collections/" + parent.id;
  const result = (await isStoreIndexable())
    ? await getCatalogPage({
        locale,
        first: 12,
        availableOnly: true,
        includeSamples: false,
        gifting: { productType: g.type },
      })
    : null;
  const products = result?.products.filter((p) => !p.sample) ?? [];
  const references = products.length
    ? []
    : (
        await getCatalogPage({
          locale,
          first: 4,
          includeSamples: false,
          gifting: { productType: g.type },
        })
      ).products;
  const reading = readingFor(g.type);
  const crumbs = [
    { name: "Arabian SouQ", path: home },
    { name: parent.name[locale], path: category },
    { name: g.title[locale], path },
  ];
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    url: base + path,
    name: g.title[locale],
    description: g.intro[locale],
    inLanguage: locale,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        item: base + c.path,
      })),
    },
    ...(products.length
      ? {
          mainEntity: {
            "@type": "ItemList",
            itemListElement: products.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: base + home + productPath(p),
              name: p.name[locale],
            })),
          },
        }
      : {}),
  };
  return (
    <article className="container page-section">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
      />
      <header className="page-intro">
        <Link className="text-link" href={category}>
          {parent.name[locale]}
        </Link>
        <h1>{g.title[locale]}</h1>
        <p>{g.intro[locale]}</p>
      </header>
      {products.length > 0 && (
        <section>
          <h2>{t("Explore available pieces", "تصفّح القطع المتوفرة")}</h2>
          <div className="product-grid">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} locale={locale} />
            ))}
          </div>
          {result?.pageInfo.hasNextPage && (
            <Link className="text-link" href={home + "/shop?type=" + g.type}>
              {t("See all matching pieces", "عرض كل القطع المناسبة")}
            </Link>
          )}
        </section>
      )}
      <CatalogueReferences products={references} locale={locale} />
      <section className="prose-card">
        <h2>{g.question[locale]}</h2>
        <p>{g.answer[locale]}</p>
        <h3>{t("Before choosing a gift", "قبل اختيار الهدية")}</h3>
        <p>{g.check[locale]}</p>
        <p>
          <Link className="text-link" href={home + "/" + g.related}>
            {t("More buying guidance", "المزيد من إرشادات الاختيار")}
          </Link>
        </p>
        <Link
          className="button dark"
          href={
            home +
            "/contact?topic=gift-advice&interest=" +
            g.type +
            "#gift-enquiry"
          }
        >
          {t(
            "Ask about options and availability",
            "استفسر عن الخيارات والتوفر",
          )}
        </Link>
      </section>
      {quickAnswers.some((item) => item.type === g.type) && (
        <p>
          <Link href={home + "/answers#group-" + g.type}>
            {t(
              "More questions about this choice",
              "أسئلة إضافية عن هذا الاختيار",
            )}
          </Link>
        </p>
      )}
      {reading.length > 0 && (
        <nav aria-labelledby="further-reading" className="prose-card">
          <h2 id="further-reading">
            {t("Questions before you buy", "أسئلة قبل الشراء")}
          </h2>
          <ul>
            {reading.map((article) => (
              <li key={article.slug}>
                <Link href={home + "/research/" + article.slug}>
                  {article.title[locale]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <GuideLinks locale={locale} omit={g.type} />
    </article>
  );
}
