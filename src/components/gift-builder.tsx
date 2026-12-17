"use client";
import { useEffect, useRef, useState } from "react";
import { ProductPhoto } from "./product-photo";
import Link from "next/link";
import { Check, X, Gift } from "lucide-react";
import {
  localize,
  formatPrice,
  type Product,
  type Locale,
} from "@/lib/catalog";
import { text } from "@/lib/site";
import { useCart } from "./cart-provider";
import { resolveSavedProducts } from "@/lib/client-product-resolution";
import {
  productCardPrice,
  productImageSources,
} from "@/lib/product-presentation";
import { VariantAttributes } from "./variant-attributes";
export function GiftBuilder({
  products: initial,
  cursors: initialCursors = {},
  locale,
}: {
  products: Product[];
  cursors?: Record<string, string | null>;
  locale: Locale;
}) {
  const [products, setProducts] = useState(initial);
  const [cursors, setCursors] = useState(initialCursors);
  const [loading, setLoading] = useState("");
  const [failed, setFailed] = useState("");
  async function more(category: string) {
    const after = cursors[category];
    if (!after || loading) return;
    setLoading(category);
    setFailed("");
    try {
      const response = await fetch(
        "/api/gift-builder?" + new URLSearchParams({ locale, category, after }),
        { cache: "no-store" },
      );
      if (!response.ok) throw Error();
      const page = await response.json();
      if (page.category !== category || page.next === after) throw Error();
      setProducts((old) =>
        Array.from(
          new Map([...old, ...page.products].map((p) => [p.id, p])).values(),
        ),
      );
      setCursors((old) => ({ ...old, [category]: page.next }));
    } catch {
      setFailed(category);
    } finally {
      setLoading("");
    }
  }
  const [selected, setSelected] = useState<
    Record<string, { product: Product; variantId: string }>
  >({});
  const [added, setAdded] = useState(false);
  const [pending, setPending] = useState("");
  const [selectionError, setSelectionError] = useState("");
  const request = useRef<AbortController | null>(null);
  useEffect(() => () => request.current?.abort(), []);
  async function choose(group: string, product: Product) {
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    setPending(group);
    setSelectionError("");
    setAdded(false);
    try {
      const resolved = product.sample
        ? product
        : (
            await resolveSavedProducts(
              [product.slug],
              locale,
              controller.signal,
            )
          )[0];
      const exact =
        resolved && resolved.gifting?.productType !== "gift-set"
          ? {
              ...resolved,
              variants: resolved.variants.filter(
                (v) => v.inventoryMode !== "components" && v.price > 0,
              ),
            }
          : undefined;
      const variant = exact?.variants.find((v) => !exact.sample && v.available);
      if (!exact || !variant) throw Error();
      const requiresChoice =
        exact.variants.length > 1 ||
        exact.gifting?.sizeRequired ||
        exact.category === "fashion" ||
        exact.variants.some((v) => v.attributes?.size);
      if (!controller.signal.aborted)
        setSelected((old) => ({
          ...old,
          [group]: {
            product: exact,
            variantId: requiresChoice ? "" : variant.id,
          },
        }));
      if (!controller.signal.aborted && requiresChoice)
        requestAnimationFrame(() =>
          document.getElementById("choice-" + group)?.focus(),
        );
    } catch {
      if (!controller.signal.aborted)
        setSelectionError(
          text(
            locale,
            "This piece could not be selected. Please check its availability and try again.",
            "تعذّر اختيار هذه القطعة. يُرجى التحقّق من توفّرها ثم المحاولة مجدّدًا.",
          ),
        );
    } finally {
      if (!controller.signal.aborted) setPending("");
    }
  }
  const cart = useCart();
  const groups = [
    {
      id: "fragrance",
      en: "Begin with a fragrance",
      ar: "ابدأ بعطر",
      categories: ["fragrance"],
    },
    {
      id: "oud",
      en: "Choose an oud piece",
      ar: "اختر قطعة من العود",
      categories: ["oud"],
    },
    {
      id: "jewellery",
      en: "Add a little sparkle",
      ar: "أضف لمسة من البريق",
      categories: ["jewellery"],
    },
    {
      id: "fashion",
      en: "Finish with a favourite piece",
      ar: "اختم بقطعة مميّزة",
      categories: ["fashion"],
    },
    {
      id: "gifts",
      en: "Add a tasbih or another gift",
      ar: "أضف سبحة أو هدية أخرى",
      categories: ["gifts"],
    },
  ].filter(
    (group) =>
      cursors[group.id] ||
      products.some((product) => group.categories.includes(product.category)),
  );
  const chosen = Object.values(selected);
  const total = chosen.reduce(
    (sum, item) =>
      sum +
      (item.product.variants.find((v) => v.id === item.variantId)?.price || 0),
    0,
  );
  const sample = chosen.some((i) => i.product.sample);
  const canAdd =
    !pending &&
    chosen.length > 0 &&
    chosen.every((i) =>
      Boolean(
        i.product.variants.find(
          (v) => v.id === i.variantId && (i.product.sample || v.available),
        ),
      ),
    );
  function add() {
    if (!canAdd || !cart.addMany(chosen)) return;
    setAdded(true);
    cart.notify(
      text(
        locale,
        "Your selection has been added to the bag.",
        "أُضيفت اختياراتك إلى الحقيبة.",
      ),
    );
  }
  if (!groups.length)
    return (
      <div className="empty-state">
        <h2>
          {text(
            locale,
            "No individual pieces are currently available.",
            "لا توجد حالياً قطع منفردة متاحة.",
          )}
        </h2>
        <p>
          {text(
            locale,
            "Browse gift ideas by recipient and compare pieces that would work well together.",
            "تصفّح أفكار الهدايا حسب الشخص وقارن بين القطع التي تناسبه ويمكن تنسيقها معاً.",
          )}
        </p>
        <Link className="button outline" href={`/${locale}/gifts`}>
          {text(locale, "Explore gifting", "اكتشف الهدايا")}
        </Link>
      </div>
    );
  return (
    <div className="gift-builder">
      <div>
        {groups.map((group) => (
          <section className="builder-section" key={group.id}>
            <p className="eyebrow">
              {text(locale, "MAKE IT PERSONAL", "اجعلها شخصيّة")}
            </p>
            <h2>{text(locale, group.en, group.ar)}</h2>
            <div className="builder-options">
              {products
                .filter((p) => group.categories.includes(p.category))
                .map((p) => {
                  const price = productCardPrice(p);
                  const [key, selection] =
                    Object.entries(selected).find(
                      ([, i]) => i.product.id === p.id,
                    ) ?? [];
                  return (
                    <button
                      key={p.id}
                      className={`builder-option ${selection ? "selected" : ""}`}
                      disabled={
                        Boolean(pending) ||
                        !p.variants.some(
                          (variant) => p.sample || variant.available,
                        )
                      }
                      aria-pressed={Boolean(selection)}
                      onClick={() => {
                        if (selection) {
                          document.getElementById("choice-" + key)?.focus();
                          return;
                        }
                        void choose(p.id, p);
                      }}
                    >
                      <div>
                        <ProductPhoto
                          locale={locale}
                          src={
                            productImageSources(
                              selection?.product ?? p,
                              selection?.variantId || undefined,
                            )[0] || ""
                          }
                          alt={localize(p.name, locale)}
                          sizes="(max-width:600px) 30vw,16vw"
                        />
                      </div>
                      <p>{localize(p.name, locale)}</p>
                      <span>
                        {price.from ? text(locale, "From ", "ابتداءً من ") : ""}
                        {formatPrice(price.price, locale)}
                      </span>
                      {selection && <Check className="builder-check" />}
                    </button>
                  );
                })}
            </div>
            {cursors[group.id] && (
              <button
                className="button outline"
                disabled={!!loading}
                onClick={() => more(group.id)}
              >
                {loading === group.id
                  ? text(locale, "Loading…", "جار التحميل…")
                  : text(locale, "Show more pieces", "عرض المزيد من القطع")}
              </button>
            )}
            <p role="status" className="bag-status">
              {failed === group.id
                ? text(
                    locale,
                    "Could not load more pieces. Try again.",
                    "تعذّر تحميل المزيد. حاول مرة أخرى.",
                  )
                : text(locale, "Pieces shown", "القطع المعروضة") +
                  " · " +
                  products.filter((p) => group.categories.includes(p.category))
                    .length}
            </p>
            {products.some(
              (p) => p.id === pending && group.categories.includes(p.category),
            ) && (
              <p className="bag-status" role="status">
                {text(
                  locale,
                  "Loading available options…",
                  "جارٍ تحميل الخيارات المتوفّرة…",
                )}
              </p>
            )}
          </section>
        ))}
      </div>
      <aside className="builder-summary">
        <Gift size={28} strokeWidth={1} />
        <p className="eyebrow">
          {text(locale, "FROM YOU, WITH THOUGHT", "منك، بكلّ اهتمام")}
        </p>
        <h2>{text(locale, "Your thoughtful edit.", "اختياراتك المميّزة.")}</h2>
        <p className="bag-status">
          {text(
            locale,
            "Choose multiple pieces from any section. Confirm the option for each one below.",
            "اختر أكثر من قطعة من أي قسم، ثم حدّد الخيار المناسب لكل قطعة أدناه.",
          )}
        </p>
        <div className="builder-summary-list">
          {chosen.length ? (
            Object.entries(selected).map(([group, item]) => (
              <div className="builder-summary-item" key={group}>
                <div tabIndex={-1} id={"choice-" + group}>
                  <strong>{localize(item.product.name, locale)}</strong>
                  {selected[group] && (
                    <div>
                      <label className="field-label">
                        {text(
                          locale,
                          "Choose the exact option",
                          "اختر الخيار المناسب",
                        )}
                        <select
                          value={selected[group].variantId}
                          onChange={(e) => {
                            const variantId = e.target.value;
                            setSelected((old) => ({
                              ...old,
                              [group]: { ...old[group], variantId },
                            }));
                            setAdded(false);
                          }}
                        >
                          <option value="" disabled>
                            {text(
                              locale,
                              "Select an exact size or option",
                              "اختر المقاس أو الخيار المحدّد",
                            )}
                          </option>
                          {selected[group].product.variants.map((v) => (
                            <option
                              key={v.id}
                              value={v.id}
                              disabled={
                                !v.available ||
                                chosen.some(
                                  (i) =>
                                    i.product.id === item.product.id &&
                                    i !== item &&
                                    i.variantId === v.id,
                                )
                              }
                            >
                              {localize(v.label, locale)} ·{" "}
                              {formatPrice(v.price, locale)}
                            </option>
                          ))}
                        </select>
                      </label>
                      <VariantAttributes
                        attributes={
                          selected[group].product.variants.find(
                            (v) => v.id === selected[group].variantId,
                          )?.attributes
                        }
                        locale={locale}
                      />
                    </div>
                  )}
                  {item.variantId &&
                    !chosen.some(
                      (i) => i.product.id === item.product.id && !i.variantId,
                    ) &&
                    item.product.variants.some(
                      (v) =>
                        v.available &&
                        !chosen.some(
                          (i) =>
                            i.product.id === item.product.id &&
                            i.variantId === v.id,
                        ),
                    ) && (
                      <button
                        type="button"
                        className="text-link builder-extra"
                        onClick={() => {
                          const key = crypto.randomUUID();
                          setSelected((old) => ({
                            ...old,
                            [key]: { product: item.product, variantId: "" },
                          }));
                          setAdded(false);
                          requestAnimationFrame(() =>
                            document
                              .getElementById("choice-" + key)
                              ?.querySelector("select")
                              ?.focus(),
                          );
                        }}
                      >
                        {text(
                          locale,
                          "Add another size or option",
                          "أضف مقاساً أو خياراً آخر",
                        )}
                      </button>
                    )}
                  <span>
                    {localize(
                      item.product.variants.find((v) => v.id === item.variantId)
                        ?.label || {
                        en: "Choose an exact size or option",
                        ar: "اختر المقاس أو الخيار المحدّد",
                      },
                      locale,
                    )}
                  </span>
                </div>
                <button
                  aria-label={text(
                    locale,
                    "Remove selection",
                    "إزالة الاختيار",
                  )}
                  onClick={() => {
                    setAdded(false);
                    setSelected((old) => {
                      const next = { ...old };
                      delete next[group];
                      return next;
                    });
                  }}
                >
                  <X size={16} />
                </button>
              </div>
            ))
          ) : (
            <div className="bag-status">
              {text(
                locale,
                "Your selection will appear here.",
                "ستظهر اختياراتك هنا.",
              )}
            </div>
          )}
        </div>
        <div className="summary-total" aria-live="polite">
          <span>{text(locale, "Pieces subtotal", "مجموع القطع")}</span>
          <strong>
            {chosen.every((item) => item.variantId)
              ? formatPrice(total, locale)
              : "—"}
          </strong>
        </div>
        <p className="bag-status">
          {text(
            locale,
            "Each piece is priced separately. Gift packaging is included only where the product says so. You can add one gift message for the order at checkout.",
            "تُسعّر كل قطعة منفردة. يُشمل تغليف الهدية فقط عندما يذكر المنتج ذلك. يمكنك إضافة رسالة هدية واحدة للطلب عند إتمام الشراء.",
          )}
        </p>
        <Link className="text-link" href={`/${locale}/gifts`}>
          {text(
            locale,
            "Explore fixed gift sets",
            "اكتشف أطقم الهدايا الثابتة",
          )}
        </Link>
        {selectionError && (
          <p className="error-message" role="alert">
            {selectionError}
          </p>
        )}
        <button
          disabled={!canAdd || added}
          className="button dark"
          onClick={add}
        >
          {added ? <Check size={18} /> : <Gift size={18} />}{" "}
          {added
            ? text(locale, "Added to your bag", "أُضيفت إلى حقيبتك")
            : text(locale, "Add your selection", "أضف اختياراتك")}
        </button>
        {added && (
          <Link
            className="text-link"
            style={{ marginTop: 18 }}
            href={`/${locale}/cart`}
          >
            {text(locale, "View your bag", "شاهد حقيبتك")}
          </Link>
        )}
        {sample && (
          <p className="preview-note">
            {text(
              locale,
              "Preview items and illustrative prices. Checkout is not enabled.",
              "قطع للمعاينة وأسعار استرشادية. الشراء غير مفعّل.",
            )}
          </p>
        )}
      </aside>
    </div>
  );
}
