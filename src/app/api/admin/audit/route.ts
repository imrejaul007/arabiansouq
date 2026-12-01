import { requireAdminRequest } from "@/lib/admin/auth";
import { adminErrorResponse, adminResponse } from "@/lib/admin/http";
import { listAdminAudit } from "@/lib/admin/native";
import { parseListParams } from "@/lib/admin/validation";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function GET(request: Request) {
  try {
    await requireAdminRequest(request);
    return adminResponse(
      await listAdminAudit(parseListParams(new URL(request.url))),
    );
  } catch (error) {
    return adminErrorResponse(error);
  }
}
