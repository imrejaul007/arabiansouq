import { requireAdminRequest } from "@/lib/admin/auth";
import { adminErrorResponse, adminResponse } from "@/lib/admin/http";
import { getAdminOverview } from "@/lib/admin/native";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    await requireAdminRequest(request);
    return adminResponse(await getAdminOverview());
  } catch (error) {
    return adminErrorResponse(error);
  }
}
