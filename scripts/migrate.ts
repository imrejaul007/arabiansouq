import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { resolve } from "node:path";
import { closeDatabase, transaction } from "../src/lib/db";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");
async function main() {
  const directory = resolve("db/migrations");
  const files = (await readdir(directory))
    .filter((name) => /^\d{3}_[a-z0-9_-]+\.sql$/.test(name))
    .sort();
  try {
    const applied = await transaction(async (client) => {
      await client.query(
        "SELECT pg_advisory_xact_lock(hashtext('arabian_souq_migrations'))",
      );
      await client.query(
        "CREATE TABLE IF NOT EXISTS schema_migrations (name text PRIMARY KEY, checksum text NOT NULL, applied_at timestamptz NOT NULL DEFAULT now())",
      );
      const existing = await client.query<{ name: string; checksum: string }>(
        "SELECT name, checksum FROM schema_migrations",
      );
      const checksums = new Map(
        existing.rows.map((row) => [row.name, row.checksum]),
      );
      const created: string[] = [];
      for (const name of files) {
        const sql = await readFile(resolve(directory, name), "utf8");
        const checksum = createHash("sha256").update(sql).digest("hex");
        if (checksums.has(name)) {
          if (checksums.get(name) !== checksum)
            throw new Error(
              "A previously applied migration has changed. Add a new migration instead.",
            );
          continue;
        }
        await client.query(sql);
        await client.query(
          "INSERT INTO schema_migrations (name, checksum) VALUES ($1, $2)",
          [name, checksum],
        );
        created.push(name);
      }
      return created;
    });
    console.log(
      applied.length
        ? `Applied migrations: ${applied.join(", ")}`
        : "Database migrations are current.",
    );
  } catch {
    console.error(
      "Migration failed. No migration from this run was committed. Check database access and the migration files.",
    );
    process.exitCode = 1;
  } finally {
    await closeDatabase();
  }
}
void main();
