import Link from "next/link";
import {
  formatPrice,
  localize,
  type Locale,
  type Product,
} from "@/lib/catalog";
import {
  productImageSources,
  productVariantPath,
  selectedProductVariant,
} from "@/lib/product-presentation";
import { text } from "@/lib/site";
import { ProductPhoto } from "./product-photo";

/** Real catalogue references stay accessible for enquiries while offers are disabled. */
export function CatalogueReferences({
  locale,
  products,
}: {
  locale: Locale;
  products: Product[];
}) {
  const items = products
    .filter((p) => !p.sample && p.variants.length > 0)
    .slice(0, 4);
  if (!items.length) return null;
  return (
    <section className="reference-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">
            {text(locale, "FROM THE CATALOGUE", "من الكتالوج")}
          </p>
          <h2>
            {text(locale, "Compare product details", "قارن تفاصيل المنتجات")}
          </h2>
        </div>
      </div>
      <div className="reference-list">
        {items.map((p) => {
          const variant = selectedProductVariant(p);
          const name = localize(p.name, locale);
          return (
            <Link
              key={p.id}
              data-product={p.slug}
              className="reference-piece"
              href={productVariantPath(p, variant.id, locale)}
              prefetch={false}
            >
              <div className="reference-photo">
                <ProductPhoto
                  src={productImageSources(p, variant.id)[0] || ""}
                  alt=""
                  locale={locale}
                  sizes="(max-width:600px) 35vw, 180px"
                />
              </div>
              <div>
                {p.brandName && (
                  <span className="product-brand">
                    {localize(p.brandName, locale)}
                  </span>
                )}
                <h3>{name}</h3>
                <p>
                  {localize(variant.label, locale)} ·{" "}
                  {formatPrice(variant.price, locale)}
                </p>
                <p>
                  {p.variants.some((v) => v.available)
                    ? text(
                        locale,
                        "Check the selected option",
                        "تحقّق من الخيار المحدد",
                      )
                    : text(locale, "Currently unavailable", "غير متوفر حالياً")}
                </p>
                <span className="text-link">
                  {text(
                    locale,
                    "View details & enquire",
                    "التفاصيل والاستفسار",
                  )}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
