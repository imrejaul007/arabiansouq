import type { InfoSlug } from "./policies";
import type { StoredPage } from "./content-store";

// Public terms for requests. These cannot satisfy the paid-checkout approval check.
function page(
  en: string,
  ar: string,
  english: string,
  arabic: string,
): StoredPage {
  return {
    title: { en, ar },
    body: { en: english, ar: arabic },
    updatedAt: "2026-12-17T00:00:00.000Z",
    published: true,
  };
}
export const requestPolicies: Partial<Record<InfoSlug, StoredPage>> = {
  contact: page(
    "Contact Arabian SouQ",
    "تواصل مع السوق العربي",
    `For help choosing an item, use the form on this page or WhatsApp +971 50 376 4345. For a specific size, colour or weight, open the item, choose the option and submit the order form there.

For changes, cancellation, delivery issues or a privacy request, include your ASQ reference if you have one. Tell us what you need and how to reach you. Leave out payment card numbers, passwords and one-time codes.

A website submission goes to our private inbox. On WhatsApp you need to press Send. If you use both, include the original reference so we can identify a follow-up.`,
    `للمساعدة في اختيار قطعة، استخدم النموذج هنا أو راسلنا على واتساب ‎+971 50 376 4345. لطلب مقاس أو لون أو وزن محدد، اختره في صفحة المنتج وأرسل النموذج من هناك.

للتعديل أو الإلغاء أو متابعة التوصيل أو طلب يتعلق بالخصوصية، اذكر رقم الطلب الذي يبدأ بحروف ASQ إن وجد. وضّح المطلوب وطريقة الرد. لا ترسل بيانات بطاقتك أو كلمات المرور أو رموز التحقق.

تصل طلبات الموقع إلى صندوقنا الخاص. وفي واتساب عليك الضغط على إرسال. إذا استخدمت القناتين، اذكر المرجع الأول لنعرف أنها متابعة للطلب نفسه.`,
  ),
  delivery: page(
    "Delivery areas, charges and timing",
    "مناطق التوصيل والرسوم والمواعيد",
    `Enter your city and country with the selected quantity. A preferred arrival date helps us check options. It does not book a delivery slot.

Before agreeing to an order, ask for the destination, exact contents, packing time, carrier estimate, delivery charge, applicable taxes and total in writing. An item subtotal excludes delivery. Coverage and charges depend on the destination and contents. Fragrance, wood and mixed boxes may need separate checks.

For a hotel or office, confirm reception hours and who can accept the parcel. Share a full address privately only after the route is confirmed. For international requests, confirm import eligibility and who pays duties before proceeding.

If a parcel is late or damaged, contact us with the order reference and tracking details. Keep the packaging for review.`,
    `اذكر المدينة والدولة والكمية المطلوبة. يساعدنا التاريخ المفضّل على مراجعة الخيارات ولا يحجز موعداً للتوصيل.

اطلب تأكيد الوجهة والمحتويات ووقت التجهيز والمدة المتوقعة للشحن ورسوم التوصيل والضرائب المطبقة والإجمالي كتابةً قبل الموافقة. مجموع القطع لا يشمل التوصيل. تعتمد التغطية والتكلفة على الوجهة والمحتوى وقد يتطلب العطر والعود والصندوق المختلط مراجعة منفصلة.

للفنادق والمكاتب، تأكد من ساعات الاستقبال والشخص المخوّل بالاستلام. أرسل العنوان الكامل على الخاص بعد تأكيد إمكانية الشحن. للشحن الدولي تأكد من السماح بالاستيراد ومن يتحمل الرسوم الجمركية.

عند تأخر الشحنة أو تلفها تواصل معنا بمرجع الطلب ومعلومات التتبع واحتفظ بالغلاف للفحص.`,
  ),
  returns: page(
    "Changes, returns and refunds",
    "التعديل والإرجاع واسترداد المبلغ",
    `To change or withdraw a pending request, send its reference and the change you want. No payment is collected by the request form.

Before accepting a quote, obtain the return window, exchange conditions, return shipping costs and refund method and timing for that item in writing. Ask specifically about opened scents, personalisation, altered garments and whether a set must be returned together.

If an item is damaged, incorrect or incomplete, keep the item and packaging. Send the reference, delivery date, a description and relevant photos without personal details. Tell us whether you want a replacement, repair or refund. Ask for a return address and shipping instructions before sending anything.

These steps do not limit any rights available under applicable consumer law.`,
    `لتعديل طلب قيد المراجعة أو سحبه، أرسل رقمه والتغيير المطلوب. لا يخصم نموذج الطلب أي مبلغ.

قبل قبول العرض، اطلب كتابةً مهلة الإرجاع وشروط الاستبدال وتكاليف الشحن وطريقة رد المبلغ وموعده. اسأل عن العطور المفتوحة والتخصيص والملابس المعدّلة وما إذا كان يجب إعادة الطقم كاملاً.

إذا وصلت قطعة تالفة أو مختلفة أو ناقصة، احتفظ بها وبالتغليف. أرسل المرجع وتاريخ الاستلام ووصف المشكلة وصوراً توضحها دون بيانات شخصية. حدّد إن كنت تفضّل الاستبدال أو الإصلاح أو استرداد المبلغ. اطلب عنوان الإرجاع وتعليمات الشحن قبل إرسال القطعة.

لا تنتقص هذه الخطوات من حقوقك بموجب قوانين حماية المستهلك المعمول بها.`,
  ),
  privacy: page(
    "Privacy and your choices",
    "الخصوصية وخياراتك",
    `Arabian SouQ uses the details you submit to answer questions, prepare quotes and follow up on orders. Order records include a reference, option, quantity, indicative price, city and any date you request. Hosting and database providers process these records for the store.

Your browser keeps saved items, bag contents and privacy choices. Use Privacy choices in the footer to refuse optional tracking, allow store analytics or allow configured partners as well. Store analytics can record pages, campaign identifiers, clicks, device category, product choices and purchase events. Partner mode can share events with configured Meta or Google services. You can change your choice at any time.

For access, correction, deletion or an explanation of retention, use Contact with your reference. We may need to check identity and retain records required for transactions or legal obligations. Avoid entering sensitive details or another person’s private address in open notes.`,
    `يستخدم السوق العربي المعلومات التي ترسلها للرد وإعداد العروض ومتابعة الطلبات. يتضمن سجل الطلب المرجع والخيار والعدد والسعر الاسترشادي والمدينة والتاريخ المطلوب إن وجد. يعالج مزودو الاستضافة وقاعدة البيانات هذه السجلات لحساب المتجر.

يحفظ المتصفح المفضلة والحقيبة وخيارات الخصوصية. من أسفل الصفحة يمكنك رفض التتبع الاختياري أو قبول تحليلات المتجر وحدها أو السماح أيضاً بالشركاء المفعّلين. قد تسجل التحليلات الصفحات ومعرّفات الحملات والنقرات ونوع الجهاز وخيارات المنتجات وأحداث الشراء. قد تُشارك الأحداث مع خدمات ميتا أو غوغل عند تفعيلها وموافقتك عليها. يمكنك تغيير اختيارك في أي وقت.

لطلب الاطلاع أو التصحيح أو الحذف أو الاستفسار عن مدة الاحتفاظ بالبيانات تواصل معنا بالمرجع. قد نحتاج إلى التحقق من الهوية والاحتفاظ بسجلات لازمة للمعاملات أو للوفاء بالتزامات قانونية. تجنّب كتابة معلومات حساسة أو عنوان شخص آخر في الملاحظات.`,
  ),
  terms: page(
    "Online ordering and terms",
    "الطلب الإلكتروني والشروط",
    `You can submit an order online for review. Select the exact option, quantity and delivery city. Submission records your request. It does not reserve inventory, collect payment or confirm a sale.

Prices are in UAE dirhams. Design previews, supplier examples and component photographs show possible selections. Confirm the actual item, materials, size, quantity, batch where relevant and the complete contents of any set. A recorded count is subject to availability checks.

Before you agree to purchase, obtain the seller’s legal and contact details, final specifications, all charges including applicable taxes, delivery arrangements, payment instructions and return terms in writing. Review any proposed substitution separately. If anything differs, ask for a revised quote before accepting.

Use the contact page to raise an issue or withdraw a pending order. Do not send payment credentials by chat or through the form.`,
    `يمكنك إرسال طلب إلكتروني للمراجعة. اختر الخيار والعدد ومدينة التوصيل. يسجّل الإرسال طلبك دون حجز المخزون أو خصم مبلغ أو تأكيد البيع.

الأسعار بالدرهم الإماراتي. صور التصاميم وأمثلة المورّد وصور المكونات توضح اختيارات محتملة. تحقّق من القطعة الفعلية وخامتها ومقاسها وعددها ودفعتها عند الحاجة وجميع محتويات الطقم. تخضع الكمية المسجلة للتحقق من التوفر.

قبل الموافقة على الشراء اطلب كتابةً بيانات البائع القانونية وطرق التواصل والمواصفات النهائية والتكاليف بما فيها الضرائب المطبقة وترتيبات التوصيل والدفع وشروط الإرجاع. راجع أي بديل مقترح على حدة واطلب عرضاً معدّلاً عند وجود اختلاف.

استخدم صفحة التواصل للإبلاغ عن مشكلة أو سحب طلب معلّق. لا ترسل بيانات الدفع في المحادثة أو عبر النموذج.`,
  ),
};
