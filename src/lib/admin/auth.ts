import "server-only";
import { createHmac, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { AdminError } from "./errors";

export const ADMIN_COOKIE_NAME = "arabian_admin";
export const ADMIN_SESSION_SECONDS = 8 * 60 * 60;
export const SCRYPT_OPTIONS = {
  N: 32_768,
  r: 8,
  p: 3,
  maxmem: 64 * 1024 * 1024,
};
export interface AdminAuthEnvironment {
  [key: string]: string | undefined;
  ADMIN_PASSWORD_HASH?: string;
  ADMIN_SESSION_SECRET?: string;
  ADMIN_AUTH_ENABLED?: string;
  ADMIN_LOGIN_PROTECTION?: string;
}
export interface AdminSession {
  v: 1;
  iat: number;
  exp: number;
  nonce: string;
}

function authConfiguration(env: AdminAuthEnvironment) {
  // Explicit operator acknowledgment: the Vercel login rate rule must already
  // be configured and tested. This flag does not provision or verify that rule.
  if (
    env.ADMIN_AUTH_ENABLED !== "true" ||
    env.ADMIN_LOGIN_PROTECTION !== "vercel-firewall"
  )
    return null;
  const hash = env.ADMIN_PASSWORD_HASH?.trim();
  const secret = env.ADMIN_SESSION_SECRET;
  if (
    !hash ||
    !/^[a-f0-9]{32}:[a-f0-9]{128}$/.test(hash) ||
    !secret ||
    secret.length < 32 ||
    /\s/.test(secret)
  )
    return null;
  return { hash, secret };
}

export function isAdminAuthConfigured(
  env: AdminAuthEnvironment = process.env,
): boolean {
  return Boolean(authConfiguration(env));
}

export function derivePassword(
  password: string,
  salt: Buffer,
): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scrypt(password, salt, 64, SCRYPT_OPTIONS, (error, key) =>
      error ? reject(error) : resolve(key),
    );
  });
}

export async function verifyAdminPassword(
  password: unknown,
  env: AdminAuthEnvironment = process.env,
): Promise<boolean> {
  const config = authConfiguration(env);
  if (!config) throw new AdminError("UNAVAILABLE", 503);
  if (
    typeof password !== "string" ||
    password.length < 1 ||
    Buffer.byteLength(password, "utf8") > 1024
  )
    return false;
  const [salt, expected] = config.hash.split(":");
  const actual = await derivePassword(password, Buffer.from(salt, "hex"));
  return timingSafeEqual(actual, Buffer.from(expected, "hex"));
}

function sessionKey(config: NonNullable<ReturnType<typeof authConfiguration>>) {
  // Rotating either the signing secret or the password hash invalidates existing sessions.
  return createHmac("sha256", config.secret).update(config.hash).digest();
}

export function createAdminSession(
  env: AdminAuthEnvironment = process.env,
  now = Date.now(),
): string {
  const config = authConfiguration(env);
  if (!config) throw new AdminError("UNAVAILABLE", 503);
  const iat = Math.floor(now / 1000);
  const payload: AdminSession = {
    v: 1,
    iat,
    exp: iat + ADMIN_SESSION_SECONDS,
    nonce: randomBytes(16).toString("hex"),
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = createHmac("sha256", sessionKey(config))
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${signature}`;
}

export function verifyAdminSession(
  token: string | undefined,
  env: AdminAuthEnvironment = process.env,
  now = Date.now(),
): AdminSession | null {
  const config = authConfiguration(env);
  if (!config || !token || token.length > 1024) return null;
  const pieces = token.split(".");
  if (
    pieces.length !== 2 ||
    !/^[A-Za-z0-9_-]+$/.test(pieces[0]) ||
    !/^[A-Za-z0-9_-]{43}$/.test(pieces[1])
  )
    return null;
  try {
    const expected = createHmac("sha256", sessionKey(config))
      .update(pieces[0])
      .digest();
    const actual = Buffer.from(pieces[1], "base64url");
    if (actual.length !== expected.length || !timingSafeEqual(actual, expected))
      return null;
    const payload = JSON.parse(
      Buffer.from(pieces[0], "base64url").toString("utf8"),
    ) as AdminSession;
    const seconds = Math.floor(now / 1000);
    if (
      payload.v !== 1 ||
      !Number.isSafeInteger(payload.iat) ||
      !Number.isSafeInteger(payload.exp) ||
      payload.exp - payload.iat !== ADMIN_SESSION_SECONDS ||
      payload.iat > seconds + 30 ||
      payload.exp <= seconds ||
      !/^[a-f0-9]{32}$/.test(payload.nonce)
    )
      return null;
    return payload;
  } catch {
    return null;
  }
}

export function verifyRequestSession(
  request: Request,
  env: AdminAuthEnvironment = process.env,
): AdminSession | null {
  const values =
    request.headers
      .get("cookie")
      ?.split(";")
      .map((part) => part.trim())
      .filter((part) => part.startsWith(`${ADMIN_COOKIE_NAME}=`)) ?? [];
  if (values.length !== 1) return null;
  return verifyAdminSession(values[0].slice(ADMIN_COOKIE_NAME.length + 1), env);
}

export function requireAdminRequest(
  request: Request,
  env: AdminAuthEnvironment = process.env,
): AdminSession {
  if (!isAdminAuthConfigured(env)) throw new AdminError("UNAVAILABLE", 503);
  const session = verifyRequestSession(request, env);
  if (!session) throw new AdminError("UNAUTHORIZED", 401);
  return session;
}

export async function getCurrentAdminSession(): Promise<AdminSession | null> {
  const { cookies } = await import("next/headers");
  return verifyAdminSession((await cookies()).get(ADMIN_COOKIE_NAME)?.value);
}

export function adminSessionCookie(token: string): string {
  return `${ADMIN_COOKIE_NAME}=${token}; Path=/; Max-Age=${ADMIN_SESSION_SECONDS}; HttpOnly; Secure; SameSite=Strict`;
}

export function clearAdminSessionCookie(): string {
  return `${ADMIN_COOKIE_NAME}=; Path=/; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT; HttpOnly; Secure; SameSite=Strict`;
}
