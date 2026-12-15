export const events = [
  "page_view",
  "view_item",
  "select_item",
  "click",
  "whatsapp",
  "phone",
  "email",
  "buy_now",
  "search",
  "search_results",
  "submit_form",
  "change_option",
  "add_to_cart",
  "remove_from_cart",
  "add_to_wishlist",
  "remove_saved",
  "view_cart",
  "begin_checkout",
  "order_created",
  "generate_lead",
  "preview_add",
] as const;
export type Action = (typeof events)[number];
export function cleanPath(raw: string) {
  const path = raw.split(/[?#]/)[0];
  if (!/^\/(en|ar)(\/|$)/.test(path) || /^\/(en|ar)\/admin(\/|$)/.test(path))
    return "";
  if (/^\/(en|ar)\/(orders|account)(\/|$)/.test(path))
    return path.split("/").slice(0, 3).join("/");
  return /^\/[a-zA-Z0-9/_-]{2,240}$/.test(path) ? path : "";
}
export function token(s: string | null | undefined) {
  return s && /^[\w.-]{1,120}$/.test(s) ? s : "";
}
