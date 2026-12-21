import "server-only";
import { getGiftEvidenceBrief } from "./content/gift-evidence-briefs";
import { giftEvidenceEnquiryPath } from "./gift-evidence-questions";
import { getGiftBoxDesignReference } from "./gift-box-designs";
import { giftGuidePath, getGiftGuide } from "./gift-guides";
import { giftServices, isGiftService } from "./gift-services";
import { productPath } from "./product-presentation";

// Existing rows in gift_enquiries.guide are plain guide slugs. Reserve a
// prefix for design references so those rows stay readable across deployments.
const packPrefix = "pack-";
const packKey =
  /^([a-z0-9]+(?:-[a-z0-9]+)*)-([a-f0-9]{8}-[a-f0-9]{4}-[1-8][a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12})$/;
const evidencePrefix = "question-";
const designPrefix = "design-";
const servicePrefix = "service-";

export function getGiftEnquiryTopic(source: unknown) {
  if (!source || typeof source !== "object") return;
  if (
    ["guide", "design", "service", "question", "pack"].filter(
      (key) => key in source,
    ).length !== 1
  )
    return;
  if ("pack" in source) {
    if (typeof source.pack !== "string" || source.pack.length > 115) return;
    const match = packKey.exec(source.pack);
    if (!match) return;
    const [, slug, id] = match;
    const name = slug.replace(/^demo2?-|^concept-/, "").replaceAll("-", " ");
    return {
      key: packPrefix + source.pack,
      label: { en: "Product · " + name, ar: "المنتج · " + name },
      path: productPath({ slug }) + "?variant=" + id,
      pack: { slug, id },
    };
  }
  if ("question" in source) {
    const brief = getGiftEvidenceBrief(source.question);
    if (brief)
      return {
        key: evidencePrefix + brief.slug,
        label: brief.question,
        path: giftEvidenceEnquiryPath(brief.slug),
        sourcePath: brief.sourcePath,
      };
  }
  if ("service" in source && isGiftService(source.service)) {
    return {
      key: servicePrefix + source.service,
      label: giftServices[source.service].title,
      path:
        source.service === "gift-advice"
          ? "/contact?topic=gift-advice"
          : "/" + source.service,
    };
  }
  if ("guide" in source) {
    if (
      typeof source.guide !== "string" ||
      source.guide.startsWith(packPrefix) ||
      source.guide.startsWith(designPrefix) ||
      source.guide.startsWith(evidencePrefix) ||
      source.guide.startsWith(servicePrefix)
    )
      return;
    const guide = getGiftGuide(source.guide);
    if (guide)
      return {
        key: guide.slug,
        label: guide.label,
        path: giftGuidePath(guide.slug),
      };
  }
  if ("design" in source) {
    if (typeof source.design !== "string") return;
    const design = getGiftBoxDesignReference(source.design);
    if (design)
      return {
        key: designPrefix + design.slug,
        label: design.name,
        path: productPath(design),
        design,
      };
  }
}

export function readGiftEnquiryTopic(key: string) {
  return getGiftEnquiryTopic(
    key.startsWith(packPrefix)
      ? { pack: key.slice(packPrefix.length) }
      : key.startsWith(evidencePrefix)
        ? { question: key.slice(evidencePrefix.length) }
        : key.startsWith(designPrefix)
          ? { design: key.slice(designPrefix.length) }
          : key.startsWith(servicePrefix)
            ? { service: key.slice(servicePrefix.length) }
            : { guide: key },
  );
}
