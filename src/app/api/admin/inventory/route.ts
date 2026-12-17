import { requireAdminRequest } from "@/lib/admin/auth";
import {
  adminResponse,
  adminErrorResponse,
  requireAdminOrigin,
  readAdminJson,
} from "@/lib/admin/http";
import { applyCount } from "@/lib/admin/inventory";
export const dynamic = "force-dynamic";
export async function POST(request: Request) {
  try {
    requireAdminOrigin(request);
    await requireAdminRequest(request);
    return adminResponse(await applyCount(await readAdminJson(request, 80000)));
  } catch (error) {
    return adminErrorResponse(error);
  }
}
