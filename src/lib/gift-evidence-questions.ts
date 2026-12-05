import researchLinks from "./content/gift-research-links.json";

// Keep the full articles on the server. The language switch only needs the public topic IDs.
const evidenceSlugs = new Set(
  Object.entries(researchLinks)
    .filter(([, note]) => note.itemEvidence)
    .map(([slug]) => slug),
);
export function isGiftEvidenceQuestion(value: unknown): value is string {
  return typeof value === "string" && evidenceSlugs.has(value);
}
export function giftEvidenceEnquiryPath(slug: string) {
  return (
    "/contact?" +
    new URLSearchParams({ topic: "gift-advice", question: slug }).toString()
  );
}
