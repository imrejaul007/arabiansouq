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
  return (
    <article className="product-card">
      <div className="product-visual">
        <Link
          href={`/${locale}/products/${product.slug}`}
          tabIndex={-1}
          aria-hidden="true"
        >
          <Image
            src={product.image}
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
        <Link
          className="quick-view"
          href={`/${locale}/products/${product.slug}`}
        >
          <Plus size={16} />
          {text(locale, "Discover piece", "اكتشف القطعة")}
        </Link>
      </div>
      <div className="product-caption">
        <span className="product-brand">
          {product.brand === "10-stone"
            ? "10 STONE"
            : product.brand === "al-rida"
              ? "AL RIDA"
              : product.brand === "al-mutalib"
                ? "AL MUTALIB"
                : "ARABIAN SOUQ"}
        </span>
        <h3>
          <Link href={`/${locale}/products/${product.slug}`}>
            {localize(product.name, locale)}
          </Link>
        </h3>
        <div className="product-price">
          {formatPrice(product.price, locale)}
          {product.sample && (
            <span>{text(locale, "Preview price", "سعر استرشادي")}</span>
          )}
        </div>
      </div>
    </article>
  );
}
