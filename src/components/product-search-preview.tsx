"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import type { Locale } from "@/lib/catalog";
import {
  retailSearchTerm,
  type RetailSuggestion,
} from "@/lib/retail-merchandising";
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
  const search = retailSearchTerm(query);
  const [result, setResult] = useState<{
    search: string;
    locale: Locale;
    products: RetailSuggestion[];
    failed: boolean;
  } | null>(null);
  useEffect(() => {
    if (!search) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const params = new URLSearchParams({ q: search });
        const response = await fetch(
          `/api/catalogue/suggestions/${locale}?${params}`,
          { signal: controller.signal, cache: "no-store" },
        );
        if (!response.ok) throw new Error("Search unavailable");
        const page = await response.json();
        if (!Array.isArray(page.products)) throw new Error("Invalid results");
        if (!controller.signal.aborted)
          setResult({
            search,
            locale,
            failed: false,
            products: (page.products as RetailSuggestion[]).slice(0, 5),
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
  const enquiryLabel = text(locale, "Enquiry only", "للاستفسار فقط");
  const emptyLabel = text(locale, "No suggestions", "لا توجد اقتراحات");
  const status = !current
    ? text(locale, "Searching products…", "جارٍ البحث عن المنتجات…")
    : current.failed
      ? text(
          locale,
          "Suggestions unavailable. Submit the full search.",
          "الاقتراحات غير متاحة. أرسل البحث الكامل.",
        )
      : current.products.length
        ? text(locale, "Matching products", "المنتجات المطابقة")
        : emptyLabel;
  return (
    <div className="retail-search-preview">
      <p role="status">{status}</p>
      {current && (
        <ul>
          {current.products.map((product) => (
            <li key={product.path}>
              <Link href={product.path} prefetch={false} onClick={onNavigate}>
                {product.name}
                {product.enquiryOnly && <small>{enquiryLabel}</small>}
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
