import type { Localized } from "../catalog";
import chapters from "./ramadan-guidebook.json";

export type RamadanTopic = {
  slug: string;
  question: Localized;
  answer: Localized;
};
export type RamadanChapter = {
  slug: string;
  title: Localized;
  summary: Localized;
  topics: RamadanTopic[];
  related: { path: string; label: Localized }[];
  sources: { url: string; title: Localized }[];
};

export const ramadanGuidebookBase = "/ramadan-gifts/guidebook";
export const ramadanGuidebookChapters: readonly RamadanChapter[] = chapters;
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
