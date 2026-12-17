"use client";
import { BagRequest } from "./bag-request";
import { useEffect, useMemo, useState } from "react";
import { ProductPhoto } from "./product-photo";
import Link from "next/link";
import { ShoppingBag, Minus, Plus, Trash2, LockKeyhole } from "lucide-react";
import { useCart } from "./cart-provider";
import {
  formatPrice,
  localize,
  type Locale,
  type Product,
} from "@/lib/catalog";
import { BAG_LIMITS, bagErrorMessage } from "@/lib/bag-state";
import { resolveSavedProducts } from "@/lib/client-product-resolution";
import { text } from "@/lib/site";
import { selectionChats } from "@/lib/enquiry-chat";
import { productPath, productVariantPath } from "@/lib/product-presentation";
import { ProductCard } from "./product-card";

function AskAboutSelection({
  phone,
  locale,
  lines,
}: {
  phone?: string;
  locale: Locale;
  lines: string[];
}) {
  const groups = selectionChats(phone, locale, lines);
  if (!groups.length) return null;
  return (
    <details className="preview-note ordering-guide">
      <summary style={{ cursor: "pointer" }}>
        {text(
          locale,
          "Ask about these pieces on WhatsApp",
          "استفسر عن هذه القطع عبر واتساب",
        )}
      </summary>
      <p>
        {text(
          locale,
          "Review the items before sending. Prices and delivery need confirmation.",
          "راجع القطع قبل الإرسال. الأسعار والتوصيل بحاجة إلى تأكيد.",
        )}
      </p>
      {groups.map(({ href, lines }, i) => (
        <div key={i}>
          <ul style={{ overflowWrap: "anywhere" }}>
            {lines.map((line, j) => (
              <li key={j}>{line}</li>
            ))}
          </ul>
          <a
            className="button outline"
            href={href}
            data-track="selection-whatsapp"
            target="_blank"
            rel="noreferrer"
          >
            {text(locale, "Open WhatsApp", "افتح واتساب")}{" "}
            {groups.length > 1 && i + 1 + " / " + groups.length}
          </a>
        </div>
      ))}
    </details>
  );
}
export function Bag({
  locale,
  checkoutEnabled,
  phone,
}: {
  locale: Locale;
  checkoutEnabled: boolean;
  phone?: string;
}) {
  const {
    items,
    hydrated,
    update,
    remove,
    refreshing,
    refreshError,
    refreshItems,
    limitError,
  } = useCart();
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const quantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const sample = items.some((item) => item.sample || !item.commerceVariantId);
  const unavailable = items.some((item) => item.available === false);
  const unverified = items.some(
    (item) => !item.sample && item.available !== true,
  );
  const disabled =
    sample ||
    !checkoutEnabled ||
    refreshing ||
    Boolean(refreshError) ||
    Boolean(limitError) ||
    unverified;

  function checkout() {
    if (!disabled) window.location.assign(`/${locale}/checkout`);
  }

  if (!hydrated)
    return (
      <div className="empty-state" aria-busy="true">
        <ShoppingBag />
        <p>{text(locale, "Opening your bag…", "جارٍ فتح حقيبتك…")}</p>
      </div>
    );
  if (!items.length)
    return (
      <div className="empty-state">
        <ShoppingBag size={42} strokeWidth={1} />
        <h2>
          {text(locale, "Good things start here.", "هنا تبدأ الأشياء الجميلة.")}
        </h2>
        <p>
          {text(
            locale,
            "Your bag is waiting for a piece you love. Explore our collection and make it yours.",
            "حقيبتك تنتظر قطعة تحبّها. اكتشف مجموعتنا واختر ما يشبهك.",
          )}
        </p>
        <Link className="button dark" href={"/" + locale + "/shop"}>
          {text(locale, "Explore the collection", "اكتشف المجموعة")}
        </Link>
      </div>
    );

  return (
    <div className="bag-layout">
      <div>
        {refreshing && (
          <p className="bag-status" role="status">
            {text(
              locale,
              "Updating product details and availability…",
              "جارٍ تحديث تفاصيل المنتجات وتوفّرها…",
            )}
          </p>
        )}
        {refreshError && (
          <div className="error-message" role="alert">
            <p>{refreshError}</p>
            <button className="text-link" onClick={refreshItems}>
              {text(locale, "Refresh bag", "حدّث الحقيبة")}
            </button>
          </div>
        )}
        {items.map((item) => (
          <article
            data-product={item.slug}
            data-variant={item.variantId}
            className="bag-item"
            key={item.key}
          >
            <Link
              className="bag-item-image"
              href={productVariantPath(item, item.variantId, locale)}
            >
              <ProductPhoto
                locale={locale}
                src={
                  !item.sample && item.image.startsWith("/images/")
                    ? ""
                    : item.image
                }
                alt={localize(item.name, locale)}
                sizes="115px"
              />
            </Link>
            <div className="bag-item-info">
              <span className="product-brand">
                {item.brandName
                  ? localize(item.brandName, locale)
                  : item.brand.replaceAll("-", " ").toUpperCase()}
              </span>
              <h3>
                <Link href={productVariantPath(item, item.variantId, locale)}>
                  {localize(item.name, locale)}
                </Link>
              </h3>
              <p>{localize(item.variantLabel, locale)}</p>
              {item.available === false && (
                <p className="error-message">
                  {text(
                    locale,
                    "This option is unavailable. Choose another option or remove it.",
                    "هذا الخيار غير متوفّر. اختر خيارًا آخر أو أزله.",
                  )}
                </p>
              )}
              <div className="quantity-control">
                <button
                  disabled={item.quantity <= 1}
                  onClick={() => update(item.key, item.quantity - 1)}
                  aria-label={text(locale, "Decrease quantity", "تقليل العدد")}
                >
                  <Minus size={14} />
                </button>
                <span aria-live="polite">{item.quantity}</span>
                <button
                  disabled={
                    item.quantity >= BAG_LIMITS.perVariant ||
                    quantity >= BAG_LIMITS.total
                  }
                  onClick={() => update(item.key, item.quantity + 1)}
                  aria-label={text(locale, "Increase quantity", "زيادة العدد")}
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>
            <div className="bag-item-right">
              <span>{formatPrice(item.price * item.quantity, locale)}</span>
              <button
                onClick={() => remove(item.key)}
                aria-label={text(
                  locale,
                  "Remove " + item.name.en,
                  "إزالة " + item.name.ar,
                )}
              >
                <Trash2 size={17} />
              </button>
            </div>
          </article>
        ))}
      </div>
      <aside className="bag-summary">
        <p className="eyebrow">{text(locale, "YOUR SELECTION", "اختياراتك")}</p>
        <h2>
          {text(locale, "A lovely little collection.", "مجموعة صغيرة وجميلة.")}
        </h2>
        <div className="bag-summary-line">
          <span>{text(locale, "Subtotal", "المجموع الفرعي")}</span>
          <span>{formatPrice(total, locale)}</span>
        </div>
        <div className="bag-summary-line">
          <span>{text(locale, "Delivery & taxes", "التوصيل والضرائب")}</span>
          <span>
            {disabled
              ? text(locale, "To be confirmed", "بانتظار التأكيد")
              : text(locale, "Confirmed at checkout", "تُوضّح عند الدفع")}
          </span>
        </div>
        <p className="bag-status">
          {text(
            locale,
            "Up to 10 per option · 25 different options · 50 pieces in total.",
            "حتى 10 قطع من كل خيار · 25 خيارًا مختلفًا · 50 قطعة إجمالًا.",
          )}
        </p>
        <div className="summary-total">
          <strong>
            {text(
              locale,
              sample ? "Preview subtotal" : "Estimated subtotal",
              sample ? "المجموع الاسترشادي" : "المجموع التقديري",
            )}
          </strong>
          <strong>{formatPrice(total, locale)}</strong>
        </div>
        {limitError && (
          <p className="error-message" role="alert">
            {bagErrorMessage(limitError, locale)}
          </p>
        )}
        {checkoutEnabled && !sample && (
          <button
            className="button dark"
            onClick={checkout}
            disabled={disabled}
          >
            <LockKeyhole size={16} />
            {text(
              locale,
              "Continue to secure checkout",
              "المتابعة إلى الدفع الآمن",
            )}
          </button>
        )}
        {items.every((i) => i.commerceVariantId) && (
          <BagRequest
            key={JSON.stringify(
              items.map((i) => [i.variantId, i.quantity, i.price]),
            )}
            items={items}
            locale={locale}
            phone={phone}
            disabled={
              refreshing ||
              !!refreshError ||
              !!limitError ||
              unavailable ||
              unverified
            }
          />
        )}
        <Link className="continue-shopping" href={"/" + locale + "/shop"}>
          {text(locale, "Continue exploring", "تابع الاستكشاف")}
        </Link>
      </aside>
    </div>
  );
}

const WISHLIST_PAGE_SIZE = 24;
export function Wishlist({
  whatsapp,
  locale,
  products,
}: {
  locale: Locale;
  products: Product[];
  whatsapp?: string;
}) {
  const { savedEntries, hydrated, rememberSavedProducts, toggleSaved } =
    useCart();
  const [resolved, setResolved] = useState<Record<string, Product | null>>({});
  const [fetchError, setFetchError] = useState("");
  const [retry, setRetry] = useState(0);
  const [page, setPage] = useState(0);
  const known = useMemo(
    () => new Map(products.map((product) => [product.id, product])),
    [products],
  );
  useEffect(() => {
    if (hydrated) rememberSavedProducts(products);
  }, [products, hydrated, rememberSavedProducts]);

  const pageCount = Math.ceil(savedEntries.length / WISHLIST_PAGE_SIZE);
  const currentPage = Math.min(page, Math.max(0, pageCount - 1));
  const entries = savedEntries.slice(
    currentPage * WISHLIST_PAGE_SIZE,
    (currentPage + 1) * WISHLIST_PAGE_SIZE,
  );
  const missingSlugs = [
    ...new Set(
      entries.flatMap((piece) => {
        const slug = piece.slug || known.get(piece.id)?.slug;
        return !known.has(piece.id) &&
          slug &&
          resolved[locale + "|" + slug] === undefined
          ? [slug]
          : [];
      }),
    ),
  ];
  const requestSignature = missingSlugs.join("|");

  useEffect(() => {
    if (!hydrated || !requestSignature) {
      setFetchError("");
      return;
    }
    const controller = new AbortController();
    const handles = requestSignature.split("|");
    setFetchError("");
    resolveSavedProducts(handles, locale, controller.signal)
      .then((found) => {
        if (controller.signal.aborted) return;
        const foundMap = new Map(
          found.map((product) => [product.slug, product]),
        );
        setResolved((previous) => {
          const next = { ...previous };
          for (const handle of handles)
            next[locale + "|" + handle] = foundMap.get(handle) || null;
          return next;
        });
      })
      .catch(() => {
        if (!controller.signal.aborted)
          setFetchError(
            text(
              locale,
              "Some favourites could not be loaded. Your saved list is unchanged.",
              "تعذّر تحميل بعض المفضّلات. قائمتك المحفوظة لم تتغيّر.",
            ),
          );
      });
    return () => controller.abort();
  }, [hydrated, requestSignature, locale, retry]);

  if (!hydrated)
    return (
      <div className="empty-state" aria-busy="true">
        {text(locale, "Loading your favourites…", "جارٍ تحميل مفضّلاتك…")}
      </div>
    );
  if (!savedEntries.length)
    return (
      <div className="empty-state">
        <h2>
          {text(
            locale,
            "Keep the pieces you love close.",
            "احتفظ بالقطع التي تحبّها.",
          )}
        </h2>
        <p>
          {text(
            locale,
            "Tap the heart on a piece to find it here later. Your favourites are saved on this device.",
            "اضغط على القلب بجانب القطعة لتجدها هنا لاحقًا. تُحفظ مفضّلاتك على هذا الجهاز.",
          )}
        </p>
        <Link className="button dark" href={"/" + locale + "/shop"}>
          {text(locale, "Find your favourites", "اكتشف مفضّلاتك")}
        </Link>
      </div>
    );
  const selected = entries
    .map((piece) => {
      const product =
        known.get(piece.id) ||
        (piece.slug ? resolved[locale + "|" + piece.slug] : null);
      return product?.id === piece.id ? product : null;
    })
    .filter((product): product is Product => Boolean(product));
  const unavailable = entries.filter((piece) => {
    if (known.has(piece.id)) return false;
    if (!piece.slug) return true;
    const product = resolved[locale + "|" + piece.slug];
    return product === null || Boolean(product && product.id !== piece.id);
  });
  return (
    <>
      {requestSignature && !fetchError && (
        <p className="bag-status" role="status">
          {text(
            locale,
            "Loading your saved pieces…",
            "جارٍ تحميل قطعك المحفوظة…",
          )}
        </p>
      )}
      {fetchError && (
        <div className="error-message" role="alert">
          <p>{fetchError}</p>
          <button
            className="text-link"
            onClick={() => setRetry((value) => value + 1)}
          >
            {text(locale, "Try again", "حاول مجدّدًا")}
          </button>
        </div>
      )}
      {!fetchError && !requestSignature && (
        <AskAboutSelection
          phone={whatsapp}
          locale={locale}
          lines={selected.map(
            (product) =>
              localize(product.name, locale) +
              " · " +
              "/" +
              locale +
              productPath(product),
          )}
        />
      )}
      {selected.length > 0 && (
        <div className="product-grid">
          {selected.map((product) => (
            <ProductCard product={product} locale={locale} key={product.id} />
          ))}
        </div>
      )}
      {unavailable.length > 0 && (
        <div className="preview-note">
          <p>
            {text(
              locale,
              "Some saved pieces are no longer available or need to be saved again.",
              "بعض القطع المحفوظة لم تعد متوفّرة أو تحتاج إلى حفظها مجدّدًا.",
            )}
          </p>
          <button
            className="text-link"
            onClick={() =>
              unavailable.forEach((piece) => toggleSaved(piece.id, piece.slug))
            }
          >
            {text(
              locale,
              "Remove unavailable favourites",
              "أزل المفضّلات غير المتوفّرة",
            )}
          </button>
        </div>
      )}
      {pageCount > 1 && (
        <nav
          className="catalogue-pagination"
          aria-label={text(locale, "Favourites pages", "صفحات المفضّلة")}
        >
          <button
            className="button outline"
            disabled={currentPage === 0}
            onClick={() => setPage(currentPage - 1)}
          >
            {text(locale, "Previous", "السابق")}
          </button>
          <span>
            {text(
              locale,
              "Page " + (currentPage + 1) + " of " + pageCount,
              "الصفحة " + (currentPage + 1) + " من " + pageCount,
            )}
          </span>
          <button
            className="button outline"
            disabled={currentPage + 1 >= pageCount}
            onClick={() => setPage(currentPage + 1)}
          >
            {text(locale, "Next", "التالي")}
          </button>
        </nav>
      )}
    </>
  );
}
