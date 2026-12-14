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

export const policyPrompts = {
  contact: [
    "Confirm the trading name, business address, support details and working hours.",
    "راجع الاسم التجاري وعنوان المنشأة وبيانات التواصل وساعات العمل.",
  ],
  delivery: [
    "Confirm destinations, delivery charges, dispatch windows and how delays are handled.",
    "راجع الوجهات والرسوم ومواعيد الشحن وكيفية التعامل مع التأخير.",
  ],
  returns: [
    "Confirm the return window, item conditions, exceptions, fees and refund process.",
    "راجع مهلة الإرجاع وحالة المنتجات والاستثناءات والرسوم وآلية رد المبلغ.",
  ],
  privacy: [
    "Confirm the data collected, its purposes, recipients, retention and privacy contact.",
    "راجع البيانات المجمعة وأغراضها والجهات المستلمة ومدة الاحتفاظ وقناة التواصل للخصوصية.",
  ],
  terms: [
    "Confirm order acceptance, payment, tax treatment, cancellation and complaint handling.",
    "راجع قبول الطلب وطرق الدفع والضرائب والإلغاء وآلية الشكاوى.",
  ],
} as const;
export type PolicyKey = keyof typeof policyPrompts;
export function isPolicyKey(value: unknown): value is PolicyKey {
  return typeof value === "string" && Object.hasOwn(policyPrompts, value);
}
export function adminViewFromSearch(
  search: Record<string, string | string[] | undefined>,
): { initialTab: AdminTab; initialSearch: string; initialPolicy?: PolicyKey } {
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
  return {
    initialTab,
    initialSearch,
    ...(initialTab === "content" && isPolicyKey(search.policy)
      ? { initialPolicy: search.policy }
      : {}),
  };
}
