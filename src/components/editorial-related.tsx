import Link from "next/link";
import { localize, type Locale } from "@/lib/catalog";
import type { Guide } from "@/lib/editorial";
import { getPublishedGuides } from "@/lib/editorial-store";
import { getStoreProduct } from "@/lib/store-catalog";
import { text } from "@/lib/site";

type Content = Pick<
  Guide,
  "relatedProducts" | "relatedGuides" | "relatedLinks" | "sources"
>;
export async function EditorialRelated({
  entry,
  locale,
}: {
  entry: Content;
  locale: Locale;
}) {
  const [guides, selectedProducts] = await Promise.all([
    entry.relatedGuides?.length ? getPublishedGuides() : Promise.resolve([]),
    Promise.all(
      entry.relatedProducts.map((slug) =>
        getStoreProduct(slug, locale).catch(() => null),
      ),
    ),
  ]);
  const related = guides.filter((guide) =>
    entry.relatedGuides?.includes(guide.slug),
  );
  const products = selectedProducts.filter(
    (product) => product && !product.sample,
  );
  return (
    <>
      {(!!related.length ||
        !!products.length ||
        !!entry.relatedLinks?.length) && (
        <aside className="prose-card">
          <h2>
            {text(locale, "Continue planning your gift", "واصل التخطيط لهديتك")}
          </h2>
          <ul>
            {related.map((guide) => (
              <li key={guide.slug}>
                <Link href={`/${locale}/journal/${guide.slug}`}>
                  {localize(guide.title, locale)}
                </Link>
              </li>
            ))}
            {products.map(
              (product) =>
                product && (
                  <li key={product.id}>
                    <Link
                      href={`/${locale}/products/${encodeURIComponent(product.slug)}`}
                    >
                      {localize(product.name, locale)}
                    </Link>
                  </li>
                ),
            )}
            {entry.relatedLinks?.map((link, index) => (
              <li key={`${link.href}-${index}`}>
                <Link href={`/${locale}${link.href}`}>
                  {localize(link.label, locale)}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      )}
      {!!entry.sources?.length && (
        <section className="article-sources">
          <h2>
            {text(
              locale,
              "Sources & further reading",
              "المصادر والقراءة الإضافية",
            )}
          </h2>
          <ul>
            {entry.sources.map((source, index) => (
              <li key={`${source.url}-${index}`}>
                <a href={source.url} target="_blank" rel="noopener noreferrer">
                  {localize(source.title, locale)}
                </a>
                <p>{localize(source.supports, locale)}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
