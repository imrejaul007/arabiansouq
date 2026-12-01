import { requireAdminRequest } from "@/lib/admin/auth";
import {
  adminErrorResponse,
  adminResponse,
  readAdminJson,
  requireAdminOrigin,
} from "@/lib/admin/http";
import { getAdminOrder, listAdminOrders } from "@/lib/admin/native";
import { parseListParams, parseOrderAction } from "@/lib/admin/validation";
import {
  cancelOrder,
  reviewPayment,
  updateFulfillment,
} from "@/lib/commerce/orders";
import { AdminError } from "@/lib/admin/errors";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;
export async function GET(request: Request) {
  try {
    await requireAdminRequest(request);
    const url = new URL(request.url);
    const id = url.searchParams.get("id");
    return adminResponse(
      id
        ? { order: await getAdminOrder(id) }
        : await listAdminOrders(parseListParams(url)),
    );
  } catch (error) {
    return adminErrorResponse(error);
  }
}
export async function POST(request: Request) {
  try {
    requireAdminOrigin(request);
    await requireAdminRequest(request);
    const { orderId, action, review } = parseOrderAction(
      await readAdminJson(request),
    );
    return adminResponse({
      order:
        action === "cancel"
          ? await cancelOrder(orderId, "owner")
          : action === "review_payment"
            ? await reviewPayment(orderId, review!, "owner")
            : await updateFulfillment(orderId, action, "owner"),
    });
  } catch (error) {
    if (
      !(error instanceof AdminError) &&
      typeof error === "object" &&
      error &&
      "status" in error &&
      [400, 409].includes(Number(error.status))
    )
      return adminErrorResponse(new AdminError("INVALID_STATE", 409));
    return adminErrorResponse(error);
  }
}
