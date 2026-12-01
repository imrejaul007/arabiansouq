"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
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
export function GiftBuilder({
  products,
  locale,
}: {
  products: Product[];
  locale: Locale;
}) {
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
      const exact = product.sample
        ? product
        : (
            await resolveSavedProducts(
              [product.slug],
              locale,
              controller.signal,
            )
          )[0];
      const variant = exact?.variants.find((v) => exact.sample || v.available);
      if (!exact || !variant) throw Error();
      if (!controller.signal.aborted)
        setSelected((old) => ({
          ...old,
          [group]: { product: exact, variantId: variant.id },
        }));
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
      categories: ["fragrance", "oud"],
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
  ];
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
  if (!products.length)
    return (
      <div className="empty-state">
        <Gift size={36} strokeWidth={1} />
        <h2>
          {text(
            locale,
            "Our gift collection is taking shape.",
            "مجموعة هدايانا تتشكّل.",
          )}
        </h2>
        <p>
          {text(
            locale,
            "Gift selections will appear here as the collection becomes available.",
            "ستظهر هنا اختيارات الهدايا عند توفّر المجموعة.",
          )}
        </p>
        <Link className="button dark" href={`/${locale}/gifts`}>
          {text(locale, "Explore gifting", "اكتشف عالم الهدايا")}
        </Link>
      </div>
    );
  return (
    <div className="gift-builder">
      <div>
        {groups
          .filter((group) =>
            products.some((product) =>
              group.categories.includes(product.category),
            ),
          )
          .map((group) => (
            <section className="builder-section" key={group.id}>
              <p className="eyebrow">
                {text(locale, "MAKE IT PERSONAL", "اجعلها شخصيّة")}
              </p>
              <h2>{text(locale, group.en, group.ar)}</h2>
              <div className="builder-options">
                {products
                  .filter((p) => group.categories.includes(p.category))
                  .slice(0, 6)
                  .map((p) => (
                    <button
                      key={p.id}
                      className={`builder-option ${selected[group.id]?.product.id === p.id ? "selected" : ""}`}
                      disabled={
                        Boolean(pending) ||
                        !p.variants.some(
                          (variant) => p.sample || variant.available,
                        )
                      }
                      onClick={() => choose(group.id, p)}
                    >
                      <div>
                        <Image
                          src={p.image}
                          alt={localize(p.name, locale)}
                          fill
                          sizes="(max-width:600px) 30vw,16vw"
                        />
                      </div>
                      <p>{localize(p.name, locale)}</p>
                      <span>
                        {(p.priceVaries ??
                          p.variants.some(
                            (variant) => variant.price !== p.price,
                          )) &&
                          text(locale, "From ", "ابتداءً من ")}
                        {formatPrice(p.price, locale)}
                      </span>
                      {selected[group.id]?.product.id === p.id && (
                        <Check className="builder-check" />
                      )}
                    </button>
                  ))}
              </div>
              {pending === group.id && (
                <p className="bag-status" role="status">
                  {text(
                    locale,
                    "Loading available options…",
                    "جارٍ تحميل الخيارات المتوفّرة…",
                  )}
                </p>
              )}
              {selected[group.id] && (
                <label className="field-label">
                  {text(
                    locale,
                    "Choose the exact option",
                    "اختر الخيار المناسب",
                  )}
                  <select
                    value={selected[group.id].variantId}
                    onChange={(e) => {
                      const variantId = e.target.value;
                      setSelected((old) => ({
                        ...old,
                        [group.id]: { ...old[group.id], variantId },
                      }));
                      setAdded(false);
                    }}
                  >
                    {selected[group.id].product.variants.map((v) => (
                      <option
                        key={v.id}
                        value={v.id}
                        disabled={
                          !v.available && !selected[group.id].product.sample
                        }
                      >
                        {localize(v.label, locale)} ·{" "}
                        {formatPrice(v.price, locale)}
                      </option>
                    ))}
                  </select>
                </label>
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
            "Choose one, two or three pieces. Each keeps its own size and variant in your bag.",
            "اختر قطعة أو اثنتين أو ثلاثًا. يُحفظ مقاس وخيار كلّ قطعة في حقيبتك.",
          )}
        </p>
        <div className="builder-summary-list">
          {chosen.length ? (
            Object.entries(selected).map(([group, item]) => (
              <div className="builder-summary-item" key={group}>
                <div>
                  <strong>{localize(item.product.name, locale)}</strong>
                  <br />
                  <span>
                    {localize(
                      item.product.variants.find((v) => v.id === item.variantId)
                        ?.label || {
                        en: "Unavailable option",
                        ar: "خيار غير متوفّر",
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
        <div className="summary-total">
          <span>{text(locale, "Pieces subtotal", "مجموع القطع")}</span>
          <strong>{formatPrice(total, locale)}</strong>
        </div>
        <p className="bag-status">
          {text(
            locale,
            "No bundle discount or wrapping charge has been applied. A gift note can be added at checkout.",
            "لم يُطبّق خصم مجموعة أو رسم تغليف. يمكنك إضافة رسالة هدية عند إتمام الطلب.",
          )}
        </p>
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
