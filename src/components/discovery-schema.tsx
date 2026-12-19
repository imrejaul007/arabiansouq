import type { Locale, Product, Brand } from "@/lib/catalog";
import { getSiteUrl, safeJsonLd, text } from "@/lib/site";
import { productPath } from "@/lib/product-presentation";
import { brandIdentity, housePath } from "@/lib/house-profiles";
export function DiscoverySchema({
  locale,
  path,
  title,
  description,
  brand,
  products = [],
  houses = [],
  includeEnquiries = false,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  brand?: Brand;
  products?: Product[];
  houses?: Brand[];
  includeEnquiries?: boolean;
}) {
  const base = getSiteUrl(),
    root = base + "/" + locale,
    url = root + path;
  const entity = (b: Brand) => ({
    "@type": "Brand",
    "@id": brandIdentity(base, b.id),
    name: b.name[locale],
    alternateName: b.name[locale === "ar" ? "en" : "ar"],
    url: root + housePath(b.id),
  });
  const items = [
    ...houses.map(entity),
    ...products
      .filter((p) => !p.sample || (includeEnquiries && p.enquiryListing))
      .map((p) => ({
        "@type": "Thing",
        name: p.name[locale],
        url: root + productPath(p),
        ...(p.sample
          ? {
              description: text(
                locale,
                "Enquiry listing; confirm the exact item and price.",
                "منتج للاستفسار؛ تأكد من القطعة المحددة والسعر.",
              ),
            }
          : {}),
      })),
  ];
  const crumbs = [
    { name: text(locale, "Home", "الرئيسية"), item: root },
    ...(brand
      ? [
          {
            name: text(locale, "Our houses", "علاماتنا"),
            item: root + "/brands",
          },
        ]
      : []),
    { name: title, item: url },
  ];
  const data = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": url + "#page",
    url,
    name: title,
    description,
    inLanguage: locale,
    isPartOf: { "@id": base + "#website" },
    ...(brand ? { about: entity(brand) } : {}),
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        ...c,
      })),
    },
    ...(items.length
      ? {
          mainEntity: {
            "@type": "ItemList",
            itemListElement: items.map((item, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item,
            })),
          },
        }
      : {}),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJsonLd(data) }}
    />
  );
}
