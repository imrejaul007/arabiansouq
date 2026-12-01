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
  const params = new URLSearchParams(search);
  params.delete("after");
  return target + (params.size ? `?${params.toString()}` : "") + hash;
}
