import { AdminError } from "./errors";
import { isProductImageUrl } from "../media";

export type Localized = { en: string; ar: string };
export type ProductStatus = "DRAFT" | "ACTIVE" | "ARCHIVED";
export type VariantInput = {
  id?: string;
  revision?: string;
  sku: string;
  label: Localized;
  priceMinor: number;
  stockOnHand: number;
  active: boolean;
};
export type ProductInput = {
  id?: string;
  revision?: string;
  slug: string;
  name: Localized;
  description: Localized;
  story: Localized;
  brandId: string;
  category: string;
  status: ProductStatus;
  image: string;
  gallery: string[];
  specs: { label: Localized; value: Localized }[];
  notes: Localized[];
  badge: Localized | null;
  featured: boolean;
  isSample: boolean;
  variants: VariantInput[];
};
export type BrandInput = {
  id: string;
  revision?: string;
  name: Localized;
  tagline: Localized;
  description: Localized;
  image: string;
  wordmark: string;
  active: boolean;
};
const UUID = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const invalid = () => new AdminError("INVALID_INPUT", 400);
export function inputRecord(value: unknown, keys: string[]) {
  if (!value || typeof value !== "object" || Array.isArray(value))
    throw invalid();
  const result = value as Record<string, unknown>;
  if (Object.keys(result).some((key) => !keys.includes(key))) throw invalid();
  return result;
}
export function inputUuid(value: unknown): string {
  if (typeof value !== "string" || !UUID.test(value)) throw invalid();
  return value.toLowerCase();
}
function inputText(value: unknown, max = 255, empty = false): string {
  if (typeof value !== "string") throw invalid();
  const text = value.normalize("NFC").trim();
  if (
    (!empty && !text) ||
    text.length > max ||
    /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(text)
  )
    throw invalid();
  return text;
}
function localized(value: unknown, max = 255, empty = false): Localized {
  const data = inputRecord(value, ["en", "ar"]);
  return {
    en: inputText(data.en, max, empty),
    ar: inputText(data.ar, max, empty),
  };
}
function bool(value: unknown): boolean {
  if (typeof value !== "boolean") throw invalid();
  return value;
}
function integer(value: unknown, max: number): number {
  if (
    typeof value !== "number" ||
    !Number.isSafeInteger(value) ||
    value < 0 ||
    value > max
  )
    throw invalid();
  return value;
}
function slug(value: unknown): string {
  const text = inputText(value, 100);
  if (!SLUG.test(text)) throw invalid();
  return text;
}
function image(value: unknown): string {
  const text = inputText(value, 2048);
  if (!isProductImageUrl(text)) throw invalid();
  return text;
}
function revision(value: unknown): string {
  if (typeof value !== "string" || !/^\d{1,20}$/.test(value)) throw invalid();
  return value;
}
function list(value: unknown, max: number): unknown[] {
  if (!Array.isArray(value) || value.length > max) throw invalid();
  return value;
}
export function parseProductInput(value: unknown): ProductInput {
  const data = inputRecord(value, [
    "id",
    "revision",
    "slug",
    "name",
    "description",
    "story",
    "brandId",
    "category",
    "status",
    "image",
    "gallery",
    "specs",
    "notes",
    "badge",
    "featured",
    "isSample",
    "variants",
  ]);
  const category = inputText(data.category);
  const status = inputText(data.status);
  if (
    !["fragrance", "oud", "fashion", "jewellery", "gifts"].includes(category) ||
    !["DRAFT", "ACTIVE", "ARCHIVED"].includes(status)
  )
    throw invalid();
  const variants = list(data.variants, 50).map((value): VariantInput => {
    const variant = inputRecord(value, [
      "id",
      "revision",
      "sku",
      "label",
      "priceMinor",
      "stockOnHand",
      "active",
    ]);
    const sku = inputText(variant.sku, 80);
    if (!/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(sku)) throw invalid();
    return {
      ...(variant.id
        ? { id: inputUuid(variant.id), revision: revision(variant.revision) }
        : {}),
      sku,
      label: localized(variant.label),
      priceMinor: integer(variant.priceMinor, 100_000_000),
      stockOnHand: integer(variant.stockOnHand, 1_000_000),
      active: bool(variant.active),
    };
  });
  if (
    !variants.length ||
    new Set(variants.map((v) => v.sku)).size !== variants.length
  )
    throw invalid();
  const ids = variants.flatMap((variant) => (variant.id ? [variant.id] : []));
  if (new Set(ids).size !== ids.length) throw invalid();
  const isSample = bool(data.isSample);
  if (
    status === "ACTIVE" &&
    !isSample &&
    (!variants.some((v) => v.active) ||
      variants.some((v) => v.active && v.priceMinor === 0))
  )
    throw invalid();
  return {
    ...(data.id
      ? { id: inputUuid(data.id), revision: revision(data.revision) }
      : {}),
    slug: slug(data.slug),
    name: localized(data.name),
    description: localized(data.description, 10_000),
    story: localized(data.story ?? { en: "", ar: "" }, 20_000, true),
    brandId: slug(data.brandId),
    category,
    status: status as ProductStatus,
    image: image(data.image),
    gallery: list(data.gallery ?? [], 12).map(image),
    specs: list(data.specs ?? [], 30).map((value) => {
      const item = inputRecord(value, ["label", "value"]);
      return {
        label: localized(item.label),
        value: localized(item.value, 1000),
      };
    }),
    notes: list(data.notes ?? [], 20).map((value) => localized(value)),
    badge: data.badge == null ? null : localized(data.badge),
    featured: bool(data.featured),
    isSample,
    variants,
  };
}
export function parseBrandInput(value: unknown): BrandInput {
  const data = inputRecord(value, [
    "id",
    "revision",
    "name",
    "tagline",
    "description",
    "image",
    "wordmark",
    "active",
  ]);
  return {
    id: slug(data.id),
    ...(data.revision === undefined
      ? {}
      : { revision: revision(data.revision) }),
    name: localized(data.name),
    tagline: localized(data.tagline),
    description: localized(data.description, 10_000),
    image: image(data.image),
    wordmark: inputText(data.wordmark, 100),
    active: bool(data.active),
  };
}
export function parseListParams(url: URL) {
  const page = Number(url.searchParams.get("page") || "1");
  const pageSize = Number(url.searchParams.get("pageSize") || "25");
  const q = (url.searchParams.get("q") || "").trim();
  if (
    !Number.isSafeInteger(page) ||
    page < 1 ||
    page > 10_000 ||
    !Number.isSafeInteger(pageSize) ||
    pageSize < 1 ||
    pageSize > 50 ||
    q.length > 100
  )
    throw invalid();
  return { page, pageSize, q };
}
export function parseOrderAction(value: unknown): {
  orderId: string;
  action: "processing" | "fulfilled" | "cancel";
} {
  const data = inputRecord(value, ["orderId", "action"]);
  const orderId = inputUuid(data.orderId);
  if (
    data.action !== "processing" &&
    data.action !== "fulfilled" &&
    data.action !== "cancel"
  )
    throw invalid();
  return { orderId, action: data.action };
}
