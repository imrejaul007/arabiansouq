import type { Locale, Localized } from "../catalog";
import type {
  GiftComponent,
  InventoryMode,
  VariantAttributes,
} from "../product-attributes";

export type CommerceLocale = Locale;
export interface CommerceStatus {
  configured: boolean;
  checkoutEnabled: boolean;
  provider: "native";
}
export interface BuyerContext {
  buyerIp?: string;
}
export interface SelectionInput {
  lines: Array<{ variantId: string; quantity: number }>;
  locale: Locale;
}
export interface QuoteInput extends SelectionInput {
  country: string;
}
export interface ShippingAddress {
  line1: string;
  line2?: string;
  city: string;
  region?: string;
  postalCode?: string;
  country: string;
}
export interface CheckoutInput extends SelectionInput {
  idempotencyKey: string;
  quoteToken: string;
  customer: { name: string; email: string; phone?: string };
  shippingAddress: ShippingAddress;
  giftNote?: string;
}
export interface QuoteLine {
  variantId: string;
  productId: string;
  productName: Localized;
  variantLabel: Localized;
  sku: string;
  unitPriceMinor: number;
  quantity: number;
  attributes?: VariantAttributes;
  inventoryMode?: InventoryMode;
  components?: GiftComponent[];
}
export interface CheckoutQuote {
  currency: "AED";
  lines: QuoteLine[];
  subtotalMinor: number;
  shippingMinor: number;
  taxMinor: number;
  totalMinor: number;
  taxRateBps: number;
  pricesIncludeTax?: boolean;
  country: string;
}
export interface CheckoutResult {
  orderId: string;
  orderNumber: string;
  status: OrderStatus;
  accessToken: string;
  orderUrl: string;
  checkoutUrl: string;
}
export type OrderStatus =
  | "pending_payment"
  | "paid"
  | "cancelled"
  | "expired"
  | "refunded"
  | "payment_review";
export type FulfillmentStatus =
  "unfulfilled" | "processing" | "fulfilled" | "cancelled";
export interface PublicOrder {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  fulfillmentStatus: FulfillmentStatus;
  currency: "AED";
  subtotalMinor: number;
  shippingMinor: number;
  taxMinor: number;
  totalMinor: number;
  refundedMinor: number;
  pricesIncludeTax?: boolean;
  taxRateBps?: number | null;
  refundPendingMinor: number;
  createdAt: string;
  lines: Array<{
    variantId: string;
    productName: Localized;
    variantLabel: Localized;
    quantity: number;
    unitPriceMinor: number;
    attributes?: VariantAttributes;
    components?: GiftComponent[];
  }>;
  checkoutUrl: string | null;
}
