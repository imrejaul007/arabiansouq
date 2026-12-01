import { getAdminStatus } from "@/lib/admin";
import { verifyRequestSession } from "@/lib/admin/auth";
import { adminResponse } from "@/lib/admin/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export function GET(request: Request) {
  return adminResponse({
    ...getAdminStatus(),
    authenticated: Boolean(verifyRequestSession(request)),
  });
}
