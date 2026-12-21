import {
  ramadanGuidebookChapters,
  ramadanChapterPath,
} from "./ramadan-guidebook";
import family from "./ramadan-cases-0.json";
import choices from "./ramadan-cases-1.json";
import planning from "./ramadan-cases-2.json";
const cases = new Map(
  [...family, ...choices, ...planning].map((c) => [c.slug, c]),
);
export const articles = ramadanGuidebookChapters.flatMap((chapter) =>
  chapter.topics.map((topic) => {
    const entry = cases.get(topic.slug);
    if (!entry) throw Error("Missing article " + topic.slug);
    return {
      ...entry,
      chapter,
      topic,
      path: ramadanChapterPath(chapter.slug) + "/" + topic.slug,
    };
  }),
);
export const bySlug = new Map(articles.map((a) => [a.slug, a]));
