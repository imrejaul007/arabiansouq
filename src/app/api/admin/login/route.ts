import {
  adminSessionCookie,
  authenticateAdmin,
  isAdminAuthConfigured,
} from "@/lib/admin/auth";
import { AdminError } from "@/lib/admin/errors";
import {
  adminErrorResponse,
  adminResponse,
  consumeLoginAttempt,
  readAdminJson,
  requireAdminOrigin,
} from "@/lib/admin/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    requireAdminOrigin(request);
    if (!(await isAdminAuthConfigured()))
      throw new AdminError("UNAVAILABLE", 503);
    await consumeLoginAttempt(request);
    const body = await readAdminJson(request);
    if (Object.keys(body).some((key) => key !== "password"))
      throw new AdminError("INVALID_INPUT", 400);
    const token = await authenticateAdmin(body.password);
    return adminResponse({ authenticated: true }, 200, {
      "Set-Cookie": adminSessionCookie(token),
    });
  } catch (error) {
    return adminErrorResponse(error);
  }
}
