import { existsSync } from "node:fs";
import { ramadanGuides } from "../src/lib/content/ramadan-guides";
import { ramadanLandingDrafts } from "../src/lib/content/ramadan-landings";
import {
  editorialDocumentSchema,
  type EditorialDocument,
} from "../src/lib/editorial-model";
import { transaction, closeDatabase } from "../src/lib/db";
import { randomUUID } from "node:crypto";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");
const documents: EditorialDocument[] = [
  ...ramadanGuides.map((guide) => {
    const { sample: _, publishedAt: __, updatedAt: ___, ...document } = guide;
    return editorialDocumentSchema.parse({ ...document, kind: "guide" });
  }),
  ...ramadanLandingDrafts.map((document) =>
    editorialDocumentSchema.parse(document),
  ),
];

// Machine-readable export supports a controlled migration connection without
// copying production credentials into a local environment or generated file.
async function main() {
  const exportIndex = process.argv.indexOf("--export");
  if (exportIndex !== -1) {
    const requested = process.argv[exportIndex + 1];
    if (requested === "count") console.log(documents.length);
    else {
      const index = Number(requested);
      if (!Number.isInteger(index) || !documents[index])
        throw new Error("Unknown editorial seed.");
      console.log(JSON.stringify(documents[index]));
    }
  } else {
    try {
      let created = 0;
      await transaction(async (client) => {
        for (const document of documents) {
          const result = await client.query(
            "INSERT INTO editorial_entries(slug,kind,status,document,published_at) VALUES($1,$2,$3,$4::jsonb,CASE WHEN $3='published' THEN now() ELSE NULL END) ON CONFLICT(slug) DO NOTHING RETURNING slug",
            [
              document.slug,
              document.kind,
              document.status,
              JSON.stringify(document),
            ],
          );
          if (!result.rows.length) continue;
          await client.query(
            "INSERT INTO editorial_revisions(id,entry_slug,status,document) VALUES($1,$2,$3,$4::jsonb)",
            [
              randomUUID(),
              document.slug,
              document.status,
              JSON.stringify(document),
            ],
          );
          await client.query(
            "INSERT INTO audit_log(id,actor,action,entity_type,entity_id,details) VALUES($1,'release','editorial.seeded','editorial',$2,$3::jsonb)",
            [
              randomUUID(),
              document.slug,
              JSON.stringify({ status: document.status, kind: document.kind }),
            ],
          );
          created++;
        }
      });
      console.log(
        `Created ${created} editorial entries. Existing merchant edits were preserved.`,
      );
    } catch {
      console.error(
        "Editorial seeding failed. Check migrations, permissions and content validation.",
      );
      process.exitCode = 1;
    } finally {
      await closeDatabase();
    }
  }
}
void main();
