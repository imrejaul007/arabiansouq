import { isIP } from "node:net";
import { assertSameOrigin } from "../commerce/validation";
import { configuredOrigins } from "../commerce/http";
import { AdminError } from "./errors";

export const ADMIN_HEADERS = {
  "Cache-Control": "private, no-store, max-age=0",
  "X-Content-Type-Options": "nosniff",
};

export function adminResponse(
  value: unknown,
  status = 200,
  headers: Record<string, string> = {},
): Response {
  return Response.json(value, {
    status,
    headers: { ...ADMIN_HEADERS, ...headers },
  });
}

export function adminErrorResponse(error: unknown): Response {
  const safe =
    error instanceof AdminError ? error : new AdminError("PROVIDER_ERROR", 502);
  return adminResponse(
    { error: safe.message, code: safe.code },
    safe.status,
    safe.status === 429 ? { "Retry-After": "900" } : {},
  );
}

export function requireAdminOrigin(request: Request) {
  try {
    assertSameOrigin(request, configuredOrigins(process.env));
  } catch {
    throw new AdminError("INVALID_ORIGIN", 403);
  }
}

export async function readAdminJson(
  request: Request,
): Promise<Record<string, unknown>> {
  if (
    request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !==
    "application/json"
  )
    throw new AdminError("INVALID_INPUT", 400);
  if (!request.body) throw new AdminError("INVALID_INPUT", 400);
  const reader = request.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let body = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 4096) {
        await reader.cancel();
        throw new AdminError("INVALID_INPUT", 400);
      }
      body += decoder.decode(value, { stream: true });
    }
    body += decoder.decode();
    const parsed: unknown = JSON.parse(body);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed))
      throw new AdminError("INVALID_INPUT", 400);
    return parsed as Record<string, unknown>;
  } catch (error) {
    throw error instanceof AdminError
      ? error
      : new AdminError("INVALID_INPUT", 400);
  } finally {
    reader.releaseLock();
  }
}

// Defense in depth only. Distributed, deployment-level limits remain required.
const loginWindows = new Map<string, { count: number; resetsAt: number }>();
export function consumeLoginAttempt(request: Request, now = Date.now()) {
  const forwarded =
    process.env.VERCEL === "1"
      ? request.headers.get("x-vercel-forwarded-for")
      : null;
  const key = forwarded && isIP(forwarded) ? forwarded : "unidentified";
  for (const [entry, value] of loginWindows)
    if (value.resetsAt <= now) loginWindows.delete(entry);
  // Bound memory without evicting active limits to make room for an attacker.
  if (!loginWindows.has(key) && loginWindows.size >= 2000)
    throw new AdminError("RATE_LIMITED", 429);
  const window = loginWindows.get(key) ?? {
    count: 0,
    resetsAt: now + 15 * 60 * 1000,
  };
  if (window.count >= 5) throw new AdminError("RATE_LIMITED", 429);
  window.count += 1;
  loginWindows.set(key, window);
}
