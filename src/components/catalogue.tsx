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
  scopedBrowseHref,
  editedBrowseOptions,
  browsePriceCeiling,
  catalogueGiftEnquiryPath,
  searchQueryMaxLength,
  type BrowseOptions,
} from "@/lib/browse";
import { text } from "@/lib/site";

export function resultCount(n: number, locale: "ar" | "en", paged: boolean) {
  if (locale === "en")
    return `${n} ${n === 1 ? "piece" : "pieces"}${paged ? " on this page" : ""}`;
  const label =
    n === 0
      ? "لا توجد قطع"
      : n === 1
        ? "قطعة واحدة"
        : n === 2
          ? "قطعتان"
          : `${n} ${n % 100 >= 3 && n % 100 <= 10 ? "قطع" : "قطعة"}`;
  return label + (paged ? " في هذه الصفحة" : "");
}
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
  function href(next: BrowseOptions, after?: string) {
    return scopedBrowseHref(
      path,
      next,
      { category: fixedCategory, brand: fixedBrand },
      after,
    );
  }
  function navigate(next: BrowseOptions) {
    startTransition(() =>
      router.push(href(editedBrowseOptions(options, next))),
    );
  }
  const active = Boolean(
    options.q ||
    options.gift ||
    options.type ||
    options.stocked ||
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
  function sortSelect(native: boolean) {
    return (
      <select
        name="sort"
        aria-label={text(locale, "Sort products", "ترتيب المنتجات")}
        defaultValue={native ? options.sort : undefined}
        value={native ? undefined : options.sort}
        onChange={
          native
            ? undefined
            : (e) =>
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
    );
  }
  function filterForm(native: boolean) {
    return (
      <form
        action={path}
        method="get"
        onSubmit={
          native
            ? undefined
            : (e) => {
                e.preventDefault();
                navigate({ ...draft, sort: options.sort, after: undefined });
              }
        }
      >
        {native && (
          <>
            <input type="hidden" name="apply" value="filters" />
            {fixedCategory && (
              <input type="hidden" name="category" value={fixedCategory} />
            )}
            {fixedBrand && (
              <input type="hidden" name="brand" value={fixedBrand} />
            )}
            {options.gift && (
              <>
                <input
                  type="hidden"
                  name="initialType"
                  value={options.type ?? ""}
                />
                <input
                  type="hidden"
                  name="initialCategory"
                  value={options.category}
                />
                {Object.entries(options.gift).map(([key, value]) => (
                  <input key={key} type="hidden" name={key} value={value} />
                ))}
              </>
            )}
            <label>
              {text(locale, "Sort by", "الترتيب")}
              {sortSelect(true)}
            </label>
          </>
        )}
        <div className="filter-heading">
          <h3>{text(locale, "Refine your edit", "اختر ما يناسبك")}</h3>
          {!native && (
            <button
              type="button"
              className="icon-button"
              aria-label={text(locale, "Close filters", "إغلاق التصفية")}
              onClick={() => setFilters(false)}
            >
              <X size={18} />
            </button>
          )}
        </div>
        <label>
          {text(locale, "Search the collection", "ابحث في المجموعة")}
          <input
            type="search"
            name="q"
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
              name="category"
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
          {text(locale, "Product type", "نوع المنتج")}
          <select
            name="type"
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
                  (native && !fixedCategory) ||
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
            {text(locale, "Brand", "العلامة التجارية")}
            <select
              name="brand"
              value={draft.brand}
              onChange={(e) => setDraft({ ...draft, brand: e.target.value })}
            >
              <option value="all">
                {text(locale, "All brands", "كلّ العلامات")}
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
            name="budget"
            value={draft.budget}
            onChange={(e) => setDraft({ ...draft, budget: e.target.value })}
          >
            <option value="all">
              {text(locale, "Any price", "كلّ الأسعار")}
            </option>
            {draftCap &&
              (draftCap.inclusive ||
                !ceilings.some((n) => n === draftCap.amount)) && (
                <option value={draft.budget}>{priceLabel(draftCap)}</option>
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
        <label>
          {text(locale, "Availability", "التوفّر")}
          <select
            name="stocked"
            value={draft.stocked || ""}
            onChange={(e) =>
              setDraft({
                ...draft,
                stocked: e.target.value === "1" ? "1" : undefined,
              })
            }
          >
            <option value="">
              {text(locale, "All listings", "جميع المنتجات والتصاميم")}
            </option>
            <option value="1">
              {text(locale, "Stocked products only", "المنتجات المتوفرة فقط")}
            </option>
          </select>
        </label>
        <button className="button dark" type="submit" disabled={pending}>
          {text(locale, "Apply filters", "طبّق التصفية")}
        </button>
        <a className="text-link" href={path}>
          {text(locale, "Clear filters", "مسح التصفية")}
        </a>
      </form>
    );
  }
  return (
    <div className="catalogue" aria-busy={pending}>
      <noscript>
        <style>{".catalogue [data-enhanced-filters]{display:none}"}</style>
        <details>
          <summary className="filter-toggle">
            <SlidersHorizontal size={17} />
            {text(locale, "Filters and sort", "التصفية والترتيب")}
          </summary>
          <div className="filters-panel">{filterForm(true)}</div>
        </details>
      </noscript>
      <div className="catalogue-toolbar">
        <button
          data-enhanced-filters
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
        <span
          data-result-count={products.length}
          className="results-count"
          aria-live="polite"
        >
          {pending
            ? text(locale, "Finding products…", "جارٍ البحث عن المنتجات…")
            : resultCount(
                products.length,
                locale,
                !!(pageInfo.hasNextPage || options.after),
              )}
        </span>
        <label data-enhanced-filters className="sort-select">
          <span>{text(locale, "Sort by", "الترتيب")}</span>
          {sortSelect(false)}
        </label>
      </div>
      <div className={`catalogue-body ${filters ? "with-filters" : ""}`}>
        {filters && (
          <aside id="catalogue-filters" className="filters-panel">
            {filterForm(false)}
          </aside>
        )}
        <div className="catalogue-results">
          <nav
            className="retail-quick-filters"
            aria-label={text(locale, "Availability filter", "تصفية التوفّر")}
          >
            <Link
              aria-current={options.stocked ? undefined : "true"}
              href={href({ ...options, stocked: undefined })}
            >
              {text(locale, "All listings", "جميع المنتجات والتصاميم")}
            </Link>
            <Link
              aria-current={options.stocked ? "true" : undefined}
              href={href({ ...options, stocked: "1" })}
            >
              {text(locale, "Stocked products", "المنتجات المتوفرة")}
            </Link>
          </nav>
          {options.stocked && (
            <p className="retail-shelf-note">
              {text(
                locale,
                "Stock is recorded for these products. Confirm the selected quantity and delivery before ordering.",
                "يوجد مخزون مسجل لهذه المنتجات. تأكد من الكمية المختارة والتوصيل قبل الطلب.",
              )}
            </p>
          )}
          {options.type && (
            <p className="search-result-label">
              {giftProductTypeLabels[options.type][locale]}
              {priceCap && " · " + priceLabel(priceCap)}{" "}
              <Link
                href={href(
                  editedBrowseOptions(options, { ...options, type: undefined }),
                )}
              >
                {text(locale, "Clear product type", "إلغاء نوع المنتج")}
              </Link>
            </p>
          )}
          {options.q && (
            <div className="search-result-label">
              {text(locale, "Results for", "نتائج البحث عن")} “{options.q}”{" "}
              <a
                aria-label={text(locale, "Clear search", "مسح البحث")}
                href={href(
                  editedBrowseOptions(options, {
                    ...options,
                    q: "",
                    after: undefined,
                  }),
                )}
              >
                <X size={14} />
              </a>
            </div>
          )}
          {products.length ? (
            <div className="product-grid">
              {products.map((p, i) => (
                <ProductCard
                  priority={i === 0}
                  product={p}
                  locale={locale}
                  key={p.id}
                  selectedVariantId={
                    options.type || options.budget !== "all"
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
                <a className="button dark" href={path}>
                  {text(locale, "Reset your search", "ابدأ البحث من جديد")}
                </a>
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
          {products.length > 0 &&
            (options.gift || options.type) &&
            !hasEnquiryLink && (
              <Link
                className="text-link"
                href={`/${locale}${catalogueGiftEnquiryPath(options)}`}
              >
                {text(
                  locale,
                  "Ask about a gift with these preferences",
                  "استفسر عن هدية بهذه الاختيارات",
                )}
              </Link>
            )}
          {(pageInfo.hasNextPage || options.after) && (
            <nav
              className="load-more catalog-pagination"
              aria-label={text(locale, "Collection pages", "صفحات المجموعة")}
            >
              {options.after && (
                <Link className="text-link" href={href(options)}>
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
                  href={href(options, pageInfo.endCursor)}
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
