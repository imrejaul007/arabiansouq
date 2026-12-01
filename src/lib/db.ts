import "server-only";
import {
  Pool,
  type PoolConfig,
  type QueryResult,
  type QueryResultRow,
} from "pg";
import { attachDatabasePool } from "@vercel/functions";

export interface DatabaseClient {
  query<T extends QueryResultRow = QueryResultRow>(
    text: string,
    values?: unknown[],
  ): Promise<QueryResult<T>>;
}

/** Credentials are only consumed on the server and are never returned by status APIs. */
export function databaseConfiguration(
  env: Record<string, string | undefined> = process.env,
): PoolConfig | null {
  if (!env.DATABASE_URL) return null;
  try {
    const url = new URL(env.DATABASE_URL);
    if (
      !["postgres:", "postgresql:"].includes(url.protocol) ||
      !url.hostname ||
      !url.pathname.slice(1)
    )
      return null;
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
    const mode = url.searchParams.get("sslmode");
    const ssl = url.searchParams.get("ssl");
    const negotiation = url.searchParams.get("sslnegotiation");
    if (
      ["sslmode", "ssl", "sslnegotiation"].some(
        (key) => url.searchParams.getAll(key).length > 1,
      )
    )
      return null;
    if (negotiation !== null && !["postgres", "direct"].includes(negotiation))
      return null;
    // pg gives these query parameters precedence over the URL authority. Reject
    // ambiguous destinations before deciding whether the connection is local.
    if (
      [
        "host",
        "hostaddr",
        "port",
        "user",
        "password",
        "database",
        "connectionString",
      ].some((key) => url.searchParams.has(key))
    )
      return null;
    if (
      !local &&
      (url.searchParams
        .getAll("sslmode")
        .some((value) =>
          ["disable", "allow", "prefer", "no-verify"].includes(value),
        ) ||
        url.searchParams
          .getAll("ssl")
          .some((value) => !["true", "1"].includes(value)))
    )
      return null;
    // pg connection-string SSL parameters otherwise replace the strict SSL object.
    for (const key of [
      "ssl",
      "sslmode",
      "sslcert",
      "sslkey",
      "sslrootcert",
      "uselibpqcompat",
      "sslnegotiation",
    ])
      url.searchParams.delete(key);
    return {
      connectionString: url.toString(),
      ssl:
        local &&
        mode !== "require" &&
        mode !== "verify-ca" &&
        mode !== "verify-full" &&
        !["true", "1"].includes(ssl ?? "") &&
        negotiation !== "direct"
          ? false
          : {
              rejectUnauthorized: true,
              ...(env.DATABASE_SSL_CA ? { ca: env.DATABASE_SSL_CA } : {}),
            },
      sslnegotiation: negotiation === "direct" ? "direct" : "postgres",
      max: 5,
      connectionTimeoutMillis: 10_000,
      idleTimeoutMillis: 10_000,
      statement_timeout: 15_000,
      query_timeout: 20_000,
      idle_in_transaction_session_timeout: 15_000,
      application_name: "arabian-souq",
      allowExitOnIdle: true,
    };
  } catch {
    return null;
  }
}

export function isDatabaseConfigured(
  env: Record<string, string | undefined> = process.env,
): boolean {
  return databaseConfiguration(env) !== null;
}

let pool: Pool | undefined;
function getPool(): Pool {
  if (pool) return pool;
  const configuration = databaseConfiguration();
  if (!configuration) throw new Error("The store database is not configured.");
  pool = new Pool(configuration);
  // Do not log a driver error: it may contain SQL parameters or connection details.
  pool.on("error", () =>
    console.error("A store database connection closed unexpectedly."),
  );
  if (process.env.VERCEL === "1") attachDatabasePool(pool);
  return pool;
}

export function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  values: unknown[] = [],
): Promise<QueryResult<T>> {
  return getPool().query<T>(text, values);
}

/** All statements in a transaction use one checked-out connection. */
export async function transaction<T>(
  operation: (client: DatabaseClient) => Promise<T>,
): Promise<T> {
  const client = await getPool().connect();
  let discard = false;
  try {
    await client.query("BEGIN");
    const result = await operation(client);
    await client.query("COMMIT");
    return result;
  } catch (error) {
    try {
      await client.query("ROLLBACK");
    } catch {
      discard = true;
    }
    throw error;
  } finally {
    client.release(discard);
  }
}

export async function closeDatabase(): Promise<void> {
  const existing = pool;
  pool = undefined;
  await existing?.end();
}
