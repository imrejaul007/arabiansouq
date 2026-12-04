import { AdminError } from "./errors";

export const giftReviewStages = [
  "planning",
  "supplier_review",
  "costing",
  "signoff_pending",
] as const;
export type GiftReviewStage = (typeof giftReviewStages)[number];
export type LocalizedReview = { en: string; ar: string };
export type GiftReviewInput = {
  slug: string;
  expectedRevision: number;
  stage: GiftReviewStage;
  packagingPlan: LocalizedReview;
  ownerNotes: LocalizedReview;
  componentCostMinor: number | null;
  packagingCostMinor: number | null;
  laborCostMinor: number | null;
  proposedPriceMinor: number | null;
  leadTimeDays: number | null;
};

const invalid = () => new AdminError("INVALID_INPUT", 400);
const allowedKeys = [
  "slug",
  "expectedRevision",
  "stage",
  "packagingPlan",
  "ownerNotes",
  "componentCostMinor",
  "packagingCostMinor",
  "laborCostMinor",
  "proposedPriceMinor",
  "leadTimeDays",
];
const control = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/;

function record(
  value: unknown,
  keys: readonly string[],
): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value))
    throw invalid();
  const obj = value as Record<string, unknown>;
  if (
    Object.keys(obj).length !== keys.length ||
    Object.keys(obj).some((k) => !keys.includes(k))
  )
    throw invalid();
  return obj;
}
function localized(value: unknown, limit: number): LocalizedReview {
  const raw = record(value, ["en", "ar"]);
  const read = (key: "en" | "ar") => {
    if (typeof raw[key] !== "string") throw invalid();
    const text = raw[key].normalize("NFC").replace(/\r\n?/g, "\n").trim();
    if (text.length > limit || control.test(text)) throw invalid();
    return text;
  };
  return { en: read("en"), ar: read("ar") };
}
function minor(value: unknown, max = 100_000_000): number | null {
  if (value === null) return null;
  if (
    !Number.isSafeInteger(value) ||
    (value as number) < 0 ||
    (value as number) > max
  )
    throw invalid();
  return value as number;
}
export function parseGiftReviewInput(value: unknown): GiftReviewInput {
  const v = record(value, allowedKeys);
  if (
    typeof v.slug !== "string" ||
    !/^(?:concept-ramadan|ramadan)-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(v.slug) ||
    v.slug.length > 100 ||
    !Number.isSafeInteger(v.expectedRevision) ||
    (v.expectedRevision as number) < 0 ||
    (v.expectedRevision as number) > 1_000_000_000 ||
    !giftReviewStages.includes(v.stage as GiftReviewStage)
  )
    throw invalid();
  const data: GiftReviewInput = {
    slug: v.slug,
    expectedRevision: v.expectedRevision as number,
    stage: v.stage as GiftReviewStage,
    packagingPlan: localized(v.packagingPlan, 1200),
    ownerNotes: localized(v.ownerNotes, 2500),
    componentCostMinor: minor(v.componentCostMinor),
    packagingCostMinor: minor(v.packagingCostMinor),
    laborCostMinor: minor(v.laborCostMinor),
    proposedPriceMinor: minor(v.proposedPriceMinor),
    leadTimeDays: minor(v.leadTimeDays, 120),
  };
  if (
    data.proposedPriceMinor === 0 ||
    (data.stage === "signoff_pending" &&
      (data.componentCostMinor === null ||
        data.packagingCostMinor === null ||
        data.laborCostMinor === null ||
        data.proposedPriceMinor === null ||
        data.leadTimeDays === null ||
        !data.packagingPlan.en ||
        !data.packagingPlan.ar))
  )
    throw invalid();
  return data;
}
export function giftPlanningMargin(
  data: Pick<
    GiftReviewInput,
    | "componentCostMinor"
    | "packagingCostMinor"
    | "laborCostMinor"
    | "proposedPriceMinor"
  >,
): { profitMinor: number; marginPct: number } | null {
  const {
    componentCostMinor: component,
    packagingCostMinor: packaging,
    laborCostMinor: labor,
    proposedPriceMinor: price,
  } = data;
  if (
    component === null ||
    packaging === null ||
    labor === null ||
    price === null ||
    price <= 0 ||
    ![component, packaging, labor, price].every(Number.isSafeInteger)
  )
    return null;
  const profitMinor = price - component - packaging - labor;
  return { profitMinor, marginPct: (100 * profitMinor) / price };
}
