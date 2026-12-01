import { requireAdminRequest } from "@/lib/admin/auth";
import {
  adminErrorResponse,
  adminResponse,
  readAdminJson,
  requireAdminOrigin,
} from "@/lib/admin/http";
import { updateAdminProductStatus } from "@/lib/admin/shopify";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    requireAdminOrigin(request);
    requireAdminRequest(request);
    return adminResponse({
      product: await updateAdminProductStatus(await readAdminJson(request)),
    });
  } catch (error) {
    return adminErrorResponse(error);
  }
}
