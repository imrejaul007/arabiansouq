import type { CommerceSettings } from "../commerce/settings";
export function launchChecks({
  provider,
  settings,
  policyCount,
  stock,
  checkout,
}: {
  provider: boolean;
  settings: CommerceSettings | null;
  policyCount: number;
  stock: number;
  checkout: boolean;
}) {
  return [
    {
      ok: provider,
      en: "Payment provider and checkout environment",
      ar: "إعدادات بوابة الدفع وإتمام الطلب",
    },
    {
      ok: !!settings,
      en: "Valid checkout settings saved",
      ar: "حفظ إعدادات صالحة لإتمام الطلب",
    },
    {
      ok: policyCount === 0 && !!settings?.policiesApproved,
      en: "All five seller pages published and policies approved",
      ar: "نشر صفحات البائع الخمس واعتماد السياسات",
    },
    {
      ok: !!settings?.shippingZones.length,
      en: "At least one delivery zone with a confirmed fee",
      ar: "منطقة توصيل واحدة على الأقل برسوم مؤكدة",
    },
    {
      ok: stock > 0,
      en: "Real individually sellable stock available",
      ar: "مخزون فعلي متوفر للبيع المنفرد",
    },
    {
      ok: checkout,
      en: "Checkout enabled for this environment",
      ar: "إتمام الطلب مفعّل في هذه البيئة",
    },
  ];
}
