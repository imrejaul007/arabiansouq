/** Safe initial owner-studio navigation; parameters never authorize data access. */
export const adminTabs = [
  "overview",
  "products",
  "orders",
  "brands",
  "content",
  "editorial",
  "settings",
  "audit",
] as const;
export type AdminTab = (typeof adminTabs)[number];

export function adminViewFromSearch(
  search: Record<string, string | string[] | undefined>,
): { initialTab: AdminTab; initialSearch: string } {
  const tab = search.tab;
  const initialTab: AdminTab =
    typeof tab === "string" && adminTabs.includes(tab as AdminTab)
      ? (tab as AdminTab)
      : "overview";
  const q = search.q;
  const initialSearch =
    initialTab === "products" &&
    typeof q === "string" &&
    q.length <= 100 &&
    !/[\u0000-\u001f\u007f]/.test(q)
      ? q.trim()
      : "";
  return { initialTab, initialSearch };
}
