import "server-only";
import {
  createHash,
  createHmac,
  randomBytes,
  scrypt,
  timingSafeEqual,
} from "node:crypto";
import { adminDatabaseConnection, type AdminDatabase } from "./database";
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
  ADMIN_SETUP_TOKEN_HASH?: string;
}
export interface AdminSession {
  iat: number;
  exp: number;
}
const PASSWORD_HASH = /^[a-f0-9]{32}:[a-f0-9]{128}$/;

function baseConfiguration(env: AdminAuthEnvironment, database: AdminDatabase) {
  const secret = env.ADMIN_SESSION_SECRET;
  if (
    env.ADMIN_AUTH_ENABLED !== "true" ||
    !database.isConfigured() ||
    !secret ||
    secret.length < 32 ||
    /\s/.test(secret)
  )
    return null;
  if (
    env.ADMIN_PASSWORD_HASH &&
    !PASSWORD_HASH.test(env.ADMIN_PASSWORD_HASH.trim())
  )
    return null;
  return { secret };
}
async function credential(env: AdminAuthEnvironment, database: AdminDatabase) {
  const base = baseConfiguration(env, database);
  if (!base) return null;
  if (env.ADMIN_PASSWORD_HASH)
    return { ...base, hash: env.ADMIN_PASSWORD_HASH.trim() };
  try {
    const result = await database.query(
      "SELECT password_hash FROM admin_credentials WHERE singleton='owner'",
    );
    const hash = result.rows[0]?.password_hash;
    return typeof hash === "string" && PASSWORD_HASH.test(hash)
      ? { ...base, hash }
      : null;
  } catch {
    throw new AdminError("UNAVAILABLE", 503);
  }
}
export async function getAdminAuthenticationState(
  env: AdminAuthEnvironment = process.env,
  database: AdminDatabase = adminDatabaseConnection,
) {
  const configured = await credential(env, database);
  return {
    authConfigured: Boolean(configured),
    setupAvailable:
      !configured &&
      Boolean(baseConfiguration(env, database)) &&
      /^[a-f0-9]{64}$/.test(env.ADMIN_SETUP_TOKEN_HASH ?? ""),
  };
}
export async function isAdminAuthConfigured(
  env: AdminAuthEnvironment = process.env,
  database: AdminDatabase = adminDatabaseConnection,
) {
  return Boolean(await credential(env, database));
}
export function derivePassword(
  password: string,
  salt: Buffer,
): Promise<Buffer> {
  return new Promise((resolve, reject) =>
    scrypt(password, salt, 64, SCRYPT_OPTIONS, (error, key) =>
      error ? reject(error) : resolve(key),
    ),
  );
}
export function validOwnerPassword(password: unknown): password is string {
  return (
    typeof password === "string" &&
    password.length >= 14 &&
    Buffer.byteLength(password, "utf8") <= 1024
  );
}
export function verifySetupToken(
  token: unknown,
  expectedHash: string | undefined,
) {
  if (
    typeof token !== "string" ||
    token.length < 32 ||
    token.length > 512 ||
    !/^[a-f0-9]{64}$/.test(expectedHash ?? "")
  )
    return false;
  return timingSafeEqual(
    createHash("sha256").update(token).digest(),
    Buffer.from(expectedHash!, "hex"),
  );
}
export async function setupAdminOwner(
  token: unknown,
  password: unknown,
  env: AdminAuthEnvironment = process.env,
  database: AdminDatabase = adminDatabaseConnection,
) {
  if (!baseConfiguration(env, database) || env.ADMIN_PASSWORD_HASH)
    throw new AdminError("UNAVAILABLE", 503);
  if (!verifySetupToken(token, env.ADMIN_SETUP_TOKEN_HASH))
    throw new AdminError("UNAUTHORIZED", 401);
  if (!validOwnerPassword(password)) throw new AdminError("INVALID_INPUT", 400);
  const salt = randomBytes(16);
  const hash = `${salt.toString("hex")}:${(await derivePassword(password, salt)).toString("hex")}`;
  try {
    await database.transaction(async (client) => {
      await client.query("SELECT pg_advisory_xact_lock(684271601)");
      const existing = await client.query(
        "SELECT singleton FROM admin_credentials WHERE singleton='owner'",
      );
      if (existing.rows.length) throw new AdminError("CONFLICT", 409);
      await client.query(
        "INSERT INTO admin_credentials(singleton,password_hash) VALUES('owner',$1)",
        [hash],
      );
      await client.query(
        "INSERT INTO audit_log(id,actor,action,entity_type,entity_id,details) VALUES(gen_random_uuid(),'owner','owner.created','owner','owner','{}'::jsonb)",
      );
    });
  } catch (error) {
    throw error instanceof AdminError
      ? error
      : new AdminError("DATABASE_ERROR", 503);
  }
}
export async function verifyAdminPassword(
  password: unknown,
  env: AdminAuthEnvironment = process.env,
  database: AdminDatabase = adminDatabaseConnection,
) {
  const config = await credential(env, database);
  if (!config) throw new AdminError("UNAVAILABLE", 503);
  return verifyPasswordHash(password, config.hash);
}
async function verifyPasswordHash(password: unknown, hash: string) {
  if (
    typeof password !== "string" ||
    !password ||
    Buffer.byteLength(password, "utf8") > 1024
  )
    return false;
  const [salt, expected] = hash.split(":");
  const actual = await derivePassword(password, Buffer.from(salt, "hex"));
  return timingSafeEqual(actual, Buffer.from(expected, "hex"));
}
function authVersion(config: { secret: string; hash: string }) {
  return createHmac("sha256", config.secret).update(config.hash).digest("hex");
}
export function sessionDigest(token: string) {
  return createHash("sha256").update(token).digest("hex");
}
export function isSessionToken(token: unknown): token is string {
  return typeof token === "string" && /^[A-Za-z0-9_-]{43}$/.test(token);
}
export async function createAdminSession(
  env: AdminAuthEnvironment = process.env,
  database: AdminDatabase = adminDatabaseConnection,
): Promise<string> {
  const config = await credential(env, database);
  if (!config) throw new AdminError("UNAVAILABLE", 503);
  return persistAdminSession(config, database);
}
/** A rotation during password verification must never grant a new-version session. */
export async function authenticateAdmin(
  password: unknown,
  env: AdminAuthEnvironment = process.env,
  database: AdminDatabase = adminDatabaseConnection,
): Promise<string> {
  const config = await credential(env, database);
  if (!config) throw new AdminError("UNAVAILABLE", 503);
  if (!(await verifyPasswordHash(password, config.hash)))
    throw new AdminError("UNAUTHORIZED", 401);
  return persistAdminSession(config, database);
}
async function persistAdminSession(
  config: { secret: string; hash: string },
  database: AdminDatabase,
): Promise<string> {
  const token = randomBytes(32).toString("base64url");
  try {
    await database.query("DELETE FROM admin_sessions WHERE expires_at<=now()");
    await database.query(
      "INSERT INTO admin_sessions(token_hash,auth_version,expires_at) VALUES($1,$2,now()+interval '8 hours')",
      [sessionDigest(token), authVersion(config)],
    );
    return token;
  } catch {
    throw new AdminError("DATABASE_ERROR", 503);
  }
}
export async function verifyAdminSession(
  token: string | undefined,
  env: AdminAuthEnvironment = process.env,
  database: AdminDatabase = adminDatabaseConnection,
): Promise<AdminSession | null> {
  if (!isSessionToken(token)) return null;
  const config = await credential(env, database);
  if (!config) return null;
  try {
    const result = await database.query(
      "SELECT created_at,expires_at FROM admin_sessions WHERE token_hash=$1 AND auth_version=$2 AND expires_at>now()",
      [sessionDigest(token), authVersion(config)],
    );
    const row = result.rows[0];
    return row
      ? {
          iat: Math.floor(new Date(row.created_at).getTime() / 1000),
          exp: Math.floor(new Date(row.expires_at).getTime() / 1000),
        }
      : null;
  } catch {
    throw new AdminError("DATABASE_ERROR", 503);
  }
}
export function requestSessionToken(request: Request): string | undefined {
  const values =
    request.headers
      .get("cookie")
      ?.split(";")
      .map((part) => part.trim())
      .filter((part) => part.startsWith(`${ADMIN_COOKIE_NAME}=`)) ?? [];
  return values.length === 1
    ? values[0].slice(ADMIN_COOKIE_NAME.length + 1)
    : undefined;
}
export async function verifyRequestSession(
  request: Request,
  env: AdminAuthEnvironment = process.env,
  database: AdminDatabase = adminDatabaseConnection,
) {
  return verifyAdminSession(requestSessionToken(request), env, database);
}
export async function requireAdminRequest(
  request: Request,
  env: AdminAuthEnvironment = process.env,
  database: AdminDatabase = adminDatabaseConnection,
) {
  if (!(await isAdminAuthConfigured(env, database)))
    throw new AdminError("UNAVAILABLE", 503);
  const session = await verifyRequestSession(request, env, database);
  if (!session) throw new AdminError("UNAUTHORIZED", 401);
  return session;
}
export async function revokeAdminSession(
  request: Request,
  database: AdminDatabase = adminDatabaseConnection,
) {
  const token = requestSessionToken(request);
  if (!isSessionToken(token)) return;
  try {
    await database.query("DELETE FROM admin_sessions WHERE token_hash=$1", [
      sessionDigest(token),
    ]);
  } catch {
    throw new AdminError("DATABASE_ERROR", 503);
  }
}
export async function getCurrentAdminSession() {
  const { cookies } = await import("next/headers");
  const values = (await cookies()).getAll(ADMIN_COOKIE_NAME);
  return values.length === 1 ? verifyAdminSession(values[0].value) : null;
}
export function adminSessionCookie(token: string) {
  return `${ADMIN_COOKIE_NAME}=${token}; Path=/; Max-Age=${ADMIN_SESSION_SECONDS}; HttpOnly; Secure; SameSite=Strict`;
}
export function clearAdminSessionCookie() {
  return `${ADMIN_COOKIE_NAME}=; Path=/; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT; HttpOnly; Secure; SameSite=Strict`;
}
