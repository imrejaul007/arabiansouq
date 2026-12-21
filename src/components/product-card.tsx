"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { resolveSavedProducts } from "@/lib/client-product-resolution";
import { photoLabel } from "@/lib/supplier-photos";
import { ProductPhoto } from "./product-photo";
import Link from "next/link";
import { Heart, Plus } from "lucide-react";
import { useCart } from "./cart-provider";
import {
  localize,
  formatPrice,
  type Product,
  type Locale,
} from "@/lib/catalog";
import { text } from "@/lib/site";
import {
  selectedProductVariant,
  productCardPrice,
  previewPricePending,
  productImageSources,
  productPath,
  productVariantPath,
} from "@/lib/product-presentation";
export function ProductCard({
  product,
  locale,
  priority = false,
  selectedVariantId,
}: {
  product: Product;
  locale: Locale;
  priority?: boolean;
  selectedVariantId?: string;
}) {
  const cart = useCart();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const favorite = cart.saved.includes(product.id);
  const selected = selectedProductVariant(product, selectedVariantId);
  const explicit = selectedVariantId && selected?.id === selectedVariantId;
  const price =
    explicit && (!product.sample || product.enquiryListing)
      ? { price: selected.price, from: false }
      : productCardPrice(product);
  const priceVaries =
    explicit && (!product.sample || product.enquiryListing)
      ? false
      : product.priceRange
        ? price.from
        : (product.priceVaries ?? price.from);
  const pendingPrice = previewPricePending(product, price.price);
  const pack =
    explicit ||
    ((!product.sample || product.enquiryListing) &&
      selected?.price === price.price)
      ? selected
      : undefined;
  const href = pack
    ? productVariantPath(product, pack.id, locale)
    : `/${locale}${productPath(product)}`;
  const available = product.variants.some((variant) => variant.available);
  const needsOptions =
    product.variants.length !== 1 ||
    product.category === "fashion" ||
    product.gifting?.sizeRequired ||
    selected?.attributes?.size;
  const canQuickAdd =
    !product.sample && !product.enquiryListing && available && !needsOptions;
  return (
    <article data-product={product.slug} className="product-card">
      <div className="product-visual">
        <Link href={href} tabIndex={-1} aria-hidden="true">
          <ProductPhoto
            locale={locale}
            src={productImageSources(product, pack?.id)[0] || ""}
            alt={localize(product.name, locale)}
            sizes="(max-width: 600px) 48vw, (max-width: 1000px) 32vw, 25vw"
            preload={priority}
          />
        </Link>
        {product.badge && (
          <span className="product-badge">
            {localize(product.badge, locale)}
          </span>
        )}
        <button
          className={`wish-button ${favorite ? "active" : ""}`}
          aria-label={
            favorite
              ? text(locale, "Remove from wishlist", "إزالة من المفضلة")
              : text(locale, "Save to wishlist", "إضافة إلى المفضلة")
          }
          aria-pressed={favorite}
          onClick={() => cart.toggleSaved(product.id, product.slug)}
        >
          <Heart size={18} fill={favorite ? "currentColor" : "none"} />
        </button>
        <Link className="quick-view" href={href}>
          <Plus size={16} />
          {text(locale, "View product", "عرض المنتج")}
        </Link>
      </div>
      <div className="product-caption">
        <span className="product-brand">
          {product.brandName
            ? localize(product.brandName, locale)
            : product.brand.replaceAll("-", " ").toUpperCase()}
        </span>
        <h3>
          <Link href={href}>{localize(product.name, locale)}</Link>
        </h3>
        <div className="product-price">
          {pendingPrice
            ? text(locale, "Price awaiting approval", "السعر قيد الاعتماد")
            : `${priceVaries ? `${text(locale, "From", "ابتداءً من")} ` : ""}${formatPrice(price.price, locale)}`}
          {(!product.sample || product.enquiryListing) && pack && (
            <span>{localize(pack.label, locale)}</span>
          )}
          {!product.sample &&
            !product.variants.some((variant) => variant.available) && (
              <span>
                {text(locale, "Currently unavailable", "غير متوفر حالياً")}
              </span>
            )}
          {product.sample && !pendingPrice && (
            <span>{text(locale, "Indicative price", "سعر استرشادي")}</span>
          )}
        </div>
        {product.sample && (
          <p className="retail-product-status">
            <strong>
              {product.enquiryListing
                ? text(locale, "Enquiry only", "للاستفسار فقط")
                : text(locale, "Design preview", "معاينة التصميم")}
            </strong>
            {" · "}
            {photoLabel(
              productImageSources(product, pack?.id)[0] ?? "",
              product,
              locale,
            )}
          </p>
        )}
        {!product.sample && available && (
          <p className="retail-product-status">
            {text(
              locale,
              "Check options & delivery",
              "تحقّق من الخيارات والتوصيل",
            )}
          </p>
        )}
        {(!product.sample || product.enquiryListing) &&
          (!available || product.enquiryListing) && (
            <Link className="card-action" prefetch={false} href={href}>
              {text(locale, "View details & enquire", "التفاصيل والاستفسار")}
            </Link>
          )}
        {!product.sample &&
          !product.enquiryListing &&
          available &&
          needsOptions && (
            <Link className="card-action" href={href}>
              {text(locale, "Choose options", "اختر المواصفات")}
            </Link>
          )}
        {canQuickAdd && (
          <button
            className="card-action"
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              try {
                const [fresh] = await resolveSavedProducts(
                  [product.slug],
                  locale,
                );
                const variant = fresh?.variants[0];
                if (
                  !fresh ||
                  fresh.sample ||
                  fresh.enquiryListing ||
                  fresh.id !== product.id ||
                  fresh.variants.length !== 1 ||
                  !variant?.available ||
                  (selectedVariantId !== undefined &&
                    selectedVariantId !== variant.id) ||
                  variant.price !== price.price ||
                  fresh.category === "fashion" ||
                  fresh.gifting?.sizeRequired ||
                  variant.attributes?.size
                ) {
                  router.push(href);
                  return;
                }
                if (cart.add(fresh, variant.id, 1))
                  cart.notify(text(locale, "Added to bag", "أُضيف إلى الحقيبة"));
              } catch {
                router.push(href);
              } finally {
                setBusy(false);
              }
            }}
          >
            {busy
              ? text(locale, "Checking…", "جارٍ التحقّق…")
              : text(locale, "Add to cart", "أضف إلى السلة")}
          </button>
        )}
      </div>
    </article>
  );
}
