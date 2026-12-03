/** Stable, pure merchandising groups for visual concept previews. */
export type ConceptGroup = "oud" | "fashion" | "jewellery" | "family";

export function giftConceptGroup(slug: string): ConceptGroup {
  if (slug.includes("family")) return "family";
  if (slug.includes("abaya") || slug.includes("jalabiya")) return "fashion";
  if (slug.startsWith("ramadan-jewellery")) return "jewellery";
  return "oud";
}
