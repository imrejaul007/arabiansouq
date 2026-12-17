import {
  protectCommerceMutation,
  commerceErrorResponse,
  COMMERCE_HEADERS,
  getBuyerContext,
  readBoundedJson,
} from "@/lib/commerce/http";
import { submitSelection } from "@/lib/commerce/requests";
export async function POST(request: Request) {
  try {
    await protectCommerceMutation(request, "requests", 15);
    const result = await submitSelection(
      await readBoundedJson(request),
      getBuyerContext(request).buyerIp || "local",
    );
    return Response.json(result, { headers: COMMERCE_HEADERS });
  } catch (error) {
    return commerceErrorResponse(error);
  }
}
