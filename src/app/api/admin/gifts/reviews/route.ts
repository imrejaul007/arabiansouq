import { requireAdminRequest } from "@/lib/admin/auth";
import {
  adminErrorResponse,
  adminResponse,
  readAdminJson,
  requireAdminOrigin,
} from "@/lib/admin/http";
import {
  listGiftMerchandisingReviews,
  saveGiftMerchandisingReview,
} from "@/lib/admin/gift-review-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    await requireAdminRequest(request);
    return adminResponse({ reviews: await listGiftMerchandisingReviews() });
  } catch (error) {
    return adminErrorResponse(error);
  }
}
export async function POST(request: Request) {
  try {
    requireAdminOrigin(request);
    await requireAdminRequest(request);
    const review = await saveGiftMerchandisingReview(
      await readAdminJson(request, 8192),
    );
    return adminResponse({ review });
  } catch (error) {
    return adminErrorResponse(error);
  }
}
