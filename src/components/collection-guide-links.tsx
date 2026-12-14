import Link from "next/link";
import type { Locale, CategoryId } from "@/lib/catalog";
import { collectionGuides, guidePath } from "@/lib/collection-guides";
import {
  giftTypeCategory,
  giftProductTypeLabels,
  type GiftProductType,
} from "@/lib/gifting";
import { text } from "@/lib/site";
export function GuideLinks({
  locale,
  category,
  omit,
}: {
  locale: Locale;
  category?: CategoryId;
  omit?: GiftProductType;
}) {
  const links = collectionGuides.filter(
    (g) =>
      g.type !== omit &&
      (!category ||
        giftTypeCategory[g.type] === category ||
        (category === "oud" && g.type === "dehn-al-oud")),
  );
  return (
    <nav
      className="prose-card"
      aria-label={text(locale, "Product buying guides", "أدلة اختيار المنتجات")}
    >
      <h2>{text(locale, "Choose by product type", "اختر حسب نوع المنتج")}</h2>
      <ul>
        {links.map((g) => (
          <li key={g.type}>
            <Link className="text-link" href={"/" + locale + guidePath(g)}>
              {giftProductTypeLabels[g.type][locale]}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
