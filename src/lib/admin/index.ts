import "server-only";
import { isAdminAuthConfigured } from "./auth";
import { isAdminCommerceConfigured } from "./shopify";

export function getAdminStatus() {
  return {
    authConfigured: isAdminAuthConfigured(),
    commerceConfigured: isAdminCommerceConfigured(),
  };
}
export {
  getCurrentAdminSession,
  requireAdminRequest,
  verifyRequestSession,
} from "./auth";
export {
  getAdminOverview,
  nativeAdminLinks,
  updateAdminProductStatus,
} from "./shopify";
export type {
  AdminOverview,
  AdminOrder,
  AdminProduct,
  ProductStatus,
} from "./shopify";
