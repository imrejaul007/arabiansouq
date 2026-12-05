import assert from "node:assert/strict";
import test from "node:test";
import { randomUUID } from "node:crypto";
import { getGiftEvidenceBrief } from "../src/lib/content/gift-evidence-briefs";
import {
  giftBuyingChapters,
  researchGiftLink,
} from "../src/lib/content/gift-buying";
import {
  isGiftEvidenceQuestion,
  giftEvidenceEnquiryPath,
} from "../src/lib/gift-evidence-questions";
import {
  getGiftEnquiryTopic,
  readGiftEnquiryTopic,
} from "../src/lib/gift-enquiry-topics";
import { parseGiftEnquiry } from "../src/lib/gift-enquiries";
import { handleGiftEnquiry } from "../src/lib/gift-enquiry-http";
const cases = giftBuyingChapters
  .flatMap((c) => c.topics.map((q) => ({ chapter: c.slug, ...q })))
  .filter((q) => researchGiftLink(q.slug)?.itemEvidence);
test("each of the 16 item-specific buying questions has a distinct merchant brief in both languages", () => {
  assert.equal(cases.length, 16);
  const en = new Set<string>(),
    ar = new Set<string>();
  for (const c of cases) {
    const brief = getGiftEvidenceBrief(c.slug)!;
    assert.equal(brief.sourcePath, "/gift-buying/" + c.chapter + "#" + c.slug);
    assert.deepEqual(brief.question, c.question);
    const topic = getGiftEnquiryTopic({ question: c.slug })!;
    assert.equal(topic.path, giftEvidenceEnquiryPath(c.slug));
    assert.equal(topic.sourcePath, brief.sourcePath);
    assert.deepEqual(readGiftEnquiryTopic(topic.key), topic);
    assert.ok(brief.prompt.en.length > 35 && brief.prompt.ar.length > 35);
    en.add(brief.prompt.en);
    ar.add(brief.prompt.ar);
  }
  assert.equal(en.size, 16);
  assert.equal(ar.size, 16);
  for (const value of [
    "toString",
    "/admin",
    "for-sister",
    "open-vs-closed-abaya",
    ["gold-hallmarks-questions"],
  ]) {
    assert.equal(isGiftEvidenceQuestion(value), false);
    assert.equal(getGiftEvidenceBrief(value), undefined);
    assert.equal(getGiftEnquiryTopic({ question: value }), undefined);
  }
  assert.equal(
    getGiftEnquiryTopic({ question: cases[0].slug, guide: "for-sister" }),
    undefined,
  );
});
test("native and JavaScript requests retain their specific topic and edited message", async () => {
  const origin = "https://arabiansouq.online";
  for (const locale of ["ar", "en"] as const)
    for (const form of [true, false]) {
      const slug = cases[0].slug;
      const data = {
        requestId: randomUUID(),
        locale,
        question: slug,
        email: "buyer@example.test",
        message: getGiftEvidenceBrief(slug)!.prompt[locale] + " BX-14",
      };
      assert.deepEqual(parseGiftEnquiry(data), data);
      const response = await handleGiftEnquiry(
        new Request(origin + "/api/gift-enquiries", {
          method: "POST",
          headers: {
            origin,
            "content-type": form
              ? "application/x-www-form-urlencoded"
              : "application/json",
          },
          body: form ? new URLSearchParams(data) : JSON.stringify(data),
        }),
        async (input) => {
          assert.deepEqual(input, data);
          return { status: "received" };
        },
      );
      if (form) {
        assert.equal(response.status, 303);
        const result = new URL(response.headers.get("location")!);
        assert.equal(result.pathname, "/" + locale + "/contact");
        assert.equal(result.searchParams.get("question"), slug);
        assert.equal(result.searchParams.get("enquiry"), "received");
        assert.equal(result.hash, "#gift-enquiry");
      } else {
        assert.deepEqual(await response.json(), { received: true });
      }
    }
});
