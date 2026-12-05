import "server-only";
import { getGiftBoxDesignReference } from "./gift-box-designs";
import { giftGuidePath, getGiftGuide } from "./gift-guides";
import { productPath } from "./product-presentation";

// Existing rows in gift_enquiries.guide are plain guide slugs. Reserve a
// prefix for design references so those rows stay readable across deployments.
const designPrefix = "design-";

export function getGiftEnquiryTopic(source: unknown) {
  if (!source || typeof source !== "object") return;
  if ("guide" in source && !("design" in source)) {
    if (
      typeof source.guide !== "string" ||
      source.guide.startsWith(designPrefix)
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
  if ("design" in source && !("guide" in source)) {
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
    key.startsWith(designPrefix)
      ? { design: key.slice(designPrefix.length) }
      : { guide: key },
  );
}
