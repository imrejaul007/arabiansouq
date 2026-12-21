import { requestPolicies } from "./request-policies";
import "server-only";
import { cache } from "react";
import type { Localized } from "./catalog";
import {
  isDatabaseConfigured,
  query,
  transaction,
  type DatabaseClient,
} from "./db";
import {
  getInfoPage,
  infoPages,
  infoSlugs,
  isInfoSlug,
  type InfoSlug,
} from "./policies";
import { AdminError } from "./admin/errors";
import { writeAudit } from "./admin/audit";

export type EditablePage = {
  slug: InfoSlug;
  title: Localized;
  body: Localized;
  published: boolean;
  updatedAt: string | null;
};
export type StoredPage = Omit<EditablePage, "slug" | "updatedAt"> & {
  updatedAt: string;
};
export type StoredPages = Partial<Record<InfoSlug, StoredPage>>;
export type PageInput = Omit<EditablePage, "updatedAt"> & {
  expectedUpdatedAt: string | null;
};

export const salesPolicySlugs = [
  "contact",
  "delivery",
  "returns",
  "privacy",
  "terms",
] as const satisfies readonly InfoSlug[];
const BODY_LIMIT = 12_000;
const CONTROL_CHARACTERS = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/;

function object(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value))
    throw new AdminError("INVALID_INPUT", 400);
  return value as Record<string, unknown>;
}
function exactKeys(value: Record<string, unknown>, expected: string[]) {
  if (
    Object.keys(value).length !== expected.length ||
    Object.keys(value).some((key) => !expected.includes(key))
  )
    throw new AdminError("INVALID_INPUT", 400);
}
function localized(
  value: unknown,
  maximum: number,
  minimum: number,
): Localized {
  const input = object(value);
  exactKeys(input, ["ar", "en"]);
  const result = {} as Localized;
  for (const locale of ["en", "ar"] as const) {
    if (typeof input[locale] !== "string")
      throw new AdminError("INVALID_INPUT", 400);
    const text = input[locale].normalize("NFC").replace(/\r\n?/g, "\n").trim();
    if (
      text.length < minimum ||
      text.length > maximum ||
      CONTROL_CHARACTERS.test(text)
    )
      throw new AdminError("INVALID_INPUT", 400);
    result[locale] = text;
  }
  return result;
}
function timestamp(value: unknown): value is string {
  return (
    typeof value === "string" &&
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(value) &&
    Number.isFinite(Date.parse(value)) &&
    new Date(value).toISOString() === value
  );
}

/** Existing copy is explicitly an unpublished starting point, never a merchant policy. */
export function defaultEditablePage(slug: InfoSlug): EditablePage {
  const page = getInfoPage(slug)!;
  const body = (locale: "ar" | "en") =>
    [
      page.intro[locale],
      ...page.sections.flatMap((section) => [
        section.heading[locale],
        ...section.paragraphs.map((paragraph) => paragraph[locale]),
      ]),
    ].join("\n\n");
  return {
    slug,
    title: { ...page.title },
    body: { en: body("en"), ar: body("ar") },
    published: false,
    updatedAt: null,
  };
}

export function parsePageInput(value: unknown): PageInput {
  const input = object(value);
  exactKeys(input, ["slug", "title", "body", "published", "expectedUpdatedAt"]);
  if (
    typeof input.slug !== "string" ||
    !isInfoSlug(input.slug) ||
    typeof input.published !== "boolean" ||
    (input.expectedUpdatedAt !== null && !timestamp(input.expectedUpdatedAt))
  )
    throw new AdminError("INVALID_INPUT", 400);
  const title = localized(input.title, 160, 1);
  const body = localized(input.body, BODY_LIMIT, input.published ? 40 : 0);
  if (input.published) {
    const startingPoint = defaultEditablePage(input.slug);
    // A checkbox cannot accidentally publish the supplied "details to follow" copy.
    if (body.en === startingPoint.body.en || body.ar === startingPoint.body.ar)
      throw new AdminError("INVALID_INPUT", 400);
  }
  return {
    slug: input.slug,
    title,
    body,
    published: input.published,
    expectedUpdatedAt: input.expectedUpdatedAt as string | null,
  };
}

/** Ignore corrupt or obsolete stored entries; they cannot satisfy a launch gate. */
export function parseStoredPages(value: unknown): StoredPages {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const result: StoredPages = {};
  for (const slug of infoSlugs) {
    const raw = (value as Record<string, unknown>)[slug];
    if (!raw) continue;
    try {
      const record = object(raw);
      exactKeys(record, ["title", "body", "published", "updatedAt"]);
      if (!timestamp(record.updatedAt)) continue;
      const { expectedUpdatedAt: updatedAt, ...page } = parsePageInput({
        slug,
        title: record.title,
        body: record.body,
        published: record.published,
        expectedUpdatedAt: record.updatedAt,
      });
      result[slug] = {
        title: page.title,
        body: page.body,
        published: page.published,
        updatedAt: updatedAt!,
      };
    } catch {
      /* Invalid content remains unpublished. */
    }
  }
  return result;
}

export function missingSalesPolicySlugs(pages: StoredPages) {
  return salesPolicySlugs.filter((slug) => pages[slug]?.published !== true);
}

export function salesPoliciesPublished(pages: StoredPages): boolean {
  return missingSalesPolicySlugs(pages).length === 0;
}

const readPublishedPages = cache(
  async (strict = false): Promise<StoredPages> => {
    if (!isDatabaseConfigured()) return {};
    try {
      const result = await query<{ value: unknown }>(
        "SELECT value FROM commerce_settings WHERE key='pages'",
      );
      return parseStoredPages(result.rows[0]?.value);
    } catch (error) {
      console.error(
        "Arabian SouQ published information is temporarily unavailable.",
      );
      if (strict) throw error;
      return {};
    }
  },
);

// A first-release corporate page in the CMS described enquiries as a future
// feature. Replace just that original paragraph; other merchant copy is kept.
const originalCorporateNotice = {
  en: "The corporate collection is in preparation. A formal enquiry route and actual quote process should appear only after monitored contact channels and order fulfilment are available. Please do not treat suggested concepts or prices on this site as a binding quotation.",
  ar: "ما زالت مجموعة هدايا الشركات قيد الإعداد. سنعرض قناة استفسار وآلية عرض أسعار فعليتين بعد توفير وسيلة تواصل تتم متابعتها وخدمة تنفيذ الطلبات. لا تُعتبر الأفكار أو الأسعار المقترحة على الموقع عرضاً تجارياً ملزماً.",
};
const currentCorporateNotice = {
  en: "Use the enquiry form to send your gift brief to Arabian Souq. The team can review the quantity, budget and requested date and reply by email. An order requires a separate agreement on the items, price and delivery.",
  ar: "أرسل تفاصيل الهدايا إلى السوق العربي عبر نموذج الاستفسار. يمكن للفريق مراجعة العدد والميزانية والموعد المطلوب والردّ عليك بالبريد الإلكتروني. ويحتاج تأكيد الطلب إلى اتفاق منفصل على القطع والسعر والتوصيل.",
};
export function corporatePageWithEnquiries(body: Localized): Localized {
  const update = (locale: keyof Localized) =>
    body[locale]
      .split(/(\n\s*\n)/)
      .map((part) =>
        part === originalCorporateNotice[locale]
          ? currentCorporateNotice[locale]
          : part,
      )
      .join("");
  return { en: update("en"), ar: update("ar") };
}
export async function getPublishedInfoPage(
  slug: InfoSlug,
  options: { strict?: boolean } = {},
): Promise<StoredPage | null> {
  const page = (await readPublishedPages(options.strict === true))[slug];
  if (!page) return requestPolicies[slug] ?? null;
  if (!page.published) return null;
  return slug === "corporate-gifting"
    ? { ...page, body: corporatePageWithEnquiries(page.body) }
    : page;
}
export async function getPublishedInfoSlugs(
  options: { strict?: boolean } = {},
): Promise<InfoSlug[]> {
  const pages = await readPublishedPages(options.strict === true);
  return infoSlugs.filter(
    (slug) => (pages[slug] ?? requestPolicies[slug])?.published,
  );
}
/** Public request policies are not approved merchant sales policies. */
export async function getMissingSalesPolicySlugs(
  options: { strict?: boolean } = {},
) {
  return missingSalesPolicySlugs(
    await readPublishedPages(options.strict === true),
  );
}
export async function hasPublishedSalesPolicies(
  options: { strict?: boolean } = {},
): Promise<boolean> {
  return (await getMissingSalesPolicySlugs(options)).length === 0;
}

async function adminContent<T>(operation: () => Promise<T>): Promise<T> {
  if (!isDatabaseConfigured()) throw new AdminError("UNAVAILABLE", 503);
  try {
    return await operation();
  } catch (error) {
    if (error instanceof AdminError) throw error;
    throw new AdminError("DATABASE_ERROR", 503);
  }
}

export async function getAdminPages(): Promise<{ pages: EditablePage[] }> {
  return adminContent(async () => {
    const result = await query<{ value: unknown }>(
      "SELECT value FROM commerce_settings WHERE key='pages'",
    );
    const pages = parseStoredPages(result.rows[0]?.value);
    return {
      pages: infoPages.map(({ slug }) =>
        pages[slug] ? { slug, ...pages[slug]! } : defaultEditablePage(slug),
      ),
    };
  });
}

/** Caller holds a transaction; row locking preserves edits to other pages. */
export async function savePageTransaction(
  client: DatabaseClient,
  input: PageInput,
): Promise<EditablePage> {
  await client.query(
    "INSERT INTO commerce_settings(key,value) VALUES('pages','{}'::jsonb) ON CONFLICT(key) DO NOTHING",
  );
  const result = await client.query<{ value: unknown }>(
    "SELECT value FROM commerce_settings WHERE key='pages' FOR UPDATE",
  );
  const pages = parseStoredPages(result.rows[0]?.value);
  const current = pages[input.slug];
  if ((current?.updatedAt ?? null) !== input.expectedUpdatedAt)
    throw new AdminError("STALE_RECORD", 409);
  const updatedAt = new Date(
    Math.max(Date.now(), current ? Date.parse(current.updatedAt) + 1 : 0),
  ).toISOString();
  const stored: StoredPage = {
    title: input.title,
    body: input.body,
    published: input.published,
    updatedAt,
  };
  await client.query(
    "UPDATE commerce_settings SET value=jsonb_set(value,$1::text[],$2::jsonb,true),updated_at=now() WHERE key='pages'",
    [[input.slug], JSON.stringify(stored)],
  );
  await writeAudit(
    client,
    input.published ? "page.published" : "page.draft_saved",
    "page",
    input.slug,
    {
      published: input.published,
      previouslyPublished: current?.published ?? false,
      updatedAt,
    },
  );
  return { slug: input.slug, ...stored };
}

export async function saveAdminPage(
  value: unknown,
): Promise<{ page: EditablePage }> {
  const input = parsePageInput(value);
  return adminContent(async () => ({
    page: await transaction((client) => savePageTransaction(client, input)),
  }));
}
