function digits(s: string) {
  return s
    .trim()
    .replace(/[٠-٩۰-۹]/g, (d) => String(d.charCodeAt(0) % 16))
    .replace("٫", ".");
}
function fils(raw: string) {
  const s = digits(raw);
  if (!/^\d{1,9}(?:\.\d{1,2})?$/.test(s)) return null;
  const [whole, fraction = ""] = s.split(".");
  return Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
}
export function allowance(
  total: string,
  extras: string,
  count: string,
  strict: boolean,
) {
  const budget = fils(total),
    cost = fils(extras),
    n = digits(count);
  if (budget === null || cost === null || !/^\d{1,6}$/.test(n) || Number(n) < 1)
    return null;
  return Math.floor((budget - cost - (strict ? 1 : 0)) / Number(n));
}
