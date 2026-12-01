import { requireAdminRequest } from "@/lib/admin/auth";
import {
  adminErrorResponse,
  adminResponse,
  readAdminJson,
  requireAdminOrigin,
} from "@/lib/admin/http";
import { getAdminSettings, saveAdminSettings } from "@/lib/admin/native";
import { AdminError } from "@/lib/admin/errors";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function GET(request: Request) {
  try {
    await requireAdminRequest(request);
    return adminResponse(await getAdminSettings());
  } catch (error) {
    return adminErrorResponse(error);
  }
}
export async function POST(request: Request) {
  try {
    requireAdminOrigin(request);
    await requireAdminRequest(request);
    return adminResponse(
      await saveAdminSettings(await readAdminJson(request, 16384)),
    );
  } catch (error) {
    if (
      !(error instanceof AdminError) &&
      typeof error === "object" &&
      error &&
      "code" in error &&
      error.code === "INVALID_INPUT"
    )
      return adminErrorResponse(new AdminError("INVALID_INPUT", 400));
    return adminErrorResponse(error);
  }
}
