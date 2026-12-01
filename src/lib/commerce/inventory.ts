import "server-only";
import type { QuoteLine } from "./types";
import { CommerceError } from "./errors";

function alias(value: string) {
  if (!/^[a-z][a-z0-9_]*$/i.test(value)) throw new Error("Invalid SQL alias");
  return value;
}
/** Shared by discovery and product details; stock remains authoritative at checkout. */
export function variantAvailableStockSql(value: string): string {
  const v = alias(value);
  return `(CASE WHEN ${v}.inventory_mode='components' THEN COALESCE((
    SELECT CASE WHEN count(*)>0 AND bool_and(cv.active AND cp.status='ACTIVE' AND NOT cp.is_sample AND cb.active AND cv.inventory_mode='standalone')
      THEN min((cv.stock_on_hand-cv.stock_reserved)/vc.quantity) ELSE 0 END
    FROM variant_components vc JOIN variants cv ON cv.id=vc.component_variant_id
    JOIN products cp ON cp.id=cv.product_id JOIN brands cb ON cb.id=cp.brand_id
    WHERE vc.parent_variant_id=${v}.id
  ),0) ELSE ${v}.stock_on_hand-${v}.stock_reserved END)`;
}
export function variantSellableSql(value: string): string {
  const v = alias(value);
  return `${v}.active=true AND ${v}.sold_individually=true AND ${v}.price_minor>0`;
}
/** Aggregate direct sales and every gift sharing a physical SKU before checking stock. */
export function inventoryRequirements(lines: readonly QuoteLine[]) {
  const quantities = new Map<string, number>();
  for (const line of lines) {
    const components =
      line.inventoryMode === "components"
        ? line.components
        : [{ variantId: line.variantId, quantity: 1 }];
    if (!components?.length) throw new CommerceError("CART_CHANGED");
    for (const component of components) {
      const quantity =
        (quantities.get(component.variantId) || 0) +
        line.quantity * component.quantity;
      if (
        !Number.isSafeInteger(quantity) ||
        quantity < 1 ||
        quantity > 1_000_000
      )
        throw new CommerceError("INVALID_INPUT");
      quantities.set(component.variantId, quantity);
    }
  }
  return [...quantities]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([variantId, quantity]) => ({ variantId, quantity }));
}
