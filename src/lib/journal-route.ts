import "server-only";
import { ramadanManuscriptDestination } from "./content/ramadan-guidebook";
import { getPublishedGuide } from "./editorial-store";

export async function resolveJournalArticle(
  slug: string,
  readGuide = getPublishedGuide,
) {
  if (slug.length > 160 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))
    return null;
  const guide = await readGuide(slug);
  if (guide) return { type: "published" as const, guide };
  const destination = ramadanManuscriptDestination(slug);
  return destination ? { type: "redirect" as const, destination } : null;
}
