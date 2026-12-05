import type { GiftChapter } from "./gift-guide-types";
import chapters from "./ramadan-guidebook.json";

export const ramadanGuidebookBase = "/ramadan-gifts/guidebook";
export const ramadanGuidebookChapters: readonly GiftChapter[] = chapters;
export const ramadanChapterPath = (slug: string) =>
  ramadanGuidebookBase + "/" + slug;
export const ramadanGuidebookPaths = [
  ramadanGuidebookBase,
  ...ramadanGuidebookChapters.map((chapter) =>
    ramadanChapterPath(chapter.slug),
  ),
];
export function getRamadanChapter(slug: string) {
  return ramadanGuidebookChapters.find((chapter) => chapter.slug === slug);
}

const manuscriptDestinations = new Map(
  ramadanGuidebookChapters.flatMap((chapter) =>
    chapter.topics.map(
      (topic) =>
        [
          topic.slug,
          ramadanChapterPath(chapter.slug) + "#" + topic.slug,
        ] as const,
    ),
  ),
);

export function ramadanManuscriptDestination(slug: string) {
  return manuscriptDestinations.get(slug);
}
