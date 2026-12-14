import assert from "node:assert/strict";
import test from "node:test";
import {
  getResearchGuide,
  getResearchStructuredData,
  getReviewedResearchGuides,
  isReviewedResearchGuide,
  researchGroups,
  researchGuides,
} from "../src/lib/research-library";
import { buildStoreSitemap } from "../src/lib/sitemap-data";

test("research plan includes exactly 105 distinct guides across seven groups", () => {
  assert.equal(researchGroups.length, 7);
  assert.equal(researchGuides.length, 105);
  assert.equal(new Set(researchGuides.map((guide) => guide.slug)).size, 105);
  for (const group of researchGroups) {
    assert.equal(
      researchGuides.filter((guide) => guide.topic === group.id).length,
      15,
    );
  }
});

test("every guide contains bilingual advice, references and related links", () => {
  for (const guide of researchGuides) {
    assert.match(guide.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(["reviewed", "research_draft"].includes(guide.editorialStatus));
    assert.ok(guide.title.en.length > 15);
    assert.ok(guide.title.ar.length > 10);
    assert.ok(guide.excerpt.en.length > 40);
    assert.ok(guide.sections.length >= 5);
    assert.ok(guide.sources.length >= 2);
    assert.ok(guide.relatedGuides.length >= 2);
    const en = guide.sections.flatMap((section) =>
      section.paragraphs.map((paragraph) => paragraph.en),
    );
    const ar = guide.sections.flatMap((section) =>
      section.paragraphs.map((paragraph) => paragraph.ar),
    );
    assert.ok(en.join(" ").split(/\s+/).length >= 300);
    assert.ok(ar.join(" ").length >= 500);
    assert.equal(en.length, ar.length);
    assert.ok(
      guide.sources.every(
        (source) => new URL(source.url).protocol === "https:",
      ),
    );
    for (const related of guide.relatedGuides) {
      assert.notEqual(related, guide.slug);
      assert.ok(getResearchGuide(related));
    }
  }
  const reviewed = getReviewedResearchGuides();
  assert.equal(reviewed.length, 20);
  const draftCount = researchGuides.filter(
    (guide) => guide.editorialStatus === "research_draft",
  ).length;
  assert.equal(draftCount, 85);
  const ramadanReviewed = reviewed.filter((guide) => guide.topic === "ramadan");
  const oudReviewed = reviewed.filter((guide) => guide.topic === "oud");
  assert.equal(ramadanReviewed.length, 15);
  assert.equal(oudReviewed.length, 5);
});

test("research descriptions remain unique within every subject group", () => {
  for (const group of researchGroups) {
    const articles = researchGuides.filter((guide) => guide.topic === group.id);
    const titles = articles.map((guide) => guide.title.en.toLowerCase());
    assert.equal(new Set(titles).size, titles.length);
  }
});

test("reviewed research can enter the production sitemap without commercial inventory", async () => {
  const draft = researchGuides.find(
    (guide) => guide.editorialStatus === "research_draft",
  )!;
  const reviewed = { ...draft, editorialStatus: "reviewed" as const };
  const staticPaths = [draft, reviewed]
    .filter(isReviewedResearchGuide)
    .map((guide) => `/research/${guide.slug}`);
  assert.deepEqual(staticPaths, [`/research/${reviewed.slug}`]);
  const options = {
    base: "https://arabiansouq.vercel.app",
    enabled: true,
    staticPaths,
    includeEditorialWithoutProducts: true,
    includeCatalogueNavigation: false,
    readPage: async () => ({
      products: [],
      pageInfo: { hasNextPage: false, endCursor: null },
    }),
  };
  const entries = await buildStoreSitemap(options);
  assert.deepEqual(entries.map((entry) => entry.url).sort(), [
    `${options.base}/ar`,
    `${options.base}/ar/research/${reviewed.slug}`,
    `${options.base}/en`,
    `${options.base}/en/research/${reviewed.slug}`,
  ]);
  assert.deepEqual(await buildStoreSitemap({ ...options, enabled: false }), []);
});

test("ten priority Ramadan guides contain substantial bilingual original guidance", () => {
  const priority = [
    "ramadan-2027-gift-planning-uae",
    "iftar-host-gift-abu-dhabi",
    "ramadan-gifts-for-emirati-families",
    "ramadan-majlis-host-gifts",
    "eid-al-fitr-gifts-for-parents",
    "eid-gifts-for-newlyweds",
    "ramadan-gift-box-contents-checklist",
    "hagg-al-layla-childrens-gifts",
    "meaningful-ramadan-gifts-on-budget",
    "ramadan-gifts-for-non-muslim-friends",
  ];
  assert.equal(priority.length, 10);
  for (const slug of priority) {
    const guide = getResearchGuide(slug);
    assert.ok(guide, `Missing priority guide: ${slug}`);
    assert.equal(guide.editorialStatus, "reviewed");
    const paragraphs = guide.sections.flatMap((section) => section.paragraphs);
    const english = paragraphs.map((paragraph) => paragraph.en).join(" ");
    const arabic = paragraphs.map((paragraph) => paragraph.ar).join(" ");
    assert.ok(english.trim().split(/\s+/).length >= 1100, slug);
    assert.ok(arabic.trim().split(/\s+/).length >= 740, slug);
    assert.ok(guide.sources.length >= 2, slug);
    assert.ok(guide.sections.length >= 10, slug);
  }
});

test("second ten researched Ramadan and oud guides meet bilingual depth requirements", () => {
  const slugs = [
    "eid-delivery-planning-moon-sighting",
    "arabic-ramadan-gift-card-message",
    "last-minute-ramadan-gifts-safe-options",
    "abu-dhabi-family-visit-gifting-etiquette",
    "ramadan-to-eid-gift-transition",
    "oud-chips-vs-bakhoor",
    "oud-oil-vs-oud-chips",
    "select-oud-for-majlis",
    "reading-oud-grades",
    "oud-packs-12g-60g-250g",
  ];
  assert.equal(slugs.length, 10);
  for (const slug of slugs) {
    const guide = getResearchGuide(slug);
    assert.ok(guide, `Missing extended guide: ${slug}`);
    assert.equal(guide.editorialStatus, "reviewed");
    assert.equal(guide.sections.length, 10, slug);
    assert.ok(guide.sources.length >= 2, slug);
    const paragraphs = guide.sections.flatMap((section) => section.paragraphs);
    const english = paragraphs.map((paragraph) => paragraph.en).join(" ");
    const arabic = paragraphs.map((paragraph) => paragraph.ar).join(" ");
    assert.ok(english.trim().split(/\s+/).length >= 1100, slug);
    assert.ok(arabic.trim().split(/\s+/).length >= 700, slug);
  }
});

test("verified oud buying guides link only first-party source products", () => {
  const expected = ["zura-yaumi", "seyufi-salla-naqwah"];
  const reviewedOud = getReviewedResearchGuides().filter(
    (guide) => guide.topic === "oud",
  );
  assert.equal(reviewedOud.length, 5);
  for (const guide of reviewedOud) {
    assert.ok(guide.relatedProducts.length > 0, guide.slug);
    assert.ok(
      guide.relatedProducts.every((slug) => expected.includes(slug)),
      guide.slug,
    );
  }
});

test("reviewed research emits citations and breadcrumbs but drafts do not", () => {
  const base = "https://www.arabiansouq.online";
  const article = getReviewedResearchGuides()[0];
  const schema = getResearchStructuredData(article, "ar", base);
  assert.ok(schema);
  const graph = schema["@graph"] as Array<Record<string, unknown>>;
  assert.deepEqual(
    graph.map((node) => node["@type"]),
    ["Article", "BreadcrumbList"],
  );
  assert.equal(graph[0].headline, article.title.ar);
  assert.deepEqual(
    graph[0].citation,
    article.sources.map((source) => source.url),
  );
  assert.equal(
    (graph[0].publisher as { "@id": string })["@id"],
    `${base}#organization`,
  );
  assert.equal("author" in graph[0], false);
  const crumbs = graph[1].itemListElement as Array<Record<string, unknown>>;
  assert.deepEqual(
    crumbs.map((crumb) => crumb.position),
    [1, 2, 3],
  );
  assert.equal(crumbs[2].name, article.title.ar);
  const draft = researchGuides.find(
    (entry) => entry.editorialStatus === "research_draft",
  )!;
  assert.equal(getResearchStructuredData(draft, "en", base), null);
});

import {
  buyingGuidesFor,
  readingByType,
  readingFor,
} from "../src/lib/research-links";
import { collectionGuides } from "../src/lib/collection-guides";
test("reviewed answers have unique bilingual paragraphs and published next steps", () => {
  const articles = getReviewedResearchGuides();
  for (const locale of ["en", "ar"] as const) {
    const seen = new Set<string>();
    for (const article of articles) {
      const answers = article.sections.filter(
        (s) => s.paragraphs[0]?.[locale] === article.excerpt[locale],
      );
      assert.equal(answers.length, 1, article.slug);
      assert.ok(
        answers[0].heading[locale].endsWith(locale === "ar" ? "؟" : "?"),
        article.slug,
      );
      for (const section of article.sections)
        for (const p of section.paragraphs) {
          const key = p[locale].trim().replace(/\s+/g, " ");
          assert.ok(
            !seen.has(key),
            article.slug + " repeats " + key.slice(0, 50),
          );
          seen.add(key);
        }
      const next = articles.filter(
        (a) =>
          a.slug !== article.slug && article.relatedGuides.includes(a.slug),
      );
      assert.ok(next.length >= 2, article.slug);
    }
  }
  for (const { type } of collectionGuides) {
    const articles = readingFor(type);
    assert.deepEqual(
      articles.map((a) => a.slug),
      readingByType[type] ?? [],
    );
    for (const article of articles)
      assert.ok(buyingGuidesFor(article.slug).some((g) => g.type === type));
  }
});
