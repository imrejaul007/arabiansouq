import type { Localized } from "./catalog";

export const infoSlugs = [
  "about",
  "contact",
  "delivery",
  "returns",
  "privacy",
  "terms",
  "size-guide",
  "care",
  "faq",
  "corporate-gifting",
] as const;

export type InfoSlug = (typeof infoSlugs)[number];
export type InfoPage = {
  slug: InfoSlug;
  title: Localized;
  eyebrow: Localized;
  intro: Localized;
  sections: { heading: Localized; paragraphs: Localized[] }[];
  links: { href: string; label: Localized }[];
};

export const infoPages: InfoPage[] = [
  {
    slug: "about",
    title: {
      en: "A home for meaningful things.",
      ar: "وجهة لأشياء تحمل معنى.",
    },
    eyebrow: { en: "Our story", ar: "حكايتنا" },
    intro: {
      en: "Arabian SouQ brings fragrance, Arabian dress, jewellery and thoughtful gifts into one considered collection.",
      ar: "يجمع السوق العربي العطور والأزياء العربية والمجوهرات والهدايا المدروسة في مجموعة واحدة اختيرت بعناية.",
    },
    sections: [
      {
        heading: {
          en: "Three houses, a shared point of view",
          ar: "ثلاث علامات، ورؤية تجمعها",
        },
        paragraphs: [
          {
            en: "Al Mutalib is our house of Arabian fragrance. Al Rida brings the wardrobe into the story, with Arabian dress and accessories. 10 Stone adds the personal detail through jewellery. Each has its own identity; together, they offer more ways to choose something that feels like you.",
            ar: "المطالب علامتنا للعطور العربية. وتضيف الرضا إلى الحكاية الأزياء العربية والإكسسوارات، بينما تمنحها 10 ستون لمسة شخصية من خلال المجوهرات. لكل علامة هويتها، وتفتح معاً أبواباً أوسع لاختيار ما يشبهك.",
          },
          {
            en: "Arabian SouQ is also a place for those houses to meet. A fragrance and a piece of jewellery, a thoughtful accessory and a note: our gift concepts begin with the person receiving them. As our collection grows, there will be room for new brands with the same attention to clear information and considered presentation.",
            ar: "والسوق العربي مساحة تلتقي فيها هذه العلامات. عطر وقطعة مجوهرات، أو إكسسوار مختار ورسالة: تبدأ أفكار هدايانا بالشخص الذي سيتلقّاها. ومع نمو المجموعة، تتّسع المساحة لعلامات جديدة تشاركنا العناية بالمعلومة الواضحة والتقديم المدروس.",
          },
        ],
      },
      {
        heading: {
          en: "In Arabic and English, from the beginning",
          ar: "بالعربية والإنجليزية، منذ البداية",
        },
        paragraphs: [
          {
            en: "Browse our collection and journal in either language. We want the details that help you choose—fit, materials, product format and what a gift includes—to be easy to find and understand, whichever language you prefer.",
            ar: "تصفّح مجموعتنا ومجلّتنا باللغة التي تفضّلها. نريد للتفاصيل التي تساعدك على الاختيار، من المقاس والخامة إلى نوع المنتج ومحتويات الهدية، أن تكون سهلة الوصول والفهم في اللغتين.",
          },
        ],
      },
      {
        heading: { en: "The collection is taking shape", ar: "مجموعتنا تتشكّل" },
        paragraphs: [
          {
            en: "Products marked Collection preview are design concepts. Their names, prices, descriptions and images illustrate the planned collection and are not live offers. You can explore and save favourites, while paid ordering remains unavailable for these items. Approved product details and our operating policies will be published before sales open.",
            ar: "المنتجات الموسومة بمعاينة المجموعة هي تصوّرات تصميمية. توضّح أسماؤها وأسعارها وأوصافها وصورها المجموعة المقترحة، وليست عروض بيع فعلية. يمكنك الاستكشاف وحفظ المفضّلات، بينما يظل الطلب المدفوع غير متاح لهذه القطع. وسننشر تفاصيل المنتجات المعتمدة وسياسات التشغيل قبل بدء البيع.",
          },
        ],
      },
    ],
    links: [
      {
        href: "/brands",
        label: { en: "Meet our houses", ar: "تعرّف إلى علاماتنا" },
      },
      {
        href: "/journal",
        label: { en: "Explore the journal", ar: "تصفّح المجلّة" },
      },
    ],
  },
  {
    slug: "contact",
    title: { en: "A conversation starts here.", ar: "من هنا يبدأ الحديث." },
    eyebrow: { en: "Contact us", ar: "تواصل معنا" },
    intro: {
      en: "Have a gift in mind? Choose a guide or tell us who you are shopping for and what you would like to know.",
      ar: "هل تفكّر في هدية معيّنة؟ اختر دليلاً أو أخبرنا لمن تختار الهدية وما الذي تودّ معرفته.",
    },
    sections: [
      {
        heading: { en: "While you explore", ar: "أثناء الاستكشاف" },
        paragraphs: [
          {
            en: "For a question about fit, include the garment name. For oud, tell us whether the recipient prefers oil to wear or wood for their burner. A budget in AED can help us narrow the choices.",
            ar: "إذا كان سؤالك عن المقاس، فاذكر اسم قطعة الملابس. وإذا كنت تفكّر في العود، فأخبرنا إن كان صاحب الهدية يفضّل الدهن للتعطّر أو الخشب للتبخير. ويساعدنا ذكر الميزانية بالدرهم في ترشيح اختيار مناسب.",
          },
        ],
      },
      {
        heading: {
          en: "When contacting the store",
          ar: "عند التواصل مع المتجر",
        },
        paragraphs: [
          {
            en: "Include the product name or page link and the question you would like answered. For future order enquiries, a confirmed order reference will help us find the right information. Never send card details, account passwords or sign-in codes in an email.",
            ar: "اذكر اسم المنتج أو رابط صفحته والسؤال الذي تودّ الإجابة عنه. وفي استفسارات الطلبات مستقبلاً، يساعد رقم الطلب المؤكّد على الوصول إلى المعلومات المناسبة. لا ترسل بيانات البطاقة أو كلمة المرور أو رموز تسجيل الدخول عبر البريد الإلكتروني.",
          },
        ],
      },
    ],
    links: [
      {
        href: "/faq",
        label: { en: "Read common questions", ar: "اقرأ الأسئلة الشائعة" },
      },
      {
        href: "/corporate-gifting",
        label: { en: "Explore corporate gifting", ar: "اكتشف هدايا الشركات" },
      },
    ],
  },
  {
    slug: "delivery",
    title: {
      en: "Delivery, clearly explained.",
      ar: "التوصيل، بتفاصيل واضحة.",
    },
    eyebrow: { en: "Customer care", ar: "العناية بالعملاء" },
    intro: {
      en: "Delivery destinations, rates and dates will be confirmed before paid ordering opens. Preview products cannot currently be shipped.",
      ar: "ستُعتمد وجهات التوصيل ورسومه ومواعيده قبل إتاحة الطلب المدفوع. ولا يمكن شحن منتجات المعاينة حالياً.",
    },
    sections: [
      {
        heading: {
          en: "Your destination and your order",
          ar: "وجهتك ومحتويات طلبك",
        },
        paragraphs: [
          {
            en: "The final delivery options should match the actual destination, products and quantities in your order. A country or currency shown while browsing is not a confirmation that every item can be delivered there. We will publish supported destinations and show applicable options before payment.",
            ar: "يجب أن تتوافق خيارات التوصيل النهائية مع الوجهة الفعلية والمنتجات والكميات في طلبك. ظهور دولة أو عملة أثناء التصفّح لا يعني تأكيد إمكانية توصيل كل منتج إليها. سننشر الوجهات المدعومة ونعرض الخيارات المناسبة قبل الدفع.",
          },
        ],
      },
      {
        heading: { en: "Costs and timing", ar: "التكلفة والموعد" },
        paragraphs: [
          {
            en: "No delivery charge, free-shipping threshold or arrival window has been announced for this preview. Before ordering becomes available, the store will explain preparation time, available carrier services, delivery estimates and any destination charges that apply.",
            ar: "لم تُعلن لهذه المعاينة رسوم توصيل أو حدّ للشحن المجاني أو مدة وصول. وقبل إتاحة الطلب، سيوضّح المتجر مدة التجهيز وخدمات الشحن المتاحة وتقديرات التوصيل وأي رسوم مرتبطة بالوجهة.",
          },
          {
            en: "For a gift needed on a particular date, use the confirmed estimate for that order. A seasonal campaign or collection photograph does not guarantee an arrival date. Personalisation or a mixed gift may require its own preparation information.",
            ar: "إذا كانت الهدية مطلوبة في تاريخ محدّد، فاعتمد التقدير المؤكّد لذلك الطلب. لا تضمن حملة موسمية أو صورة لمجموعة تاريخ الوصول. وقد يحتاج تخصيص الهدية أو جمع قطعها إلى معلومات تجهيز خاصة.",
          },
        ],
      },
      {
        heading: { en: "After dispatch", ar: "بعد الشحن" },
        paragraphs: [
          {
            en: "Order confirmation and tracking will be part of the live service once it is connected and verified. There are no real orders or shipment records behind the preview catalogue.",
            ar: "سيصبح تأكيد الطلب وتتبّع الشحنة جزءاً من الخدمة الفعلية بعد ربطها والتحقّق منها. ولا توجد طلبات أو سجلات شحن حقيقية مرتبطة بكتالوج المعاينة.",
          },
        ],
      },
    ],
    links: [
      {
        href: "/contact",
        label: { en: "Contact information", ar: "معلومات التواصل" },
      },
    ],
  },
  {
    slug: "returns",
    title: { en: "Confidence in your choice.", ar: "ثقة في اختيارك." },
    eyebrow: { en: "Returns & exchanges", ar: "الإرجاع والاستبدال" },
    intro: {
      en: "Our commercial return and exchange policy is being prepared. No return period or refund promise is in effect for preview products, which are not for sale.",
      ar: "نعمل على إعداد سياسة الإرجاع والاستبدال التجارية. لا توجد مدة إرجاع أو تعهّد بردّ مبالغ لمنتجات المعاينة، فهي غير معروضة للبيع.",
    },
    sections: [
      {
        heading: {
          en: "Information before you buy",
          ar: "معلومات تسبق الشراء",
        },
        paragraphs: [
          {
            en: "Before live sales begin, the policy will identify the seller, the applicable process, the eligibility window and condition requirements. It will explain the handling of delivery charges, exchanges and refunds. The final policy must be available before a customer places an order.",
            ar: "قبل بدء البيع الفعلي، ستحدّد السياسة هوية البائع والإجراءات المعتمدة ومدة الأهلية وشروط حالة المنتج. وستوضّح التعامل مع رسوم التوصيل والاستبدال وردّ المبالغ. ويجب أن تتاح السياسة النهائية قبل تقديم أي طلب.",
          },
        ],
      },
      {
        heading: {
          en: "Different pieces need clear terms",
          ar: "لكل قطعة شروط واضحة",
        },
        paragraphs: [
          {
            en: "Fragrance, clothing, jewellery and personalised gifts may need different handling instructions. We will explain any item-specific conditions alongside the product and the published policy. Do not assume that a sample statement here defines an exception to your applicable rights.",
            ar: "قد تحتاج العطور والملابس والمجوهرات والهدايا المخصّصة إلى تعليمات تعامل مختلفة. سنوضّح أي شروط خاصة بالقطعة إلى جانب المنتج والسياسة المنشورة. ولا تفترض أن عبارة تجريبية هنا تضع استثناءً من حقوقك المطبّقة.",
          },
          {
            en: "For gift sets, the final policy will explain whether components are handled together or separately. Until those terms and the real components are approved, preview sets cannot be purchased.",
            ar: "بالنسبة لأطقم الهدايا، ستوضّح السياسة النهائية ما إذا كانت المكوّنات تُعالَج معاً أو كلٌّ على حدة. وإلى حين اعتماد هذه الشروط والمكوّنات الفعلية، لا يمكن شراء أطقم المعاينة.",
          },
        ],
      },
    ],
    links: [
      {
        href: "/size-guide",
        label: { en: "Choosing your fit", ar: "اختيار المقاس المناسب" },
      },
      { href: "/care", label: { en: "Product care", ar: "العناية بالمنتجات" } },
    ],
  },
  {
    slug: "privacy",
    title: { en: "Your privacy matters.", ar: "خصوصيتك تهمّنا." },
    eyebrow: { en: "Privacy information", ar: "معلومات الخصوصية" },
    intro: {
      en: "This notice explains the current preview experience. The final seller and privacy contact details will be published before the store opens for business.",
      ar: "يوضّح هذا الإشعار تجربة المعاينة الحالية. وستُنشر بيانات البائع النهائية وجهة التواصل بشأن الخصوصية قبل بدء النشاط التجاري للمتجر.",
    },
    sections: [
      {
        heading: {
          en: "Your bag and saved pieces",
          ar: "حقيبتك والقطع المحفوظة",
        },
        paragraphs: [
          {
            en: "The website uses your browser's local storage to remember shopping-bag items and saved product choices on this device. These preferences do not create a customer account. You can remove items through the site or clear the site's stored data in your browser settings.",
            ar: "يستخدم الموقع التخزين المحلي في متصفّحك لتذكّر محتويات حقيبة التسوّق والمنتجات المحفوظة على هذا الجهاز. لا تنشئ هذه التفضيلات حساب عميل. يمكنك إزالة القطع من الموقع أو مسح بياناته المحفوظة من إعدادات المتصفّح.",
          },
          {
            en: "Privacy choices in the footer let you reject optional tracking, allow store analytics, or also allow marketing. Store analytics uses a random browser-tab session ID, page paths, campaign labels, screen category, controls and shopping actions. Reports cover up to 90 days. Older events are cleared as new events arrive. We record WhatsApp taps without message contents. Orders are recorded separately for fulfilment and accounting.",
            ar: "من خيارات الخصوصية أسفل الصفحة يمكنك رفض التتبع الاختياري أو السماح بتحليلات المتجر أو إضافة التسويق. نستخدم معرّف جلسة عشوائياً ومسارات الصفحات والحملات وفئة الشاشة والنقرات ونشاط التسوّق. تغطي التقارير حتى ٩٠ يوماً وتُحذف الأحداث الأقدم مع وصول أحداث جديدة. نسجل نقرات واتساب دون الرسائل ونحتفظ بالطلبات بشكل منفصل.",
          },
          {
            en: "Allow all permits configured partners such as Meta, Google and tags managed through Google Tag Manager to receive activity, product and purchase details including a transaction identifier. Partners may use cookies and process device and network information for measurement and advertising. Change your choice any time to stop future sharing. Clear site data in your browser to remove saved preferences and cookies.",
            ar: "السماح بالكل يتيح للشركاء المفعّلين مثل ميتا وغوغل وأدوات إدارة العلامات استلام النشاط وتفاصيل المنتجات والشراء ومعرّف المعاملة. قد يستخدمون ملفات الارتباط وبيانات الجهاز والشبكة للقياس والإعلانات. يمكنك تغيير اختيارك لإيقاف المشاركة مستقبلاً ومسح بيانات الموقع من المتصفح.",
          },
          {
            en: "On a shared device, another person using the same browser may see these choices. Avoid adding personal or sensitive information to the preview. The saved collection is for your convenience and is not a confirmed order.",
            ar: "على جهاز مشترك، قد يرى شخص آخر يستخدم المتصفّح نفسه هذه الاختيارات. تجنّب إضافة معلومات شخصية أو حسّاسة إلى المعاينة. والمجموعة المحفوظة وسيلة لتسهيل التصفّح، وليست طلباً مؤكّداً.",
          },
        ],
      },
      {
        heading: {
          en: "Information used to serve the website",
          ar: "المعلومات اللازمة لتشغيل الموقع",
        },
        paragraphs: [
          {
            en: "Hosting and security services may process technical request information, such as IP addresses, page requests and browser details, to deliver and protect the website. The operating business must confirm its service providers, retention periods and privacy contact before the commercial launch.",
            ar: "قد تعالج خدمات الاستضافة والأمان معلومات تقنية عن الطلبات، مثل عناوين الإنترنت والصفحات المطلوبة وبيانات المتصفّح، لتقديم الموقع وحمايته. وعلى الجهة المشغّلة تأكيد مزوّدي الخدمات ومدد الاحتفاظ بالبيانات ووسيلة التواصل بشأن الخصوصية قبل الإطلاق التجاري.",
          },
        ],
      },
      {
        heading: {
          en: "Accounts, orders and contact",
          ar: "الحسابات والطلبات والتواصل",
        },
        paragraphs: [
          {
            en: "Preview items cannot be paid for. When ordering is enabled, the checkout will explain the information required for the order and the available payment method. Keep any private order-access link confidential. We do not ask you to enter card details into a preview form. If you email a published support address, the information you choose to include is sent through your email provider.",
            ar: "لا يمكن الدفع مقابل قطع المعاينة. وعند تفعيل الطلب، ستوضّح صفحة إتمام الطلب البيانات المطلوبة وطريقة الدفع المتاحة. احتفظ بأي رابط خاص للوصول إلى طلبك بسرّية. لا نطلب إدخال بيانات البطاقة في نموذج معاينة. وإذا راسلت عنوان دعم منشوراً، تُرسل المعلومات التي تختار تضمينها عبر مزوّد بريدك الإلكتروني.",
          },
          {
            en: "A complete launch notice must explain the operating entity, purposes of processing, service providers, applicable choices and how to make a privacy request. Those business details have not yet been supplied for this preview.",
            ar: "يجب أن يوضّح إشعار الإطلاق الكامل الجهة المشغّلة وأغراض معالجة البيانات ومزوّدي الخدمات والخيارات المتاحة وطريقة تقديم طلب متعلّق بالخصوصية. ولم تُقدَّم هذه البيانات التجارية بعد لهذه المعاينة.",
          },
        ],
      },
    ],
    links: [
      {
        href: "/contact",
        label: { en: "Contact information", ar: "معلومات التواصل" },
      },
    ],
  },
  {
    slug: "terms",
    title: { en: "A clear starting point.", ar: "بداية واضحة." },
    eyebrow: { en: "Preview terms", ar: "شروط المعاينة" },
    intro: {
      en: "Arabian SouQ is presenting a collection preview. These notes describe that preview; they are not completed commercial sale terms.",
      ar: "يقدّم السوق العربي معاينة لمجموعة مقترحة. تصف هذه الملاحظات المعاينة، وليست شروط بيع تجارية مكتملة.",
    },
    sections: [
      {
        heading: {
          en: "What the preview means",
          ar: "ما الذي تعنيه المعاينة؟",
        },
        paragraphs: [
          {
            en: "Products labelled Collection preview use illustrative names, AED prices, specifications and images. They are not live offers or a representation of available inventory. Saving a piece or adding a preview item to a bag does not place an order, reserve stock or create a payment obligation.",
            ar: "تستخدم المنتجات الموسومة بمعاينة المجموعة أسماء وأسعاراً بالدرهم ومواصفات وصوراً توضيحية. ليست عروضاً فعلية أو بياناً لمخزون متاح. ولا يؤدّي حفظ قطعة أو إضافتها إلى حقيبة المعاينة إلى تقديم طلب أو حجز مخزون أو إنشاء التزام بالدفع.",
          },
        ],
      },
      {
        heading: {
          en: "Before commercial ordering opens",
          ar: "قبل إتاحة الطلب التجاري",
        },
        paragraphs: [
          {
            en: "The store must publish its verified legal seller, contact details, approved catalogue, pricing and tax information, supported delivery services, payment process and return terms. Final checkout information must reflect the actual items and destination. These details are not established by the preview.",
            ar: "يجب أن ينشر المتجر هوية البائع القانونية المعتمدة وبيانات التواصل والكتالوج الموافق عليه ومعلومات الأسعار والضرائب وخدمات التوصيل المدعومة وطريقة الدفع وشروط الإرجاع. ويجب أن تعكس معلومات الدفع النهائية القطع والوجهة الفعليتين. لا تثبت المعاينة هذه التفاصيل.",
          },
        ],
      },
      {
        heading: { en: "Collection content", ar: "محتوى المجموعة" },
        paragraphs: [
          {
            en: "The journal offers general shopping guidance. Collection imagery expresses a visual direction and should not be read as proof of a product's materials, provenance, composition or performance. Approved descriptions and actual product photographs must accompany the live collection.",
            ar: "تقدّم المجلّة إرشادات عامة للاختيار. وتعبّر صور المجموعة عن توجّه بصري، ولا ينبغي اعتبارها إثباتاً لخامات المنتج أو منشئه أو تركيبته أو أدائه. ويجب أن ترافق الأوصاف المعتمدة وصور المنتجات الفعلية المجموعة عند إطلاقها.",
          },
        ],
      },
    ],
    links: [
      {
        href: "/privacy",
        label: { en: "Privacy information", ar: "معلومات الخصوصية" },
      },
      {
        href: "/returns",
        label: { en: "Returns information", ar: "معلومات الإرجاع" },
      },
    ],
  },
  {
    slug: "size-guide",
    title: { en: "Find a fit that feels like you.", ar: "مقاس يريحك ويشبهك." },
    eyebrow: { en: "The size guide", ar: "دليل المقاسات" },
    intro: {
      en: "Start with the measurements of the actual garment. Preview size options are demonstrations and are not an approved size chart.",
      ar: "ابدئي بقياسات القطعة الفعلية. خيارات المقاسات في المعاينة توضيحية، وليست جدول قياسات معتمداً.",
    },
    sections: [
      {
        heading: {
          en: "Compare like with like",
          ar: "قارني قياسات من النوع نفسه",
        },
        paragraphs: [
          {
            en: "Check whether a chart describes body measurements or the finished garment. Measure using the method the brand supplies. A piece you already enjoy wearing can be a useful comparison when its dimensions are measured in the same way.",
            ar: "تحقّقي ممّا إذا كان الجدول يصف قياسات الجسم أم القطعة النهائية. اتّبعي طريقة القياس التي توضحها العلامة. ويمكن الاستعانة بقطعة تحبّين ارتداءها للمقارنة، عندما تُقاس أبعادها بالطريقة نفسها.",
          },
          {
            en: "Overall length, sleeve length and room through the body each influence the way a garment feels. Consider the layers and shoes you expect to wear with it. A letter size alone does not provide all of this information.",
            ar: "يؤثّر الطول الكلّي وطول الكمّ والمساحة حول الجسم في الراحة عند ارتداء القطعة. فكّري في الطبقات والحذاء اللذين سترتدينهما معها. ولا يوفّر رمز المقاس وحده كل هذه المعلومات.",
          },
        ],
      },
      {
        heading: {
          en: "What will be available at launch",
          ar: "ما الذي سيتوافر عند الإطلاق؟",
        },
        paragraphs: [
          {
            en: "Each released Al Rida garment should include its approved measurement chart, fit description, fabric information and care instructions. Any model measurements used for reference must relate to the actual photographed product. We have not invented centimetre measurements for the preview pieces.",
            ar: "ينبغي أن تتضمّن كل قطعة تُطلقها الرضا جدول قياساتها المعتمد ووصف القصّة ومعلومات القماش وتعليمات العناية. ويجب أن ترتبط أي قياسات للعارضة بالمنتج المصوَّر فعلياً. لم نضع قياسات افتراضية بالسنتيمتر لقطع المعاينة.",
          },
        ],
      },
      {
        heading: {
          en: "Jewellery fit matters too",
          ar: "مقاس المجوهرات مهم أيضاً",
        },
        paragraphs: [
          {
            en: "For jewellery, review the actual length, dimensions and fastening details. A photograph can help explain style but does not establish fit. If a required measurement is missing, ask for it before ordering once support is available.",
            ar: "للمجوهرات، راجعي الطول والأبعاد وتفاصيل الإغلاق الفعلية. تساعد الصورة على فهم الأسلوب، لكنها لا تحدّد ملاءمة المقاس. وإذا غاب قياس تحتاجين إليه، فاسألي عنه قبل الطلب عندما تتاح خدمة الدعم.",
          },
        ],
      },
    ],
    links: [
      {
        href: "/journal/choosing-abaya-gift-size",
        label: { en: "Read the fit guide", ar: "اقرئي دليل اختيار المقاس" },
      },
      {
        href: "/collections/fashion",
        label: { en: "Explore Arabian dress", ar: "اكتشفي الأزياء العربية" },
      },
    ],
  },
  {
    slug: "care",
    title: { en: "Care for your favourites.", ar: "عناية بما تحبّ." },
    eyebrow: { en: "Product care", ar: "العناية بالمنتجات" },
    intro: {
      en: "The right care starts with the instructions for the actual item. This guide helps you find the information to look for.",
      ar: "تبدأ العناية الصحيحة بتعليمات القطعة الفعلية. يساعدك هذا الدليل على معرفة المعلومات التي ينبغي البحث عنها.",
    },
    sections: [
      {
        heading: { en: "Fragrance and oud", ar: "العطور والعود" },
        paragraphs: [
          {
            en: "Follow the product's stated application, storage and safety instructions. Check that any equipment or accessory is suitable for the specific item. A styled photograph is not a usage instruction, and a product name does not confirm its formula or recommended method of use.",
            ar: "اتّبع تعليمات الاستخدام والحفظ والسلامة المبيّنة للمنتج. وتحقّق من ملاءمة أي أداة أو ملحق للقطعة المحدّدة. الصورة التنسيقية ليست تعليمات استخدام، واسم المنتج لا يؤكّد تركيبته أو طريقة استعماله الموصى بها.",
          },
        ],
      },
      {
        heading: { en: "Clothing and accessories", ar: "الملابس والإكسسوارات" },
        paragraphs: [
          {
            en: "Use the care label supplied with the garment. Fabric appearance alone does not establish composition or a suitable washing method. If the piece has details or trims, check whether they require additional instructions before cleaning it.",
            ar: "اعتمد بطاقة العناية المرفقة بالقطعة. لا يحدّد مظهر القماش وحده تركيبه أو طريقة الغسل المناسبة. وإذا تضمّنت القطعة تفاصيل أو إضافات، فتحقّق ممّا إذا كانت تحتاج إلى تعليمات خاصة قبل تنظيفها.",
          },
        ],
      },
      {
        heading: { en: "Jewellery", ar: "المجوهرات" },
        paragraphs: [
          {
            en: "Keep the material and care information supplied with the piece. Do not assume that a cleaner or storage method suitable for one metal, finish or stone is appropriate for another. Ask for product-specific guidance when the composition is unclear.",
            ar: "احتفظ بمعلومات الخامة والعناية المرفقة بالقطعة. لا تفترض أن منظّفاً أو طريقة حفظ تناسب معدناً أو تشطيباً أو حجراً ستناسب غيره. اطلب إرشادات خاصة بالمنتج عندما يكون التركيب غير واضح.",
          },
        ],
      },
      {
        heading: { en: "Preview collection", ar: "مجموعة المعاينة" },
        paragraphs: [
          {
            en: "The concepts currently shown are awaiting final product specifications. Their care instructions will be published with the approved real products before they can be purchased.",
            ar: "تنتظر التصوّرات المعروضة حالياً اعتماد المواصفات النهائية. وستُنشر تعليمات العناية مع المنتجات الفعلية المعتمدة قبل إتاحة شرائها.",
          },
        ],
      },
    ],
    links: [
      {
        href: "/contact",
        label: { en: "Contact information", ar: "معلومات التواصل" },
      },
    ],
  },
  {
    slug: "faq",
    title: { en: "A few things you may wonder.", ar: "أسئلة قد تخطر ببالك." },
    eyebrow: { en: "Common questions", ar: "الأسئلة الشائعة" },
    intro: {
      en: "Clear answers about Arabian SouQ and the collection preview.",
      ar: "إجابات واضحة عن السوق العربي ومعاينة المجموعة.",
    },
    sections: [
      {
        heading: {
          en: "Can I order the preview products?",
          ar: "هل يمكنني طلب منتجات المعاينة؟",
        },
        paragraphs: [
          {
            en: "Not yet. Items labelled Collection preview are illustrative concepts, and their paid checkout is disabled. You can browse, save favourites and explore how the collection fits together without placing an order.",
            ar: "ليس بعد. القطع الموسومة بمعاينة المجموعة تصوّرات توضيحية، والدفع لها غير مفعّل. يمكنك التصفّح وحفظ المفضّلات واستكشاف تكامل المجموعة من دون تقديم طلب.",
          },
        ],
      },
      {
        heading: {
          en: "Are the prices and images final?",
          ar: "هل الأسعار والصور نهائية؟",
        },
        paragraphs: [
          {
            en: "Preview prices are illustrative and displayed in AED. Collection images communicate a visual direction, not verified photography of each named SKU. The approved catalogue will include actual product information, photographs and confirmed selling prices.",
            ar: "أسعار المعاينة توضيحية وتُعرض بالدرهم الإماراتي. تعبّر صور المجموعة عن توجّه بصري، وليست صوراً موثّقة لكل منتج مسمّى. وسيتضمّن الكتالوج المعتمد معلومات المنتجات الفعلية وصورها وأسعار بيعها المؤكّدة.",
          },
        ],
      },
      {
        heading: {
          en: "Which brands are part of Arabian SouQ?",
          ar: "ما العلامات الموجودة في السوق العربي؟",
        },
        paragraphs: [
          {
            en: "The founding collection brings together Al Mutalib for Arabian fragrance, Al Rida for Arabian dress and 10 Stone for jewellery. Arabian SouQ gift concepts combine pieces from these houses. Further brands can join as the collection grows.",
            ar: "تجمع المجموعة الأولى المطالب للعطور العربية والرضا للأزياء العربية و10 ستون للمجوهرات. وتنسّق أفكار هدايا السوق العربي قطعاً من هذه العلامات. ويمكن أن تنضم علامات أخرى مع نمو المجموعة.",
          },
        ],
      },
      {
        heading: {
          en: "Can I switch between Arabic and English?",
          ar: "هل يمكنني التبديل بين العربية والإنجليزية؟",
        },
        paragraphs: [
          {
            en: "Yes. Use the language switch in the header or menu. Our collection pages, journal and help information are available in both languages, and your saved bag remains on this browser.",
            ar: "نعم. استخدم خيار اللغة في رأس الصفحة أو القائمة. تتوافر صفحات المجموعة والمجلّة ومعلومات المساعدة باللغتين، وتبقى حقيبتك المحفوظة في هذا المتصفّح.",
          },
        ],
      },
      {
        heading: {
          en: "Where will you deliver?",
          ar: "إلى أين سيكون التوصيل؟",
        },
        paragraphs: [
          {
            en: "Supported destinations, charges and delivery estimates will be confirmed before ordering opens. The UAE/AED browsing context is not a promise of a live shipping service or availability in another country.",
            ar: "ستُعتمد الوجهات المدعومة والرسوم وتقديرات التوصيل قبل إتاحة الطلب. ولا يُعدّ سياق التصفّح بالإمارات والدرهم وعداً بخدمة شحن فعلية أو توافر في دولة أخرى.",
          },
        ],
      },
      {
        heading: {
          en: "Do I need an account to explore?",
          ar: "هل أحتاج إلى حساب للاستكشاف؟",
        },
        paragraphs: [
          {
            en: "No account is needed to browse or save pieces on this device. Guest orders are accessed with the private order details provided after checkout. A saved preview bag is not an account or an order, and saved pieces remain in this browser.",
            ar: "لا تحتاج إلى حساب للتصفّح أو حفظ القطع على هذا الجهاز. يمكن الوصول إلى طلبات الضيوف باستخدام بيانات الطلب الخاصة التي تظهر بعد إتمامه. وحقيبة المعاينة المحفوظة ليست حساباً أو طلباً، وتبقى القطع المحفوظة في هذا المتصفّح.",
          },
        ],
      },
    ],
    links: [
      {
        href: "/shop",
        label: { en: "Explore the collection", ar: "استكشف المجموعة" },
      },
      {
        href: "/contact",
        label: { en: "Contact information", ar: "معلومات التواصل" },
      },
    ],
  },
  {
    slug: "corporate-gifting",
    title: {
      en: "A thoughtful gesture, multiplied.",
      ar: "لفتة عناية، تتّسع للجميع.",
    },
    eyebrow: { en: "Corporate gifting", ar: "هدايا الشركات" },
    intro: {
      en: "Explore the idea of gifts drawn from our fragrance, fashion and jewellery houses, for the people who matter to your organisation.",
      ar: "استكشف فكرة هدايا تجمع مختارات من علاماتنا للعطور والأزياء والمجوهرات، للأشخاص الذين تقدّرهم مؤسستك.",
    },
    sections: [
      {
        heading: { en: "Begin with the purpose", ar: "ابدأ بالغاية من الهدية" },
        paragraphs: [
          {
            en: "A thank-you to a client, a welcome for a colleague or a seasonal gesture each calls for a different selection. Think about the recipient, the total budget and whether a single gift concept or a choice of options would work best.",
            ar: "يحتاج شكر عميل أو الترحيب بزميل أو الإهداء في مناسبة موسمية إلى اختيارات مختلفة. فكّر في المهدى إليه والميزانية الإجمالية وما إذا كان الأنسب تصميماً موحّداً للهدية أو مجموعة خيارات.",
          },
        ],
      },
      {
        heading: {
          en: "A clear brief makes a better gift",
          ar: "تفاصيل واضحة لهدية أفضل",
        },
        paragraphs: [
          {
            en: "A useful brief includes the occasion, number of recipients, preferred product categories, budget per gift, destination and requested arrival date. Any personalisation, branding or separate delivery addresses should be discussed explicitly.",
            ar: "تشمل التفاصيل المفيدة المناسبة وعدد المستفيدين وفئات المنتجات المفضّلة وميزانية كل هدية والوجهة وتاريخ الوصول المطلوب. وينبغي مناقشة أي تخصيص أو إضافة للهوية التجارية أو عناوين تسليم منفصلة بوضوح.",
          },
          {
            en: "Clothing and jewellery can involve individual sizing or preferences. A proposal should make those choices clear and list every included component, presentation item and applicable condition before it is approved.",
            ar: "قد تتطلّب الملابس والمجوهرات مقاسات أو تفضيلات فردية. ويجب أن يوضّح العرض هذه الخيارات ويسرد كل مكوّن وتفاصيل التغليف والشروط ذات الصلة قبل اعتماده.",
          },
        ],
      },
      {
        heading: {
          en: "Agree the proposal before ordering",
          ar: "راجع العرض قبل تأكيد الطلب",
        },
        paragraphs: [
          {
            en: "Ask which items can be supplied in the required quantity. Review the price, any packaging or personalisation, the destination and the agreed delivery date before confirming a separate order.",
            ar: "اسأل عن القطع التي يمكن توفيرها بالعدد المطلوب. راجع السعر والتغليف أو التخصيص والوجهة وموعد التوصيل المتفق عليه قبل تأكيد طلب منفصل.",
          },
        ],
      },
    ],
    links: [
      {
        href: "/collections/gifts",
        label: { en: "Explore gift concepts", ar: "استكشف أفكار الهدايا" },
      },
      {
        href: "/contact",
        label: { en: "Contact information", ar: "معلومات التواصل" },
      },
    ],
  },
];

export function isInfoSlug(value: string): value is InfoSlug {
  return infoSlugs.some((slug) => slug === value);
}

export function getInfoPage(slug: string): InfoPage | undefined {
  return infoPages.find((page) => page.slug === slug);
}
