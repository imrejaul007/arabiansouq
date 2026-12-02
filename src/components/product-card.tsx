"use client";
import Image from "next/image";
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
  productCardPrice,
  previewPricePending,
  productImageSources,
  productPath,
} from "@/lib/product-presentation";
export function ProductCard({
  product,
  locale,
  priority = false,
}: {
  product: Product;
  locale: Locale;
  priority?: boolean;
}) {
  const cart = useCart();
  const favorite = cart.saved.includes(product.id);
  const price = productCardPrice(product);
  const priceVaries = product.priceRange
    ? price.from
    : (product.priceVaries ?? price.from);
  const pendingPrice = previewPricePending(product, price.price);
  const href = `/${locale}${productPath(product)}`;
  return (
    <article className="product-card">
      <div className="product-visual">
        <Link href={href} tabIndex={-1} aria-hidden="true">
          <Image
            src={productImageSources(product)[0] || product.image}
            alt={localize(product.name, locale)}
            fill
            sizes="(max-width: 600px) 48vw, (max-width: 1000px) 32vw, 25vw"
            priority={priority}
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
          {text(locale, "Discover piece", "اكتشف القطعة")}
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
          {!product.sample &&
            !product.variants.some((variant) => variant.available) && (
              <span>
                {text(locale, "Currently unavailable", "غير متوفر حالياً")}
              </span>
            )}
          {product.sample && !pendingPrice && (
            <span>{text(locale, "Preview price", "سعر استرشادي")}</span>
          )}
        </div>
      </div>
    </article>
  );
}
