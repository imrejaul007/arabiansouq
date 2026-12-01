import "server-only";
import { brands, type Brand } from "./catalog";
import { isDatabaseConfigured, query, type DatabaseClient } from "./db";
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

function normalizedBrand(row: Record<string, unknown>): Brand {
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
}

export function createBrandStore(
  database: DatabaseClient = { query },
  configured: () => boolean = isDatabaseConfigured,
) {
  async function getStoreBrands(): Promise<Brand[]> {
    if (!configured()) return brands;
    // This merchant-managed registry feeds the directory and sitemap. A silent
    // list cap would hide active houses as the registry grows.
    const result = await database.query(
      "SELECT id, name, tagline, description, image, wordmark FROM brands WHERE active=true ORDER BY created_at, id",
    );
    return result.rows.map(normalizedBrand);
  }
  async function getStoreBrand(id: string): Promise<Brand | undefined> {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id) || id.length > 100)
      return undefined;
    if (!configured()) return brands.find((brand) => brand.id === id);
    const result = await database.query(
      "SELECT id, name, tagline, description, image, wordmark FROM brands WHERE id=$1 AND active=true",
      [id],
    );
    return result.rows[0] ? normalizedBrand(result.rows[0]) : undefined;
  }
  return { getStoreBrands, getStoreBrand };
}
const store = createBrandStore();
export const getStoreBrands = cache(store.getStoreBrands);
export const getStoreBrand = cache(store.getStoreBrand);
