import { getAdminStatus } from "@/lib/admin";
import { verifyRequestSession } from "@/lib/admin/auth";
import { adminResponse, adminErrorResponse } from "@/lib/admin/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    return adminResponse({
      ...(await getAdminStatus()),
      authenticated: Boolean(await verifyRequestSession(request)),
    });
  } catch (error) {
    return adminErrorResponse(error);
  }
}
