import { languageSearch } from "./browse";
import type { Locale } from "./catalog";

/** Locale-bound catalog cursors cannot be reused in a different language. */
export function localeNavigationHref(
  path: string,
  locale: Locale,
  search = "",
  hash = "",
  alternate?: string,
): string {
  let target = path.replace(/^\/(ar|en)(?=\/|$)/, `/${locale}`);
  if (alternate) {
    try {
      const candidate = new URL(alternate, "https://store.invalid");
      if (
        candidate.pathname === `/${locale}` ||
        candidate.pathname.startsWith(`/${locale}/`)
      )
        target = candidate.pathname;
    } catch {
      // Keep the same resource path when alternate metadata is unavailable.
    }
  }
  const context = path.includes("/products/")
    ? "product"
    : path.includes("/orders/")
      ? "order"
      : path.endsWith("/ramadan-gifts")
        ? "gift"
        : path.endsWith("/contact")
          ? "contact"
          : "browse";
  const query = languageSearch(search, context);
  const giftAdvice =
    context === "contact" &&
    new URLSearchParams(query).get("topic") === "gift-advice";
  return target + query + (hash || (giftAdvice ? "#gift-enquiry" : ""));
}
