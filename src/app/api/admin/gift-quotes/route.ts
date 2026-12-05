import { requireAdminRequest } from "@/lib/admin/auth";
import {
  adminErrorResponse,
  adminResponse,
  readAdminJson,
  requireAdminOrigin,
} from "@/lib/admin/http";
import { saveQuote } from "@/lib/admin/gift-quotes";
export async function POST(request: Request) {
  try {
    requireAdminOrigin(request);
    await requireAdminRequest(request);
    return adminResponse(await saveQuote(await readAdminJson(request, 24000)));
  } catch (error) {
    return adminErrorResponse(error);
  }
}
