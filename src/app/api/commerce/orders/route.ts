import {
  COMMERCE_HEADERS,
  commerceErrorResponse,
  protectCommerceMutation,
  readBoundedJson,
} from "@/lib/commerce/http";
import { getPublicOrder } from "@/lib/commerce/orders";
import { CommerceError } from "@/lib/commerce/errors";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function POST(request: Request) {
  try {
    await protectCommerceMutation(request, "tracking", 60);
    const value = await readBoundedJson(request);
    if (!value || typeof value !== "object" || Array.isArray(value))
      throw new CommerceError("INVALID_INPUT");
    const input = value as Record<string, unknown>;
    if (
      Object.keys(input).some(
        (key) => !["identifier", "accessToken"].includes(key),
      ) ||
      typeof input.identifier !== "string" ||
      typeof input.accessToken !== "string"
    )
      throw new CommerceError("INVALID_INPUT");
    return Response.json(
      {
        order: await getPublicOrder(
          input.identifier.trim(),
          input.accessToken.trim(),
        ),
      },
      {
        headers: {
          ...COMMERCE_HEADERS,
          "Referrer-Policy": "no-referrer",
          "X-Robots-Tag": "noindex, nofollow",
        },
      },
    );
  } catch (error) {
    return commerceErrorResponse(error);
  }
}
