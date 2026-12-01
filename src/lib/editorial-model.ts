import { z } from "zod";
import { isProductImageUrl } from "./media";
import type { Guide } from "./editorial";
import { AdminError } from "./admin/errors";

const plain = (maximum: number, minimum = 1) =>
  z
    .string()
    .transform((value) => value.normalize("NFC").replace(/\r\n?/g, "\n").trim())
    .pipe(
      z
        .string()
        .min(minimum)
        .max(maximum)
        .refine(
          (value) =>
            !/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value),
        ),
    );
const localized = (maximum: number, minimum = 0) =>
  z
    .object({ en: plain(maximum, minimum), ar: plain(maximum, minimum) })
    .strict();
const slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  .max(160);
const internalPath = z
  .string()
  .max(250)
  .regex(
    /^\/(?:journal\/[a-z0-9-]+|ramadan-gifts(?:\/[a-z0-9-]+)?|gifts(?:\/[a-z0-9-]+)?|gift-builder|shop|brands(?:\/[a-z0-9-]+)?|collections\/[a-z0-9-]+|delivery|returns|contact|size-guide|care)$/,
  );
const section = z
  .object({
    heading: localized(200),
    paragraphs: z.array(localized(8_000)).max(30),
    bullets: z.array(localized(2_000)).max(30).optional(),
    table: z
      .object({
        columns: z.array(localized(200)).min(2).max(5),
        rows: z
          .array(z.array(localized(2_000)).min(2).max(5))
          .min(1)
          .max(30),
      })
      .strict()
      .refine((table) =>
        table.rows.every((row) => row.length === table.columns.length),
      )
      .optional(),
  })
  .strict()
  .refine(
    (item) =>
      item.paragraphs.length > 0 || !!item.bullets?.length || !!item.table,
  );
const source = z
  .object({
    title: localized(300),
    url: z
      .string()
      .max(2048)
      .url()
      .refine((value) => {
        try {
          const url = new URL(value);
          return (
            url.protocol === "https:" &&
            !url.username &&
            !url.password &&
            !url.port
          );
        } catch {
          return false;
        }
      }),
    supports: localized(1_000),
  })
  .strict();
export const editorialDocumentSchema = z
  .object({
    slug,
    kind: z.enum(["guide", "landing"]),
    status: z.enum(["draft", "published"]),
    category: z.enum(["fragrance", "oud", "fashion", "jewellery", "gifts"]),
    title: localized(180),
    excerpt: localized(600),
    image: z.string().refine(isProductImageUrl),
    readingMinutes: z.number().int().min(1).max(60),
    sections: z.array(section).min(1).max(30),
    relatedProducts: z.array(slug).max(24),
    relatedGuides: z.array(slug).max(24),
    relatedLinks: z
      .array(z.object({ href: internalPath, label: localized(160) }).strict())
      .max(24),
    sources: z.array(source).max(30),
    seoTitle: localized(180).optional(),
    seoDescription: localized(600).optional(),
    path: z
      .string()
      .regex(/^\/ramadan-gifts(?:\/[a-z0-9-]+)?$/)
      .max(180)
      .optional(),
    productQuery: plain(200, 0).optional(),
  })
  .strict()
  .superRefine((value, context) => {
    if (value.kind === "landing" && !value.path)
      context.addIssue({
        code: "custom",
        message: "Landing pages require a path.",
      });
    if (value.kind === "guide" && (value.path || value.productQuery))
      context.addIssue({
        code: "custom",
        message: "Guides use their journal slug.",
      });
    if (
      value.status === "published" &&
      (value.excerpt.en.length < 40 || value.excerpt.ar.length < 40)
    )
      context.addIssue({
        code: "custom",
        message: "Complete both language summaries before publication.",
      });
    if (value.status === "published") {
      const complete = (item: unknown): boolean => {
        if (!item || typeof item !== "object") return true;
        if (Array.isArray(item)) return item.every(complete);
        const record = item as Record<string, unknown>;
        if ("en" in record || "ar" in record)
          return (
            typeof record.en === "string" &&
            record.en.length > 0 &&
            typeof record.ar === "string" &&
            record.ar.length > 0
          );
        return Object.values(record).every(complete);
      };
      if (!complete(value))
        context.addIssue({
          code: "custom",
          message: "Complete every bilingual field before publication.",
        });
    }
  });
export type EditorialDocument = z.infer<typeof editorialDocumentSchema>;
export type EditorialEntry = EditorialDocument & {
  publishedAt: string | null;
  updatedAt: string | null;
};
export type EditorialInput = EditorialDocument & {
  expectedUpdatedAt: string | null;
};

export function parseEditorialInput(value: unknown): EditorialInput {
  if (!value || typeof value !== "object" || Array.isArray(value))
    throw new AdminError("INVALID_INPUT", 400);
  const { expectedUpdatedAt, ...document } = value as Record<string, unknown>;
  if (
    expectedUpdatedAt !== null &&
    (typeof expectedUpdatedAt !== "string" ||
      !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(
        expectedUpdatedAt,
      ) ||
      !Number.isFinite(Date.parse(expectedUpdatedAt)) ||
      new Date(expectedUpdatedAt).toISOString() !== expectedUpdatedAt)
  )
    throw new AdminError("INVALID_INPUT", 400);
  const result = editorialDocumentSchema.safeParse(document);
  if (!result.success) throw new AdminError("INVALID_INPUT", 400);
  return {
    ...result.data,
    expectedUpdatedAt: expectedUpdatedAt as string | null,
  };
}

export function entryAsGuide(entry: EditorialEntry): Guide {
  return {
    ...entry,
    sample: false,
    publishedAt: entry.publishedAt ?? undefined,
    updatedAt: entry.updatedAt ?? undefined,
  };
}
