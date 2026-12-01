import { clearAdminSessionCookie, revokeAdminSession } from "@/lib/admin/auth";
import {
  adminErrorResponse,
  adminResponse,
  requireAdminOrigin,
} from "@/lib/admin/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    requireAdminOrigin(request);
    await revokeAdminSession(request);
    return adminResponse({ authenticated: false }, 200, {
      "Set-Cookie": clearAdminSessionCookie(),
    });
  } catch (error) {
    return adminErrorResponse(error);
  }
}
