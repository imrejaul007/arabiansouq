import assert from "node:assert/strict";
import test from "node:test";
import manifest from "../content/ramadan-2027/manifest.json";
import { getGiftGuide } from "../src/lib/gift-guides";
import { guides } from "../src/lib/editorial";
import { resolveJournalArticle } from "../src/lib/journal-route";
import {
  getRamadanChapter,
  ramadanChapterPath,
  ramadanGuidebookBase,
  ramadanGuidebookChapters,
  ramadanGuidebookPaths,
  ramadanManuscriptDestination,
} from "../src/lib/content/ramadan-guidebook";

test("all original Ramadan decisions resolve to a unique bilingual answer in the correct chapter", () => {
  assert.equal(ramadanGuidebookChapters.length, 15);
  assert.equal(ramadanGuidebookPaths.length, 16);
  const hrefs = new Set<string>();
  const questions = new Set<string>();
  const answers = new Set<string>();
  assert.equal(manifest.articles.length, 105);
  for (const chapter of ramadanGuidebookChapters) {
    assert.equal(getRamadanChapter(chapter.slug), chapter);
    assert.ok(ramadanGuidebookPaths.includes(ramadanChapterPath(chapter.slug)));
    assert.ok(chapter.sources.length && chapter.related.length);
    for (const source of chapter.sources)
      assert.equal(new URL(source.url).protocol, "https:");
    for (const link of chapter.related) {
      if (link.path.startsWith("/gifts/"))
        assert.ok(getGiftGuide(link.path.slice(7)), link.path);
    }
    const manuscriptTopics = manifest.articles
      .filter((item) => item.group === chapter.slug)
      .map((item) => item.slug);
    assert.deepEqual(
      chapter.topics.map((topic) => topic.slug),
      manuscriptTopics,
    );
    for (const topic of chapter.topics) {
      const destination = ramadanManuscriptDestination(topic.slug);
      assert.equal(
        destination,
        `${ramadanGuidebookBase}/${chapter.slug}#${topic.slug}`,
      );
      assert.ok(destination && !hrefs.has(destination));
      hrefs.add(destination);
      for (const locale of ["en", "ar"] as const) {
        assert.ok(topic.question[locale].endsWith(locale === "en" ? "?" : "؟"));
        assert.ok(!questions.has(topic.question[locale]));
        assert.ok(!answers.has(topic.answer[locale]));
        questions.add(topic.question[locale]);
        answers.add(topic.answer[locale]);
        assert.ok(topic.answer[locale].length > 120);
        if (locale === "ar")
          assert.match(topic.answer.ar, /\p{Script=Arabic}/u);
      }
    }
  }
  assert.equal(hrefs.size, 105);
  assert.equal(answers.size, 210);
  assert.equal(getRamadanChapter("missing"), undefined);
});

test("legacy journal routes prefer actual CMS publication and only redirect exact known manuscripts", async () => {
  const slug = "writing-a-bilingual-ramadan-gift-message";
  const published = { ...guides[0], slug };
  assert.deepEqual(await resolveJournalArticle(slug, async () => published), {
    type: "published",
    guide: published,
  });
  assert.deepEqual(await resolveJournalArticle(slug, async () => null), {
    type: "redirect",
    destination: `${ramadanGuidebookBase}/fundamentals#${slug}`,
  });
  assert.equal(
    await resolveJournalArticle("another-real-slug", async () => null),
    null,
  );
  for (const value of [
    "constructor",
    "__proto__",
    "../en/contact",
    "https://example.org",
    slug + "#fragment",
  ]) {
    assert.equal(await resolveJournalArticle(value, async () => null), null);
  }
  await assert.rejects(
    resolveJournalArticle(slug, async () => {
      throw Error("CMS unavailable");
    }),
    /CMS unavailable/,
  );
});
