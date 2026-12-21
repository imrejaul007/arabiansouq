import type { CategoryId, Locale, Localized } from "./catalog";

export type Guide = {
  slug: string;
  category: CategoryId;
  title: Localized;
  excerpt: Localized;
  image: string;
  readingMinutes: number;
  sections: GuideSection[];
  /** Product slugs, resolved through getProduct(). */
  relatedProducts: string[];
  sample: boolean;
  relatedGuides?: string[];
  relatedLinks?: { href: string; label: Localized }[];
  sources?: { title: Localized; url: string; supports: Localized }[];
  status?: "draft" | "published";
  publishedAt?: string;
  updatedAt?: string;
  seoTitle?: Localized;
  seoDescription?: Localized;
};

export type GuideSection = {
  heading: Localized;
  paragraphs: Localized[];
  bullets?: Localized[];
  table?: { columns: Localized[]; rows: Localized[][] };
};

export const guides: Guide[] = [
  {
    slug: "the-art-of-giving-well",
    category: "gifts",
    title: { en: "The art of giving well", ar: "فنّ الهدية التي تشبه صاحبها" },
    excerpt: {
      en: "A thoughtful gift begins with a person. The occasion comes after.",
      ar: "تبدأ الهدية المدروسة بشخص تفكّر فيه، ثم تأتي المناسبة.",
    },
    image: "/images/gifting.webp",
    readingMinutes: 3,
    sections: [
      {
        heading: { en: "Begin with what you know", ar: "ابدأ بما تعرفه عنه" },
        paragraphs: [
          {
            en: "Think about the details the recipient already enjoys: the scent they return to, the colours they wear, or the small objects they keep close. A gift need not introduce something entirely new. Sometimes the most thoughtful choice is a familiar pleasure, presented with a little more care.",
            ar: "فكّر في التفاصيل التي يحبّها الشخص بالفعل: العطر الذي يعود إليه، أو الألوان التي يرتديها، أو الأشياء الصغيرة التي يحرص على اقتنائها. لا تحتاج الهدية إلى أن تقدّم شيئاً جديداً تماماً؛ فقد يكون الاختيار الأجمل متعة مألوفة، تُقدَّم بعناية إضافية.",
          },
          {
            en: "If you do not know a clothing size or a jewellery preference, avoid turning a guess into the centre of the gift. Choose a format with fewer personal fitting decisions, or ask a discreet question before committing.",
            ar: "إذا كنت لا تعرف مقاس الملابس أو الذوق في المجوهرات، فلا تجعل التخمين أساس الهدية. اختر ما يحتاج إلى قرارات شخصية أقل بشأن المقاس، أو اسأل سؤالاً بسيطاً قبل أن تحسم اختيارك.",
          },
        ],
      },
      {
        heading: {
          en: "Give the selection a thread",
          ar: "امنح المجموعة فكرة تجمعها",
        },
        paragraphs: [
          {
            en: "A set feels considered when its pieces share an intention. Fragrance and an accessory might suggest an evening out; a home fragrance selection might thank a host. Choose the relationship between the pieces before increasing their number.",
            ar: "تبدو المجموعة مدروسة حين تجمع قطعها فكرة واحدة. قد يوحي عطر مع إكسسوار بأمسية جميلة، وقد تعبّر مختارات لتعطير البيت عن شكرٍ للمضيف. اختر العلاقة بين القطع قبل أن تزيد عددها.",
          },
          {
            en: "Check the exact contents of any set. Collection photographs can create a mood, but the item list should tell you what is included, which options need choosing and whether presentation is part of the order.",
            ar: "راجع المحتويات الدقيقة لأي طقم. قد تعبّر صور المجموعة عن إحساس جميل، لكن قائمة القطع هي التي يجب أن توضّح ما يشمله الطلب، والخيارات التي تحتاج إلى تحديدها، وما إذا كان التغليف جزءاً منه.",
          },
        ],
      },
      {
        heading: {
          en: "Leave room for the personal",
          ar: "اترك مساحة للمسة الشخصية",
        },
        paragraphs: [
          {
            en: "A short note can explain the thought behind a gift better than an elaborate presentation. Mention a shared memory or a simple wish. Before ordering, also check the delivery window and the return terms for the exact items you have selected.",
            ar: "قد تشرح رسالة قصيرة معنى الهدية أكثر من تغليف متكلّف. اذكر ذكرى مشتركة أو أمنية بسيطة. وقبل الطلب، راجع أيضاً موعد التوصيل وشروط إرجاع القطع التي اخترتها تحديداً.",
          },
        ],
      },
    ],
    relatedProducts: [
      "the-evening-gift",
      "the-gathering-gift",
      "the-celebration-gift",
    ],
    sample: true,
  },
  {
    slug: "a-fragrance-for-the-moment",
    category: "fragrance",
    title: { en: "A fragrance for the moment", ar: "عطر يليق باللحظة" },
    excerpt: {
      en: "Start with how you want a fragrance to fit into your day.",
      ar: "ابدأ بالطريقة التي تريد للعطر أن يرافق بها يومك.",
    },
    image: "/images/fragrance.webp",
    readingMinutes: 3,
    sections: [
      {
        heading: {
          en: "Choose the place it will have",
          ar: "حدّد مكانه في يومك",
        },
        paragraphs: [
          {
            en: "Instead of beginning with a long list of notes, imagine the moment in which you will reach for a fragrance. Is it part of a quiet morning routine, something you keep for gatherings, or a bottle you want to take with you? The answer helps make the choice personal.",
            ar: "بدلاً من البدء بقائمة طويلة من النوتات، تخيّل اللحظة التي ستمدّ فيها يدك إلى العطر. هل هو جزء من صباح هادئ، أم اختيار تحتفظ به للّقاءات، أم قارورة تريد حملها معك؟ تساعدك الإجابة على اختيار أقرب إليك.",
          },
          {
            en: "Words such as warm, bright or intimate can describe a creative mood. They do not replace a verified ingredient list or a real opportunity to experience the scent. Keep those different kinds of information separate as you browse.",
            ar: "قد تصف كلمات مثل دافئ أو مشرق أو قريب توجّهاً إبداعياً. لكنها لا تغني عن قائمة مكوّنات معتمدة أو فرصة فعلية لتجربة الرائحة. ميّز بين هذه الأنواع المختلفة من المعلومات أثناء التصفّح.",
          },
        ],
      },
      {
        heading: { en: "Read beyond the name", ar: "اقرأ ما وراء الاسم" },
        paragraphs: [
          {
            en: "Check the stated product format, volume and application instructions. Do not assume that a collection name tells you a fragrance's concentration, origin or formula. Those details should be supplied explicitly for the actual product.",
            ar: "راجع نوع المنتج وحجمه وتعليمات استخدامه المعلنة. لا تفترض أن اسم المجموعة يحدّد تركيز العطر أو منشأه أو تركيبته؛ فهذه التفاصيل يجب أن تُذكر بوضوح للمنتج الفعلي.",
          },
          {
            en: "If a scent is new to you, a verified sample option can make the decision easier when one is offered. Compare the complete cost and what the sample includes before choosing it; a small bottle and a sampling service are not necessarily the same offering.",
            ar: "إذا كان العطر جديداً عليك، فقد يساعدك خيار عيّنة موضّح التفاصيل، عندما يكون متاحاً. قارن التكلفة الكاملة وما تشمله العيّنة قبل اختيارها؛ فالقارورة الصغيرة وخدمة تجربة العطر ليسا بالضرورة العرض نفسه.",
          },
        ],
      },
      {
        heading: { en: "Let the choice remain yours", ar: "دع الاختيار يشبهك" },
        paragraphs: [
          {
            en: "A recommendation is a starting point. Your own preference matters more than an occasion label. Choose something you enjoy returning to, and follow the product's supplied directions for use and storage.",
            ar: "التوصية نقطة بداية، لكن ذوقك يظل أهم من تصنيف المناسبة. اختر ما تحب العودة إليه، واتبع التعليمات المرفقة بالمنتج للاستخدام والحفظ.",
          },
        ],
      },
    ],
    relatedProducts: ["sahar-attar", "majlis-mukhallat", "ghasaq-perfume"],
    sample: true,
  },
  {
    slug: "finding-your-abaya-fit",
    category: "fashion",
    title: { en: "Finding your own fit", ar: "المقاس الذي يريحك ويشبهك" },
    excerpt: {
      en: "A considered silhouette begins with measurements and the way you like to move.",
      ar: "تبدأ القصّة المناسبة بقياسات واضحة وبالطريقة التي تحبّين أن تتحرّكي بها.",
    },
    image: "/images/fashion.webp",
    readingMinutes: 3,
    sections: [
      {
        heading: {
          en: "Begin with a piece you enjoy",
          ar: "ابدئي بقطعة تحبّين ارتداءها",
        },
        paragraphs: [
          {
            en: "A garment you already feel comfortable in can be a useful reference. Notice its overall length, sleeve length and room through the body. Compare the measurements with the new garment's own size chart, following the measurement method the brand provides.",
            ar: "يمكن أن تكون قطعة تشعرين بالراحة عند ارتدائها مرجعاً مفيداً. لاحظي طولها الكلّي وطول الكمّ والمساحة حول الجسم. قارني القياسات بجدول القطعة الجديدة نفسها، مع اتّباع طريقة القياس التي توضّحها العلامة.",
          },
          {
            en: "A letter size on its own cannot describe a whole silhouette. Look for garment measurements and clarify whether the chart shows body measurements or the finished piece. If a measurement is missing, ask before choosing.",
            ar: "لا يكفي رمز المقاس وحده لوصف القصّة كاملة. ابحثي عن قياسات القطعة، وتحقّقي ممّا إذا كان الجدول يعرض قياسات الجسم أم القطعة بعد التصنيع. وإذا غاب قياس مهم، فاسألي عنه قبل الاختيار.",
          },
        ],
      },
      {
        heading: {
          en: "Think about how you will wear it",
          ar: "فكّري في طريقة ارتدائها",
        },
        paragraphs: [
          {
            en: "Consider the layers you expect to wear underneath and the shoes you usually choose. A look intended for daily movement may call for a different length or amount of ease than one selected for a particular occasion. The right choice depends on your preference.",
            ar: "فكّري في الطبقات التي سترتدينها تحت القطعة وفي الحذاء الذي تختارينه عادةً. قد تحتاج الإطلالة اليومية إلى طول أو مساحة راحة يختلفان عن قطعة لمناسبة محدّدة. ويعتمد الاختيار المناسب على ما يريحك أنتِ.",
          },
          {
            en: "Review the actual fabric description, fastening and care label when available. Collection images are useful for styling direction, but they should be supported by photographs and specifications for the garment you are purchasing.",
            ar: "راجعي وصف القماش الفعلي وطريقة الإغلاق وبطاقة العناية عندما تكون متاحة. تفيد صور المجموعة في استلهام الإطلالة، لكن ينبغي أن ترافقها صور ومواصفات للقطعة التي ستشترينها بالفعل.",
          },
        ],
      },
      {
        heading: {
          en: "Complete the look with intention",
          ar: "أكملي الإطلالة بعناية",
        },
        paragraphs: [
          {
            en: "An accessory can echo a colour or shape without matching every detail. Keep the pieces that make you feel at ease, and check exchange terms before ordering a new size or fit for the first time.",
            ar: "يمكن للإكسسوار أن ينسجم مع لون أو خطّ في الإطلالة من دون أن يطابق كل تفاصيلها. اختاري ما تشعرين معه بالراحة، وراجعي شروط الاستبدال قبل طلب مقاس أو قصّة جديدة للمرة الأولى.",
          },
        ],
      },
    ],
    relatedProducts: [
      "noor-abaya",
      "safa-abaya",
      "layali-jalabiya",
      "rawan-shayla",
    ],
    sample: true,
  },
  {
    slug: "jewellery-with-a-personal-point-of-view",
    category: "jewellery",
    title: { en: "A personal point of view", ar: "مجوهرات تعبّر عن ذوقك" },
    excerpt: {
      en: "Choose the detail you will enjoy wearing, then look closely at the piece itself.",
      ar: "اختاري التفصيل الذي تحبّين ارتداءه، ثم تأمّلي مواصفات القطعة نفسها.",
    },
    image: "/images/jewellery.webp",
    readingMinutes: 3,
    sections: [
      {
        heading: {
          en: "Find the detail that feels familiar",
          ar: "ابحثي عن التفصيل الذي تألفينه",
        },
        paragraphs: [
          {
            en: "Notice the jewellery you reach for most often. You may prefer a small pendant, the movement of earrings or the quiet presence of a bracelet. Begin there before choosing a piece for a new occasion; your existing favourites can tell you more than a trend.",
            ar: "لاحظي المجوهرات التي تختارينها كثيراً. ربما تفضّلين قلادة صغيرة، أو حركة الأقراط، أو حضور سوار هادئ. ابدئي من هنا قبل اختيار قطعة لمناسبة جديدة؛ فما تحبّينه بالفعل قد يخبرك أكثر من أي صيحة.",
          },
          {
            en: "Think about the neckline, sleeve or other pieces it will sit beside. A balanced look does not require everything to match. It simply needs the details to feel intentional to the person wearing them.",
            ar: "فكّري في ياقة الثوب أو الكمّ أو القطع الأخرى التي ستجاورها. لا تتطلّب الإطلالة المتوازنة تطابق كل شيء؛ يكفي أن تشعري بأن التفاصيل اختيرت بقصد وتعبّر عنك.",
          },
        ],
      },
      {
        heading: {
          en: "Check the actual specifications",
          ar: "تحقّقي من المواصفات الفعلية",
        },
        paragraphs: [
          {
            en: "A photograph cannot establish a metal's composition or a stone's identity. Look for explicit information about material, any plating or finish, dimensions, weight and fastening. A colour description should not be treated as a claim about the underlying metal.",
            ar: "لا تثبت الصورة تركيب المعدن أو هوية الحجر. ابحثي عن معلومات صريحة عن الخامة وأي طلاء أو تشطيب والأبعاد والوزن وطريقة الإغلاق. ولا تتعاملي مع وصف اللون على أنه تحديد لنوع المعدن الأساسي.",
          },
          {
            en: "For a gift, make sure the fit can be chosen confidently. Ask about chain length, bracelet sizing or any other measurement that matters to the recipient. Review the exact item's return terms before making the decision.",
            ar: "عند الإهداء، تأكّدي من إمكانية اختيار المقاس بثقة. اسألي عن طول السلسلة أو مقاس السوار أو أي قياس يهمّ من ستتلقّى الهدية. وراجعي شروط إرجاع القطعة المحدّدة قبل حسم القرار.",
          },
        ],
      },
      {
        heading: {
          en: "Keep care specific",
          ar: "اجعلي العناية مناسبة للقطعة",
        },
        paragraphs: [
          {
            en: "Follow the care guidance supplied for the actual piece. Avoid assuming that a cleaning method suitable for one material will suit another. Keep the product information with your jewellery so its details remain easy to find.",
            ar: "اتّبعي إرشادات العناية المرفقة بالقطعة الفعلية. لا تفترضي أن طريقة تنظيف تناسب خامة ما ستناسب خامة أخرى. احتفظي بمعلومات المنتج مع مجوهراتك لتبقى تفاصيلها في متناولك.",
          },
        ],
      },
    ],
    relatedProducts: ["qamar-pendant", "noor-bracelet", "hala-earrings"],
    sample: true,
  },
  {
    slug: "the-pleasure-of-welcoming",
    category: "oud",
    title: { en: "The pleasure of welcoming", ar: "بهجة الاستقبال" },
    excerpt: {
      en: "Make space for company with a few details chosen thoughtfully.",
      ar: "هيّئ مساحة للّقاء، بتفاصيل قليلة تختارها بعناية.",
    },
    image: "/images/architecture.webp",
    readingMinutes: 3,
    sections: [
      {
        heading: {
          en: "Let the gathering lead",
          ar: "دع اللقاء يحدّد التفاصيل",
        },
        paragraphs: [
          {
            en: "A welcoming space begins with the people coming into it. Think about the size of the gathering, where everyone will sit and what would make the visit feel easy. A few considered details can give an evening its character without filling every surface.",
            ar: "تبدأ المساحة المُرحّبة بالأشخاص الذين سيحضرون إليها. فكّر في عدد الضيوف وأماكن جلوسهم وما يجعل الزيارة مريحة. يمكن لتفاصيل قليلة مدروسة أن تمنح الأمسية طابعها، من دون أن تملأ كل زاوية.",
          },
          {
            en: "Choose an atmosphere you enjoy, while leaving room for your guests' preferences. Fragrance can be one part of the setting when it suits those present, but a thoughtful welcome does not depend on a particular product.",
            ar: "اختر أجواء تحبّها، مع ترك مساحة لتفضيلات ضيوفك. يمكن أن يكون العطر جزءاً من المكان عندما يناسب الحاضرين، لكن حُسن الاستقبال لا يتوقّف على منتج معيّن.",
          },
        ],
      },
      {
        heading: {
          en: "Know the product you are choosing",
          ar: "اعرف المنتج الذي تختاره",
        },
        paragraphs: [
          {
            en: "When exploring oud or bakhoor, ask for the description of the actual product or lot. A poetic name or atmospheric image should not stand in for verified origin, composition, weight or treatment information. The retailer should make those distinctions clear.",
            ar: "عند استكشاف العود أو البخور، اطلب وصفاً للمنتج أو الدفعة الفعلية. لا ينبغي لاسم شاعري أو صورة جميلة أن يحلّا محل معلومات موثّقة عن المنشأ أو التركيب أو الوزن أو المعالجة. وعلى المتجر أن يوضّح هذه الفروق.",
          },
          {
            en: "Check whether any pictured accessory is included. If an item requires a separate burner or other equipment, confirm compatibility and follow the supplied product and equipment instructions. Do not infer the method of use from a styled photograph.",
            ar: "تحقّق ممّا إذا كانت الملحقات الظاهرة في الصورة مشمولة. وإذا احتاج المنتج إلى مبخرة أو أداة منفصلة، فتأكّد من ملاءمتها واتّبع تعليمات المنتج والأداة. ولا تستنتج طريقة الاستخدام من صورة تنسيقية.",
          },
        ],
      },
      {
        heading: {
          en: "Choose a host gift with care",
          ar: "اختر هدية المضيف بعناية",
        },
        paragraphs: [
          {
            en: "A home-focused gift works best when it reflects something you know the recipient enjoys. Keep the contents easy to understand, include any relevant care information and add a simple note of thanks.",
            ar: "تكون هدية البيت أقرب إلى صاحبها عندما تعكس شيئاً تعرف أنه يحبّه. اجعل محتوياتها واضحة، وأرفق معلومات العناية المناسبة، وأضف كلمة شكر بسيطة.",
          },
        ],
      },
    ],
    relatedProducts: [
      "the-oud-selection",
      "masa-bakhoor",
      "the-gathering-gift",
    ],
    sample: true,
  },
  {
    slug: "ramadan-gifts-chosen-with-care",
    category: "gifts",
    title: {
      en: "Ramadan gifts, chosen with care",
      ar: "هدايا رمضان، بعناية من القلب",
    },
    excerpt: {
      en: "A considered selection for family visits, a valued host or someone you want to thank.",
      ar: "اختيارات مدروسة لزيارة عائلية، أو مضيف تعزّه، أو شخص تودّ شكره.",
    },
    image: "/images/gifting.webp",
    readingMinutes: 3,
    sections: [
      {
        heading: {
          en: "Decide who the gift is for",
          ar: "حدّد لمن تختار الهدية",
        },
        paragraphs: [
          {
            en: "A gift for one person and a gift for a household ask for different decisions. For an individual, start with their own preferences. For a host or family, think about something they can enjoy in a way that suits their home, without assuming everyone shares the same taste.",
            ar: "تختلف قرارات هدية لشخص واحد عن هدية لأهل بيت. للفرد، ابدأ بتفضيلاته الشخصية. وللمضيف أو العائلة، فكّر في شيء يمكنهم الاستمتاع به على نحو يناسب بيتهم، من دون افتراض أن الجميع يشتركون في الذوق نفسه.",
          },
          {
            en: "Set a comfortable total budget, including presentation and delivery. A smaller selection with a clear intention can feel more personal than a large collection assembled only to fill a box.",
            ar: "حدّد ميزانية إجمالية مريحة تشمل التغليف والتوصيل. فقد تبدو مجموعة صغيرة ذات فكرة واضحة أكثر خصوصية من قطع كثيرة جُمعت لمجرّد ملء الصندوق.",
          },
        ],
      },
      {
        heading: {
          en: "Make every included piece clear",
          ar: "وضّح كل قطعة في المجموعة",
        },
        paragraphs: [
          {
            en: "For a mixed gift, review the specifications of each component. Clothing needs the correct fit; jewellery needs clear material and sizing information; fragrance needs an accurate product description. A beautiful outer box does not remove those choices.",
            ar: "في الهدية المتنوّعة، راجع مواصفات كل مكوّن. تحتاج الملابس إلى مقاس مناسب، والمجوهرات إلى معلومات واضحة عن الخامة والحجم، والعطر إلى وصف دقيق. ولا يلغي جمال الصندوق الخارجي أهمية هذه الاختيارات.",
          },
          {
            en: "If personalisation is offered, check the spelling, language and preview before approving it. Confirm the terms for personalised items separately, and make sure you know whether a gift note or wrapping is included.",
            ar: "إذا أُتيحت إضافة لمسة شخصية، فراجع الكتابة واللغة والمعاينة قبل اعتمادها. وتحقّق من الشروط الخاصة بالمنتجات المخصّصة على حدة، ومن شمول بطاقة الإهداء أو التغليف.",
          },
        ],
      },
      {
        heading: {
          en: "Plan around the real delivery window",
          ar: "خطّط وفق موعد التوصيل الفعلي",
        },
        paragraphs: [
          {
            en: "Use the delivery estimate for the actual destination and order contents. A general campaign message is not a confirmed arrival date. If the gift is for a particular visit, allow yourself room to check the details and write the note without rushing.",
            ar: "اعتمد تقدير التوصيل للوجهة الفعلية ومحتويات الطلب. فالرسالة العامة للحملة ليست موعد وصول مؤكّداً. وإذا كانت الهدية لزيارة محدّدة، فاترك لنفسك وقتاً لمراجعة التفاصيل وكتابة البطاقة بهدوء.",
          },
        ],
      },
    ],
    relatedProducts: [
      "the-celebration-gift",
      "the-evening-gift",
      "the-gathering-gift",
    ],
    sample: true,
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}

export function getGuidesForCategory(category: CategoryId): Guide[] {
  return guides.filter((guide) => guide.category === category);
}

/** Describe only the published text; no invented author, review date or ratings. */
export function getGuideStructuredData(
  guide: Guide,
  locale: Locale,
  base: string,
  byline?: "Arabian SouQ",
) {
  const url = `${base}/${locale}/journal/${encodeURIComponent(guide.slug)}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        ...(byline
          ? {
              author: {
                "@type": "Organization",
                "@id": base + "#organization",
                name: byline,
                url: base,
              },
            }
          : {}),
        "@id": `${url}#article`,
        headline: guide.title[locale],
        ...(guide.sources?.length
          ? { citation: guide.sources.map((source) => source.url) }
          : {}),
        hasPart: guide.sections.map((section, index) => ({
          "@type": "WebPageElement",
          "@id": url + "#guide-section-" + index,
          name: section.heading[locale],
          inLanguage: locale,
        })),
        description: guide.excerpt[locale],
        inLanguage: locale,
        url,
        image: new URL(guide.image, base).toString(),
        ...(guide.publishedAt ? { datePublished: guide.publishedAt } : {}),
        ...(guide.updatedAt ? { dateModified: guide.updatedAt } : {}),
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        publisher: { "@id": `${base}#organization` },
        isPartOf: { "@id": `${base}#website` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: locale === "ar" ? "الرئيسية" : "Home",
            item: `${base}/${locale}`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: locale === "ar" ? "المجلّة" : "The journal",
            item: `${base}/${locale}/journal`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: guide.title[locale],
            item: url,
          },
        ],
      },
    ],
  };
}
