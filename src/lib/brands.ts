import "server-only";
import { brands, type Brand } from "./catalog";
import { isDatabaseConfigured, query } from "./db";
import { cache } from "react";

function localized(value: unknown): value is { en: string; ar: string } {
  return Boolean(
    value &&
    typeof value === "object" &&
    "en" in value &&
    "ar" in value &&
    typeof value.en === "string" &&
    typeof value.ar === "string",
  );
}

export const getStoreBrands = cache(async (): Promise<Brand[]> => {
  if (!isDatabaseConfigured()) return brands;
  const result = await query(
    "SELECT id, name, tagline, description, image, wordmark FROM brands WHERE active=true ORDER BY created_at, id LIMIT 100",
  );
  return result.rows.map((row) => {
    if (
      !localized(row.name) ||
      !localized(row.tagline) ||
      !localized(row.description) ||
      typeof row.id !== "string" ||
      typeof row.image !== "string" ||
      typeof row.wordmark !== "string"
    )
      throw new Error("Invalid brand data.");
    return {
      id: row.id,
      name: row.name,
      tagline: row.tagline,
      description: row.description,
      image: row.image,
      wordmark: row.wordmark,
    };
  });
});

export async function getStoreBrand(id: string): Promise<Brand | undefined> {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id) || id.length > 100) return undefined;
  return (await getStoreBrands()).find((brand) => brand.id === id);
}
