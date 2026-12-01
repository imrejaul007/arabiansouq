import {
  adminSessionCookie,
  authenticateAdmin,
  setupAdminOwner,
} from "@/lib/admin/auth";
import {
  adminErrorResponse,
  adminResponse,
  consumeLoginAttempt,
  readAdminJson,
  requireAdminOrigin,
} from "@/lib/admin/http";
import { inputRecord } from "@/lib/admin/validation";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function POST(request: Request) {
  try {
    requireAdminOrigin(request);
    await consumeLoginAttempt(request);
    const body = inputRecord(await readAdminJson(request), [
      "setupToken",
      "password",
    ]);
    await setupAdminOwner(body.setupToken, body.password);
    return adminResponse({ authenticated: true }, 201, {
      "Set-Cookie": adminSessionCookie(await authenticateAdmin(body.password)),
    });
  } catch (error) {
    return adminErrorResponse(error);
  }
}
