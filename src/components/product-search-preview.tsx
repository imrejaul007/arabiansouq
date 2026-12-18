"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { localize, type Locale, type Product } from "@/lib/catalog";
import { productPath } from "@/lib/product-presentation";
import { retailSearchQuery } from "@/lib/retail-merchandising";
import { text } from "@/lib/site";

export function ProductSearchPreview({
  query,
  locale,
  onNavigate,
}: {
  query: string;
  locale: Locale;
  onNavigate: () => void;
}) {
  const search = retailSearchQuery(query);
  const [result, setResult] = useState<{
    search: string;
    locale: Locale;
    products: Product[];
    failed: boolean;
  } | null>(null);
  useEffect(() => {
    if (!search) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const params = new URLSearchParams({
          locale,
          first: "5",
          query: search,
          sortKey: "RELEVANCE",
        });
        const response = await fetch("/api/commerce/products?" + params, {
          signal: controller.signal,
          cache: "no-store",
        });
        if (!response.ok) throw new Error("Search unavailable");
        const page = await response.json();
        if (!Array.isArray(page.products)) throw new Error("Invalid results");
        if (!controller.signal.aborted)
          setResult({
            search,
            locale,
            failed: false,
            products: (page.products as Product[])
              .filter((product) => !product.sample || product.enquiryListing)
              .slice(0, 5),
          });
      } catch {
        if (!controller.signal.aborted)
          setResult({ search, locale, products: [], failed: true });
      }
    }, 300);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [search, locale]);
  if (!search) return null;
  const current =
    result?.search === search && result.locale === locale ? result : null;
  return (
    <div className="retail-search-preview">
      <p role="status">
        {!current
          ? text(locale, "Searching products…", "جارٍ البحث عن المنتجات…")
          : current.failed
            ? text(
                locale,
                "Suggestions unavailable. Submit the full search.",
                "الاقتراحات غير متاحة. أرسل البحث الكامل.",
              )
            : current.products.length
              ? text(locale, "Matching products", "المنتجات المطابقة")
              : text(
                  locale,
                  "No product suggestions",
                  "لا توجد اقتراحات منتجات",
                )}
      </p>
      {current && (
        <ul>
          {current.products.map((product) => (
            <li key={product.id}>
              <Link
                href={`/${locale}${productPath(product)}`}
                prefetch={false}
                onClick={onNavigate}
              >
                {localize(product.name, locale)}
                {product.enquiryListing && (
                  <small>
                    {text(locale, "Enquiry only", "للاستفسار فقط")}
                  </small>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
      <Link
        href={`/${locale}/shop?${new URLSearchParams({ q: query })}`}
        onClick={onNavigate}
      >
        {text(locale, "See all results", "عرض جميع النتائج")}
      </Link>
    </div>
  );
}
