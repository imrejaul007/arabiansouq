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
  if (/^\/(ar|en)\/research$/.test(path)) {
    const params = new URLSearchParams(search),
      clean = new URLSearchParams();
    const topic = params.get("topic"),
      page = params.get("page");
    if (topic && topic !== "all" && /^[a-z-]+$/.test(topic))
      clean.set("topic", topic);
    if (page && /^[1-9]\d*$/.test(page) && page !== "1")
      clean.set("page", page);
    return target + (clean.size ? "?" + clean : "") + hash;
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
