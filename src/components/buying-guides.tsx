import Link from "next/link";
import type { Locale, Product } from "@/lib/catalog";
import { getReviewedResearchGuides } from "@/lib/research-library";
import { text } from "@/lib/site";

export function BuyingGuides({
  category,
  locale,
  productSlug,
}: {
  category: Product["category"];
  locale: Locale;
  productSlug?: string;
}) {
  const guides = getReviewedResearchGuides();
  const relevant = guides.filter((guide) =>
    productSlug
      ? guide.relatedProducts.includes(productSlug)
      : guide.category === category,
  );
  if (!relevant.length) return null;

  return (
    <aside
      className="prose-card"
      aria-label={text(locale, "Buying guides", "أدلة الشراء")}
    >
      <h2>{text(locale, "Buying guides", "أدلة الشراء")}</h2>
      <ul>
        {relevant.slice(0, 4).map((guide) => (
          <li key={guide.slug}>
            <Link href={`/${locale}/research/${guide.slug}`}>
              {guide.title[locale]}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
