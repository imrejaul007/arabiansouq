import { requireAdminRequest } from "@/lib/admin/auth";
import {
  adminErrorResponse,
  adminResponse,
  readAdminJson,
  requireAdminOrigin,
} from "@/lib/admin/http";
import {
  getAdminProduct,
  listAdminProducts,
  saveAdminProduct,
} from "@/lib/admin/native";
import { parseListParams } from "@/lib/admin/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    await requireAdminRequest(request);
    const url = new URL(request.url);
    const id = url.searchParams.get("id");
    return adminResponse(
      id
        ? { product: await getAdminProduct(id) }
        : await listAdminProducts(parseListParams(url)),
    );
  } catch (error) {
    return adminErrorResponse(error);
  }
}

export async function POST(request: Request) {
  try {
    requireAdminOrigin(request);
    await requireAdminRequest(request);
    return adminResponse({
      product: await saveAdminProduct(await readAdminJson(request, 65536)),
    });
  } catch (error) {
    return adminErrorResponse(error);
  }
}
