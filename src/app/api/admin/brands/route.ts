import { requireAdminRequest } from "@/lib/admin/auth";
import {
  adminErrorResponse,
  adminResponse,
  readAdminJson,
  requireAdminOrigin,
} from "@/lib/admin/http";
import { listAdminBrands, saveAdminBrand } from "@/lib/admin/native";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function GET(request: Request) {
  try {
    await requireAdminRequest(request);
    return adminResponse(await listAdminBrands());
  } catch (error) {
    return adminErrorResponse(error);
  }
}
export async function POST(request: Request) {
  try {
    requireAdminOrigin(request);
    await requireAdminRequest(request);
    return adminResponse({
      brand: await saveAdminBrand(await readAdminJson(request, 32768)),
    });
  } catch (error) {
    return adminErrorResponse(error);
  }
}
