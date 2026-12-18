"use client";
import { useEffect, useState } from "react";
import { productChat } from "@/lib/product-contact";
import { photoLabel, photoNotice } from "@/lib/supplier-photos";
import { ProductGallery } from "./product-gallery";
import Link from "next/link";
import {
  MessageCircle,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Gift,
  ChevronDown,
  Check,
} from "lucide-react";
import {
  localize,
  formatPrice,
  type Product,
  type Locale,
} from "@/lib/catalog";
import { text } from "@/lib/site";
import { useCart } from "./cart-provider";
import { BAG_LIMITS } from "@/lib/bag-state";
import {
  productImageSources,
  productVariantPath,
  selectedProductVariant,
  previewPricePending,
} from "@/lib/product-presentation";
import styles from "./product-detail.module.css";
import { comparablePacks } from "@/lib/pack-comparison";
import { VariantAttributes } from "./variant-attributes";
export function ProductDetail({
  checkoutEnabled,
  whatsapp,
  siteUrl,
  product,
  locale,
  selectedVariantId,
  giftBoxPreview,
  inlineEnquiry,
}: {
  checkoutEnabled: boolean;
  whatsapp?: string;
  siteUrl: string;
  product: Product;
  locale: Locale;
  selectedVariantId?: string;
  inlineEnquiry?: boolean;
  giftBoxPreview?: { canEnquire: boolean };
}) {
  const variant = selectedProductVariant(product, selectedVariantId);
  const variantId = variant?.id || "";
  const packs = comparablePacks(product);
  const variants = packs.length
    ? packs.map((p) => p.variant)
    : product.variants;
  const unavailable =
    product.enquiryListing ||
    (!product.sample && (!variant?.available || !checkoutEnabled));
  const enquiry = inlineEnquiry
    ? "#gift-enquiry"
    : `/${locale}/contact?topic=gift-advice&piece=${encodeURIComponent(product.slug)}&option=${encodeURIComponent(variantId)}#gift-enquiry`;
  const pendingPrice = previewPricePending(
    product,
    variant?.price ?? product.price,
  );
  const images = productImageSources(product, variantId);
  const [quantity, setQuantity] = useState(1);
  const [requestQuantity, setRequestQuantity] = useState("1");
  const chatQuantity = unavailable
    ? /^[1-9]\d{0,6}$/.test(requestQuantity)
      ? Number(requestQuantity)
      : 0
    : quantity;
  const chat = productChat(
    whatsapp,
    siteUrl,
    locale,
    product,
    variantId,
    chatQuantity || 1,
  );
  const [added, setAdded] = useState(false);
  const cart = useCart();
  const favorite = cart.saved.includes(product.id);
  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 2500);
    return () => clearTimeout(timer);
  }, [added]);
  function add() {
    if (!cart.add(product, variantId, quantity)) {
      setAdded(false);
      return;
    }
    setAdded(true);
    cart.notify(
      text(
        locale,
        product.sample ? "Added to your preview bag" : "Added to your bag",
        product.sample ? "أُضيفت إلى حقيبة المعاينة" : "أُضيفت إلى حقيبتك",
      ),
    );
  }
  return (
    <div
      className="pdp-grid"
      data-product={product.slug}
      data-variant={variantId}
    >
      <ProductGallery
        key={JSON.stringify([variantId, ...images])}
        images={images}
        locale={locale}
        captions={images.map((src) => photoLabel(src, product, locale))}
        alt={
          localize(product.name, locale) +
          (variant?.attributes?.image || variant?.referencePhotos?.length
            ? " — " + localize(variant.label, locale)
            : "")
        }
      />
      <div className="pdp-info">
        <Link className="eyebrow" href={`/${locale}/brands/${product.brand}`}>
          {product.brandName
            ? localize(product.brandName, locale)
            : product.brand.replaceAll("-", " ").toUpperCase()}
        </Link>
        <h1>{localize(product.name, locale)}</h1>
        <div className="pdp-price">
          {giftBoxPreview && pendingPrice
            ? text(
                locale,
                "Gift-box design preview",
                "معاينة تصميم صندوق الهدية",
              )
            : pendingPrice
              ? text(locale, "Price awaiting approval", "السعر قيد الاعتماد")
              : formatPrice(variant?.price ?? product.price, locale)}
          {!product.sample && variant && (
            <bdi>{localize(variant.label, locale)}</bdi>
          )}
          {!variant?.available && !product.sample && (
            <span>
              {text(locale, "Currently unavailable", "غير متوفر حالياً")}
            </span>
          )}
          {product.sample && !pendingPrice && (
            <span>
              {text(
                locale,
                "Indicative price · Subject to confirmation",
                "سعر استرشادي · بانتظار التأكيد",
              )}
            </span>
          )}
        </div>
        {variant?.recordedUnits !== undefined && variant.recordedUnits > 0 && (
          <p data-stock-count={variant.recordedUnits} className="bag-status">
            <strong>
              {variant.recordedUnits}{" "}
              {text(locale, "units recorded", "وحدة مسجلة")}
            </strong>{" "}
            ·{" "}
            {text(
              locale,
              "Confirm availability before ordering",
              "تأكد من التوفر قبل الطلب",
            )}
          </p>
        )}
        <p className="pdp-description">
          {localize(product.description, locale)}
        </p>
        {Boolean(product.notes?.length) && (
          <div className="notes-chips">
            {product.notes?.map((n, i) => (
              <span key={i}>{localize(n, locale)}</span>
            ))}
          </div>
        )}
        <div className="variant-heading">
          <span>
            {text(locale, "Your selection", "اختيارك")}:{" "}
            <strong>{variant && localize(variant.label, locale)}</strong>
          </span>
          {product.category === "fashion" && (
            <Link href={`/${locale}/size-guide`}>
              {text(locale, "Size guide", "دليل المقاسات")}
            </Link>
          )}
        </div>
        {!product.sample && variant?.sku?.trim() && (
          <p className="product-reference">
            {text(locale, "SKU", "رمز المنتج")}{" "}
            <bdi dir="ltr">{variant.sku.trim()}</bdi>
          </p>
        )}
        <div className="variant-options">
          {variants.map((v) => (
            <Link
              className={`${styles.variant} ${v.id === variantId ? styles.selected : ""}`}
              href={productVariantPath(product, v.id, locale)}
              scroll={false}
              prefetch={false}
              key={v.id}
              aria-current={v.id === variantId ? "true" : undefined}
            >
              {localize(v.label, locale)}
              {!v.available && !product.sample && (
                <span className={styles.visuallyHidden}>
                  {text(
                    locale,
                    " — currently unavailable",
                    " — غير متوفر حالياً",
                  )}
                </span>
              )}
            </Link>
          ))}
        </div>
        <VariantAttributes attributes={variant?.attributes} locale={locale} />
        {variant?.components?.length ? (
          <section className={styles.contents}>
            <h2>
              {giftBoxPreview || product.sample
                ? text(locale, "Proposed pieces", "القطع المقترحة")
                : text(locale, "Included in this set", "محتويات هذا الطقم")}
            </h2>
            <ul>
              {variant.components.map((component) => (
                <li key={component.variantId}>
                  <strong>
                    {component.quantity} ×{" "}
                    {localize(component.productName, locale)}
                  </strong>
                  <span> · {localize(component.variantLabel, locale)}</span>
                  <VariantAttributes
                    attributes={component.attributes}
                    locale={locale}
                  />
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        {!product.sample &&
          !giftBoxPreview &&
          product.gifting?.giftPackagingIncluded && (
            <p className="bag-status">
              {text(
                locale,
                "Gift packaging is included in the price.",
                "تغليف الهدية مشمول في السعر.",
              )}
            </p>
          )}
        {!giftBoxPreview &&
          !product.sample &&
          product.gifting?.sizeRequired && (
            <p className="bag-status">
              {text(
                locale,
                "Check the recipient’s size and the exact option before adding this gift.",
                "تحقّق من مقاس المُهدى إليه والخيار المحدّد قبل إضافة الهدية.",
              )}
            </p>
          )}
        <div className="pdp-purchase">
          {giftBoxPreview?.canEnquire && (
            <a className="button dark add-bag" href="#gift-enquiry">
              {inlineEnquiry
                ? text(locale, "Submit an order request", "أرسل طلب شراء")
                : text(locale, "Request this design", "اطلب هذا التصميم")}
            </a>
          )}
          {unavailable && !giftBoxPreview && (
            <Link className="button dark add-bag" href={enquiry}>
              {text(locale, "Submit an order request", "أرسل طلب شراء")}
            </Link>
          )}
          {!giftBoxPreview && !unavailable && (
            <>
              <div className="quantity-control">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                  aria-label={text(locale, "Decrease quantity", "تقليل العدد")}
                >
                  <Minus size={15} />
                </button>
                <span aria-live="polite">{quantity}</span>
                <button
                  onClick={() =>
                    setQuantity(Math.min(BAG_LIMITS.perVariant, quantity + 1))
                  }
                  disabled={quantity >= BAG_LIMITS.perVariant}
                  aria-label={text(locale, "Increase quantity", "زيادة العدد")}
                >
                  <Plus size={15} />
                </button>
              </div>
              <button
                data-track="add to bag"
                className="button dark add-bag"
                onClick={add}
                disabled={!variant || (!variant.available && !product.sample)}
              >
                {added ? <Check size={18} /> : <ShoppingBag size={18} />}{" "}
                {added
                  ? text(locale, "Added to bag", "أُضيفت إلى الحقيبة")
                  : product.sample
                    ? text(
                        locale,
                        "Add to preview bag",
                        "أضف إلى حقيبة المعاينة",
                      )
                    : variant?.available
                      ? text(locale, "Add to bag", "أضف إلى الحقيبة")
                      : text(
                          locale,
                          "Currently unavailable",
                          "غير متوفّرة حاليًا",
                        )}
              </button>
            </>
          )}
          <button
            className={`save-large ${favorite ? "active" : ""}`}
            aria-pressed={favorite}
            onClick={() => cart.toggleSaved(product.id, product.slug)}
            aria-label={
              favorite
                ? text(locale, "Remove from wishlist", "إزالة من المفضلة")
                : text(locale, "Save this piece", "احفظ هذه القطعة")
            }
          >
            <Heart size={20} fill={favorite ? "currentColor" : "none"} />
          </button>
        </div>
        {!unavailable &&
          !product.sample &&
          cart.items.some(
            (item) =>
              item.productId === product.id && item.variantId === variantId,
          ) && (
            <Link
              className="button retail-checkout-link"
              href={`/${locale}/checkout`}
            >
              {text(locale, "Continue to checkout", "متابعة إتمام الشراء")}
            </Link>
          )}
        {(chat ||
          (unavailable &&
            variant?.commerceVariantId &&
            (product.enquiryListing || variant.available) &&
            !pendingPrice)) && (
          <>
            {unavailable && (
              <label className={styles.chatQuantity}>
                {text(locale, "Order quantity", "كمية الطلب")}
                <input
                  type="number"
                  min="1"
                  max="9999999"
                  step="1"
                  inputMode="numeric"
                  value={requestQuantity}
                  onChange={(e) => setRequestQuantity(e.target.value)}
                  aria-invalid={!chatQuantity}
                />
              </label>
            )}
            {!chatQuantity && (
              <p role="alert">
                {text(
                  locale,
                  "Enter a whole quantity from 1 to 9,999,999.",
                  "أدخل عدداً صحيحاً من 1 إلى 9,999,999.",
                )}
              </p>
            )}
            {unavailable &&
              variant?.commerceVariantId &&
              (product.enquiryListing || variant.available) &&
              !pendingPrice && (
                <>
                  <button
                    type="button"
                    className="button dark"
                    disabled={
                      !chatQuantity || chatQuantity > BAG_LIMITS.perVariant
                    }
                    onClick={() => {
                      if (cart.add(product, variantId, chatQuantity)) {
                        setAdded(true);
                        cart.notify(
                          text(locale, "Added to your bag", "أضيف إلى حقيبتك"),
                        );
                      }
                    }}
                  >
                    {added ? <Check size={18} /> : <ShoppingBag size={18} />}
                    {text(locale, "Add to bag", "أضف إلى الحقيبة")}
                  </button>
                  {chatQuantity > BAG_LIMITS.perVariant && (
                    <p>
                      {text(
                        locale,
                        "For more than 10, use WhatsApp or the order form.",
                        "لأكثر من 10 قطع استخدم واتساب أو نموذج الطلب.",
                      )}
                    </p>
                  )}
                  {cart.items.length > 0 && (
                    <Link className="button" href={`/${locale}/cart`}>
                      {text(
                        locale,
                        "Review bag and order",
                        "راجع الحقيبة واطلب",
                      )}
                    </Link>
                  )}
                </>
              )}
            {chat && (
              <>
                <a
                  aria-disabled={!chatQuantity}
                  className={`button ${styles.whatsapp}`}
                  data-track="product WhatsApp"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={chatQuantity ? chat : undefined}
                >
                  <MessageCircle aria-hidden="true" size={20} />
                  {text(locale, "Order via WhatsApp", "اطلب عبر واتساب")}
                </a>
                <p className={styles.chatNote}>
                  {text(
                    locale,
                    "Edit the quantity and add your city in WhatsApp, then tap Send. We’ll confirm availability, delivery and the total.",
                    "عدّل الكمية وأضف مدينتك في واتساب ثم اضغط على إرسال. سنؤكد التوفر والتوصيل والمبلغ الإجمالي.",
                  )}
                </p>
              </>
            )}
          </>
        )}
        {!product.sample && (
          <div className="choices">
            {!unavailable && (
              <Link href={enquiry}>
                {text(locale, "Ask about this piece", "استفسر عن القطعة")}
              </Link>
            )}
            {(product.category === "fashion" ||
              product.category === "jewellery") && (
              <Link href={`/${locale}/size-guide`}>
                {text(locale, "Size guide", "دليل المقاسات")}
              </Link>
            )}
            <Link href={`/${locale}/delivery`}>
              {text(locale, "Delivery", "التوصيل")}
            </Link>
            <Link href={`/${locale}/returns`}>
              {text(locale, "Returns", "الإرجاع")}
            </Link>
          </div>
        )}
        {product.sample && (
          <p className="preview-note">
            {product.enquiryListing
              ? photoNotice(images[0] ?? "", product, locale)
              : giftBoxPreview
                ? text(
                    locale,
                    "This illustration shows a proposed gift box. The final contents and price are awaiting approval.",
                    "يوضّح الرسم فكرة مقترحة لصندوق هدايا. المحتويات النهائية والسعر بانتظار الاعتماد.",
                  )
                : text(
                    locale,
                    "This is a collection preview. Designs, prices and specifications are examples for review. Purchases are not enabled.",
                    "هذه معاينة للمجموعة. التصاميم والأسعار والمواصفات أمثلة للمراجعة، والشراء غير مفعّل.",
                  )}
          </p>
        )}
        <Link className="gift-nudge" href={`/${locale}/gift-builder`}>
          <Gift size={20} />
          <div>
            <strong>
              {text(
                locale,
                "A thoughtful addition to a gift.",
                "إضافة جميلة لهدية مميّزة.",
              )}
            </strong>
            <span>
              {text(
                locale,
                "Create a set that feels personal.",
                "كوّن مجموعة تعبّر عن اهتمامك.",
              )}
            </span>
          </div>
        </Link>
        <div className="product-accordions">
          <details open>
            <summary>
              {text(locale, "The details", "التفاصيل")}
              <Plus size={16} />
            </summary>
            <dl>
              {product.specs.map((s, i) => (
                <div key={i}>
                  <dt>{localize(s.label, locale)}</dt>
                  <dd>{localize(s.value, locale)}</dd>
                </div>
              ))}
            </dl>
          </details>
          <details>
            <summary>
              {text(locale, "The story", "الحكاية")}
              <Plus size={16} />
            </summary>
            <p>{localize(product.story, locale)}</p>
          </details>
          <details>
            <summary>
              {text(locale, "Delivery & returns", "التوصيل والإرجاع")}
              <Plus size={16} />
            </summary>
            <p>
              {text(
                locale,
                "Delivery availability, charges and return terms are confirmed before a purchase. Explore our customer information for the current launch status.",
                "تُوضّح إمكانية التوصيل ورسومه وشروط الإرجاع قبل الشراء. راجع معلومات العملاء لمعرفة حالة الإطلاق الحالية.",
              )}
            </p>
            <Link className="text-link" href={`/${locale}/delivery`}>
              {text(locale, "Delivery information", "معلومات التوصيل")}
            </Link>
          </details>
        </div>
      </div>
    </div>
  );
}
