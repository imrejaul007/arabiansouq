"use client";
import {
  giftProductTypeLabels,
  giftProductTypes,
  giftTypeCategory,
  isGiftProductType,
} from "@/lib/gifting";
import { ceilings } from "@/lib/shopping";
import { useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { SlidersHorizontal, X, Search, ArrowRight } from "lucide-react";
import Link from "next/link";
import { ProductCard } from "./product-card";
import {
  brands as previewBrands,
  type Brand,
  categories,
  localize,
  type Product,
  type Locale,
} from "@/lib/catalog";
import {
  browseHref,
  browsePriceCeiling,
  catalogueGiftEnquiryPath,
  searchQueryMaxLength,
  type BrowseOptions,
} from "@/lib/browse";
import { text } from "@/lib/site";

export function Catalogue({
  products,
  locale,
  options,
  pageInfo,
  fixedCategory,
  fixedBrand,
  hasGiftGuidance = false,
  hasEnquiryLink = false,
  brands = previewBrands,
}: {
  products: Product[];
  locale: Locale;
  options: BrowseOptions;
  pageInfo: { hasNextPage: boolean; endCursor: string | null };
  fixedCategory?: string;
  fixedBrand?: string;
  hasGiftGuidance?: boolean;
  hasEnquiryLink?: boolean;
  brands?: Pick<Brand, "id" | "name">[];
}) {
  const path = usePathname();
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [draft, setDraft] = useState(options);
  const [filters, setFilters] = useState(false);
  function navigate(next: BrowseOptions) {
    startTransition(() => router.push(browseHref(path, next)));
  }
  function reset() {
    navigate({
      ...options,
      q: "",
      category: fixedCategory || "all",
      brand: fixedBrand || "all",
      budget: "all",
      sort: "curated",
      after: undefined,
      type: undefined,
    });
  }
  const active = Boolean(
    options.q ||
    options.type ||
    options.budget !== "all" ||
    (!fixedCategory && options.category !== "all") ||
    (!fixedBrand && options.brand !== "all"),
  );
  const priceCap = browsePriceCeiling(options.budget);
  const draftCap = browsePriceCeiling(draft.budget);
  const priceLabel = (cap: NonNullable<typeof priceCap>) =>
    cap.inclusive
      ? text(locale, "Up to AED " + cap.amount, "حتى " + cap.amount + " درهم")
      : text(
          locale,
          "Under AED " + cap.amount,
          "أقل من " + cap.amount + " درهم",
        );
  return (
    <div className="catalogue" aria-busy={pending}>
      <div className="catalogue-toolbar">
        <button
          className={`filter-toggle ${filters ? "active" : ""}`}
          onClick={() => setFilters(!filters)}
          aria-expanded={filters}
          aria-controls="catalogue-filters"
        >
          <SlidersHorizontal size={17} />
          {text(locale, "Filters", "التصفية")}
          {active && (
            <span aria-label={text(locale, "Filters applied", "تصفية مفعلة")}>
              {" "}
              ·{" "}
            </span>
          )}
        </button>
        <span className="results-count" aria-live="polite">
          {pending
            ? text(locale, "Finding your collection…", "نبحث عن اختياراتك…")
            : `${products.length} ${text(locale, pageInfo.hasNextPage || options.after ? "pieces on this page" : "pieces", pageInfo.hasNextPage || options.after ? "قطعة في هذه الصفحة" : "قطعة")}`}
        </span>
        <label className="sort-select">
          <span>{text(locale, "Sort by", "الترتيب")}</span>
          <select
            aria-label={text(locale, "Sort products", "ترتيب المنتجات")}
            value={options.sort}
            onChange={(e) =>
              navigate({ ...options, sort: e.target.value, after: undefined })
            }
            disabled={pending}
          >
            <option value="curated">
              {text(locale, "Collection order", "ترتيب المجموعة")}
            </option>
            <option value="low">
              {text(locale, "Price: low to high", "السعر: من الأقل")}
            </option>
            <option value="high">
              {text(locale, "Price: high to low", "السعر: من الأعلى")}
            </option>
            <option value="name">{text(locale, "Name", "الاسم")}</option>
          </select>
        </label>
      </div>
      <div className={`catalogue-body ${filters ? "with-filters" : ""}`}>
        {filters && (
          <aside id="catalogue-filters" className="filters-panel">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                navigate({ ...draft, sort: options.sort, after: undefined });
              }}
            >
              <div className="filter-heading">
                <h3>{text(locale, "Refine your edit", "اختر ما يناسبك")}</h3>
                <button
                  type="button"
                  className="icon-button"
                  aria-label={text(locale, "Close filters", "إغلاق التصفية")}
                  onClick={() => setFilters(false)}
                >
                  <X size={18} />
                </button>
              </div>
              <label>
                {text(locale, "Search the collection", "ابحث في المجموعة")}
                <input
                  type="search"
                  maxLength={searchQueryMaxLength}
                  value={draft.q}
                  onChange={(e) => setDraft({ ...draft, q: e.target.value })}
                  placeholder={text(locale, "Search…", "ابحث…")}
                />
              </label>
              {!fixedCategory && (
                <label>
                  {text(locale, "Category", "الفئة")}
                  <select
                    value={draft.category}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        category: e.target.value,
                        type:
                          draft.type &&
                          (e.target.value === "all" ||
                            giftTypeCategory[draft.type] === e.target.value)
                            ? draft.type
                            : undefined,
                      })
                    }
                  >
                    <option value="all">
                      {text(locale, "All categories", "كلّ الفئات")}
                    </option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {localize(c.name, locale)}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <label>
                {text(locale, "Gift product type", "نوع منتج الهدية")}
                <select
                  value={draft.type || ""}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      type: isGiftProductType(e.target.value)
                        ? e.target.value
                        : undefined,
                    })
                  }
                >
                  <option value="">
                    {text(locale, "All product types", "كل أنواع المنتجات")}
                  </option>
                  {giftProductTypes
                    .filter(
                      (type) =>
                        draft.type === type ||
                        draft.category === "all" ||
                        giftTypeCategory[type] === draft.category,
                    )
                    .map((type) => (
                      <option key={type} value={type}>
                        {giftProductTypeLabels[type][locale]}
                      </option>
                    ))}
                </select>
              </label>
              {!fixedBrand && (
                <label>
                  {text(locale, "Our houses", "علاماتنا")}
                  <select
                    value={draft.brand}
                    onChange={(e) =>
                      setDraft({ ...draft, brand: e.target.value })
                    }
                  >
                    <option value="all">
                      {text(locale, "All houses", "كلّ العلامات")}
                    </option>
                    {brands.map((b) => (
                      <option key={b.id} value={b.id}>
                        {localize(b.name, locale)}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <label>
                {text(locale, "Price in AED", "السعر بالدرهم")}
                <select
                  value={draft.budget}
                  onChange={(e) =>
                    setDraft({ ...draft, budget: e.target.value })
                  }
                >
                  <option value="all">
                    {text(locale, "Any price", "كلّ الأسعار")}
                  </option>
                  {draftCap &&
                    (draftCap.inclusive ||
                      !ceilings.some((n) => n === draftCap.amount)) && (
                      <option value={draft.budget}>
                        {priceLabel(draftCap)}
                      </option>
                    )}
                  {ceilings.map((n) => (
                    <option key={n} value={"under" + n}>
                      {text(locale, "Under AED " + n, "أقل من " + n + " درهم")}
                    </option>
                  ))}
                  <option value="250to500">
                    {text(locale, "AED 250–500", "٢٥٠–٥٠٠ درهم")}
                  </option>
                  <option value="over500">
                    {text(locale, "Over AED 500", "أكثر من ٥٠٠ درهم")}
                  </option>
                </select>
              </label>
              <button className="button dark" type="submit" disabled={pending}>
                {text(locale, "Apply filters", "طبّق التصفية")}
              </button>
              <button className="text-link" type="button" onClick={reset}>
                {text(locale, "Clear filters", "مسح التصفية")}
              </button>
            </form>
          </aside>
        )}
        <div className="catalogue-results">
          {options.type && (
            <p className="search-result-label">
              {giftProductTypeLabels[options.type][locale]}
              {priceCap && " · " + priceLabel(priceCap)}{" "}
              <Link href={browseHref(path, { ...options, type: undefined })}>
                {text(locale, "Clear product type", "إلغاء نوع المنتج")}
              </Link>
            </p>
          )}
          {options.q && (
            <div className="search-result-label">
              {text(locale, "Results for", "نتائج البحث عن")} “{options.q}”{" "}
              <button
                aria-label={text(locale, "Clear search", "مسح البحث")}
                onClick={() =>
                  navigate({ ...options, q: "", after: undefined })
                }
              >
                <X size={14} />
              </button>
            </div>
          )}
          {products.length ? (
            <div className="product-grid">
              {products.map((p) => (
                <ProductCard
                  product={p}
                  locale={locale}
                  key={p.id}
                  selectedVariantId={
                    options.type
                      ? p.variants.find((v) => v.available)?.id
                      : undefined
                  }
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Search size={36} strokeWidth={1} />
              <h2>
                {hasGiftGuidance
                  ? text(
                      locale,
                      "No matching products",
                      "لا توجد منتجات مطابقة",
                    )
                  : text(
                      locale,
                      "No pieces to show here yet",
                      "لا توجد قطع للعرض حالياً",
                    )}
              </h2>
              <p>
                {!active
                  ? text(
                      locale,
                      "Ask about availability, sizes or a gift combination.",
                      "استفسر عن التوفر والمقاسات وتنسيق الهدايا.",
                    )
                  : text(
                      locale,
                      "Try a different phrase or clear your filters.",
                      "جرّب كلمة أخرى أو امسح خيارات التصفية.",
                    )}
              </p>
              {active && (
                <button className="button dark" onClick={reset}>
                  {text(locale, "Reset your search", "ابدأ البحث من جديد")}
                </button>
              )}
              <div className="choices">
                {!hasEnquiryLink && (
                  <Link href={`/${locale}${catalogueGiftEnquiryPath(options)}`}>
                    {text(locale, "Ask about a gift", "استفسر عن هدية")}
                  </Link>
                )}
                <Link href={`/${locale}/ramadan-gifts#gift-concepts`}>
                  {text(locale, "View gift designs", "شاهد تصاميم الهدايا")}
                </Link>
              </div>
            </div>
          )}
          {(pageInfo.hasNextPage || options.after) && (
            <nav
              className="load-more catalog-pagination"
              aria-label={text(locale, "Collection pages", "صفحات المجموعة")}
            >
              {options.after && (
                <Link className="text-link" href={browseHref(path, options)}>
                  {text(
                    locale,
                    "Back to first page",
                    "العودة إلى الصفحة الأولى",
                  )}
                </Link>
              )}
              {pageInfo.hasNextPage && pageInfo.endCursor && (
                <Link
                  className="button outline"
                  href={browseHref(path, options, pageInfo.endCursor)}
                >
                  {text(locale, "Next discoveries", "اكتشافات تالية")}
                  <ArrowRight size={16} />
                </Link>
              )}
            </nav>
          )}
        </div>
      </div>
    </div>
  );
}
