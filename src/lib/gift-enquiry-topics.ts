import "server-only";
import { getGiftBoxDesignReference } from "./gift-box-designs";
import { giftGuidePath, getGiftGuide } from "./gift-guides";
import { giftServices, isGiftService } from "./gift-services";
import { productPath } from "./product-presentation";

// Existing rows in gift_enquiries.guide are plain guide slugs. Reserve a
// prefix for design references so those rows stay readable across deployments.
const designPrefix = "design-";
const servicePrefix = "service-";

export function getGiftEnquiryTopic(source: unknown) {
  if (!source || typeof source !== "object") return;
  if (
    ["guide", "design", "service"].filter((key) => key in source).length !== 1
  )
    return;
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
      source.guide.startsWith(designPrefix) ||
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
    key.startsWith(designPrefix)
      ? { design: key.slice(designPrefix.length) }
      : key.startsWith(servicePrefix)
        ? { service: key.slice(servicePrefix.length) }
        : { guide: key },
  );
}
