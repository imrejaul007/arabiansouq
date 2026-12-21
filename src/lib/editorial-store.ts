import "server-only";
import { readWithReconnect } from "./publication-read";
import { cache } from "react";
import { unstable_cache } from "next/cache";
import { createHash, randomUUID } from "node:crypto";
import {
  isDatabaseConfigured,
  query,
  transaction,
  type DatabaseClient,
} from "./db";
import { writeAudit } from "./admin/audit";
import { AdminError } from "./admin/errors";
import {
  editorialDocumentSchema,
  entryAsGuide,
  parseEditorialInput,
  type EditorialEntry,
  type EditorialInput,
} from "./editorial-model";
import type { Guide } from "./editorial";
import { parseCatalogQuery } from "./store-catalog";
import { findRamadanGifts } from "./gifting-store";
import { landingGiftRecipient } from "./gifting";
import { getReviewedResearchGuides } from "./research-library";

/** Avoid publishing a second indexed URL for an already-reviewed research guide. */
export function conflictsWithReviewedResearch(
  input: Pick<EditorialInput, "kind" | "status" | "slug" | "title">,
): boolean {
  if (input.kind !== "guide" || input.status !== "published") return false;
  const title = input.title.en.normalize("NFKC").trim().toLowerCase();
  return getReviewedResearchGuides().some(
    (guide) =>
      guide.slug === input.slug ||
      guide.title.en.normalize("NFKC").trim().toLowerCase() === title,
  );
}

function entry(row: Record<string, unknown>): EditorialEntry {
  const parsed = editorialDocumentSchema.parse(row.document);
  if (
    parsed.slug !== row.slug ||
    parsed.kind !== row.kind ||
    parsed.status !== row.status
  )
    throw new Error("Editorial record is inconsistent.");
  return {
    ...parsed,
    publishedAt: row.published_at
      ? (row.published_at instanceof Date
          ? row.published_at
          : new Date(String(row.published_at))
        ).toISOString()
      : null,
    updatedAt: (row.updated_at instanceof Date
      ? row.updated_at
      : new Date(String(row.updated_at))
    ).toISOString(),
  };
}

/** A configured store must never turn a database failure into an empty publication. */
async function readPublishedRows(
  kind: "guide" | "landing",
): Promise<EditorialEntry[]> {
  const result = await readWithReconnect(() =>
    query(
      "SELECT * FROM editorial_entries WHERE kind=$1 AND status='published' ORDER BY published_at DESC,slug",
      [kind],
    ),
  );
  return result.rows.map(entry);
}
const readCachedPublication = unstable_cache(
  async (kind: "guide" | "landing", databaseScope: string) => {
    void databaseScope; // Included in the cache key; preview and production never share data.
    return readPublishedRows(kind);
  },
  ["arabian-editorial-v1"],
  { tags: ["arabian-editorial"], revalidate: 300 },
);
const readPublished = cache(
  async (kind: "guide" | "landing"): Promise<EditorialEntry[]> => {
    if (!isDatabaseConfigured()) return [];
    // Cache published public text only. Never cache drafts, owner sessions or
    // prices/stock here. An editorial mutation immediately invalidates this tag.
    return readCachedPublication(
      kind,
      createHash("sha256").update(process.env.DATABASE_URL!).digest("hex"),
    );
  },
);
export async function getPublishedGuides(): Promise<Guide[]> {
  return (await readPublished("guide")).map(entryAsGuide);
}
export async function getPublishedGuide(slug: string): Promise<Guide | null> {
  return (
    (await getPublishedGuides()).find((guide) => guide.slug === slug) ?? null
  );
}
export async function getPublishedLanding(
  path: string,
): Promise<EditorialEntry | null> {
  return (
    (await readPublished("landing")).find((page) => page.path === path) ?? null
  );
}
export async function getPublishedLandingPages(): Promise<
  Array<{ path: string; updatedAt?: string }>
> {
  const pages = await readPublished("landing");
  const checked = await Promise.all(
    pages.map(async (page) => {
      const preferences = { recipient: landingGiftRecipient(page.path!) };
      const results = await Promise.all(
        (["en", "ar"] as const).map((locale) =>
          findRamadanGifts(
            locale,
            preferences,
            1,
            undefined,
            page.productQuery,
          ),
        ),
      );
      return results.every((result) => result.products.length > 0)
        ? { path: page.path!, updatedAt: page.updatedAt ?? undefined }
        : null;
    }),
  );
  return checked.filter(
    (page): page is NonNullable<typeof page> => page !== null,
  );
}
export async function getAdminEditorial(): Promise<{
  entries: EditorialEntry[];
}> {
  if (!isDatabaseConfigured()) throw new AdminError("UNAVAILABLE", 503);
  const result = await query(
    "SELECT * FROM editorial_entries ORDER BY kind,updated_at DESC,slug",
  );
  return { entries: result.rows.map(entry) };
}

/** Use the same transaction for the edit, immutable revision and audit record. */
export async function saveEditorialTransaction(
  client: DatabaseClient,
  input: EditorialInput,
): Promise<EditorialEntry> {
  if (conflictsWithReviewedResearch(input))
    throw new AdminError("INVALID_INPUT", 400);
  if (input.productQuery) {
    try {
      parseCatalogQuery(input.productQuery);
    } catch {
      throw new AdminError("INVALID_INPUT", 400);
    }
  }
  await client.query("SELECT pg_advisory_xact_lock(hashtext($1))", [
    `editorial:${input.slug}`,
  ]);
  const found = await client.query(
    "SELECT * FROM editorial_entries WHERE slug=$1 FOR UPDATE",
    [input.slug],
  );
  const current = found.rows[0] ? entry(found.rows[0]) : null;
  if (
    (current?.updatedAt ?? null) !== input.expectedUpdatedAt ||
    (current && current.kind !== input.kind)
  )
    throw new AdminError("STALE_RECORD", 409);
  if (input.kind === "landing") {
    if (current?.publishedAt && current.path !== input.path)
      throw new AdminError("INVALID_INPUT", 400);
    const duplicate = await client.query(
      "SELECT slug FROM editorial_entries WHERE kind='landing' AND document->>'path'=$1 AND slug<>$2",
      [input.path, input.slug],
    );
    if (duplicate.rows.length) throw new AdminError("INVALID_INPUT", 400);
  }
  const { expectedUpdatedAt: _, ...document } = input;
  const updatedAt = new Date(
    Math.max(
      Date.now(),
      current?.updatedAt ? Date.parse(current.updatedAt) + 1 : 0,
    ),
  ).toISOString();
  const publishedAt =
    current?.publishedAt ?? (input.status === "published" ? updatedAt : null);
  await client.query(
    "INSERT INTO editorial_entries(slug,kind,status,document,published_at,updated_at) VALUES($1,$2,$3,$4::jsonb,$5,$6) ON CONFLICT(slug) DO UPDATE SET status=EXCLUDED.status,document=EXCLUDED.document,published_at=EXCLUDED.published_at,updated_at=EXCLUDED.updated_at",
    [
      input.slug,
      input.kind,
      input.status,
      JSON.stringify(document),
      publishedAt,
      updatedAt,
    ],
  );
  await client.query(
    "INSERT INTO editorial_revisions(id,entry_slug,status,document,created_at) VALUES($1,$2,$3,$4::jsonb,$5)",
    [
      randomUUID(),
      input.slug,
      input.status,
      JSON.stringify(document),
      updatedAt,
    ],
  );
  await writeAudit(
    client,
    input.status === "published"
      ? "editorial.published"
      : "editorial.draft_saved",
    "editorial",
    input.slug,
    { kind: input.kind, status: input.status, updatedAt },
  );
  return { ...document, publishedAt, updatedAt };
}
export async function saveAdminEditorial(
  value: unknown,
): Promise<{ entry: EditorialEntry }> {
  if (!isDatabaseConfigured()) throw new AdminError("UNAVAILABLE", 503);
  const input = parseEditorialInput(value);
  return {
    entry: await transaction((client) =>
      saveEditorialTransaction(client, input),
    ),
  };
}
