import Link from "next/link";
import { formatPrice, type Product, type Locale } from "@/lib/catalog";
import { comparablePacks } from "@/lib/pack-comparison";
import { productVariantPath } from "@/lib/product-presentation";
import { text } from "@/lib/site";
export function PackComparison({
  product,
  locale,
}: {
  product: Product;
  locale: Locale;
}) {
  const rows = comparablePacks(product);
  if (!rows.length) return null;
  const t = (en: string, ar: string) => text(locale, en, ar);
  const unit = rows[0].unit === "g" ? t("g", "غ") : t("ml", "مل");
  const amount = new Intl.NumberFormat(locale, { maximumFractionDigits: 5 });
  return (
    <section className="prose-card">
      <h2>{t("Compare pack sizes", "قارن أحجام العبوات")}</h2>
      <p>
        {t(
          "The unit price divides the listed pack price by its stated quantity. Delivery is separate. Check availability and the batch before choosing.",
          "يُحسب سعر الوحدة بقسمة سعر العبوة المعروض على الكمية المذكورة. التوصيل منفصل. تحقّق من التوفّر والدفعة قبل الاختيار.",
        )}
      </p>
      <div
        className="pack-scroll"
        role="region"
        aria-label={t("Pack prices", "أسعار العبوات")}
        tabIndex={0}
      >
        <table className="pack-table">
          <thead>
            <tr>
              <th scope="col">{t("Pack", "العبوة")}</th>
              <th scope="col">{t("Listed price", "السعر المعروض")}</th>
              <th scope="col">
                {t("Approx. per ", "تقريباً لكل ")}
                {unit}
              </th>
              <th scope="col">{t("Availability", "التوفّر")}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ variant, rate, amount: n }) => (
              <tr key={variant.id}>
                <th scope="row">
                  <Link
                    prefetch={false}
                    className="text-link"
                    href={productVariantPath(product, variant.id, locale)}
                  >
                    {amount.format(n)} {unit}
                  </Link>
                </th>
                <td>{formatPrice(variant.price, locale)}</td>
                <td>
                  {rate < 0.01
                    ? t("Below AED 0.01", "أقل من ٠٫٠١ درهم")
                    : formatPrice(rate, locale)}
                </td>
                <td>
                  {variant.available
                    ? t("In stock", "متوفر")
                    : t("Unavailable", "غير متوفر")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
