import "server-only";
import { isDatabaseConfigured } from "../db";
import { getAdminAuthenticationState } from "./auth";

export async function getAdminStatus() {
  return {
    ...(await getAdminAuthenticationState()),
    databaseConfigured: isDatabaseConfigured(),
  };
}
export {
  getCurrentAdminSession,
  requireAdminRequest,
  verifyRequestSession,
} from "./auth";
export { getAdminOverview } from "./native";
