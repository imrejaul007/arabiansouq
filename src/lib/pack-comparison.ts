import type { Product } from "./catalog";
export function measuredPack(product: Product, v: Product["variants"][number]) {
  if (
    product.sample ||
    !["oud", "fragrance"].includes(product.category) ||
    v.inventoryMode === "components" ||
    v.components?.length ||
    product.gifting?.productType === "gift-set"
  )
    return null;
  const { weightG, volumeMl } = v.attributes ?? {};
  if ((weightG !== undefined) === (volumeMl !== undefined)) return null;
  const amount = weightG ?? volumeMl!;
  if (
    !Number.isFinite(amount) ||
    amount <= 0 ||
    !Number.isFinite(v.price) ||
    v.price <= 0
  )
    return null;
  const unit = weightG !== undefined ? ("g" as const) : ("ml" as const);
  const rate = v.price / amount;
  return Number.isFinite(rate) ? { amount, unit, rate } : null;
}
export function comparablePacks(product: Product) {
  const rows = product.variants.flatMap((variant) => {
    const pack = measuredPack(product, variant);
    return pack ? [{ ...pack, variant }] : [];
  });
  if (
    rows.length < 2 ||
    rows.length !== product.variants.length ||
    rows.some((r) => r.unit !== rows[0].unit) ||
    new Set(rows.map((r) => r.amount)).size !== rows.length
  )
    return [];
  return rows.sort((a, b) => a.amount - b.amount);
}
