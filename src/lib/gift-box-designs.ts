import "server-only";
import designs from "../../data/ramadan-gifts-20-concepts.json";

const references = new Map(
  designs.map(({ slug, name, sku }) => [slug, { slug, name, sku }]),
);

export function getGiftBoxDesignReference(slug: string) {
  return references.get(slug);
}
