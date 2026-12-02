import { requireAdminRequest } from "@/lib/admin/auth";
import { AdminError } from "@/lib/admin/errors";
import { ADMIN_HEADERS, adminErrorResponse } from "@/lib/admin/http";
import {
  getOwnerGiftDrafts,
  getOwnerGiftDraftComponents,
} from "@/lib/admin/gift-drafts";
import {
  giftComponentReviewCsv,
  giftBoxReviewCsv,
} from "@/lib/admin/gift-review-csv";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Read-only owner export. No customer-visible price, stock or legal claims. */
export async function GET(request: Request) {
  try {
    await requireAdminRequest(request);
    const kind = new URL(request.url).searchParams.get("kind");
    if (kind !== "components" && kind !== "boxes") {
      throw new AdminError("INVALID_INPUT", 400);
    }
    const content =
      kind === "components"
        ? giftComponentReviewCsv(await getOwnerGiftDraftComponents())
        : giftBoxReviewCsv(await getOwnerGiftDrafts());
    const filename = `arabian-souq-ramadan-2027-${kind}-review.csv`;
    return new Response(content, {
      status: 200,
      headers: {
        ...ADMIN_HEADERS,
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  } catch (error) {
    return adminErrorResponse(error);
  }
}
