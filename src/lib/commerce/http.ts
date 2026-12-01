import { isIP } from "node:net";
import { CommerceError, publicCommerceError } from "./errors";
import { assertSameOrigin, parseCheckoutInput } from "./validation";
import type { BuyerContext, CheckoutInput, CommerceStatus } from "./types";

export const COMMERCE_HEADERS = {
  "Cache-Control": "private, no-store, max-age=0",
  "X-Content-Type-Options": "nosniff",
};

const MAX_BODY_BYTES = 16_384;

export function commerceErrorResponse(error: unknown): Response {
  const safe = publicCommerceError(error);
  return Response.json(
    { error: safe.message, code: safe.code },
    {
      status: safe.status,
      headers: {
        ...COMMERCE_HEADERS,
        ...(safe.status === 503 ? { "Retry-After": "300" } : {}),
      },
    },
  );
}

async function readBoundedJson(request: Request): Promise<unknown> {
  if (
    request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !==
    "application/json"
  ) {
    throw new CommerceError("UNSUPPORTED_CONTENT_TYPE");
  }
  const length = request.headers.get("content-length");
  if (length && (!/^\d+$/.test(length) || Number(length) > MAX_BODY_BYTES))
    throw new CommerceError("BODY_TOO_LARGE");
  if (!request.body) throw new CommerceError("INVALID_INPUT");
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let bytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_BODY_BYTES) {
        await reader.cancel();
        throw new CommerceError("BODY_TOO_LARGE");
      }
      chunks.push(value);
    }
    const body = new Uint8Array(bytes);
    let offset = 0;
    for (const chunk of chunks) {
      body.set(chunk, offset);
      offset += chunk.byteLength;
    }
    return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(body));
  } catch (error) {
    if (error instanceof CommerceError) throw error;
    throw new CommerceError("INVALID_INPUT");
  } finally {
    reader.releaseLock();
  }
}

/** Only the deployed platform's canonical client-IP header is trusted. */
export function getBuyerContext(
  request: Request,
  isVercel = process.env.VERCEL === "1",
): BuyerContext {
  if (!isVercel) return {};
  const value = request.headers.get("x-vercel-forwarded-for")?.trim();
  return value && isIP(value) ? { buyerIp: value } : {};
}

export function configuredOrigins(
  env: Record<string, string | undefined>,
): string[] {
  return [env.APP_URL, env.NEXT_PUBLIC_SITE_URL].flatMap((value) => {
    if (!value) return [];
    try {
      const url = new URL(value);
      if (url.username || url.password) return [];
      return url.protocol === "https:" ||
        (url.protocol === "http:" && url.hostname === "localhost")
        ? [url.origin]
        : [];
    } catch {
      return [];
    }
  });
}

export interface CheckoutDependencies {
  getStatus: () => CommerceStatus;
  createCheckout: (
    input: CheckoutInput,
    context?: BuyerContext,
  ) => Promise<{ checkoutUrl: string }>;
  allowedOrigins?: string[];
  getContext?: (request: Request) => BuyerContext;
}

export async function handleCheckoutRequest(
  request: Request,
  dependencies: CheckoutDependencies,
): Promise<Response> {
  try {
    assertSameOrigin(request, dependencies.allowedOrigins);
    const input = parseCheckoutInput(await readBoundedJson(request));
    const status = dependencies.getStatus();
    if (!status.configured) throw new CommerceError("COMMERCE_UNAVAILABLE");
    if (!status.checkoutEnabled) throw new CommerceError("CHECKOUT_DISABLED");
    const result = await dependencies.createCheckout(
      input,
      (dependencies.getContext ?? getBuyerContext)(request),
    );
    return Response.json(result, { headers: COMMERCE_HEADERS });
  } catch (error) {
    return commerceErrorResponse(error);
  }
}
