import type { Localized, Locale, Product } from "./catalog";

export const BAG_LIMITS = {
  perVariant: 10,
  lines: 25,
  total: 50,
  saved: 100,
} as const;
export type BagError =
  | "not_ready"
  | "invalid_quantity"
  | "unavailable"
  | "variant_limit"
  | "line_limit"
  | "total_limit"
  | "saved_limit";
export type BagItem = {
  key: string;
  productId: string;
  slug: string;
  name: Localized;
  brand: string;
  image: string;
  variantId: string;
  variantLabel: Localized;
  shopifyVariantId?: string;
  price: number;
  quantity: number;
  sample: boolean;
  available?: boolean;
};
export type SavedPiece = { id: string; slug?: string };
export type BagAddition = {
  product: Product;
  variantId: string;
  quantity?: number;
};
export type BagResult =
  { ok: true; items: BagItem[] } | { ok: false; error: BagError };

export const bagErrorMessage = (error: BagError, locale: Locale): string => {
  const messages: Record<BagError, Localized> = {
    not_ready: {
      en: "Your bag is still loading. Please try again in a moment.",
      ar: "حقيبتك لا تزال قيد التحميل. يُرجى المحاولة بعد لحظة.",
    },
    invalid_quantity: {
      en: "Choose a whole quantity of at least one.",
      ar: "اختر عددًا صحيحًا لا يقلّ عن قطعة واحدة.",
    },
    unavailable: {
      en: "A selected option is unavailable. Nothing was added; please review your selection.",
      ar: "أحد الخيارات المحدّدة غير متوفّر. لم تُضف أي قطعة؛ يُرجى مراجعة اختياراتك.",
    },
    variant_limit: {
      en: "You can add up to 10 of each option. Your bag has not been changed.",
      ar: "يمكنك إضافة 10 قطع كحدّ أقصى من كل خيار. لم تتغيّر حقيبتك.",
    },
    line_limit: {
      en: "Your bag can hold up to 25 different options. Remove an option before adding this selection.",
      ar: "تتّسع حقيبتك لـ25 خيارًا مختلفًا كحدّ أقصى. أزل خيارًا قبل إضافة هذه المجموعة.",
    },
    total_limit: {
      en: "Your bag can hold up to 50 pieces in total. Reduce a quantity before adding this selection.",
      ar: "تتّسع حقيبتك لـ50 قطعة إجمالًا. قلّل إحدى الكميات قبل إضافة هذه المجموعة.",
    },
    saved_limit: {
      en: "You can save up to 100 favourites. Remove one before saving another.",
      ar: "يمكنك حفظ 100 قطعة في المفضّلة. أزل قطعة قبل حفظ أخرى.",
    },
  };
  return messages[error][locale];
};

export function bagLimitError(items: readonly BagItem[]): BagError | null {
  if (items.length > BAG_LIMITS.lines) return "line_limit";
  const variants = new Map<string, number>();
  let total = 0;
  for (const item of items) {
    if (!Number.isSafeInteger(item.quantity) || item.quantity < 1)
      return "invalid_quantity";
    const id = item.shopifyVariantId || item.key;
    const quantity = (variants.get(id) || 0) + item.quantity;
    if (quantity > BAG_LIMITS.perVariant) return "variant_limit";
    variants.set(id, quantity);
    total += item.quantity;
  }
  return total > BAG_LIMITS.total ? "total_limit" : null;
}

/** Build and validate the whole next bag before committing any gift component. */
export function applyBagAdditions(
  current: readonly BagItem[],
  additions: readonly BagAddition[],
): BagResult {
  if (!additions.length) return { ok: false, error: "unavailable" };
  const existingError = bagLimitError(current);
  if (existingError) return { ok: false, error: existingError };
  const next = current.map((item) => ({ ...item }));
  for (const { product, variantId, quantity = 1 } of additions) {
    if (!Number.isSafeInteger(quantity) || quantity < 1)
      return { ok: false, error: "invalid_quantity" };
    const variant = product.variants.find((item) => item.id === variantId);
    if (
      !variant ||
      (!product.sample && !variant.available) ||
      !Number.isFinite(variant.price) ||
      variant.price < 0
    ) {
      return { ok: false, error: "unavailable" };
    }
    const key = product.id + ":" + variant.id;
    const existing = next.find(
      (item) =>
        item.key === key ||
        (variant.shopifyVariantId &&
          item.shopifyVariantId === variant.shopifyVariantId),
    );
    if (existing) existing.quantity += quantity;
    else
      next.push({
        key,
        productId: product.id,
        slug: product.slug,
        name: product.name,
        brand: product.brand,
        image: product.image,
        variantId: variant.id,
        variantLabel: variant.label,
        shopifyVariantId: variant.shopifyVariantId,
        price: variant.price,
        quantity,
        sample: product.sample,
        available: product.sample || variant.available,
      });
  }
  const error = bagLimitError(next);
  return error ? { ok: false, error } : { ok: true, items: next };
}

export function applyBagQuantity(
  current: readonly BagItem[],
  key: string,
  quantity: number,
): BagResult {
  if (!Number.isSafeInteger(quantity) || quantity < 1)
    return { ok: false, error: "invalid_quantity" };
  const existing = current.find((item) => item.key === key);
  if (!existing) return { ok: false, error: "unavailable" };
  const next = current.map((item) =>
    item.key === key ? { ...item, quantity } : item,
  );
  const error = bagLimitError(next);
  // Preserve old saved quantities and let the buyer reduce them deliberately.
  // No migration silently clamps or drops the buyer's existing selection.
  if (error && quantity >= existing.quantity) return { ok: false, error };
  return { ok: true, items: next };
}

export function safeProductSlug(value: unknown): value is string {
  return (
    typeof value === "string" &&
    /^[\p{L}\p{N}][\p{L}\p{N}_-]{0,199}$/u.test(value)
  );
}
function isLocalized(value: unknown): value is Localized {
  return Boolean(
    value &&
    typeof value === "object" &&
    typeof (value as Localized).en === "string" &&
    typeof (value as Localized).ar === "string",
  );
}
function safeImage(value: string): string {
  if (value.startsWith("/images/")) return value;
  try {
    const url = new URL(value);
    if (url.protocol === "https:" && url.hostname === "cdn.shopify.com")
      return url.href;
  } catch {
    /* Use a local fallback. */
  }
  return "/images/architecture.webp";
}

export function readSavedBag(value: unknown): {
  items: BagItem[];
  savedEntries: SavedPiece[];
} {
  if (!value || typeof value !== "object")
    return { items: [], savedEntries: [] };
  const state = value as Record<string, unknown>;
  const items: BagItem[] = [];
  const keys = new Set<string>();
  if (Array.isArray(state.items))
    for (const raw of state.items.slice(0, 100)) {
      if (!raw || typeof raw !== "object") continue;
      const item = raw as BagItem;
      if (
        typeof item.key !== "string" ||
        typeof item.productId !== "string" ||
        !safeProductSlug(item.slug) ||
        !isLocalized(item.name) ||
        !isLocalized(item.variantLabel) ||
        typeof item.variantId !== "string" ||
        !["al-mutalib", "10-stone", "al-rida", "arabian-souq"].includes(
          item.brand,
        ) ||
        typeof item.image !== "string" ||
        !Number.isFinite(item.price) ||
        item.price < 0 ||
        !Number.isSafeInteger(item.quantity) ||
        item.quantity < 1 ||
        item.quantity > 1000 ||
        typeof item.sample !== "boolean" ||
        (item.shopifyVariantId !== undefined &&
          (typeof item.shopifyVariantId !== "string" ||
            !/^gid:\/\/shopify\/ProductVariant\/[1-9]\d{0,24}$/.test(
              item.shopifyVariantId,
            )))
      )
        continue;
      const key = item.productId + ":" + item.variantId;
      if (keys.has(key)) continue;
      keys.add(key);
      items.push({
        ...item,
        key,
        image: safeImage(item.image),
        available: item.sample ? true : undefined,
      });
    }
  const savedEntries: SavedPiece[] = [];
  const seen = new Set<string>();
  const rawEntries = Array.isArray(state.savedEntries)
    ? state.savedEntries
    : Array.isArray(state.saved)
      ? state.saved.map((id) => ({ id }))
      : [];
  for (const value of rawEntries.slice(0, BAG_LIMITS.saved)) {
    if (!value || typeof value !== "object") continue;
    const entry = value as SavedPiece;
    if (
      typeof entry.id !== "string" ||
      !entry.id ||
      entry.id.length > 200 ||
      seen.has(entry.id)
    )
      continue;
    seen.add(entry.id);
    savedEntries.push({
      id: entry.id,
      ...(safeProductSlug(entry.slug) ? { slug: entry.slug } : {}),
    });
  }
  return { items, savedEntries };
}

/** Refresh display data; payment prices and stock are still checked by Shopify. */
export function refreshBagDisplay(
  items: readonly BagItem[],
  products: readonly Product[],
  locale: Locale,
): BagItem[] {
  const bySlug = new Map(products.map((product) => [product.slug, product]));
  return items.map((item) => {
    if (item.sample) return item;
    const product = bySlug.get(item.slug);
    const variant = product?.variants.find(
      (variant) =>
        variant.id === item.variantId &&
        variant.shopifyVariantId === item.shopifyVariantId,
    );
    if (!product || product.sample || product.id !== item.productId || !variant)
      return { ...item, available: false };
    return {
      ...item,
      name: { ...item.name, [locale]: product.name[locale] },
      variantLabel: { ...item.variantLabel, [locale]: variant.label[locale] },
      image: product.image,
      price: variant.price,
      available: variant.available,
    };
  });
}
