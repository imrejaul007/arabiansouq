import { existsSync } from "node:fs";
import { brands, products } from "../src/lib/catalog";
import { closeDatabase, transaction } from "../src/lib/db";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");
async function main() {
  const includeSamples = process.argv.includes("--samples");
  try {
    await transaction(async (client) => {
      for (const brand of brands) {
        await client.query(
          `INSERT INTO brands (id, name, tagline, description, image, wordmark)
        VALUES ($1,$2::jsonb,$3::jsonb,$4::jsonb,$5,$6) ON CONFLICT (id) DO NOTHING`,
          [
            brand.id,
            JSON.stringify(brand.name),
            JSON.stringify(brand.tagline),
            JSON.stringify(brand.description),
            brand.image,
            brand.wordmark,
          ],
        );
      }
      if (!includeSamples) return;
      for (const product of products) {
        const inserted = await client.query<{ id: string }>(
          `INSERT INTO products
        (slug, name, description, story, brand_id, category, status, image, gallery, specs, notes, badge, featured, is_sample)
        VALUES ($1,$2::jsonb,$3::jsonb,$4::jsonb,$5,$6,'DRAFT',$7,$8::jsonb,$9::jsonb,$10::jsonb,$11::jsonb,$12,true)
        ON CONFLICT (slug) DO NOTHING RETURNING id`,
          [
            product.slug,
            JSON.stringify(product.name),
            JSON.stringify(product.description),
            JSON.stringify(product.story),
            product.brand,
            product.category,
            product.image,
            JSON.stringify(product.gallery),
            JSON.stringify(product.specs),
            JSON.stringify(product.notes ?? []),
            JSON.stringify(product.badge ?? null),
            Boolean(product.featured),
          ],
        );
        const id = inserted.rows[0]?.id;
        if (!id) continue; // Never overwrite a merchant's edits or add variants to an existing real product.
        for (const variant of product.variants) {
          await client.query(
            `INSERT INTO variants (product_id, sku, label, price_minor, stock_on_hand, active)
          VALUES ($1,$2,$3::jsonb,$4,0,true) ON CONFLICT (sku) DO NOTHING`,
            [
              id,
              `SAMPLE-${variant.id}`.toUpperCase(),
              JSON.stringify(variant.label),
              Math.round(variant.price * 100),
            ],
          );
        }
      }
    });
    console.log(
      includeSamples
        ? "Founding brands and explicitly requested draft samples are ready. Samples have no stock and cannot be purchased."
        : "Founding brands are ready. Existing records were preserved; no products or inventory were invented.",
    );
  } catch {
    console.error(
      "Seeding failed. Check that migrations ran successfully and the database is accessible.",
    );
    process.exitCode = 1;
  } finally {
    await closeDatabase();
  }
}
void main();
