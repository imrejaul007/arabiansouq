import Link from "next/link";
import { localize, type Locale, type Product } from "@/lib/catalog";
import { productPath } from "@/lib/product-presentation";
import { text } from "@/lib/site";
export function CatalogueReferences({
  locale,
  products,
}: {
  locale: Locale;
  products: Product[];
}) {
  const items = products.filter((p) => !p.sample).slice(0, 4);
  if (!items.length) return null;
  return (
    <section className="prose-card">
      <h2>{text(locale, "Compare product details", "قارن تفاصيل المنتجات")}</h2>
      <p>
        {text(
          locale,
          "Check the exact option and ask about availability before planning a gift.",
          "راجع تفاصيل الخيار واسأل عن التوفر قبل تجهيز الهدية.",
        )}
      </p>
      <ul>
        {items.map((p) => (
          <li key={p.id}>
            <Link className="text-link" href={`/${locale}${productPath(p)}`}>
              {localize(p.name, locale)}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
