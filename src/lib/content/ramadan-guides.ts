import type { CategoryId, Localized } from "../catalog";

/** Original editorial content. Product associations remain empty until stock is verified. */
export type RamadanGuide = {
  slug: string;
  category: CategoryId;
  title: Localized;
  excerpt: Localized;
  image: string;
  readingMinutes: number;
  sections: {
    heading: Localized;
    paragraphs: Localized[];
    bullets?: Localized[];
    table?: { columns: Localized[]; rows: Localized[][] };
  }[];
  relatedProducts: string[];
  relatedGuides: string[];
  relatedLinks: { href: string; label: Localized }[];
  sources: { title: Localized; url: string; supports: Localized }[];
  status: "published";
  sample: false;
  publishedAt: string;
  updatedAt: string;
};

export const ramadanGuides: RamadanGuide[] = [
  {
    slug: "ramadan-gifts-abu-dhabi-guide",
    category: "gifts",
    title: {
      en: "How to choose a Ramadan gift in Abu Dhabi",
      ar: "كيف تختار هدية رمضانية في أبوظبي؟",
    },
    excerpt: {
      en: "A practical way to choose clothing, jewellery, fragrance or tasbih around the person receiving the gift, with a clear plan for presentation and timing.",
      ar: "دليل عملي لاختيار الملابس أو المجوهرات أو العطر أو المسبحة وفق ذوق من تهديه، مع ترتيب واضح للتغليف والتوقيت والتفاصيل التي تحتاج إلى تأكيد.",
    },
    image: "/images/gifting.webp",
    readingMinutes: 5,
    sections: [
      {
        heading: {
          en: "Begin with the person and the occasion",
          ar: "ابدأ بالشخص والمناسبة",
        },
        paragraphs: [
          {
            en: "A useful Ramadan gift starts with something you know about its recipient. Perhaps your mother has mentioned a colour she enjoys, your host already uses a particular fragrance, or a colleague prefers a simple object with a handwritten note. Write that observation down before looking at boxes. It gives you a reason for choosing the gift and helps you resist adding attractive items that the person may never use.",
            ar: "تبدأ الهدية الرمضانية المناسبة بتفصيل تعرفه عن صاحبها: لون تحبه والدتك، أو عطر اعتاد مضيفك استخدامه، أو رغبة زميلك في هدية بسيطة مع كلمة مكتوبة بخط اليد. دوّن هذه المعلومة قبل أن تنشغل بشكل العلبة. فهي تمنح اختيارك معنى واضحاً وتساعدك على ترك القطع الجميلة التي قد لا تناسب استخدام الشخص أو ذوقه.",
          },
          {
            en: "Next, decide whether you are marking the beginning of Ramadan, thanking a host, arranging a family visit or preparing an Eid gift. These are different moments, even when they share the same shopping list. A gift for a visit should be easy to carry and hand over. Clothing for a particular gathering needs enough time for the recipient to check the fit. A business gift needs a clearly agreed recipient list and message.",
            ar: "حدّد بعد ذلك سبب الهدية: استقبال رمضان، أو شكر صاحب دعوة، أو زيارة عائلية، أو الاستعداد للعيد. قد تتشابه الخيارات، لكن طريقة تقديمها وتوقيتها تختلف. هدية الزيارة يُفضّل أن تكون سهلة الحمل والتسليم، والملابس المخصصة لمناسبة تحتاج إلى وقت للتأكد من المقاس، أما هدية العمل فتحتاج إلى قائمة مستلمين ورسالة متفق عليهما.",
          },
        ],
      },
      {
        heading: {
          en: "Use local context without guessing personal taste",
          ar: "استفد من السياق المحلي واحترم الذوق الشخصي",
        },
        paragraphs: [
          {
            en: "Experience Abu Dhabi includes oud among the ideas in its Ramadan and Eid shopping guide. That makes fragrance a relevant category to explore locally, but it does not tell you which scent any individual likes. Some people enjoy a pronounced woody perfume; others want a lighter fragrance or no scent at all. Ask a small, specific question about something the person already owns instead of treating nationality, age or gender as a shopping specification.",
            ar: "تذكر منصة «حياكم في أبوظبي» العود ضمن أفكار التسوق لرمضان والعيد، ولذلك يمكن أن يكون العطر بداية مناسبة للبحث. لكن ذلك لا يحدد الرائحة التي يفضلها كل شخص؛ فقد يحب أحدهم نفحات خشبية واضحة، ويميل آخر إلى رائحة خفيفة أو إلى هدية بلا عطر. سؤال بسيط عن منتج يستخدمه الشخص يفيد أكثر من افتراض ذوقه بناءً على الجنسية أو العمر أو الجنس.",
          },
          {
            en: "If you are choosing for a household, find out whether the gift is intended for one person or for shared use. An abaya is a personal choice with fit considerations. Oud for a burner depends on the household actually using that type of burner. A tasbih may be meaningful to someone who wants one, yet should not be included merely to make a box look more seasonal. Give each component a clear purpose.",
            ar: "عند اختيار هدية لبيت، اسأل نفسك إن كانت لشخص بعينه أم للاستخدام المشترك. فالعباية اختيار شخصي يرتبط بالمقاس، والعود المخصص للمبخرة يحتاج إلى معرفة ما إذا كان أهل البيت يستخدمون هذا النوع من المباخر. وقد تكون المسبحة ذات معنى لمن يرغب فيها، لكن إضافتها لمجرد إكمال شكل العلبة ليست سبباً كافياً. اجعل لكل قطعة دوراً واضحاً.",
          },
        ],
      },
      {
        heading: {
          en: "Choose one main item, then one useful companion",
          ar: "اختر قطعة أساسية ثم إضافة لها معنى",
        },
        paragraphs: [
          {
            en: "Build the gift around its most personal item. If you know the recipient's clothing preferences and measurements, that might be an Al Rida abaya or jalabiya, subject to the actual item being available. If you know their jewellery style, begin with a 10 Stone piece after checking its stated materials and dimensions. If fragrance is the strongest preference you know, explore Al Mutalib by product format and scent description before thinking about presentation.",
            ar: "اجعل نقطة البداية القطعة الأقرب إلى الشخص. إذا كنت تعرف ذوقه في الملابس ومقاساته، فقد تبدأ بعباية أو جلابية من الرضا عند توفر القطعة المناسبة. وإذا كنت تعرف أسلوبه في الحلي، فابدأ بقطعة من 10 ستون بعد قراءة مادتها وأبعادها. أما إذا كانت معرفتك بالعطر المفضل أوضح، فاستكشف المطالب بحسب نوع المنتج ووصف رائحته قبل اختيار التغليف.",
          },
          {
            en: "A companion item should make the gift more thoughtful, not simply larger. A short card can explain why you chose a colour. A separately packed fragrance can accompany a garment when you know both preferences. Jewellery and clothing do not need to match exactly: repeating one small visual detail is often enough. These are ways to assemble a gift, not descriptions of ready-made sets or a promise that every combination can currently be ordered.",
            ar: "الإضافة الجيدة تجعل الهدية أكثر اهتماماً بصاحبها، ولا تقتصر فائدتها على زيادة حجم العلبة. يمكن لبطاقة قصيرة أن تشرح سبب اختيار لون معين، ويمكن لعطر مغلق ومغلف على حدة أن يرافق قطعة ملابس إذا عرفت التفضيلين. ولا يلزم أن تتطابق الحلي والملابس تماماً؛ فقد تكفي لمسة مشتركة صغيرة. هذه أفكار للتنسيق وليست أسماء أطقم جاهزة أو تأكيداً لإمكان طلب كل تركيبة حالياً.",
          },
        ],
      },
      {
        heading: {
          en: "Decide what you need to confirm before paying",
          ar: "حدّد ما يجب التأكد منه قبل الدفع",
        },
        paragraphs: [
          {
            en: "A gift can look convincing in a photograph while leaving the important questions unanswered. For clothing, you need the selected size, garment length, fabric composition and what is included. For jewellery, distinguish the base material, any plating and the stated stone description. For scent, check whether it is a skin-use perfume, an oil or a product intended for a burner. The label and the individual product information should support the choice.",
            ar: "قد تبدو الهدية مكتملة في الصورة بينما تبقى معلوماتها الأساسية غير واضحة. في الملابس، تأكد من المقاس والطول وتركيب القماش ومحتويات الطلب. وفي الحلي، افصل بين المعدن الأساسي وأي طلاء ووصف الحجر. وفي العطور، تحقّق مما إذا كان المنتج عطراً للاستعمال على الجلد أو زيتاً عطرياً أو مادة مخصصة للتبخير. ينبغي أن تدعم بيانات القطعة وملصقها قرارك.",
          },
          {
            en: "Make a second check for the gift arrangement itself. Does the quoted amount include the box, card and any personalisation? Can the items travel together in separate protective compartments? What happens if the preferred size is unavailable? Get the answer before approving a replacement. A different shade, scent or metal description changes the gift, even if the outer packaging stays the same. Keep a copy of the final item list and any agreed wording.",
            ar: "راجع أيضاً تفاصيل تنسيق الهدية: هل يشمل المبلغ العلبة والبطاقة وأي تخصيص؟ وهل توضع القطع داخل أقسام تحمي كلاً منها؟ وما البديل إذا لم يتوفر المقاس المطلوب؟ وافق على البديل بعد معرفة تفاصيله؛ فتغيير اللون أو الرائحة أو وصف المعدن يغيّر الهدية حتى لو بقيت العلبة نفسها. احتفظ بقائمة المحتويات النهائية والنص المتفق عليه للبطاقة.",
          },
        ],
      },
      {
        heading: {
          en: "Plan the whole cost and the handover",
          ar: "احسب التكلفة كاملة ورتّب تسليم الهدية",
        },
        paragraphs: [
          {
            en: "Set your total budget before choosing the main item. Leave room for any confirmed packaging, personalisation, delivery or alteration costs, rather than assuming they are included. If the total becomes uncomfortable, simplify the contents before reducing the quality of the information you require. One well-chosen item with a personal message can be a complete gift. There is no minimum number of products that makes a Ramadan gift thoughtful.",
            ar: "ضع ميزانية شاملة قبل اختيار القطعة الأساسية، واترك مساحة لأي تكلفة مؤكدة للتغليف أو التخصيص أو التوصيل أو التعديل، بدلاً من افتراض أنها مشمولة. وإذا تجاوز المجموع ما يناسبك، فقلّل عدد القطع مع الحفاظ على وضوح المعلومات التي تطلبها. قطعة واحدة مختارة بعناية مع رسالة شخصية قد تكون هدية مكتملة؛ فالاهتمام لا يُقاس بعدد المنتجات داخل الصندوق.",
          },
          {
            en: "For a home or office delivery in Abu Dhabi, confirm the actual destination, the recipient's availability and any building access instructions through the order process. An emirate name alone is not a delivery appointment. Read the current delivery information and obtain an order-specific estimate where needed. If you are carrying the gift yourself, choose packaging that protects the contents during that journey and can be opened without disturbing every item.",
            ar: "عند التوصيل إلى منزل أو مكتب في أبوظبي، ثبّت العنوان الفعلي ووقت وجود المستلم وتعليمات دخول المبنى ضمن إجراءات الطلب. كتابة اسم الإمارة وحده لا تعني حجز موعد للتسليم. اقرأ معلومات التوصيل الحالية واطلب تقديراً خاصاً بطلبك عند الحاجة. وإذا كنت ستحمل الهدية بنفسك، فاختر تغليفاً يحميها أثناء الطريق ويتيح فتحها من دون بعثرة محتوياتها.",
          },
        ],
      },
      {
        heading: {
          en: "Leave room for timing and personal choice",
          ar: "اترك مساحة للتوقيت ولرغبة صاحب الهدية",
        },
        paragraphs: [
          {
            en: "For Ramadan 2027, 8 February is a planning estimate based on the International Astronomy Center's calculation; the UAE's official start remains dependent on the announcement following moon sighting. Use the date to work backwards, not as a guaranteed event or delivery date. Allow time to confirm the contents, approve any printed names and resolve a fit question. The required lead time comes from the actual order, especially where custom work is involved.",
            ar: "يمكن استخدام 8 فبراير 2027 موعداً تقديرياً للتخطيط، وفق حسابات مركز الفلك الدولي، مع بقاء بداية رمضان في الإمارات مرتبطة بالإعلان الرسمي بعد تحرّي الهلال. احسب خطواتك انطلاقاً من هذا التقدير من دون اعتباره موعداً مؤكداً للمناسبة أو للتوصيل. اترك وقتاً لتثبيت المحتويات ومراجعة الأسماء المطبوعة وحسم المقاسات؛ فالمدة اللازمة تتحدد بحسب الطلب الفعلي، وخصوصاً عند وجود تخصيص.",
          },
          {
            en: "When a preference remains unknown, narrow the decision instead of guessing more boldly. Ask the recipient to choose between two styles, or agree the main item with them and keep the note and presentation a surprise. Before submitting an order, read the applicable returns information, including any conditions affecting personalised, opened or altered items. A considerate gift gives the recipient something they can enjoy with confidence, along with a message that feels like you.",
            ar: "إذا بقي تفضيل مهم مجهولاً، فبسّط القرار. يمكنك أن تطلب من الشخص الاختيار بين أسلوبين، أو تتفق معه على القطعة الأساسية وتترك الرسالة وطريقة تقديمها مفاجأة. وقبل إتمام الطلب، اقرأ شروط الإرجاع المطبقة، بما فيها ما يتعلق بالقطع المخصصة أو المفتوحة أو المعدلة. الهدية المدروسة تمنح صاحبها شيئاً يطمئن إلى استخدامه، ورسالة يشعر أنها صادرة منك.",
          },
        ],
        bullets: [
          {
            en: "Confirm the recipient, occasion, main item and one genuine preference.",
            ar: "ثبّت اسم المستلم والمناسبة والقطعة الأساسية وتفضيلاً واحداً تعرفه فعلاً.",
          },
          {
            en: "Check the exact variant, complete contents, total cost and current terms.",
            ar: "راجع الخيار المحدد والمحتويات الكاملة والتكلفة الإجمالية والشروط الحالية.",
          },
          {
            en: "Approve the message and delivery details before the gift is packed.",
            ar: "اعتمد الرسالة وتفاصيل التسليم قبل تجهيز الهدية.",
          },
        ],
      },
    ],
    relatedProducts: [],
    relatedGuides: [
      "choosing-abaya-gift-size",
      "choosing-jewellery-gift",
      "attar-and-dehn-al-oud",
      "arabic-ramadan-gift-messages",
    ],
    relatedLinks: [
      {
        href: "/ramadan-gifts",
        label: { en: "Explore Ramadan gifting", ar: "اكتشف الهدايا الرمضانية" },
      },
      {
        href: "/gift-builder",
        label: { en: "Plan your gift combination", ar: "نسّق هديتك" },
      },
      {
        href: "/delivery",
        label: {
          en: "Read delivery information",
          ar: "اطّلع على معلومات التوصيل",
        },
      },
      {
        href: "/returns",
        label: {
          en: "Read returns information",
          ar: "اطّلع على معلومات الإرجاع",
        },
      },
    ],
    sources: [
      {
        title: {
          en: "Experience Abu Dhabi: Ramadan and Eid shopping",
          ar: "حياكم في أبوظبي: التسوق لرمضان والعيد",
        },
        url: "https://visitabudhabi.ae/en/plan-your-trip/article-hub/ramadan-eid-shopping-guide",
        supports: {
          en: "Local context for oud as a Ramadan shopping idea; individual preferences remain personal.",
          ar: "السياق المحلي للعود ضمن أفكار التسوق الرمضانية، من دون تعميم التفضيلات الشخصية.",
        },
      },
      {
        title: {
          en: "International Astronomy Center: Ramadan 1448",
          ar: "مركز الفلك الدولي: هلال رمضان 1448",
        },
        url: "https://astronomycenter.net/icop/ram48.html?l=ar",
        supports: {
          en: "The calculated 8 February 2027 planning date, distinguished from an official UAE moon-sighting announcement.",
          ar: "تقدير 8 فبراير 2027 المبني على الحسابات، مع تمييزه عن الإعلان الرسمي في الإمارات.",
        },
      },
    ],
    status: "published",
    sample: false,
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02",
  },
  {
    slug: "choosing-abaya-gift-size",
    category: "fashion",
    title: {
      en: "How to choose an abaya gift: size, length and fit",
      ar: "اختيار العباية هدية: المقاس والطول والقصّة",
    },
    excerpt: {
      en: "Separate garment length from body size, compare the right measurements and resolve the details that make an abaya comfortable to wear.",
      ar: "كيف تميّز بين طول العباية ومقاس الجسم، وتقارن القياسات الصحيحة، وتختار التفاصيل التي تمنح صاحبة الهدية الراحة؟",
    },
    image: "/images/fashion.webp",
    readingMinutes: 5,
    sections: [
      {
        heading: {
          en: "Start with a style she already enjoys",
          ar: "ابدأ بقصّة تحبها صاحبة الهدية",
        },
        paragraphs: [
          {
            en: "An abaya can be a thoughtful Ramadan gift when you know how the recipient likes to dress. Begin with the silhouette: open or closed front, straight or generous cut, a defined shoulder or a dropped sleeve. Then consider the details she will notice in everyday use, such as cuffs, pockets, fastening and the neckline. A familiar shape in a carefully chosen colour is easier to assess than a completely different style selected only for its photograph.",
            ar: "تكون العباية هدية رمضانية موفقة عندما تعرف كيف تحب صاحبتها أن ترتديها. ابدأ بالقصّة: مفتوحة أم مغلقة، مستقيمة أم واسعة، بكتف محدد أم بأكمام منسدلة. ثم فكّر في التفاصيل التي تلمسها أثناء الاستخدام، مثل الأساور والجيوب وطريقة الإغلاق وفتحة الرقبة. يسهل تقييم قصّة مألوفة بلون مدروس أكثر من تصميم مختلف تماماً اخترته لجمال صورته فقط.",
          },
          {
            en: "Ask about preference in a natural way. A photograph of an abaya she likes can help, but obtain permission before borrowing or measuring her clothing. If she wants the choice to be a surprise, a trusted family member may be able to confirm a current style and size with her agreement. Avoid estimating measurements from a person's appearance or an old photograph. The purpose of the gift is to make getting dressed pleasant, not to test your ability to guess.",
            ar: "يمكنك السؤال عن الذوق بطريقة بسيطة، أو الاستفادة من صورة لعباية أعجبتها. واستأذن قبل استعارة ملابسها أو قياسها. إذا كانت ترغب في المفاجأة، فقد يساعد أحد أفراد الأسرة المقرّبين في تأكيد المقاس والأسلوب الحالي بموافقتها. لا تعتمد على شكل الجسم أو صورة قديمة لتخمين القياسات؛ فالهدف أن تستمتع بالهدية وأن يكون ارتداؤها مريحاً.",
          },
        ],
      },
      {
        heading: {
          en: "Treat size and length as separate questions",
          ar: "افصل بين المقاس والطول",
        },
        paragraphs: [
          {
            en: "Do not assume that one number describes every part of an abaya. Some brands separate their size options from their length options; Aab, for example, publishes distinct guidance for the two. That is a useful reminder to read the chart for the specific brand and garment. It is not an Al Rida sizing chart, and its measurements should not be transferred to another label. A number such as 54 is meaningful only when the seller explains what it measures and in which unit.",
            ar: "لا تفترض أن رقماً واحداً يصف جميع أبعاد العباية. تفصل بعض العلامات بين خيارات المقاس وخيارات الطول؛ وتنشر علامة Aab، مثلاً، إرشادات منفصلة لهما. وهذا يوضح أهمية قراءة جدول العلامة والقطعة المقصودة. لكنه ليس جدول مقاسات الرضا، ولا يصح نقل أرقامه إلى علامة أخرى. فالرقم، مثل 54، لا يفيد وحده قبل معرفة ما يقيسه ووحدة القياس المستخدمة.",
          },
          {
            en: "Length describes where the hem will fall. Fit also depends on the room through the chest, hips, upper arms and sleeves, together with the construction of the shoulder. A recipient who is comfortable in one length may still need a different width in another design. Record these as separate decisions in your order notes. If only a length is listed, ask for the additional garment measurements before treating the piece as suitable for the person.",
            ar: "يحدد الطول موضع انتهاء العباية، بينما تتأثر ملاءمتها أيضاً باتساع الصدر والوركين وأعلى الذراعين والأكمام وبطريقة بناء الكتف. وقد يناسب الشخص طول معين مع حاجته إلى عرض مختلف في تصميم آخر. دوّن الأمرين بصورة منفصلة. وإذا كانت الصفحة تعرض الطول فقط، فاطلب أبعاد القطعة الأخرى قبل أن تقرر أنها تناسب صاحبة الهدية.",
          },
        ],
      },
      {
        heading: {
          en: "Know whether the chart measures a body or a garment",
          ar: "اعرف ما إذا كان الجدول يقيس الجسم أم القطعة",
        },
        paragraphs: [
          {
            en: "A body measurement and a finished garment measurement answer different questions. A body chart helps the wearer identify a size range. A garment chart describes the item itself and may include room designed into the cut. Check the heading of the chart before comparing numbers. If the seller measures a flat garment across the chest, that number should not be compared directly with a full chest circumference. Ask how and where every measurement was taken.",
            ar: "تختلف قياسات الجسم عن قياسات القطعة الجاهزة. يساعد جدول الجسم على تحديد فئة المقاس، بينما يصف جدول القطعة أبعادها بما قد تتضمنه القصّة من اتساع. اقرأ عنوان الجدول قبل مقارنة الأرقام. وقياس عرض الصدر على عباية مفرودة ليس هو محيط الصدر كاملاً؛ لذلك لا تقارنهما مباشرة. اسأل عن موضع كل قياس والطريقة التي أُخذ بها.",
          },
          {
            en: "When the recipient agrees, compare with an abaya she currently wears comfortably in a similar cut. Lay it flat without stretching it, close any fastenings as it would be worn and note the measurement method. Check shoulder-to-hem length, chest width, sleeve length and any narrower area such as a cuff. Use one unit throughout. A flat comparison is a practical reference, not a guarantee: the new garment may be shaped or constructed differently.",
            ar: "بموافقة صاحبة الهدية، قارن بعباية ترتديها حالياً براحة وبقصّة قريبة. افردها من دون شدّ، وأغلقها بالطريقة التي تُلبس بها، وسجّل أسلوب القياس. راجع الطول من الكتف إلى الحافة وعرض الصدر وطول الكم وأي جزء أضيق مثل السوار. استخدم وحدة واحدة في المقارنة. تبقى هذه مرجعاً عملياً، وليست ضماناً للتطابق، فقد يختلف بناء القطعة الجديدة.",
          },
        ],
      },
      {
        heading: {
          en: "Consider movement, layers and shoes",
          ar: "راعِ الحركة والملابس الداخلية والحذاء",
        },
        paragraphs: [
          {
            en: "Think through how the abaya will be worn. An open design may be layered over another outfit, so confirm that the front can sit as the wearer intends. A closed design needs enough room for comfortable movement without relying on an open front. Ask about sleeve opening and fastening where these affect use. Instead of adding an arbitrary number of centimetres to every measurement, use the actual garment information and the wearer's preferred amount of room.",
            ar: "تخيّل طريقة ارتداء العباية. فقد تُلبس القصّة المفتوحة فوق ملابس أخرى، لذا تأكد من أنها تستقر بالشكل المرغوب. أما المغلقة فتحتاج إلى اتساع مناسب للحركة من دون الاعتماد على فتحة أمامية. واسأل عن فتحة الكم والإغلاق إذا كانا مؤثرين في الاستخدام. لا تضف عدداً ثابتاً من السنتيمترات لكل قياس؛ استند إلى بيانات القطعة وإلى الاتساع الذي تفضله صاحبتها.",
          },
          {
            en: "The preferred hem position also depends on the shoes and the setting. Someone choosing an abaya for a family gathering may want a different length from the one she wears for frequent walking. Let the recipient decide that preference where possible. If alteration might be needed, first check whether the design permits it: borders, embroidery, pockets or a shaped hem may make a simple shortening less straightforward. Obtain an alteration estimate separately rather than assuming it is included.",
            ar: "يتأثر موضع الحافة بالحذاء وطبيعة الاستخدام أيضاً؛ فقد تفضّل صاحبة الهدية طولاً لزيارة عائلية يختلف عما تختاره للمشي المتكرر. اترك هذا القرار لها متى أمكن. وإذا احتملت الحاجة إلى تعديل، فاسأل أولاً عن ملاءمة التصميم له؛ فالتطريز أو الحواف المزخرفة أو الجيوب قد تجعل التقصير أكثر تعقيداً. اطلب تقديراً مستقلاً للتعديل ولا تفترض أنه مشمول.",
          },
        ],
      },
      {
        heading: {
          en: "Check the whole outfit, not only the outer layer",
          ar: "تحقّق من محتويات الهدية كاملة",
        },
        paragraphs: [
          {
            en: "A styled photograph can show several pieces while the listing covers only one. Confirm whether the order includes a shayla, inner dress, belt or other accessory, and check the dimensions and materials of each included item. If the abaya requires a separate layer for the recipient's preferred coverage, make that decision before wrapping. Do not assume that a coordinating accessory in a photograph is available in the same colour or included in the price.",
            ar: "قد تضم صورة التنسيق عدة قطع بينما يخص العرض قطعة واحدة فقط. تأكد مما إذا كان الطلب يشمل الشيلة أو الفستان الداخلي أو الحزام أو أي إكسسوار، وراجع مقاسات ومادة كل قطعة مشمولة. وإذا احتاجت العباية إلى طبقة إضافية وفق التغطية التي تفضلها صاحبتها، فاحسم ذلك قبل التغليف. وجود إكسسوار في الصورة لا يعني أنه متاح باللون نفسه أو داخل السعر.",
          },
          {
            en: "Read the care label before deciding whether the garment suits the person's routine. GINETEX explains that garment care takes account of finishing and attached details as well as the textile. An embellished abaya may therefore require a different care approach from another item with a similar fibre description. Pass the original care information on with the gift. Avoid promising that a piece is machine washable, crease resistant or suitable for a particular cleaning method unless its own information confirms it.",
            ar: "اقرأ بطاقة العناية لتعرف إن كانت القطعة تناسب روتين صاحبتها. توضح GINETEX أن تعليمات العناية تراعي التشطيب والتفاصيل المضافة إلى جانب القماش، ولذلك قد تختلف العناية بعباية مطرزة عن قطعة أخرى ذات تركيب نسيجي مشابه. أرفق تعليمات القطعة الأصلية بالهدية، ولا تصفها بأنها قابلة للغسل الآلي أو مقاومة للتجعد أو مناسبة لطريقة تنظيف معينة ما لم تؤكد بياناتها ذلك.",
          },
        ],
      },
      {
        heading: {
          en: "Resolve uncertainty before personalising or altering",
          ar: "احسم المقاس قبل التخصيص أو التعديل",
        },
        paragraphs: [
          {
            en: "If you cannot confirm the fit, agree the design with the recipient and let her select the size. The surprise can remain in the card, colour of the packaging or a companion item you know she wants. This is particularly useful when the gift is intended for a fixed event. Check the current returns terms before ordering and ask how personalisation or alterations affect them. Do not remove labels, change the hem or add embroidery before the fit decision is settled.",
            ar: "إذا لم تتمكن من تأكيد المقاس، فاتفق مع صاحبة الهدية على التصميم واترك لها اختيار المقاس. ويمكن أن تبقى المفاجأة في البطاقة أو لون التغليف أو قطعة مرافقة تعرف أنها ترغب فيها. يفيد هذا خصوصاً عندما تكون الهدية لمناسبة محددة. اقرأ شروط الإرجاع الحالية واسأل عن أثر التخصيص والتعديل عليها، ولا تنزع البطاقات أو تقصّر الحافة أو تضف تطريزاً قبل حسم الملاءمة.",
          },
          {
            en: "For an Al Rida selection, use the information attached to the actual available item together with the size guide, rather than treating this article as a brand-specific measurement table. Your final confirmation should name the exact design, colour, size and length, plus every included accessory. Keep those details with the order. A beautiful abaya gift is complete when the recipient can understand what she has received, how it is intended to fit and how to look after it.",
            ar: "عند اختيار قطعة من الرضا، اعتمد على بيانات المنتج المتاح فعلياً وعلى دليل المقاسات؛ فهذا المقال ليس جدول قياسات خاصاً بالعلامة. ينبغي أن يتضمن التأكيد النهائي التصميم واللون والمقاس والطول وكل إكسسوار مشمول. احتفظ بهذه التفاصيل مع الطلب. تكتمل الهدية حين تعرف صاحبتها ما تسلمته، وكيف يُفترض أن تلائمها القطعة، وكيف تعتني بها.",
          },
        ],
      },
    ],
    relatedProducts: [],
    relatedGuides: [
      "jalabiya-fabrics-and-fit",
      "packing-fragrance-clothes-jewellery",
      "ramadan-gifts-abu-dhabi-guide",
    ],
    relatedLinks: [
      {
        href: "/brands/al-rida",
        label: { en: "Explore Al Rida", ar: "استكشف الرضا" },
      },
      {
        href: "/collections/fashion",
        label: { en: "Explore Arabian dress", ar: "استكشف الأزياء العربية" },
      },
      {
        href: "/size-guide",
        label: { en: "Read the size guide", ar: "راجع دليل المقاسات" },
      },
      {
        href: "/returns",
        label: { en: "Check returns information", ar: "راجع معلومات الإرجاع" },
      },
    ],
    sources: [
      {
        title: {
          en: "Aab: abaya size and length guidance",
          ar: "Aab: إرشادات مقاس العباية وطولها",
        },
        url: "https://aabcollection.com/collections/abayas",
        supports: {
          en: "An example of a brand separating size and length. Its measurements are not an Al Rida size chart.",
          ar: "مثال على فصل المقاس عن الطول لدى علامة أخرى؛ ولا تمثل قياساتها جدولاً للرضا.",
        },
      },
      {
        title: {
          en: "GINETEX: care labelling principles",
          ar: "GINETEX: مبادئ بطاقات العناية",
        },
        url: "https://www.ginetex.net/en/care-labelling/",
        supports: {
          en: "Care information applies to the complete garment, including its finish and attached details.",
          ar: "تعليمات العناية تراعي القطعة كاملة، بما فيها التشطيب والتفاصيل المضافة.",
        },
      },
    ],
    status: "published",
    sample: false,
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02",
  },
  {
    slug: "jalabiya-fabrics-and-fit",
    category: "fashion",
    title: {
      en: "Choosing a jalabiya: fabric, lining and comfortable fit",
      ar: "اختيار الجلابية: القماش والبطانة والقصّة المريحة",
    },
    excerpt: {
      en: "Read beyond a fabric name to choose a jalabiya for Ramadan visits, family gatherings or a personal gift.",
      ar: "تعرّف إلى ما وراء اسم القماش عند اختيار جلابية للزيارات الرمضانية أو اللقاءات العائلية أو الإهداء.",
    },
    image: "/images/fashion.webp",
    readingMinutes: 5,
    sections: [
      {
        heading: {
          en: "Picture the occasion before choosing the fabric",
          ar: "تخيّل المناسبة قبل اختيار القماش",
        },
        paragraphs: [
          {
            en: "A jalabiya is easier to choose when you can picture a real evening in it. Will the wearer be hosting, sitting with family, moving between rooms or attending a more formal gathering? Does she enjoy an understated shape or a decorated neckline? Start with those preferences instead of searching for a single fabric that is supposedly best for Ramadan. The right balance of drape, coverage and detail depends on the garment and the person who will wear it.",
            ar: "يسهل اختيار الجلابية حين تتخيّل استخدامها في أمسية فعلية. هل ستستقبل صاحبتها الضيوف، أم تجلس مع الأسرة، أم تتحرك كثيراً، أم تحضر لقاء أكثر رسمية؟ وهل تميل إلى قصّة هادئة أم إلى زخرفة حول الرقبة؟ ابدأ بهذه التفضيلات بدلاً من البحث عن قماش واحد يوصف بأنه الأفضل لرمضان. فالتوازن بين الانسدال والتغطية والتفاصيل يتوقف على القطعة وصاحبتها.",
          },
          {
            en: "For a gift, ask what she likes about a jalabiya she already owns. The answer may be a sleeve that stays out of the way, a comfortable neckline or a shape that does not need a separate belt. That is more useful than knowing only a favourite colour. If the occasion includes a particular dress expectation, confirm it with the recipient or host. Do not infer a required level of decoration from a person's nationality or the name of the event.",
            ar: "إذا كانت الجلابية هدية، فاسأل عما يعجب صاحبتها في جلابية ترتديها حالياً. قد تكون الإجابة كمّاً عملياً أو فتحة رقبة مريحة أو قصّة لا تحتاج إلى حزام. هذه معلومات تفيد أكثر من معرفة اللون المفضل وحده. وإذا كان للمناسبة أسلوب لباس محدد، فتحقّق منه مع صاحبة الهدية أو المضيف، ولا تستنتج مقدار الزينة المطلوب من الجنسية أو اسم المناسبة.",
          },
        ],
      },
      {
        heading: {
          en: "Separate fibre, construction and finish",
          ar: "ميّز بين الألياف وبناء القماش وتشطيبه",
        },
        paragraphs: [
          {
            en: "A useful fabric description answers several questions. Fibre composition tells you what the textile is made from. Construction explains how it is formed, while finishing can change its surface or handle. These are not interchangeable details. CottonWorks identifies satin as a basic weave, so a satin-like shine by itself is not proof of a garment's fibre content. Read the composition label rather than translating a word such as silky into a claim that the piece contains silk.",
            ar: "يجيب وصف القماش المفيد عن أسئلة مختلفة: يوضح تركيب الألياف المادة التي صُنع منها، ويصف البناء النسيجي طريقة تكوينه، بينما قد يؤثر التشطيب في سطحه وملمسه. هذه معلومات مختلفة. وتعرض CottonWorks الساتان بوصفه أحد التراكيب النسيجية الأساسية؛ لذلك لا يكفي اللمعان وحده لإثبات مادة القطعة. اقرأ بطاقة التركيب، ولا تعتبر كلمة «حريري» تأكيداً لوجود الحرير الطبيعي.",
          },
          {
            en: "Treat familiar trade names as a starting point for questions. Ask for the fibre percentages, whether the fabric has stretch and whether the description applies to the outer layer, lining or both. Two garments with the same broad fabric name can feel different because their weight, construction and finishing differ. A short video of the actual design moving, together with a close view of the material, can help you assess the appearance without pretending that a screen reproduces touch.",
            ar: "تعامل مع الأسماء التجارية المألوفة بوصفها بداية للسؤال. اطلب نسب الألياف، واستفسر عن وجود المرونة، وما إذا كان الوصف يخص القماش الخارجي أو البطانة أو كليهما. فقد تختلف قطعتان تحملان الاسم العام نفسه بسبب الوزن والبناء والتشطيب. ويمكن لفيديو قصير للتصميم أثناء الحركة وصورة قريبة للخامة أن يساعدا في تقييم مظهره، مع بقاء الإحساس بالملمس أمراً لا تنقله الشاشة بالكامل.",
          },
        ],
      },
      {
        heading: {
          en: "Check the lining and coverage explicitly",
          ar: "راجع البطانة والتغطية بوضوح",
        },
        paragraphs: [
          {
            en: "Do not use colour alone to decide whether a jalabiya provides the coverage the wearer wants. Ask whether it is lined, which areas are lined and whether an inner dress is included or purchased separately. Sleeves, side openings and embroidered panels may be constructed differently from the main body. Request an accurate description of those areas. If you need a particular level of coverage, make it part of the question rather than hoping the styled photograph answers it.",
            ar: "لا تعتمد على اللون وحده لتحديد التغطية المطلوبة. اسأل إن كانت الجلابية مبطنة، وأي أجزاء تشملها البطانة، وهل الفستان الداخلي مشمول أم يُطلب منفصلاً. قد يختلف بناء الأكمام والفتحات الجانبية والمساحات المطرزة عن الجزء الرئيسي. اطلب وصفاً دقيقاً لهذه المواضع. وإذا كانت صاحبة الهدية تفضّل مستوى محدداً من التغطية، فاذكره صراحة بدلاً من الاعتماد على صورة التنسيق.",
          },
          {
            en: "Check how any separate inner layer fits as well. A generous outer silhouette does not tell you whether the lining has the same room through the hips or arms. If the layers have different measurements, use the limiting part when deciding the size. Confirm that the recipient is comfortable with the intended layering before adding accessories. A gift should arrive as an understandable outfit, with every included component listed and any necessary additional item made clear.",
            ar: "راجع مقاس الطبقة الداخلية أيضاً. اتساع الجلابية الخارجية لا يعني أن البطانة تمنح الاتساع نفسه عند الوركين أو الذراعين. وإذا اختلفت القياسات بين الطبقات، فانتبه إلى الجزء الأقل اتساعاً عند تحديد المقاس. تأكد من ارتياح صاحبة الهدية لطريقة اللبس المقصودة قبل إضافة الإكسسوارات. ينبغي أن تصلها إطلالة واضحة المحتويات، مع بيان أي قطعة تحتاج إلى شرائها بصورة مستقلة.",
          },
        ],
      },
      {
        heading: {
          en: "Use measurements to understand the cut",
          ar: "استخدم القياسات لفهم القصّة",
        },
        paragraphs: [
          {
            en: "A relaxed silhouette still has dimensions that matter. Check the chest, hips, arm opening, sleeve length and overall length according to the product's measurement method. A wide body can coexist with a narrow cuff or neckline. Labels such as one size need actual measurements and a clear fit description. Compare them with a similar garment the recipient wears comfortably, using the same units and distinguishing flat widths from full circumferences.",
            ar: "حتى القصّة الواسعة لها أبعاد مؤثرة. راجع الصدر والوركين وفتحة الذراع وطول الكم والطول الكلي بحسب طريقة قياس المنتج. فقد يكون الجسم واسعاً مع سوار ضيق أو فتحة رقبة محدودة. وعبارة «مقاس واحد» تحتاج إلى قياسات فعلية ووصف واضح للملاءمة. قارن بقطعة مشابهة ترتديها صاحبة الهدية براحة، مع توحيد الوحدات والتمييز بين العرض المسطح والمحيط الكامل.",
          },
          {
            en: "Consider where the decoration sits. Embroidery around the neckline may draw attention to that area, while a decorated hem becomes part of the length decision. A belt can change the silhouette, but it should not be used to compensate for a size that does not otherwise work. If alterations are being considered, ask the seller or the person carrying them out about the specific design before placing the order. Keep the recipient's own preference central to that decision.",
            ar: "انتبه إلى موضع الزخرفة: فالتطريز حول الرقبة يبرز هذا الجزء، بينما تصبح الزينة على الحافة جزءاً من قرار الطول. وقد يغيّر الحزام شكل القصّة، لكنه لا يعالج مقاساً غير مناسب في بقية المواضع. وإذا فكّرت في التعديل، فاسأل البائع أو من سينفّذه عن التصميم المحدد قبل الطلب. واجعل تفضيل صاحبة الهدية أساس القرار.",
          },
        ],
      },
      {
        heading: {
          en: "Let one detail lead the styling",
          ar: "اجعل تفصيلاً واحداً يقود التنسيق",
        },
        paragraphs: [
          {
            en: "For a decorated jalabiya, start by deciding which detail you want to keep visible. A neckline may leave little room for a necklace, while a simpler front gives you more freedom. Check earring or bracelet dimensions instead of relying on an enlarged product image. A piece of 10 Stone jewellery can be considered alongside an Al Rida garment when the recipient likes both, but the selection still depends on the real materials, sizes and available options.",
            ar: "عند تنسيق جلابية مزخرفة، حدّد أولاً التفصيل الذي تريد إبرازه. قد لا تحتاج فتحة الرقبة المطرزة إلى عقد، بينما تتيح الواجهة البسيطة خيارات أكثر. وراجع أبعاد الأقراط أو السوار بدلاً من الاعتماد على صورة مكبّرة. يمكن النظر في قطعة من 10 ستون إلى جانب جلابية من الرضا إذا ناسبتا ذوق صاحبة الهدية، مع تأكيد المواد والمقاسات والخيارات المتاحة فعلياً.",
          },
          {
            en: "You do not need to match every colour exactly. Repeating a small shape, choosing a compatible finish or keeping the accessory quiet can make the combination feel deliberate. Think about practical contact too: avoid packing a chain, raised setting or fastening directly against the garment. If fragrance is included, keep its bottle closed and separately protected. Styling is a visual decision; packing needs its own plan so that the pieces reach the recipient in good condition.",
            ar: "ليس مطلوباً أن تتطابق كل الألوان. فقد يكفي تكرار شكل صغير أو اختيار لون معدن متناسق أو إبقاء الإكسسوار بسيطاً. وفكّر أيضاً في تماس القطع: لا تضع سلسلة أو ترصيعة بارزة أو مشبكاً مباشرة على القماش داخل العلبة. وإذا أضفت عطراً، فأبقِ زجاجته مغلقة ومحمية على حدة. التنسيق قرار بصري، أما التغليف فله ترتيب مستقل يحافظ على القطع.",
          },
        ],
      },
      {
        heading: {
          en: "Read the care instructions before making the gift final",
          ar: "اقرأ تعليمات العناية قبل اعتماد الهدية",
        },
        paragraphs: [
          {
            en: "Choose a care routine the recipient is willing to follow. Read the instructions for the actual garment, including any separate inner layer, rather than prescribing a method from the fibre name alone. GINETEX's guidance covers the complete textile article, including finishes and attachments. If the label or product information is unclear, ask before buying. Keep the original care label in place and include any accompanying information with the gift.",
            ar: "اختر قطعة تناسب طريقة العناية التي ترتاح لها صاحبتها. اقرأ تعليمات الجلابية نفسها وأي طبقة داخلية منفصلة، ولا تحدد طريقة التنظيف من اسم الألياف وحده. تتناول إرشادات GINETEX القطعة النسيجية كاملة بما فيها التشطيب والإضافات. وإذا كانت البطاقة أو المعلومات غير واضحة، فاستفسر قبل الشراء. اترك بطاقة العناية الأصلية وأرفق أي تعليمات مرافقة بالهدية.",
          },
          {
            en: "Before confirming an order, bring the decisions together: occasion, colour, outer and lining composition, size, length, included accessories and applicable returns terms. Ask for any missing information in one message so the response can be checked against the same list. For current Al Rida options, begin with the brand and fashion pages, then use the individual item details. A fabric name can guide your search; the full garment information is what makes the final choice reliable.",
            ar: "اجمع قراراتك قبل تأكيد الطلب: المناسبة واللون وتركيب القماش والبطانة والمقاس والطول والإكسسوارات المشمولة وشروط الإرجاع. أرسل المعلومات الناقصة في رسالة واحدة حتى يسهل مراجعة الإجابة بنداً بنداً. وللتعرف إلى خيارات الرضا الحالية، ابدأ بصفحة العلامة وصفحة الأزياء ثم اقرأ تفاصيل القطعة. يساعدك اسم القماش في البحث، لكن بيانات الجلابية كاملة هي أساس الاختيار المطمئن.",
          },
        ],
      },
    ],
    relatedProducts: [],
    relatedGuides: [
      "choosing-abaya-gift-size",
      "choosing-jewellery-gift",
      "packing-fragrance-clothes-jewellery",
    ],
    relatedLinks: [
      {
        href: "/brands/al-rida",
        label: { en: "Explore Al Rida", ar: "استكشف الرضا" },
      },
      {
        href: "/collections/fashion",
        label: { en: "Explore fashion", ar: "استكشف الأزياء" },
      },
      {
        href: "/size-guide",
        label: { en: "Check sizing guidance", ar: "راجع إرشادات المقاسات" },
      },
      {
        href: "/care",
        label: { en: "Read care guidance", ar: "اطّلع على إرشادات العناية" },
      },
    ],
    sources: [
      {
        title: {
          en: "CottonWorks: satin weave",
          ar: "CottonWorks: تركيب الساتان النسيجي",
        },
        url: "https://cottonworks.com/encyclopedia-item/satin/",
        supports: {
          en: "Satin as a weave construction, distinct from a garment's declared fibre composition.",
          ar: "تمييز تركيب الساتان النسيجي عن بيان الألياف المكوّنة للقطعة.",
        },
      },
      {
        title: {
          en: "GINETEX: care labelling principles",
          ar: "GINETEX: مبادئ بطاقات العناية",
        },
        url: "https://www.ginetex.net/en/care-labelling/",
        supports: {
          en: "Following care information for the whole garment rather than inferring it from a fabric name.",
          ar: "اتباع تعليمات القطعة كاملة بدلاً من استنتاج طريقة العناية من اسم القماش.",
        },
      },
    ],
    status: "published",
    sample: false,
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02",
  },
  {
    slug: "choosing-jewellery-gift",
    category: "jewellery",
    title: {
      en: "How to choose a jewellery gift with confidence",
      ar: "كيف تختار هدية من الحلي بثقة؟",
    },
    excerpt: {
      en: "Understand materials, proportions, sizing and care before choosing a jewellery gift for Ramadan or Eid.",
      ar: "افهم المادة والأبعاد والمقاس والعناية قبل اختيار قطعة حلي هدية لرمضان أو العيد.",
    },
    image: "/images/jewellery.webp",
    readingMinutes: 5,
    sections: [
      {
        heading: {
          en: "Notice what the recipient actually wears",
          ar: "لاحظ ما ترتديه صاحبة الهدية فعلاً",
        },
        paragraphs: [
          {
            en: "Begin with the jewellery the recipient reaches for regularly. Notice the scale, shape and colour of the metal, along with whether she wears necklaces, earrings, bracelets or rings. A person who enjoys a small everyday pendant may not want a large matching set, even for a special occasion. Use a recent preference, a saved image or a conversation as your starting point. The most useful clue is an item she has chosen for herself and enjoys wearing.",
            ar: "ابدأ بالقطع التي تختارها صاحبة الهدية باستمرار. لاحظ حجمها وشكلها ولون المعدن، وما إذا كانت تميل إلى العقود أو الأقراط أو الأساور أو الخواتم. من تحب قلادة يومية صغيرة قد لا ترغب في طقم كبير حتى في مناسبة خاصة. استند إلى تفضيل حديث أو صورة أعجبتها أو حديث دار بينكما. وأوضح دليل هو قطعة اختارتها لنفسها وتحب ارتداءها.",
          },
          {
            en: "Think about the occasion without letting it dictate every detail. A Ramadan gift may be worn at a family gathering, saved for Eid or become part of a daily routine. Ask which of those uses matters to the recipient. If the jewellery accompanies an abaya or jalabiya, check where the garment's decoration sits and which accessory will remain visible. A thoughtful choice can be modest in size and still feel personal through its shape, colour or accompanying message.",
            ar: "راعِ المناسبة من دون أن تجعلها تحدد كل التفاصيل. فقد ترتدي صاحبة الهدية القطعة في لقاء عائلي، أو تحتفظ بها للعيد، أو تستخدمها يومياً. اسأل عما يهمها من هذه الاستخدامات. وإذا كانت الحلي ترافق عباية أو جلابية، فانظر إلى موضع زخرفة الملابس وما سيظهر من الإكسسوار. وقد تكون القطعة صغيرة مع بقائها شخصية المعنى بفضل شكلها أو لونها أو الرسالة المرافقة.",
          },
        ],
      },
      {
        heading: {
          en: "Read the material description in layers",
          ar: "اقرأ وصف المادة جزءاً جزءاً",
        },
        paragraphs: [
          {
            en: "Separate the base metal, any surface plating and the stones or decorative elements. Gold-coloured is a visual description; it does not establish gold content. Gold-plated describes a layer over another material. A piece described as 18K gold has a different composition from a base-metal piece with 18K gold plating. The FTC's consumer guide explains that 18K refers to 18 parts gold out of 24 and that sterling silver contains 92.5 percent silver. These definitions do not identify the material of an unverified product.",
            ar: "افصل بين المعدن الأساسي والطلاء السطحي والأحجار أو العناصر الزخرفية. «ذهبي اللون» وصف للمظهر ولا يثبت وجود الذهب، و«مطلي بالذهب» يعني وجود طبقة فوق مادة أخرى. وتختلف قطعة موصوفة بأنها من ذهب عيار 18 عن قطعة من معدن آخر مطلية بذهب عيار 18. يوضح دليل FTC أن عيار 18 يعني 18 جزءاً من الذهب من أصل 24، وأن الفضة الإسترلينية تحتوي على 92.5 بالمئة من الفضة. لكن هذه التعريفات لا تثبت مادة منتج لم تُراجع بياناته.",
          },
          {
            en: "Ask for precise wording on the product information and order record. For example, a plating description should identify the underlying material where provided, while a stone description should say what the stone actually is. A colour name is not a gemstone identification. Do not assume a piece is precious metal, natural gemstone, hypoallergenic or suitable for sensitive skin because of its photograph, brand name or price. If a material matters to the recipient, resolve that question before purchase.",
            ar: "اطلب وصفاً دقيقاً في معلومات المنتج وسجل الطلب. ينبغي توضيح المعدن تحت الطلاء عندما تكون المعلومة متاحة، كما ينبغي أن يحدد وصف الحجر مادته الفعلية؛ فاسم اللون ليس تعريفاً للحجر. ولا تفترض أن القطعة من معدن ثمين أو حجر طبيعي، أو أنها لا تسبب الحساسية، لمجرد صورتها أو اسم علامتها أو سعرها. إذا كانت مادة معينة مهمة للمستلم، فاحسمها قبل الشراء.",
          },
        ],
      },
      {
        heading: {
          en: "Compare the dimensions, not the crop of the photograph",
          ar: "قارن الأبعاد ولا تعتمد على تكبير الصورة",
        },
        paragraphs: [
          {
            en: "Jewellery photography often shows a small object close up. Check the stated dimensions so you understand its real scale. For earrings, ask about the drop, width, fastening and weight where available. For necklaces, distinguish the chain length from the pendant size and check whether an extension is included. A drawing beside a ruler or an accurate worn photograph can be helpful, but the written measurement remains the reference for comparing two items.",
            ar: "تُصوّر الحلي غالباً عن قرب، فتبدو القطعة الصغيرة أكبر من حجمها. راجع الأبعاد المكتوبة لفهم مقاسها الفعلي. في الأقراط، تحقّق من الطول والعرض وطريقة الإغلاق والوزن إن توفر. وفي العقود، ميّز بين طول السلسلة وحجم التعليقة، واسأل عن وجود وصلة إطالة. تفيد صورة بجوار مسطرة أو صورة دقيقة أثناء الارتداء، وتبقى القياسات المكتوبة مرجع المقارنة.",
          },
          {
            en: "Use the recipient's existing jewellery as a comparison only with permission. A pendant of a similar width or a bracelet she already finds comfortable can give you a practical reference. Consider how she puts the piece on and removes it; a fastening she finds awkward can make an attractive gift less useful. If you do not know whether she has pierced ears or which fastening she prefers, choose another format or ask directly rather than assuming.",
            ar: "يمكن الاستعانة بقطعة تملكها صاحبة الهدية بعد استئذانها. فقلادة بعرض قريب أو سوار ترتاح له يمنحان مرجعاً عملياً. وانتبه إلى طريقة اللبس والخلع؛ فقد يجعل الإغلاق الصعب الهدية أقل استخداماً رغم جمالها. وإذا لم تعرف ما إذا كانت ترتدي أقراطاً للأذن المثقوبة أو نوع الإغلاق المفضل، فاختر شكلاً آخر أو اسأل بوضوح.",
          },
        ],
      },
      {
        heading: {
          en: "Make sizing a deliberate decision",
          ar: "تعامل مع المقاس بوصفه قراراً أساسياً",
        },
        paragraphs: [
          {
            en: "A ring is a personal gift that needs an accurate size for the intended finger and the seller's sizing system. Do not convert from a guessed diameter or assume a size from another country uses the same number. Use the seller's measurement instructions or arrange a professional measurement when appropriate. Check whether resizing is possible for that particular design before relying on it as a fallback. Settings, construction and finishes can affect what a jeweller can change.",
            ar: "الخاتم هدية شخصية تحتاج إلى مقاس دقيق للإصبع المقصود وبحسب نظام البائع. لا تعتمد على قطر تخميني ولا تفترض أن الرقم نفسه يحمل المعنى ذاته في أنظمة الدول المختلفة. اتبع طريقة القياس لدى البائع أو اطلب قياساً متخصصاً عند الحاجة. وتحقّق من إمكان تعديل التصميم المحدد قبل اعتباره حلاً لاحقاً؛ فقد تؤثر طريقة البناء والترصيع والتشطيب في إمكان التعديل.",
          },
          {
            en: "For bracelets, ask whether the stated length includes the clasp and what adjustment range is available. For bangles, the way the piece passes over the hand can matter as much as wrist size. Adjustable should still have a defined range and instructions. If the fit is uncertain, a necklace may involve fewer sizing decisions, but its length still needs to suit the wearer. Keep the recipient involved whenever guessing could leave the piece unworn.",
            ar: "في الأساور، اسأل عما إذا كان الطول يشمل القفل وعن نطاق التعديل. وفي الأساور المغلقة، قد تكون إمكانية مرورها فوق اليد مهمة بقدر قياس المعصم. وحتى كلمة «قابل للتعديل» تحتاج إلى نطاق وتعليمات واضحة. إذا كان المقاس مجهولاً، فقد يتطلب العقد قرارات أقل، لكن طوله يظل مهماً. أشرك صاحبة الهدية حين يحتمل أن يجعل التخمين القطعة غير قابلة للاستخدام.",
          },
        ],
      },
      {
        heading: {
          en: "Choose care and packaging that suit the piece",
          ar: "اختر العناية والتغليف المناسبين للقطعة",
        },
        paragraphs: [
          {
            en: "Ask for care instructions specific to the materials and construction. GIA advises keeping jewellery away from perfume and chemicals that can affect metals or delicate gems, and protecting pieces individually in storage. Do not prescribe a shared cleaning bath for a mixed gift set: the right method depends on the actual piece. Pass the seller's care information to the recipient and keep any product documentation with the order, especially where material or treatment information is provided.",
            ar: "اطلب تعليمات تناسب المواد وطريقة صناعة القطعة. تنصح GIA بإبعاد الحلي عن العطر والمواد التي قد تؤثر في المعادن أو الأحجار الرقيقة، وبحماية القطع كلٌّ على حدة عند الحفظ. لا تعتمد طريقة تنظيف واحدة لطقم ذي مواد مختلفة؛ فالطريقة المناسبة تتحدد بحسب كل قطعة. أرفق تعليمات البائع بالهدية واحتفظ بوثائق المنتج، وخصوصاً المعلومات المتعلقة بالمادة أو المعالجة.",
          },
          {
            en: "When including fragrance, keep it sealed in its own compartment rather than spraying the jewellery box or ribbon. Secure a necklace so it does not move freely around other objects, and protect any sharp fastening from nearby clothing. The display arrangement should not require the recipient to pull a chain out from beneath a bottle. A small separate jewellery case can be more useful after the gift is opened than a large decorative arrangement that cannot store the piece safely.",
            ar: "إذا أضفت عطراً، فأبقِه مغلقاً في قسم مستقل، ولا ترشّ علبة الحلي أو الشريط به. ثبّت العقد حتى لا يتحرك حول القطع الأخرى، واعزل أي قفل بارز عن الملابس. وينبغي ألا تضطر صاحبة الهدية إلى سحب سلسلة من تحت زجاجة عند الفتح. قد تكون علبة صغيرة مخصصة للحلي أنفع لاحقاً من تنسيق زخرفي كبير لا يصلح لحفظها.",
          },
        ],
      },
      {
        heading: {
          en: "Finish with a clear description and a personal note",
          ar: "اختم بوصف واضح ورسالة شخصية",
        },
        paragraphs: [
          {
            en: "Before paying, confirm the exact piece, material description, dimensions, selected size, included packaging and applicable returns conditions. Ask how engraving, alterations or opening sealed packaging affect those conditions instead of assuming an exchange is available. Review any personalised text at its final size, including Arabic spelling and the position of initials. Personalisation is only worthwhile when the recipient wants it and the service has been explicitly confirmed for that item.",
            ar: "قبل الدفع، ثبّت القطعة ووصف مادتها وأبعادها والمقاس المختار والتغليف المشمول وشروط الإرجاع. واسأل عن أثر النقش أو التعديل أو فتح العبوة المختومة، بدلاً من افتراض إمكان الاستبدال. راجع النص المخصص بحجمه النهائي، بما يشمل كتابة الاسم بالعربية وموضع الأحرف الأولى. يكون التخصيص مفيداً عندما ترغب فيه صاحبة الهدية وتكون الخدمة مؤكدة لهذه القطعة.",
          },
          {
            en: "For 10 Stone, use the details of each actual item rather than assuming the whole collection shares one metal or stone. The brand page can begin your search; the individual specification should settle the purchase. Add a short note explaining why the design reminded you of the recipient, without inventing a symbolic meaning for the gemstone or promising an investment value. The personal meaning comes from your choice and your words, not from an unsupported claim about the object.",
            ar: "عند اختيار 10 ستون، اقرأ بيانات كل قطعة فعلية ولا تفترض أن المجموعة كلها من معدن أو حجر واحد. ابدأ بصفحة العلامة ثم احسم قرارك من المواصفات الفردية. وأضف كلمة تشرح لماذا ذكّرك التصميم بصاحبة الهدية، من دون اختراع معنى للحجر أو وعد بقيمة استثمارية. فالمعنى الشخصي يأتي من اختيارك وكلماتك، لا من ادعاء غير موثق عن القطعة.",
          },
        ],
      },
    ],
    relatedProducts: [],
    relatedGuides: [
      "jalabiya-fabrics-and-fit",
      "packing-fragrance-clothes-jewellery",
      "arabic-ramadan-gift-messages",
    ],
    relatedLinks: [
      {
        href: "/brands/10-stone",
        label: { en: "Explore 10 Stone", ar: "استكشف 10 ستون" },
      },
      {
        href: "/collections/jewellery",
        label: { en: "Explore jewellery", ar: "استكشف الحلي والمجوهرات" },
      },
      {
        href: "/care",
        label: { en: "Read care guidance", ar: "اطّلع على إرشادات العناية" },
      },
      {
        href: "/returns",
        label: { en: "Check returns information", ar: "راجع معلومات الإرجاع" },
      },
    ],
    sources: [
      {
        title: {
          en: "FTC: buying platinum, gold and silver jewellery",
          ar: "FTC: شراء الحلي من البلاتين والذهب والفضة",
        },
        url: "https://consumer.ftc.gov/articles/buying-platinum-gold-and-silver-jewelry",
        supports: {
          en: "Material terminology for karat gold, sterling silver and plating; US-specific legal guidance is not presented as UAE law.",
          ar: "المصطلحات المادية المتعلقة بعيار الذهب والفضة الإسترلينية والطلاء؛ ولا تُنقل الأحكام الأمريكية بوصفها قانوناً إماراتياً.",
        },
      },
      {
        title: {
          en: "GIA: tips on caring for jewellery",
          ar: "GIA: إرشادات العناية بالحلي",
        },
        url: "https://www.gia.edu/gia-news-research-tips-caring-jewelry",
        supports: {
          en: "Material-specific care, avoiding perfume contact and protecting pieces separately.",
          ar: "العناية بحسب المادة، وتجنّب ملامسة العطر، وحفظ القطع بصورة منفصلة.",
        },
      },
    ],
    status: "published",
    sample: false,
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02",
  },
  {
    slug: "attar-and-dehn-al-oud",
    category: "fragrance",
    title: {
      en: "Attar and dehn al oud: how to choose a fragrance gift",
      ar: "العطر الزيتي ودهن العود: كيف تختار هدية عطرية؟",
    },
    excerpt: {
      en: "Understand the names, the product format and the questions that matter when choosing a small bottle with a personal scent.",
      ar: "افهم المسميات ونوع المنتج والأسئلة المهمة عند اختيار زجاجة عطر صغيرة تناسب ذوق من تهديه.",
    },
    image: "/images/fragrance.webp",
    readingMinutes: 6,
    sections: [
      {
        heading: {
          en: "Start with the use, then read the name",
          ar: "ابدأ بالاستخدام ثم اقرأ الاسم",
        },
        paragraphs: [
          {
            en: "Attar and dehn al oud can appear together in fragrance shopping, but the terms do not answer every question about a bottle. First establish what the product is intended for: personal perfume used according to its label, or a fragrance product for another purpose. Then read the composition and scent description. A gift becomes easier to choose when you separate its format, its ingredients and the way it smells instead of asking one word to describe all three.",
            ar: "قد تجد العطر الزيتي ودهن العود في القسم نفسه عند التسوق، لكن الاسمين لا يجيبان عن كل ما يتعلق بالزجاجة. حدّد أولاً الاستخدام المقصود: عطر شخصي يُستخدم وفق تعليماته أم منتج لغرض آخر. ثم اقرأ التركيب ووصف الرائحة. يسهل الاختيار عندما تفصل بين شكل المنتج ومكوّناته وطابعه العطري، بدلاً من أن تتوقع من اسم واحد شرح الأمور الثلاثة.",
          },
          {
            en: "For gifting, the recipient's experience is the best starting point. Does the person already use a small perfume oil, or do they usually choose a spray? Do they enjoy an oud-led scent, or have they only mentioned liking the fragrance of a room after incense? Those are different preferences. A familiar application style can be a more thoughtful choice than a bottle that looks impressive but asks the recipient to adopt a routine they do not want.",
            ar: "ابدأ بتجربة الشخص الذي تهديه. هل يستخدم عطراً زيتياً صغيراً بالفعل، أم يفضّل البخاخ؟ وهل يحب رائحة العود في العطر الشخصي، أم أنه ذكر إعجابه برائحة المكان بعد التبخير؟ هذان تفضيلان مختلفان. وقد تكون طريقة استعمال مألوفة أنسب من زجاجة لافتة تفرض على صاحبها عادة لا يرغب فيها.",
          },
        ],
      },
      {
        heading: {
          en: "Understand the distinction without making assumptions",
          ar: "افهم الفرق من دون افتراضات",
        },
        paragraphs: [
          {
            en: "Attar has a long craft history. IBEF describes traditional Kannauj itra made through distillation of aromatic materials. A modern retail product using the word attar still needs its own description; the name alone does not prove its production method, origin or complete formula. Dehn al oud refers to oud oil, while a fragrance described as oud can also be a blended perfume. Experience Abu Dhabi distinguishes extracted oud oil from wood chips used with a burner.",
            ar: "للعطر المعروف بالأتار تاريخ حرفي؛ وتصف IBEF العطر التقليدي في قنوج المرتبط بتقطير المواد العطرية. ومع ذلك، يحتاج المنتج المعاصر الذي يحمل هذا الاسم إلى بياناته الخاصة، فالاسم وحده لا يثبت طريقة الإنتاج أو المنشأ أو التركيبة الكاملة. ويشير دهن العود إلى زيت العود، بينما قد يكون عطر يحمل كلمة «عود» خليطاً عطرياً. وتميّز «حياكم في أبوظبي» بين دهن العود المستخلص وقطع الخشب المخصصة للمبخرة.",
          },
          {
            en: "Read the exact wording rather than treating every oud-labelled bottle as the same material. Ask whether a product is presented as pure oud oil, an oud oil blend or an oud-inspired perfume, and what evidence accompanies any purity or origin claim. The answer should come from the product information or supplier documentation. The size of the bottle, its dark colour, an elaborate stopper or a high price cannot establish its composition on their own.",
            ar: "اقرأ العبارة الدقيقة ولا تعتبر كل زجاجة تحمل كلمة «عود» المادة نفسها. اسأل هل يوصف المنتج بأنه دهن عود خالص، أم مزيج يحتوي عليه، أم عطر بطابع العود، وما الوثائق التي تدعم أي ادعاء بالنقاء أو المنشأ. ينبغي أن تأتي الإجابة من بيانات المنتج أو مستندات المورد. فحجم الزجاجة ولونها الداكن وغطاؤها المزخرف والسعر المرتفع لا تثبت التركيب بمفردها.",
          },
        ],
        table: {
          columns: [
            { en: "What you see", ar: "ما تقرؤه" },
            { en: "What to confirm", ar: "ما تحتاج إلى تأكيده" },
          ],
          rows: [
            [
              { en: "Attar or perfume oil", ar: "أتار أو عطر زيتي" },
              {
                en: "The specific composition, scent and intended application",
                ar: "تركيب المنتج ورائحته وطريقة استخدامه المقصودة",
              },
            ],
            [
              { en: "Dehn al oud", ar: "دهن العود" },
              {
                en: "Whether the stated product is pure oil or a blend, with support for its claims",
                ar: "هل الوصف لدهن خالص أم لخليط، وما الذي يدعم هذه البيانات؟",
              },
            ],
            [
              { en: "Oud perfume", ar: "عطر العود" },
              {
                en: "The fragrance format and formula description; the name is not proof of pure oud oil",
                ar: "نوع العطر ووصف تركيبته؛ فالاسم لا يثبت أنه دهن عود خالص",
              },
            ],
          ],
        },
      },
      {
        heading: {
          en: "Describe the preference in useful words",
          ar: "صف التفضيل بكلمات تساعد على الاختيار",
        },
        paragraphs: [
          {
            en: "Instead of asking for the best attar, describe what the recipient enjoys. You might be looking for a floral direction, a soft woody impression, a sweeter composition or a restrained scent. Give an example of a perfume they already like if you know one, without expecting an exact copy. Also explain what they dislike. A short list of preferences is more useful than assuming a strong fragrance is always more generous or a light fragrance is always easier to wear.",
            ar: "بدلاً من السؤال عن «أفضل عطر زيتي»، صف ما يحبه الشخص: طابع زهري، أو نفحات خشبية هادئة، أو تركيبة أكثر حلاوة، أو حضور خفيف. اذكر مثالاً لعطر يعجبه إن كنت تعرفه، من دون توقع نسخة مطابقة. وبيّن أيضاً ما لا يفضّله. قائمة قصيرة بالتفضيلات أنفع من افتراض أن الرائحة القوية دائماً أكرم في الإهداء أو أن الخفيفة تناسب الجميع.",
          },
          {
            en: "Treat descriptions such as smoky, leathery, rosy or musky as clues to explore, not a substitute for smelling the actual product where a genuine tester or sample is available. Do not assume a note name proves that a particular raw ingredient is present. If the recipient has a specific ingredient requirement, ask for written information. Avoid promising an alcohol-free, natural or certified status from the category name alone; those are separate product claims that need confirmation.",
            ar: "تعامل مع أوصاف مثل دخاني أو جلدي أو وردي أو مسكي بوصفها إشارات للاستكشاف، لا بديلاً عن تجربة المنتج نفسه حين تتوفر عينة حقيقية. واسم النفحة لا يثبت وحده وجود مادة خام بعينها. إذا كان لصاحب الهدية شرط يتعلق بمكوّن محدد، فاطلب معلومات مكتوبة. كما أن الخلو من الكحول أو المنشأ الطبيعي أو وجود اعتماد أمور تحتاج إلى تأكيد مستقل، ولا تُستنتج من اسم الفئة.",
          },
        ],
      },
      {
        heading: {
          en: "Compare the actual bottles fairly",
          ar: "قارن الزجاجات على أساس واضح",
        },
        paragraphs: [
          {
            en: "Record the declared quantity and unit before comparing prices. Millilitres describe volume and grams describe mass; do not treat the numbers as interchangeable or make an unsupported conversion. If the seller uses a traditional unit, request its stated equivalent for that specific listing. Check whether the quantity refers to the perfume itself or includes the presentation container. A substantial outer box can surround a very small bottle, so let the written specification settle the comparison.",
            ar: "سجّل الكمية ووحدتها قبل مقارنة الأسعار. يعبّر الملليلتر عن الحجم والغرام عن الكتلة، فلا تعتبر الرقمين متكافئين ولا تستخدم تحويلاً غير موثّق. وإذا استخدم البائع وحدة تقليدية، فاطلب مقابلها المعلن في العرض نفسه. وتأكد مما إذا كانت الكمية تخص العطر أو تشمل العبوة. فقد تحتوي علبة كبيرة على زجاجة صغيرة، ولذلك اعتمد المواصفات المكتوبة في المقارنة.",
          },
          {
            en: "Then look at the application method and closure. A dipstick, roller or other dispenser should be described accurately, and any care or storage directions should accompany the gift. Ask about the available product rather than requesting a particular accessory on the assumption that it can be supplied. If longevity matters, seek a clear explanation of how the description was established and keep expectations modest. A fixed number of hours should not be promised for every wearer from a category label.",
            ar: "راجع بعد ذلك أداة التطبيق والإغلاق. ينبغي وصف العود المخصص لوضع الدهن أو الكرة الدوارة أو أي وسيلة أخرى بدقة، مع إرفاق تعليمات الحفظ والاستخدام. اسأل عما يأتي مع المنتج المتاح ولا تفترض إمكانية توفير إكسسوار معين. وإذا كان الثبات مهماً، فاطلب تفسيراً واضحاً للوصف وتجنّب التوقعات المطلقة؛ فلا يضمن اسم الفئة عدد ساعات واحداً لكل شخص.",
          },
        ],
      },
      {
        heading: {
          en: "Keep evaluation and gifting separate",
          ar: "افصل بين تجربة العطر وتجهيز الهدية",
        },
        paragraphs: [
          {
            en: "If a tester is available, compare a small number of options and make notes using the same words you used to describe the recipient's preference. Follow the tester's directions and allow time to consider the scent rather than choosing only from its first impression. If sampling is not available, say what remains uncertain and decide whether the recipient should choose with you. Do not open the gift bottle merely to create a tester without first understanding the applicable returns conditions.",
            ar: "إذا توفرت عبوة للتجربة، فقارن عدداً محدوداً من الخيارات ودوّن ملاحظاتك بالكلمات التي وصفت بها ذوق الشخص. اتبع تعليمات التجربة واترك لنفسك وقتاً للتقييم، ولا تعتمد على الانطباع الأول وحده. وإذا لم تتوفر عينة، فحدّد ما بقي مجهولاً وفكّر في إشراك المستلم في الاختيار. ولا تفتح زجاجة الهدية لتجربتها قبل فهم شروط الإرجاع المطبقة.",
          },
          {
            en: "Do not use home tricks to claim that an oil is pure or authentic. Colour, thickness and a reaction to water are not a complete product assessment. FFDC, a specialist Indian government institution, provides laboratory quality assessment for essential oils and aromatic materials; that illustrates why technical claims need appropriate evidence. As a buyer, your practical task is to request clear information from a responsible seller and choose a fragrance the recipient actually wants, not to improvise a certification test.",
            ar: "لا تعتمد حيلة منزلية لإثبات نقاء الدهن أو أصالته؛ فاللون والقوام والتفاعل مع الماء لا تشكل تقييماً كاملاً للمنتج. يقدّم مركز FFDC الحكومي المتخصص في الهند خدمات مخبرية لتقييم الزيوت والمواد العطرية، وهو مثال على حاجة الادعاءات التقنية إلى دليل مناسب. مهمتك كمشترٍ أن تطلب معلومات واضحة من بائع مسؤول وأن تختار رائحة يرغب فيها الشخص، لا أن تجري اختبار اعتماد منزلياً.",
          },
        ],
      },
      {
        heading: {
          en: "Make the fragrance easy to receive and use",
          ar: "جهّز العطر بحيث يسهل استلامه واستخدامه",
        },
        paragraphs: [
          {
            en: "For a Ramadan gift, a closed bottle, its original product information and a short personal card can be a complete presentation. If clothing, jewellery or tasbih are included, pack the fragrance separately and do not apply it to the other items. Let the recipient choose whether and how to wear it in line with its instructions. Keep the bottle upright in the display where practical, while making sure its protection does not depend on the parcel remaining upright throughout transport.",
            ar: "يمكن أن تكون الزجاجة المغلقة مع معلوماتها الأصلية وبطاقة شخصية قصيرة هدية رمضانية مكتملة. وإذا أضفت ملابس أو حلياً أو مسبحة، فغلّف العطر منفصلاً ولا تضعه على القطع الأخرى. اترك لصاحب الهدية قرار استخدامه وفق تعليماته. يمكن عرضه قائماً داخل العلبة، لكن ينبغي ألا تعتمد حمايته أثناء النقل على بقاء الطرد في وضع عمودي طوال الرحلة.",
          },
          {
            en: "When exploring Al Mutalib, check the exact product format, quantity, scent description, confirmed composition claims and available variant before building a set around it. Ask for current availability and an order-specific delivery estimate through the normal order process. This guide helps frame the questions; it does not certify any bottle or announce stock. The best final choice is the one you can describe accurately and connect to a real preference of the person receiving it.",
            ar: "عند استكشاف المطالب، راجع نوع المنتج وكميته ووصف رائحته وبيانات تركيبه المؤكدة والخيار المتاح قبل بناء طقم حوله. اطلب تأكيد التوفر وتقديراً للتوصيل خاصاً بطلبك من خلال إجراءات الشراء. يساعدك هذا الدليل على صياغة الأسئلة، لكنه لا يمنح شهادة لزجاجة ولا يعلن مخزوناً. الاختيار المناسب هو ما تستطيع وصفه بدقة وربطه بتفضيل حقيقي لدى المستلم.",
          },
        ],
      },
    ],
    relatedProducts: [],
    relatedGuides: [
      "oud-chips-and-bakhoor",
      "packing-fragrance-clothes-jewellery",
      "ramadan-gifts-abu-dhabi-guide",
    ],
    relatedLinks: [
      {
        href: "/brands/al-mutalib",
        label: { en: "Explore Al Mutalib", ar: "استكشف المطالب" },
      },
      {
        href: "/collections/fragrance",
        label: { en: "Explore fragrance", ar: "استكشف العطور" },
      },
      {
        href: "/gift-builder",
        label: { en: "Plan a fragrance gift", ar: "نسّق هدية عطرية" },
      },
      {
        href: "/care",
        label: { en: "Read care guidance", ar: "اطّلع على إرشادات العناية" },
      },
    ],
    sources: [
      {
        title: { en: "IBEF: Kannauj itra", ar: "IBEF: عطر قنوج التقليدي" },
        url: "https://www.ibef.org/experience-india/products/kannauj-itra",
        supports: {
          en: "Historical distillation context for traditional itra, not a claim about every modern perfume oil.",
          ar: "السياق الحرفي لتقطير العطر التقليدي، من دون تعميمه على كل عطر زيتي معاصر.",
        },
      },
      {
        title: {
          en: "Experience Abu Dhabi: Arabic perfume",
          ar: "حياكم في أبوظبي: العطر العربي",
        },
        url: "https://visitabudhabi.ae/en/plan-your-trip/what-to-buy-and-souvenirs/arabic-perfume/",
        supports: {
          en: "The distinction between extracted oud oil and oud wood used with a burner.",
          ar: "التمييز بين دهن العود المستخلص وخشب العود المستخدم مع المبخرة.",
        },
      },
      {
        title: {
          en: "FFDC: quality assessment services",
          ar: "FFDC: خدمات تقييم الجودة",
        },
        url: "https://www.ffdcindia.org/en/pages/quality-assessment-services",
        supports: {
          en: "Specialist laboratory assessment of essential oils and aromatic materials.",
          ar: "وجود تقييم مخبري متخصص للزيوت والمواد العطرية.",
        },
      },
    ],
    status: "published",
    sample: false,
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02",
  },
  {
    slug: "oud-chips-and-bakhoor",
    category: "oud",
    title: {
      en: "Oud chips and bakhoor: choosing a gift for the home",
      ar: "العود والبخور: اختيار هدية للبيت",
    },
    excerpt: {
      en: "Distinguish the product types, ask about the recipient's burner and choose a home-fragrance gift with clear contents and instructions.",
      ar: "ميّز بين أنواع المنتجات، وتعرّف إلى المبخرة التي يستخدمها المستلم، واختر هدية عطرية واضحة المحتويات وطريقة الاستعمال.",
    },
    image: "/images/oud.webp",
    readingMinutes: 5,
    sections: [
      {
        heading: {
          en: "Choose for a real household routine",
          ar: "اختر وفق عادة فعلية في البيت",
        },
        paragraphs: [
          {
            en: "Before choosing oud or bakhoor as a Ramadan gift, ask whether the recipient enjoys using incense at home. Knowing that someone likes perfume is not enough: personal fragrance and scenting a room are different choices. If they already use a burner, ask which kind and which products they enjoy with it. If they do not use one, a gift requiring additional equipment may be less convenient than a different fragrance format they already understand.",
            ar: "قبل اختيار العود أو البخور هدية رمضانية، اسأل إن كان المستلم يحب التبخير في البيت. فالإعجاب بالعطر الشخصي لا يكفي؛ استخدام العطر وتعطير المكان خياران مختلفان. إذا كانت لديه مبخرة، فاستفسر عن نوعها والمنتجات التي يحب استخدامها معها. وإذا لم يكن يستخدمها، فقد تكون هدية تحتاج إلى تجهيز إضافي أقل مناسبة من نوع عطر مألوف لديه.",
          },
          {
            en: "Find out whether the gift is for one person's preference or for a shared living space. A scent that one person enjoys strongly may not suit everyone in the home. Let the household's own preference set the direction and intensity of the choice. You can ask about a familiar product, a liked scent description or whether they would prefer to choose the fragrance themselves. A thoughtful home gift fits the way the home is actually used.",
            ar: "حدّد أيضاً ما إذا كانت الهدية لذوق شخص واحد أم لمساحة مشتركة. فقد يحب شخص رائحة واضحة لا يفضّلها الآخرون في المنزل. دع تفضيلات أهل البيت تحدد طابع الاختيار وقوته. اسأل عن منتج مألوف أو وصف رائحة يحبونها أو رغبتهم في اختيارها بأنفسهم. الهدية المنزلية المدروسة تنسجم مع الاستخدام الفعلي للبيت.",
          },
        ],
      },
      {
        heading: {
          en: "Read what the product is made to be",
          ar: "اقرأ نوع المنتج بدقة",
        },
        paragraphs: [
          {
            en: "Oud chips are presented as pieces of fragrant wood, while bakhoor is a broader retail category whose composition needs to be read product by product. NParks describes fragrant agarwood from Aquilaria malaccensis as a material used in incense and perfumery. As one manufacturer example, Ajmal describes a particular bakhoor as wood chips infused with oils. That example does not define every bakhoor product or establish the composition of another brand's offering.",
            ar: "تُعرض قطع العود بوصفها خشباً عطرياً، بينما تُستخدم كلمة البخور لفئة تجارية أوسع ينبغي قراءة تركيب كل منتج فيها. تذكر NParks استخدام خشب العود العطري من شجرة Aquilaria malaccensis في البخور والعطور. وكمثال لدى مصنع، تصف أجمل أحد منتجات البخور بأنه قطع خشبية مع زيوت عطرية. لكن المثال لا يحدد تركيب جميع أنواع البخور أو منتجات العلامات الأخرى.",
          },
          {
            en: "Ask whether the listing describes natural wood, scented wood, a blended or formed incense product, or something else. Then check the intended use. A perfume oil and a product intended for a burner should not be substituted for one another simply because both use the word oud. If the seller's description is unclear, request a plain explanation of the material and application before choosing it. The recipient should be able to identify the contents without having to infer them from the container.",
            ar: "اسأل عما إذا كان العرض يصف خشباً طبيعياً أو خشباً معطراً أو بخوراً مخلوطاً أو مضغوطاً أو نوعاً آخر، ثم راجع الاستخدام المقصود. لا تستبدل العطر الزيتي بمنتج مخصص للمبخرة لمجرد اشتراكهما في كلمة «عود». وإذا كان الوصف غامضاً، فاطلب شرحاً بسيطاً للمادة وطريقة الاستعمال. ينبغي أن يستطيع المستلم معرفة المحتوى من دون استنتاجه من شكل العبوة.",
          },
        ],
        table: {
          columns: [
            { en: "Gift category", ar: "فئة الهدية" },
            { en: "Question to resolve", ar: "السؤال الذي يجب حسمه" },
          ],
          rows: [
            [
              { en: "Oud wood or chips", ar: "خشب العود أو قطعه" },
              {
                en: "What material, declared weight and use instructions are supplied?",
                ar: "ما المادة والوزن المعلن وتعليمات الاستخدام المرفقة؟",
              },
            ],
            [
              { en: "Bakhoor or dakhoon", ar: "البخور أو الدخون" },
              {
                en: "What is this particular product's composition and suitable burner method?",
                ar: "ما تركيب هذا المنتج وطريقة التبخير المناسبة له؟",
              },
            ],
            [
              { en: "Oud oil", ar: "دهن العود" },
              {
                en: "Is it a personal fragrance, and what does its label instruct?",
                ar: "هل هو عطر شخصي، وما تعليمات ملصقه؟",
              },
            ],
          ],
        },
      },
      {
        heading: {
          en: "Treat names and grades as claims to clarify",
          ar: "استوضح الأسماء والدرجات التجارية",
        },
        paragraphs: [
          {
            en: "A geographical word can refer to a claimed origin, a style of scent or part of a product name. Ask which meaning is intended and what supports it. Likewise, terms such as premium, royal or special are not a complete specification. They do not tell you the exact material, weight or scent. If provenance is important to the recipient, request the relevant supplier information before purchase rather than relying on an impressive label.",
            ar: "قد يشير الاسم الجغرافي إلى منشأ معلن أو إلى طابع للرائحة أو يكون جزءاً من اسم المنتج. اسأل عن المقصود وما يدعمه. وكذلك فإن كلمات مثل فاخر أو ملكي أو خاص ليست مواصفات كاملة؛ فهي لا تحدد المادة أو الوزن أو الرائحة. إذا كان المنشأ مهماً لمن تهديه، فاطلب المعلومات المتعلقة به قبل الشراء، ولا تكتفِ باسم لافت على العبوة.",
          },
          {
            en: "Do not make a purity decision from the darkness of a chip, the shape of a piece or a photograph of the box. Ask for a description of the actual product and, where available, a representative sample or demonstration used according to its instructions. A gift guide cannot certify a material from appearance. Your goal is a transparent purchase: clear claims, an understandable scent direction and a product that fits the recipient's existing preferences and equipment.",
            ar: "لا تحكم على النقاء من درجة لون القطعة أو شكلها أو صورة العلبة. اطلب وصف المنتج الفعلي، وعينة ممثلة أو تجربة وفق تعليماته عندما تتوفر. لا يستطيع دليل هدايا إثبات مادة من مظهرها. الهدف هو شراء واضح: ادعاءات مفهومة، وطابع عطري معروف، ومنتج يوافق تفضيلات الشخص والأداة التي يستخدمها.",
          },
        ],
      },
      {
        heading: {
          en: "Check the burner before adding accessories",
          ar: "تأكد من المبخرة قبل إضافة الملحقات",
        },
        paragraphs: [
          {
            en: "A decorative holder is not automatically suitable for every incense method. Confirm whether the recipient uses charcoal, an electric device or another purpose-made system, and follow the instructions for both the product and the device. If you include a burner, obtain its actual specifications and instructions as a separate item. Do not assume that a photograph of a full arrangement means a burner, charcoal, tongs or power adapter is included in the order.",
            ar: "المبخرة الزخرفية ليست بالضرورة مناسبة لكل طريقة تبخير. تأكد مما إذا كان الشخص يستخدم الفحم أو جهازاً كهربائياً أو نظاماً آخر مخصصاً، واتبع تعليمات المنتج والأداة معاً. وإذا أضفت مبخرة، فاطلب مواصفاتها وتعليماتها بوصفها قطعة مستقلة. ولا تفترض أن صورة التنسيق تعني شمول المبخرة أو الفحم أو الملقط أو محول الكهرباء في الطلب.",
          },
          {
            en: "Keep the safety information simple and usable. Abu Dhabi Police's published Civil Defence guidance warns against leaving incense burners unattended or close to items that can burn. Follow the device instructions, keep heat away from garments and gift packaging, and allow equipment to cool fully before handling or storing it. Include the instructions with the gift rather than replacing them with a decorative card. Never demonstrate a hot burner inside the gift box or amongst its contents.",
            ar: "اجعل معلومات الاستخدام الآمن واضحة. تحذّر إرشادات الدفاع المدني المنشورة لدى شرطة أبوظبي من ترك المباخر من دون متابعة أو قرب المواد القابلة للاشتعال. اتبع تعليمات الجهاز، وأبعد الحرارة عن الملابس والتغليف، واترك الأداة تبرد تماماً قبل لمسها أو تخزينها. أرفق التعليمات بالهدية ولا تستبدلها ببطاقة زخرفية. ولا تُجرِ تجربة لمبخرة ساخنة داخل صندوق الهدية أو بين محتوياته.",
          },
        ],
      },
      {
        heading: {
          en: "Compare quantity and scent without overpromising",
          ar: "قارن الكمية والرائحة من دون وعود مطلقة",
        },
        paragraphs: [
          {
            en: "Use the declared net quantity to understand the offer, and check whether a quoted weight describes the contents rather than the jar and packaging. When comparing two options, note the unit and the material description alongside the price. Do not promise a fixed number of uses unless there is reliable product-specific guidance; the amount used and the intended method need to be understood first. A large presentation box is not evidence of a larger quantity of incense.",
            ar: "اعتمد الكمية الصافية المعلنة لفهم العرض، وتأكد من أن الوزن يخص المحتوى لا العبوة والتغليف. عند مقارنة خيارين، سجّل الوحدة ووصف المادة إلى جانب السعر. ولا تعد بعدد ثابت من الاستخدامات ما لم توجد إرشادات موثوقة للمنتج نفسه؛ فطريقة الاستخدام والكمية في المرة تحتاجان إلى فهم أولاً. وكبر صندوق العرض لا يثبت زيادة كمية البخور.",
          },
          {
            en: "Describe scent as a preference rather than a performance guarantee. A recipient may enjoy a woody emphasis, a floral blend or a gentler impression, but a product name cannot tell you exactly how it will be experienced in their room. Where sampling is possible, compare the actual options in a suitable setting with the seller's guidance. If it is not possible, choose from a known preference or let the recipient take part in the selection.",
            ar: "قدّم وصف الرائحة بوصفه تفضيلاً لا ضماناً للأداء. قد يحب الشخص الطابع الخشبي أو مزيجاً زهرياً أو حضوراً أهدأ، لكن الاسم لا يحدد بدقة تجربته داخل غرفته. إذا أمكنت التجربة، فقارن الخيارات الفعلية في مكان مناسب وفق إرشادات البائع. وإذا تعذرت، فاستند إلى تفضيل تعرفه أو أشرك المستلم في الاختيار.",
          },
        ],
      },
      {
        heading: {
          en: "Pack a complete, clearly labelled gift",
          ar: "قدّم هدية مكتملة وواضحة البيانات",
        },
        paragraphs: [
          {
            en: "Keep the incense in its original closed container with its identifying information. If it accompanies clothes, jewellery or tasbih, use separate compartments and do not scent the other pieces before gifting. A household may want to choose when to use the fragrance. List every included item on your order, including any confirmed accessory, and keep the personal note separate from instructions. The gift should be easy to unpack without spilling loose material over a garment.",
            ar: "أبقِ البخور في عبوته الأصلية المغلقة مع بياناته. وإذا رافق ملابس أو حلياً أو مسبحة، فاستخدم أقساماً منفصلة ولا تعطر القطع الأخرى قبل الإهداء؛ فقد يرغب أهل البيت في اختيار وقت استعمال الرائحة. أدرج كل قطعة مشمولة في الطلب، بما فيها الملحقات المؤكدة، وافصل الرسالة الشخصية عن تعليمات الاستعمال. وينبغي أن يسهل فتح الهدية من دون تناثر المواد على الملابس.",
          },
          {
            en: "Explore Al Mutalib and the oud collection to begin your selection, then confirm the current item details and availability. Ask about delivery for the actual destination and read the applicable returns information before approving the order. The strongest gift is not necessarily the most elaborate set. It is the one whose contents, use and scent direction make sense for the household receiving it, supported by a clear description and a considered message.",
            ar: "ابدأ بصفحة المطالب ومجموعة العود، ثم أكّد تفاصيل القطعة الحالية وتوفرها. استفسر عن توصيل الطلب إلى عنوانه الفعلي واقرأ شروط الإرجاع قبل الاعتماد. ليست الهدية الأنسب دائماً أكثر الأطقم زخرفة؛ بل هي التي يفهم أهل البيت محتوياتها واستخدامها وطابع رائحتها، وترافقها معلومات واضحة وكلمة مدروسة.",
          },
        ],
      },
    ],
    relatedProducts: [],
    relatedGuides: [
      "attar-and-dehn-al-oud",
      "packing-fragrance-clothes-jewellery",
      "ramadan-gifts-abu-dhabi-guide",
    ],
    relatedLinks: [
      {
        href: "/brands/al-mutalib",
        label: { en: "Explore Al Mutalib", ar: "استكشف المطالب" },
      },
      {
        href: "/collections/oud",
        label: { en: "Explore oud and bakhoor", ar: "استكشف العود والبخور" },
      },
      {
        href: "/ramadan-gifts",
        label: { en: "Plan a Ramadan gift", ar: "خطّط لهدية رمضانية" },
      },
      {
        href: "/delivery",
        label: {
          en: "Read delivery information",
          ar: "اطّلع على معلومات التوصيل",
        },
      },
    ],
    sources: [
      {
        title: {
          en: "NParks: Aquilaria malaccensis",
          ar: "NParks: شجرة Aquilaria malaccensis",
        },
        url: "https://www.nparks.gov.sg/FloraFaunaWeb/Flora/2/7/2718",
        supports: {
          en: "Botanical context for fragrant agarwood used in incense and perfumery; no medical claims are made.",
          ar: "السياق النباتي للخشب العطري المستخدم في البخور والعطور، من دون ادعاءات طبية.",
        },
      },
      {
        title: {
          en: "Ajmal: a manufacturer example of bakhoor composition",
          ar: "أجمل: مثال مصنّع على تركيب أحد أنواع البخور",
        },
        url: "https://in.ajmal.com/products/dakhoon-al-safa-dakhoon-perfume-200gms/",
        supports: {
          en: "A specific example of wood infused with oils, not a universal formula or an Al Mutalib specification.",
          ar: "مثال محدد لخشب مع زيوت عطرية، وليس وصفاً لجميع المنتجات أو مواصفة للمطالب.",
        },
      },
      {
        title: {
          en: "Abu Dhabi Police: Civil Defence Ramadan guidance",
          ar: "شرطة أبوظبي: إرشادات الدفاع المدني لرمضان",
        },
        url: "https://www.adpolice.gov.ae/en/Media-Center/News/2021/06/30/Civil-Defense-Confirms-its-readiness-for-Ramadan",
        supports: {
          en: "Keeping incense burners attended and away from flammable items; device instructions remain essential.",
          ar: "متابعة المباخر وإبعادها عن المواد القابلة للاشتعال، مع ضرورة اتباع تعليمات الجهاز.",
        },
      },
    ],
    status: "published",
    sample: false,
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02",
  },
  {
    slug: "choosing-tasbih-gift",
    category: "gifts",
    title: {
      en: "Choosing a tasbih gift: beads, feel and personal details",
      ar: "اختيار المسبحة هدية: الخرز والملمس والتفاصيل الشخصية",
    },
    excerpt: {
      en: "Choose a tasbih by the recipient's preference, bead count, dimensions and documented material, with thoughtful presentation.",
      ar: "اختر المسبحة وفق تفضيل المستلم وعدد الخرز وأبعاده والمادة المعلنة، ثم قدّمها بتغليف مدروس ورسالة مناسبة.",
    },
    image: "/images/gifting.webp",
    readingMinutes: 5,
    sections: [
      {
        heading: {
          en: "Ask whether it is a gift the person wants",
          ar: "تأكد أنها هدية يرغب فيها الشخص",
        },
        paragraphs: [
          {
            en: "A tasbih can be a personal Ramadan gift when it reflects the recipient's own practice and preference. Start by finding out whether they use one and what they like about the one they already have. Some people prefer a compact strand; others enjoy larger beads or a particular feel in the hand. Do not add a tasbih to a box merely because it looks appropriate to the season. Its purpose should be clear to the person receiving it.",
            ar: "قد تكون المسبحة هدية رمضانية شخصية حين توافق عادة المستلم وتفضيله. ابدأ بمعرفة ما إذا كان يستخدمها، وما الذي يعجبه في مسبحته الحالية. فقد يفضّل خرزاً صغيراً يسهل حمله، أو يميل إلى حبات أكبر وملمس معين في اليد. لا تضف المسبحة إلى العلبة لمجرد أنها تبدو مرتبطة بالموسم؛ اجعل اختيارها ذا معنى واضح لصاحبها.",
          },
          {
            en: "Ask a gentle, practical question rather than making assumptions about devotion. You might ask whether they prefer a short or long strand, a quiet colour or something more decorative. If the gift is for a colleague or a broad group of recipients, consider offering a choice where the process allows it. A well-chosen object can express care without suggesting how someone should observe Ramadan or placing an expectation on how they use the gift.",
            ar: "اسأل سؤالاً لطيفاً وعملياً من دون افتراض درجة التدين: هل يفضّل مسبحة قصيرة أم طويلة؟ لوناً هادئاً أم تفاصيل أكثر زخرفة؟ وإذا كانت الهدية لزميل أو لمجموعة متنوعة، ففكّر في إتاحة اختيار متى أمكن. يمكن للهدية أن تعبّر عن الاهتمام من دون أن تُملي على الشخص كيفية قضاء رمضان أو تضع عليه توقعاً بشأن استخدامها.",
          },
        ],
      },
      {
        heading: {
          en: "Choose the count the recipient prefers",
          ar: "اختر عدد الحبات الذي يفضله المستلم",
        },
        paragraphs: [
          {
            en: "Thirty-three and ninety-nine beads are familiar tasbih formats; the Metropolitan Museum of Art discusses both in its record of a historical strand. That background is useful for recognising the options, but it does not establish which one is right for a particular person. Ask for the recipient's preferred count and confirm what the seller is counting. Decorative spacers, an end piece and a tassel may be described separately from the main beads.",
            ar: "من الأشكال المعروفة للمسابح ما يضم ثلاثاً وثلاثين أو تسعاً وتسعين حبة، ويذكر متحف المتروبوليتان العددين في سجل لمسبحة تاريخية. يفيد هذا السياق في التعرف إلى الخيارات، لكنه لا يحدد ما يناسب كل شخص. اسأل عن العدد المفضل وتأكّد مما يحتسبه البائع ضمنه؛ فقد تُذكر الفواصل والقطعة الطرفية والشرابة منفصلة عن الخرز الأساسي.",
          },
          {
            en: "If you are comparing two listings, record the main bead count, bead dimensions and full strand dimensions together. A larger count does not tell you the size of each bead or how the strand will feel. Likewise, a photograph of a coiled tasbih may conceal its overall length. Request the missing measurements rather than choosing by how much space it occupies in a presentation box. Count and proportion are separate decisions.",
            ar: "عند مقارنة عرضين، سجّل عدد الحبات الأساسية وأبعادها وطول المسبحة كاملة. فالعدد الأكبر لا يوضح حجم كل حبة أو إحساس المسبحة في اليد. وقد تخفي صورة المسبحة ملتفة طولها الحقيقي. اطلب القياسات الناقصة بدلاً من الاختيار بحسب المساحة التي تشغلها داخل العلبة. العدد والتناسب قراران مختلفان.",
          },
        ],
      },
      {
        heading: {
          en: "Look closely at shape and handling",
          ar: "انتبه إلى الشكل وسهولة الاستخدام",
        },
        paragraphs: [
          {
            en: "Consider the shape the recipient prefers: round, oval or another clearly described form. Ask for the bead width and length in a stated unit, along with the overall weight if it is available. A close photograph can help show the finish, but it cannot fully communicate weight or texture. If a representative sample can be handled, assess the ease of moving the beads gently rather than pulling the string or tassel to test it.",
            ar: "راعِ شكل الحبة المفضل: مستديرة أو بيضاوية أو غير ذلك من الأشكال الموصوفة بوضوح. اطلب عرض الحبة وطولها بوحدة محددة، والوزن الإجمالي إن توفر. توضح الصورة القريبة بعض تفاصيل التشطيب، لكنها لا تنقل الوزن والملمس بالكامل. وإذا أمكن تجربة عينة، فقيّم سهولة تحريك الحبات برفق، ولا تشد الخيط أو الشرابة لاختبارها.",
          },
          {
            en: "Look at the practical details as part of the gift. Are the spacers easy to distinguish? Is the tassel a style the recipient likes? Does the end piece make sense for their preferred way of holding the strand? A highly decorated option may be attractive on display but less suited to someone who prefers simplicity. Ask the seller about construction and any available care or repair guidance instead of assuming that every strand can be adjusted or restrung through the same service.",
            ar: "راجع التفاصيل العملية أيضاً: هل يسهل تمييز الفواصل؟ وهل تعجب الشرابة صاحب الهدية؟ وهل تناسب القطعة الطرفية طريقته المفضلة في الإمساك بالمسبحة؟ قد يكون التصميم المزخرف جميلاً للعرض لكنه أقل ملاءمة لمن يحب البساطة. اسأل عن طريقة الصنع وإرشادات العناية أو الإصلاح المتاحة، ولا تفترض إمكان تعديل كل مسبحة أو إعادة نظمها بالخدمة نفسها.",
          },
        ],
      },
      {
        heading: {
          en: "Get a clear material description",
          ar: "اطلب وصفاً واضحاً للمادة",
        },
        paragraphs: [
          {
            en: "The material should be stated plainly for the beads and any metal or decorative parts. A colour, polished surface or traditional trade name is not enough to identify a substance. Ask what the seller means by the name and whether the piece includes a coating, colouring or other treatment where relevant. If natural origin or a specific material is important, request supporting information. Do not treat weight, warmth in the hand or a photograph as proof of authenticity.",
            ar: "ينبغي ذكر مادة الخرز وأي أجزاء معدنية أو زخرفية بوضوح. فاللون أو السطح المصقول أو الاسم التجاري التقليدي لا تكفي لتحديد المادة. اسأل عما يقصده البائع بالاسم، وعن وجود طلاء أو تلوين أو معالجة عندما يكون ذلك متعلقاً بالقطعة. وإذا كان المنشأ الطبيعي أو نوع المادة مهماً، فاطلب ما يدعمه. ولا تجعل الوزن أو الإحساس في اليد أو الصورة دليلاً قاطعاً على الأصالة.",
          },
          {
            en: "Avoid paying for an unverified story about rarity, age or geographic origin when your real priority is a comfortable, attractive gift. Those claims require evidence of their own. A clearly described manufactured material may suit someone better than a costly item with unclear information. Make the decision around documented details and the recipient's taste, then compare the complete price. Presentation, personalisation and any delivery cost should be confirmed separately if they are not explicitly included.",
            ar: "لا تدفع مقابل قصة غير موثقة عن الندرة أو العمر أو المنشأ إذا كان هدفك الأساسي هدية جميلة ومريحة؛ فهذه الادعاءات تحتاج إلى أدلتها الخاصة. وقد تناسب مادة مصنّعة موصوفة بوضوح شخصاً أكثر من قطعة مرتفعة السعر غامضة البيانات. ابنِ قرارك على المعلومات والذوق، ثم قارن التكلفة كاملة، مع تأكيد التغليف والتخصيص والتوصيل إذا لم تكن مشمولة صراحة.",
          },
        ],
      },
      {
        heading: {
          en: "Personalise the presentation with care",
          ar: "خصّص طريقة التقديم بعناية",
        },
        paragraphs: [
          {
            en: "A name on a card or on suitable packaging can make the gift personal without changing the object itself. Only choose printing or engraving when the service is confirmed for the particular item or box. Ask to see the wording at its final size and check Arabic spelling, letter connections and alignment. Do not assume a name can be added to the beads or end piece without affecting the material or construction. Agree the location of any personalisation before production.",
            ar: "قد يمنح الاسم على بطاقة أو تغليف مناسب الهدية طابعاً شخصياً من دون تغيير المسبحة نفسها. اختر الطباعة أو النقش فقط بعد تأكيد الخدمة للقطعة أو العلبة المقصودة. اطلب رؤية النص بالحجم النهائي وراجع الإملاء العربي واتصال الحروف والمحاذاة. لا تفترض إمكان إضافة الاسم إلى الخرز أو القطعة الطرفية من دون تأثير في المادة أو البناء. اتفق على موضع التخصيص قبل التنفيذ.",
          },
          {
            en: "Keep the message warm and proportionate to your relationship. A simple wish for a peaceful Ramadan may suit the gift better than a long passage. If you choose religious text, check its accuracy and the suitability of placing it on packaging that may be discarded. There is no need to attach a spiritual promise to the material or bead count. The value of the gesture can rest in remembering the person and choosing something they have said they would enjoy.",
            ar: "اجعل الرسالة دافئة ومناسبة للعلاقة. قد تكون أمنية قصيرة برمضان مليء بالطمأنينة أنسب من نص طويل. وإذا اخترت نصاً دينياً، فراجع صحته وملاءمة وضعه على تغليف قد يُستغنى عنه. لا حاجة إلى ربط مادة المسبحة أو عدد حباتها بوعد روحي. يكفي أن تعبّر الهدية عن تذكّرك للشخص واختيار شيء أبدى رغبة في اقتنائه.",
          },
        ],
      },
      {
        heading: {
          en: "Protect the strand and keep its information",
          ar: "احمِ المسبحة واحتفظ بمعلوماتها",
        },
        paragraphs: [
          {
            en: "Pack the tasbih in its own clean compartment or suitable pouch so it is not compressed beneath a bottle or caught in jewellery. Do not pull it tight around the display to create a particular shape. Keep any fragrance closed and separate, and leave the beads unscented unless the maker explicitly supplies the item that way. Ask for material-specific care instructions; a cleaning method suitable for one strand should not automatically be applied to another with different beads, string or decoration.",
            ar: "ضع المسبحة في قسم نظيف مستقل أو كيس مناسب كي لا تنضغط تحت زجاجة أو تتشابك مع الحلي. ولا تشدّها حول قاعدة العرض للحصول على شكل معين. أبقِ العطر مغلقاً وبعيداً عنها، ولا تعطر الخرز إلا إذا كانت القطعة مصممة وموردة بهذه الطريقة. اطلب تعليمات العناية بحسب المادة، ولا تعمم طريقة تنظيف مسبحة على أخرى تختلف في الخرز أو الخيط أو الزينة.",
          },
          {
            en: "Before confirming a tasbih gift through Arabian Souq, check that the actual option is available and that its count, dimensions, material and included presentation are documented. Keep any product note and the current order terms with your records. If it is part of a larger set, make sure the recipient can remove it easily without unwrapping every other item. A considered tasbih gift is complete when it feels personal, its details are clear and its presentation supports the way it will be used.",
            ar: "قبل تأكيد هدية المسبحة عبر السوق العربي، تحقّق من توفر الخيار الفعلي ومن توثيق العدد والأبعاد والمادة والتغليف المشمول. احتفظ بمعلومات المنتج وشروط الطلب الحالية. وإذا كانت ضمن طقم أكبر، فتأكد من إمكان إخراجها بسهولة من دون فك جميع القطع الأخرى. تكتمل الهدية حين تكون شخصية المعنى وواضحة التفاصيل ومقدمة بطريقة تساعد على استخدامها.",
          },
        ],
      },
    ],
    relatedProducts: [],
    relatedGuides: [
      "arabic-ramadan-gift-messages",
      "packing-fragrance-clothes-jewellery",
      "ramadan-gifts-abu-dhabi-guide",
    ],
    relatedLinks: [
      {
        href: "/collections/gifts",
        label: { en: "Explore gifting", ar: "استكشف الهدايا" },
      },
      {
        href: "/gift-builder",
        label: { en: "Plan a personal gift", ar: "نسّق هدية شخصية" },
      },
      {
        href: "/ramadan-gifts",
        label: { en: "Explore Ramadan gifting", ar: "اكتشف الهدايا الرمضانية" },
      },
      {
        href: "/care",
        label: { en: "Read care guidance", ar: "اطّلع على إرشادات العناية" },
      },
    ],
    sources: [
      {
        title: {
          en: "The Metropolitan Museum of Art: strand of beads",
          ar: "متحف المتروبوليتان: سجل مجموعة خرز",
        },
        url: "https://www.metmuseum.org/art/collection/search/450818",
        supports: {
          en: "Historical context for thirty-three and ninety-nine bead formats; the practical selection advice is original editorial guidance.",
          ar: "السياق التاريخي للمسابح ذات الثلاث والثلاثين والتسع والتسعين حبة؛ أما نصائح الاختيار فصياغة تحريرية أصلية.",
        },
      },
    ],
    status: "published",
    sample: false,
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02",
  },
  {
    slug: "packing-fragrance-clothes-jewellery",
    category: "gifts",
    title: {
      en: "How to pack fragrance, clothing and jewellery in one gift",
      ar: "كيف تغلّف العطر والملابس والحلي في هدية واحدة؟",
    },
    excerpt: {
      en: "Create a coordinated gift while keeping bottles secure, garments protected and small pieces easy to find and use.",
      ar: "نسّق هدية متكاملة مع تثبيت الزجاجات وحماية الملابس وترتيب القطع الصغيرة بحيث يسهل العثور عليها واستخدامها.",
    },
    image: "/images/gifting.webp",
    readingMinutes: 5,
    sections: [
      {
        heading: {
          en: "Plan the contents before choosing the box",
          ar: "حدّد المحتويات قبل اختيار العلبة",
        },
        paragraphs: [
          {
            en: "A coordinated gift can bring together an Al Rida garment, a 10 Stone jewellery piece, an Al Mutalib fragrance or a tasbih, when the actual selected items are available. Begin with their real dimensions and packaging, not a box you hope to fill. List each item, the exact variant and what accompanies it. A bottle, a garment and a small accessory need different kinds of support, even when their colours work beautifully together.",
            ar: "يمكن أن تجمع الهدية قطعة ملابس من الرضا وحلياً من 10 ستون وعطراً من المطالب أو مسبحة، عند توفر الخيارات المحددة فعلياً. ابدأ بأبعاد القطع وعبواتها الحقيقية، لا بعلبة تحاول ملأها لاحقاً. دوّن كل قطعة وخيارها الدقيق وما يرافقها. فالزجاجة والملابس والإكسسوار الصغير تحتاج إلى أشكال مختلفة من الحماية، حتى إن بدت ألوانها متناسقة جداً.",
          },
          {
            en: "Decide how the gift will reach its recipient. Handing it over during a visit and sending it through a delivery network are different packing situations. A decorative tray may work for a careful handover but need a secure enclosure for transport. Keep the presentation box and any outer transport packaging as separate decisions. Ask the seller what is actually included in the packing service and confirm any extra cost before approving the finished arrangement.",
            ar: "حدّد طريقة وصول الهدية: حملها أثناء زيارة يختلف عن إرسالها عبر التوصيل. فقد يناسب ترتيب على صينية تسليماً مباشراً بعناية، لكنه يحتاج إلى غلاف محكم للنقل. افصل بين قرار علبة العرض وقرار التغليف الخارجي. واسأل البائع عما يشمله تجهيز الهدية فعلياً، وأكّد أي تكلفة إضافية قبل اعتماد التنسيق النهائي.",
          },
        ],
      },
      {
        heading: {
          en: "Give fragrance a separate protective space",
          ar: "خصّص للعطر مساحة حماية مستقلة",
        },
        paragraphs: [
          {
            en: "Keep fragrance in its original properly closed container and retain its product information. DHL's packing guidance recommends leak-resistant containment, individual protection and a rigid outer box; it also notes that transport orientation cannot be guaranteed. The practical implication for a mixed gift is to isolate the bottle from clothing and small accessories rather than relying on an upright display. The actual shipping method and any carrier requirements still need confirmation for that product.",
            ar: "احتفظ بالعطر في عبوته الأصلية المغلقة بصورة صحيحة مع معلوماته. توصي إرشادات DHL باحتواء مقاوم للتسرّب وحماية منفصلة وصندوق خارجي صلب، وتوضح أن اتجاه الطرد أثناء النقل لا يمكن ضمانه. لذلك اعزل الزجاجة عن الملابس والقطع الصغيرة ولا تعتمد على وضعها قائماً للعرض فقط. وتبقى طريقة الشحن ومتطلبات الناقل بحاجة إلى تأكيد للمنتج نفسه.",
          },
          {
            en: "Do not open or decant a bottle just to make it fit a chosen container. That changes the presentation and can remove important identifying information. Use an appropriate insert or separate compartment that supports the bottle without pressing on its cap or dispenser. Keep the neck and closure easy to inspect before packing. If a seller prepares the gift, ask for confirmation of the actual bottle and quantity, not only a photograph of the closed outer box.",
            ar: "لا تفتح الزجاجة أو تنقل محتواها إلى عبوة أخرى لمجرد ملاءمة صندوق معين؛ فقد يغيّر ذلك تقديم المنتج ويفقده معلوماته الأصلية. استخدم حاملاً مناسباً أو قسماً منفصلاً يثبّتها من دون ضغط على الغطاء أو أداة التطبيق. اجعل موضع الإغلاق سهل الفحص قبل التجهيز. وإذا تولّى البائع التغليف، فاطلب تأكيد الزجاجة والكمية الفعليتين، لا صورة الصندوق المغلق وحده.",
          },
        ],
      },
      {
        heading: {
          en: "Keep the garment clean, supported and easy to unfold",
          ar: "احفظ الملابس نظيفة وسهلة الفتح",
        },
        paragraphs: [
          {
            en: "Check the garment's own care instructions before preparing it for the box. Keep labels and any supplied care information with the item. Fold according to the garment's construction, allowing space for decoration rather than forcing a thick embroidered area under a heavy object. Use clean, suitable protective wrapping and keep the fabric clear of exposed fastenings or rough edges. If a crease needs attention, follow the garment's instructions instead of applying a general ironing or steaming rule.",
            ar: "راجع تعليمات القطعة قبل تجهيزها، واترك بطاقاتها وأي إرشادات مرفقة معها. اطوِها بما يناسب بناءها، واترك مساحة للزينة بدلاً من ضغط موضع مطرّز تحت جسم ثقيل. استخدم تغليفاً نظيفاً مناسباً، وأبعد القماش عن الأقفال المكشوفة والحواف الخشنة. وإذا احتاجت ثنية إلى معالجة، فاتبع تعليمات القطعة بدلاً من تطبيق قاعدة عامة للكي أو البخار.",
          },
          {
            en: "Avoid using the garment itself as cushioning for a bottle or jewellery box. The recipient should be able to lift out the clothing without discovering small objects hidden in its folds. If a shayla, belt or inner layer is included, identify it clearly and keep the set together in a way that is easy to understand. Do not remove a necessary accessory to achieve a cleaner-looking photograph; the gift needs to be complete when it is opened.",
            ar: "لا تستخدم الملابس نفسها وسادة لزجاجة أو علبة حلي. ينبغي أن يستطيع المستلم إخراجها من دون العثور على قطع صغيرة مخفية بين طياتها. وإذا شمل الطلب شيلة أو حزاماً أو طبقة داخلية، فبيّنها واحفظها معاً بطريقة مفهومة. ولا تحذف إكسسواراً لازماً للحصول على صورة أبسط؛ فالمهم أن تكون الهدية مكتملة عند فتحها.",
          },
        ],
      },
      {
        heading: {
          en: "Secure jewellery and tasbih individually",
          ar: "ثبّت الحلي والمسبحة كلّاً على حدة",
        },
        paragraphs: [
          {
            en: "Place jewellery in its own suitable case or compartment, with a chain arranged so it does not tangle around other objects. Protect raised settings and fastenings from touching the garment. GIA recommends separate padded protection and avoiding perfume contact for jewellery. This supports a simple packing rule: the fragrance belongs in its own space, even when the jewellery and bottle are intended to be enjoyed as part of the same gift.",
            ar: "ضع الحلي في علبتها أو في قسم مناسب، ورتّب السلسلة كي لا تتشابك مع قطع أخرى. اعزل الترصيعات والأقفال البارزة عن الملابس. توصي GIA بحماية مبطنة منفصلة للحلي وتجنّب ملامسة العطر، ولذلك يُفضّل أن تكون للعطر مساحة مستقلة حتى عندما يكون مقصوداً تقديمه مع الحلي في الهدية نفسها.",
          },
          {
            en: "A tasbih also needs its own space. Arrange it without tension on the thread or tassel and keep it clear of bottle closures, hooks and jewellery chains. Include its specific material and care information where supplied. Do not hide the smallest item beneath loose filler simply because it completes the colour scheme. Think through the order of opening: the recipient should see what is included and be able to remove each part without pulling on another.",
            ar: "تحتاج المسبحة أيضاً إلى مكان مستقل. رتّبها من دون شدّ الخيط أو الشرابة، وأبعدها عن أغطية الزجاجات والخطافات والسلاسل. أرفق معلومات مادتها والعناية بها عند توفرها. ولا تُخفِ أصغر قطعة تحت الحشو لمجرد تحسين تناسق اللون. فكّر في ترتيب الفتح بحيث يرى المستلم المحتويات ويخرج كل قطعة من دون شدّ الأخرى.",
          },
        ],
      },
      {
        heading: {
          en: "Use a card to connect the pieces",
          ar: "اجعل البطاقة رابطاً بين القطع",
        },
        paragraphs: [
          {
            en: "A short note can explain the thought behind the combination without scenting the packaging or adding more objects. You might mention the colour the recipient enjoys or the occasion you hope they will wear the garment for. Keep the personal message separate from practical information such as care notes and the item list. If the recipient needs a record without a visible price, ask whether that option is available; do not assume the invoice arrangement will happen automatically.",
            ar: "يمكن لرسالة قصيرة أن توضح سبب التنسيق من دون تعطير التغليف أو زيادة عدد القطع. اذكر لوناً يحبه الشخص أو المناسبة التي تخيّلت أن يرتدي فيها الهدية. افصل الكلمة الشخصية عن المعلومات العملية، مثل تعليمات العناية وقائمة المحتويات. وإذا أردت مستنداً للمستلم لا يظهر السعر، فاسأل عن توفره ولا تفترض أن ترتيب الفاتورة سيتم تلقائياً.",
          },
          {
            en: "Review Arabic and English names at their final printed size, and check that a card will be visible when the box is opened. If several gifts are being prepared, assign each an order reference so that the correct name stays with the correct contents. Avoid placing personal contact information on decorative surfaces that do not need it. A clear outer delivery label and a separate gift card usually serve different purposes and should be prepared accordingly.",
            ar: "راجع الأسماء العربية والإنجليزية بحجم الطباعة النهائي، وتأكد من ظهور البطاقة عند الفتح. وإذا جهزت عدة هدايا، فامنح كل واحدة مرجعاً يربط الاسم الصحيح بالمحتويات الصحيحة. ولا تضع معلومات اتصال شخصية على سطح زخرفي لا يحتاج إليها. فملصق التوصيل الخارجي وبطاقة الهدية يخدمان غرضين مختلفين، وينبغي إعدادهما على هذا الأساس.",
          },
        ],
      },
      {
        heading: {
          en: "Check the finished gift before handover",
          ar: "راجع الهدية كاملة قبل التسليم",
        },
        paragraphs: [
          {
            en: "Use the agreed item list for a final visual check. Confirm every variant, quantity, included accessory and personalised name. The lid should close without pressure on the contents, and no item should move freely into another compartment during ordinary handling. Keep protective materials in place for the journey even if removing them makes a photograph look cleaner. A presentation photograph can document the arrangement, but it is not a substitute for suitable packing or a carrier's requirements.",
            ar: "استخدم قائمة المحتويات المتفق عليها في المراجعة الأخيرة. تأكد من كل خيار وكمية وإكسسوار واسم مخصص. ينبغي أن يُغلق الغطاء من دون ضغط، وألا تتحرك قطعة بحرية إلى قسم آخر أثناء المناولة المعتادة. اترك مواد الحماية خلال الطريق حتى لو بدت الصورة أجمل من دونها. تساعد صورة الهدية في توثيق التنسيق، لكنها لا تغني عن التغليف المناسب أو متطلبات الناقل.",
          },
          {
            en: "For delivery, confirm the actual address, access instructions, recipient contact details and order-specific timing through the normal order process. Read the current delivery and returns information before approving a personalised set. Keep the agreed contents and any approvals with your records. When the gift arrives, its success should be apparent in simple details: the garment is easy to unfold, the bottle is identified and closed, the small pieces are protected and the message belongs to the right person.",
            ar: "عند التوصيل، ثبّت العنوان وتعليمات الدخول وبيانات التواصل مع المستلم والتوقيت الخاص بالطلب ضمن إجراءات الشراء. اقرأ معلومات التوصيل والإرجاع الحالية قبل اعتماد طقم مخصص، واحتفظ بالمحتويات والموافقات المتفق عليها. تظهر جودة التجهيز في تفاصيل بسيطة عند الوصول: ملابس يسهل فتحها، وزجاجة معروفة ومغلقة، وقطع صغيرة محمية، ورسالة تخص الشخص الصحيح.",
          },
        ],
        bullets: [
          {
            en: "Each item matches the confirmed size, colour, material description and quantity.",
            ar: "تطابق كل قطعة المقاس واللون ووصف المادة والكمية المؤكدة.",
          },
          {
            en: "Fragrance, fabric and small accessories have separate protective spaces.",
            ar: "للعطر والقماش والقطع الصغيرة مساحات حماية منفصلة.",
          },
          {
            en: "Instructions and included accessories remain with their products.",
            ar: "تبقى التعليمات والملحقات المشمولة مع منتجاتها.",
          },
          {
            en: "The card, recipient and delivery record match before the box is closed.",
            ar: "تتطابق البطاقة والمستلم وسجل التوصيل قبل إغلاق العلبة.",
          },
        ],
      },
    ],
    relatedProducts: [],
    relatedGuides: [
      "choosing-jewellery-gift",
      "choosing-tasbih-gift",
      "corporate-ramadan-gift-planning",
      "arabic-ramadan-gift-messages",
    ],
    relatedLinks: [
      {
        href: "/gift-builder",
        label: { en: "Plan your gift combination", ar: "نسّق هديتك" },
      },
      {
        href: "/collections/gifts",
        label: { en: "Explore gifting", ar: "استكشف الهدايا" },
      },
      {
        href: "/care",
        label: { en: "Read care guidance", ar: "اطّلع على إرشادات العناية" },
      },
      {
        href: "/delivery",
        label: { en: "Check delivery information", ar: "راجع معلومات التوصيل" },
      },
    ],
    sources: [
      {
        title: {
          en: "DHL: packing cosmetics for shipping",
          ar: "DHL: تغليف مستحضرات التجميل للشحن",
        },
        url: "https://www.dhl.com/discover/en-global/logistics-advice/import-export-advice/shipping-cosmetics-overseas",
        supports: {
          en: "Liquid containment, individual cushioning, rigid outer packaging and the limits of upright handling; carrier acceptance must be confirmed separately.",
          ar: "احتواء السوائل وحماية القطع والتغليف الخارجي وحدود ضمان اتجاه الطرد؛ ويحتاج قبول الناقل إلى تأكيد مستقل.",
        },
      },
      {
        title: {
          en: "GIA: tips on caring for jewellery",
          ar: "GIA: إرشادات العناية بالحلي",
        },
        url: "https://www.gia.edu/gia-news-research-tips-caring-jewelry",
        supports: {
          en: "Separating and padding jewellery, and keeping perfume away from its surfaces.",
          ar: "فصل الحلي وحمايتها بالتبطين وإبعاد العطر عن أسطحها.",
        },
      },
    ],
    status: "published",
    sample: false,
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02",
  },
  {
    slug: "corporate-ramadan-gift-planning",
    category: "gifts",
    title: {
      en: "Planning corporate Ramadan gifts in Abu Dhabi",
      ar: "التخطيط لهدايا الشركات الرمضانية في أبوظبي",
    },
    excerpt: {
      en: "A practical brief for quantities, product choices, branding, approvals and delivery, with clear decisions before a bulk order is confirmed.",
      ar: "طريقة عملية لتحديد الكميات والمنتجات والهوية البصرية والموافقات والتوصيل قبل تأكيد طلب هدايا للشركة.",
    },
    image: "/images/gifting.webp",
    readingMinutes: 6,
    sections: [
      {
        heading: {
          en: "Write one brief before requesting options",
          ar: "اكتب موجزاً واضحاً قبل طلب الخيارات",
        },
        paragraphs: [
          {
            en: "A corporate Ramadan gift project becomes easier when everyone is working from the same brief. State who the gifts are for, why they are being given, the approximate quantity, the total budget and the intended handover date. Separate gifts for an office reception from individual home deliveries, because they require different arrangements. Name one person who can collect decisions and approve the final contents, artwork and quantities. A clear brief reduces repeated changes and makes supplier responses easier to compare.",
            ar: "يسهل مشروع الهدايا الرمضانية للشركة عندما يعمل الجميع وفق موجز واحد. حدّد المستلمين وسبب الإهداء والكمية التقريبية والميزانية الإجمالية وموعد التسليم المطلوب. وافصل بين الهدايا المرسلة إلى مقر واحد والهدايا الموصلة إلى منازل متعددة، لأن ترتيباتهما تختلف. عيّن شخصاً يجمع القرارات ويعتمد المحتويات والتصميم والكميات النهائية؛ فوضوح الموجز يقلل التعديلات المتكررة ويسهّل مقارنة العروض.",
          },
          {
            en: "Begin with the people receiving the gifts, not only the company's logo. A mixed group may have different fragrance preferences, clothing sizes or interest in a tasbih. If recipient choice is practical, offer a small number of genuinely available options. If it is not, choose a concept whose suitability you can establish without collecting unnecessary personal information. Follow your organisation's own gifting and purchasing procedures, and allow the internal decision-maker to settle any recipient restrictions before supplier work begins.",
            ar: "ابدأ بمن سيستلمون الهدايا، لا بشعار الشركة وحده. فقد تختلف المجموعة في العطر المفضل أو مقاسات الملابس أو الرغبة في المسبحة. إذا أمكن إتاحة الاختيار، فاجعله بين عدد محدود من خيارات متوفرة فعلاً. وإذا تعذر، فاختر فكرة تستطيع التأكد من ملاءمتها من دون جمع معلومات شخصية لا تحتاج إليها. اتبع إجراءات مؤسستك للإهداء والشراء واحسم أي قيود تخص المستلمين قبل بدء التنفيذ لدى المورد.",
          },
        ],
      },
      {
        heading: {
          en: "Build a complete cost, not only a product price",
          ar: "احسب التكلفة كاملة لا سعر المنتج وحده",
        },
        paragraphs: [
          {
            en: "Ask for an itemised quote that distinguishes products, packaging, card printing, any confirmed personalisation, delivery and applicable charges. A useful working total is the number of sets multiplied by the confirmed per-set cost, plus any agreed setup and delivery costs. The quote should make clear what is included so nothing is counted twice. If the budget is fixed, tell the supplier whether it is a total project amount or an amount per recipient.",
            ar: "اطلب عرضاً مفصلاً يفصل المنتجات والتغليف وطباعة البطاقات وأي تخصيص مؤكد والتوصيل والرسوم المطبقة. يمكن بدء الحساب بضرب عدد الأطقم في تكلفة الطقم المؤكدة، ثم إضافة تكاليف الإعداد والتوصيل المتفق عليها. وينبغي أن يوضح العرض ما يشمله حتى لا يُحسب البند مرتين. وإذا كانت الميزانية ثابتة، فبيّن إن كانت للمشروع كله أم لكل مستلم.",
          },
          {
            en: "Compare like with like. A quote for one central delivery cannot be compared directly with a quote for many individual addresses, and a printed sleeve is different from a newly manufactured box. Ask about any minimum quantity, sample cost, artwork preparation and replacement arrangements rather than inventing a standard allowance. Decide whether you need a small number of spare sets and price that decision explicitly. Keep the approved commercial details together with the exact specification of the contents.",
            ar: "قارن عروضاً متكافئة. فتوصيل واحد إلى مقر الشركة يختلف عن التوصيل إلى عناوين كثيرة، والغلاف الورقي المطبوع يختلف عن تصنيع علبة خاصة. اسأل عن الحد الأدنى للكمية وتكلفة العينة وإعداد التصميم وترتيبات الاستبدال، ولا تفترض بنوداً موحدة. وحدّد إن كنت تحتاج إلى أطقم احتياطية وسجّل تكلفتها بوضوح. احتفظ بالتفاصيل التجارية المعتمدة إلى جانب المواصفات الدقيقة للمحتويات.",
          },
        ],
      },
      {
        heading: {
          en: "Select contents that can be specified accurately",
          ar: "اختر محتويات يمكن وصفها بدقة",
        },
        paragraphs: [
          {
            en: "Give each proposed set a written contents list: product identity, variant, quantity, size where relevant, declared materials and included accessories. For Al Mutalib fragrance, distinguish oil perfume from incense and check the quantity and composition description. For 10 Stone jewellery, use the actual material and dimensions. For an Al Rida garment, obtain recipient-approved size and length information. A tasbih needs its own bead count, dimensions and material description. Every item remains subject to confirmed availability.",
            ar: "اكتب محتويات كل طقم مقترح: هوية المنتج وخياره وكميته ومقاسه عند الحاجة والمواد المعلنة والملحقات المشمولة. في عطور المطالب، ميّز بين العطر الزيتي والبخور وراجع الكمية ووصف التركيب. وفي 10 ستون، اعتمد المادة والأبعاد الفعلية. ولملابس الرضا، احصل على مقاس وطول معتمدين من المستلم. أما المسبحة فتحتاج إلى عدد الحبات وأبعادها ومادتها. ويبقى كل اختيار مرتبطاً بتأكيد التوفر.",
          },
          {
            en: "Agree a substitution rule before ordering. If an item becomes unavailable, specify who may approve an alternative and what must remain equivalent: format, confirmed material, quantity, recipient preference or price range. Do not allow the phrase similar item to cover an unnoticed change from one metal to another, from perfume oil to incense or from a known size to a different fit. A change to a component is a change to the gift and should be visible in the order record.",
            ar: "اتفق على طريقة التعامل مع البدائل قبل الطلب. إذا لم تتوفر قطعة، فحدّد من يحق له اعتماد البديل وما الذي يجب الحفاظ عليه: النوع أو المادة المؤكدة أو الكمية أو تفضيل المستلم أو نطاق السعر. ولا تجعل عبارة «قطعة مشابهة» تغطي تغيير معدن أو استبدال عطر زيتي ببخور أو تغيير مقاس مناسب. فتبديل أحد المكونات يغيّر الهدية ويجب أن يظهر في سجل الطلب.",
          },
        ],
      },
      {
        heading: {
          en: "Approve branding as a separate production step",
          ar: "اعتمد الهوية البصرية كمرحلة مستقلة",
        },
        paragraphs: [
          {
            en: "Branded packaging needs its own specification. Bateel's published 2026 corporate Ramadan catalogue is one local commercial example of packaging offered with custom branding; it does not establish what another supplier can provide. For your order, confirm whether the available option is a card, sleeve, ribbon, printed box or another agreed treatment. Ask for the dimensions, artwork requirements, print method and production estimate for that option before designing around it.",
            ar: "يحتاج التغليف بهوية الشركة إلى مواصفات مستقلة. يقدم كتالوج بتيل المنشور لهدايا الشركات في رمضان 2026 مثالاً تجارياً محلياً على تخصيص التغليف، لكنه لا يحدد ما يستطيع مورد آخر تقديمه. في طلبك، تأكد مما إذا كان الخيار بطاقة أو غلافاً أو شريطاً أو علبة مطبوعة أو معالجة أخرى متفقاً عليها. اطلب الأبعاد ومتطلبات الملف وطريقة الطباعة وتقدير مدة الإنتاج قبل بناء التصميم عليها.",
          },
          {
            en: "Use an approved logo file and a final bilingual message. Check the company name, Arabic letter connections, line breaks and the size of the text on the actual card or box. A screen proof can confirm wording and placement, while a physical sample, where available, helps assess the finished object. Record exactly what was approved and by whom. If individual names are included, keep the spelling list separate from informal messages so there is one source for production.",
            ar: "استخدم ملف الشعار المعتمد ورسالة نهائية باللغتين عند الحاجة. راجع اسم الشركة واتصال الحروف العربية وتقسيم الأسطر وحجم النص على البطاقة أو العلبة. تثبت المعاينة الرقمية الكلمات والمواضع، بينما تساعد عينة فعلية، عند توفرها، في تقييم التنفيذ. سجّل ما تم اعتماده ومن اعتمده. وإذا تضمنت الهدايا أسماء أفراد، فاحتفظ بقائمة إملائية موحدة مستقلة عن الرسائل المتفرقة.",
          },
        ],
      },
      {
        heading: {
          en: "Work backwards from a confirmed handover plan",
          ar: "رتّب المراحل انطلاقاً من خطة تسليم مؤكدة",
        },
        paragraphs: [
          {
            en: "The International Astronomy Center's calculation places the start of Ramadan 2027 on 8 February; use this as an estimate while awaiting the UAE's official moon-sighting announcement. Choose your desired handover window, then work backwards through delivery, packing, production, approvals and procurement. The supplier must confirm the duration of each actual step. An attractive calendar plan is not a delivery commitment, particularly when names, sizes or custom packaging have not yet been approved.",
            ar: "تشير حسابات مركز الفلك الدولي إلى 8 فبراير لبداية رمضان 2027، ويُستخدم ذلك تقديراً إلى حين الإعلان الرسمي في الإمارات بعد تحرّي الهلال. حدّد فترة التسليم المرغوبة، ثم رتّب عكسياً التوصيل والتغليف والإنتاج والموافقات والشراء. يجب أن يؤكد المورد مدة كل مرحلة فعلية؛ فالجدول المنظم لا يصبح وعداً بالتسليم، خصوصاً قبل اعتماد الأسماء والمقاسات والتغليف المخصص.",
          },
          {
            en: "Make the approval dates visible to the people responsible for them. A useful sequence is brief agreed, contents confirmed, sample or proof approved, production released, packing checked and handover completed. Leave a practical buffer based on the order's complexity and the supplier's confirmed schedule. If a deadline becomes unrealistic, simplify an unconfirmed custom element or agree a new handover plan before production. Do not solve a timing problem by silently changing the promised contents.",
            ar: "اجعل تواريخ الموافقة واضحة للمسؤولين عنها. يمكن ترتيب المراحل كالتالي: اعتماد الموجز، تثبيت المحتويات، الموافقة على العينة أو المعاينة، بدء الإنتاج، مراجعة التغليف، ثم التسليم. واترك هامشاً يتناسب مع تعقيد الطلب وجدول المورد المؤكد. إذا أصبح الموعد غير واقعي، فبسّط عنصراً مخصصاً لم يُعتمد بعد أو اتفق على خطة جديدة؛ ولا تعالج التأخير بتغيير المحتويات من دون موافقة.",
          },
        ],
      },
      {
        heading: {
          en: "Prepare the recipient list for actual fulfilment",
          ar: "أعدّ قائمة المستلمين بما يخدم التسليم",
        },
        paragraphs: [
          {
            en: "Keep the recipient list consistent with the packing list. Each record should identify the intended person or office, the approved gift option and the delivery information genuinely needed to complete the handover. Confirm names and addresses with the responsible contact through your normal process. Share the list only with the people who need it for the order. If one office will distribute the gifts, agree how the boxes are identified and who will sign for the bulk delivery.",
            ar: "اجعل قائمة المستلمين متطابقة مع قائمة التجهيز. يحدد كل سجل الشخص أو المكتب المقصود وخيار الهدية المعتمد ومعلومات التوصيل اللازمة فعلاً. أكّد الأسماء والعناوين مع المسؤول عبر إجراءاتك المعتادة، ولا تشارك القائمة إلا مع من يحتاج إليها لتنفيذ الطلب. وإذا كان التوزيع من مقر واحد، فاتفق على تعريف الصناديق ومن يتسلم الشحنة المجمعة.",
          },
          {
            en: "For multiple addresses, establish how unsuccessful delivery attempts and changes of address will be handled, including any confirmed additional cost. Ask for the tracking or handover records available for the actual service. A photo of a packed gift is not proof that the intended person received it. Keep the status record simple enough to maintain: prepared, dispatched, delivered or requiring follow-up. Resolve missing information before dispatch rather than placing an incomplete address on a finished personalised gift.",
            ar: "في الطلبات ذات العناوين المتعددة، اتفق على التعامل مع تعذر التسليم أو تغيير العنوان وأي تكلفة مؤكدة لذلك. اسأل عن التتبع أو سجلات التسليم التي تتيحها الخدمة الفعلية. فصورة الهدية المجهزة لا تثبت وصولها إلى المستلم. استخدم حالات يسهل تحديثها، مثل مجهز ومرسل ومسلّم ويحتاج متابعة. وأكمل البيانات الناقصة قبل الإرسال بدلاً من وضع عنوان غير مكتمل على هدية مخصصة.",
          },
        ],
      },
      {
        heading: {
          en: "Close the order with a final contents check",
          ar: "اختم التجهيز بمراجعة المحتويات",
        },
        paragraphs: [
          {
            en: "Before release, compare the packed sets against the approved specification and sample. Check names, quantities, garment variants, bottle identification, small accessories and care information. Keep fragrance isolated from fabrics and jewellery inside mixed sets. Confirm that the exterior can protect the presentation during the planned journey. For a large project, agree in advance what quality checks and evidence the supplier will provide so that approval is based on the actual order, not a generic promotional image.",
            ar: "قبل خروج الطلب، قارن الأطقم المجهزة بالمواصفات والعينة المعتمدتين. راجع الأسماء والكميات وخيارات الملابس وبيانات الزجاجات والقطع الصغيرة وتعليمات العناية. افصل العطر عن الأقمشة والحلي، وتأكد من حماية التغليف الخارجي للعرض أثناء الطريق. وفي المشروع الكبير، اتفق مسبقاً على الفحوص والأدلة التي سيقدمها المورد حتى يستند الاعتماد إلى الطلب الفعلي لا إلى صورة تسويقية عامة.",
          },
          {
            en: "Use the Ramadan gifting and gift-builder pages to organise a concept, then confirm whether the requested products, quantities and custom work can be supplied. Keep the final quote, contents, artwork approval, recipient list and delivery plan together. After handover, record genuine feedback about usefulness, presentation and any issues so the next project improves. A successful corporate gift programme is personal enough to be appreciated and clear enough that everyone knows what has been agreed.",
            ar: "استخدم صفحة الهدايا الرمضانية ومنسّق الهدايا لترتيب الفكرة، ثم أكّد إمكانية توفير المنتجات والكميات والتخصيص المطلوب. اجمع العرض النهائي والمحتويات واعتماد التصميم وقائمة المستلمين وخطة التسليم في مرجع واحد. وبعد التوزيع، سجّل ملاحظات حقيقية عن الاستخدام والتقديم وأي مشكلات للاستفادة منها لاحقاً. ينجح مشروع الهدايا حين يحمل اهتماماً بالمستلم ويكون واضحاً لكل من ينفّذه.",
          },
        ],
      },
    ],
    relatedProducts: [],
    relatedGuides: [
      "packing-fragrance-clothes-jewellery",
      "arabic-ramadan-gift-messages",
      "ramadan-gifts-abu-dhabi-guide",
    ],
    relatedLinks: [
      {
        href: "/ramadan-gifts",
        label: {
          en: "Explore Ramadan gift planning",
          ar: "استكشف تخطيط الهدايا الرمضانية",
        },
      },
      {
        href: "/gift-builder",
        label: { en: "Organise a gift concept", ar: "رتّب فكرة هديتك" },
      },
      {
        href: "/collections/gifts",
        label: { en: "Explore gifting", ar: "استكشف الهدايا" },
      },
      {
        href: "/delivery",
        label: {
          en: "Read delivery information",
          ar: "اطّلع على معلومات التوصيل",
        },
      },
    ],
    sources: [
      {
        title: {
          en: "International Astronomy Center: Ramadan 1448",
          ar: "مركز الفلك الدولي: هلال رمضان 1448",
        },
        url: "https://astronomycenter.net/icop/ram48.html?l=ar",
        supports: {
          en: "The estimated 8 February 2027 planning date, subject to the UAE's official announcement.",
          ar: "تقدير 8 فبراير 2027 للتخطيط مع انتظار الإعلان الرسمي في الإمارات.",
        },
      },
      {
        title: {
          en: "Bateel: corporate Ramadan catalogue 2026",
          ar: "بتيل: كتالوج هدايا الشركات لرمضان 2026",
        },
        url: "https://prod-bateel.gumlet.io/media/UAE_B2B_Customised_Bateel_Ramadan_Gift_Digital_Catalogue2026_15Jan2026.pdf",
        supports: {
          en: "A published commercial example of branded gift packaging; no Bateel price, lead time or service is attributed to Arabian Souq.",
          ar: "مثال تجاري منشور على التغليف المخصص؛ ولا تُنسب أسعار بتيل أو مددها أو خدماتها إلى السوق العربي.",
        },
      },
    ],
    status: "published",
    sample: false,
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02",
  },
  {
    slug: "arabic-ramadan-gift-messages",
    category: "gifts",
    title: {
      en: "Arabic Ramadan gift messages, with English meanings",
      ar: "عبارات عربية لبطاقات الهدايا الرمضانية",
    },
    excerpt: {
      en: "Original card wording for family, friends, hosts and colleagues, with practical advice on names, tone and bilingual presentation.",
      ar: "صيغ أصلية لبطاقات الأسرة والأصدقاء والمضيفين والزملاء، مع إرشادات للأسماء والنبرة وتنسيق البطاقة باللغتين.",
    },
    image: "/images/gifting.webp",
    readingMinutes: 7,
    sections: [
      {
        heading: {
          en: "Write the message to one real person",
          ar: "اكتب الرسالة لشخص بعينه",
        },
        paragraphs: [
          {
            en: "A Ramadan card does not need elaborate language to feel personal. Begin with the recipient's name or the way you normally address them, add one sincere wish and sign with a name they will recognise. If the gift has a particular reason, such as thanking a host or remembering a family member, mention it in a sentence. The card should sound like something you would be comfortable saying, rather than a formal speech compressed into a small space.",
            ar: "لا تحتاج بطاقة رمضان إلى لغة متكلفة لتكون شخصية. ابدأ باسم المستلم أو بالطريقة التي تناديه بها عادة، وأضف أمنية صادقة ثم اسمك أو توقيعاً يعرفه. وإذا كان للهدية سبب محدد، مثل شكر مضيف أو تذكّر أحد أفراد الأسرة، فاذكره في جملة. الأفضل أن تبدو البطاقة ككلام ترتاح إلى قوله، لا كخطاب رسمي مضغوط في مساحة صغيرة.",
          },
          {
            en: "The examples below are original suggested wording, with English meanings to help you choose the right tone. They are greetings and wishes, not quotations attributed to the Quran, a hadith or a named writer. Adapt them to your relationship and the way the recipient prefers to be addressed. You can keep the message entirely in Arabic or use both languages when that helps the people exchanging the gift; two languages are an option, not a requirement.",
            ar: "العبارات التالية صيغ مقترحة أصلية للتهنئة والتمني، وليست آيات أو أحاديث أو اقتباسات منسوبة إلى كاتب. عدّلها بما يلائم علاقتك بالمستلم وطريقة مخاطبته المفضلة. يمكنك كتابة البطاقة بالعربية وحدها، أو إضافة الإنجليزية إذا كان ذلك يخدم طرفي الهدية. استخدام لغتين خيار عملي وليس شرطاً لاكتمال الرسالة.",
          },
        ],
      },
      {
        heading: {
          en: "For parents and close family",
          ar: "للوالدين وللأسرة المقرّبة",
        },
        paragraphs: [
          {
            en: "For close family, a small specific detail often matters more than a grand expression. You might thank your mother for the warmth of family evenings, tell your father you are looking forward to visiting, or remind a sibling of a shared memory. Keep the detail true. If you will not be together during Ramadan, write about staying close rather than promising a visit that has not been arranged. Affection works best when the words match the relationship.",
            ar: "مع الأسرة، قد يكون التفصيل الصغير أعمق أثراً من العبارة الكبيرة. يمكنك شكر والدتك على دفء اللقاءات، أو التعبير لوالدك عن شوقك إلى زيارته، أو تذكير أخ أو أخت بذكرى مشتركة. اجعل التفصيل حقيقياً. وإذا كنتم بعيدين هذا العام، فاكتب عن القرب والمودة بدلاً من الوعد بزيارة لم تُرتب. تكون الكلمات أصدق حين تشبه العلاقة نفسها.",
          },
          {
            en: "Use the family name or familiar form of address you normally use. A card for both parents can use a plural greeting, while a message to one person should be checked for the right form. The samples are deliberately short enough to leave room for a handwritten sentence. You do not need to describe the price or quality of the gift; explain the thought behind it if that adds something meaningful.",
            ar: "استخدم الاسم أو النداء المعتاد في الأسرة. يمكن مخاطبة الوالدين معاً بصيغة الجمع، بينما تحتاج بطاقة الشخص الواحد إلى مراجعة الصيغة المناسبة. تركت الأمثلة قصيرة لتتيح لك إضافة جملة بخطك. ولا حاجة إلى وصف ثمن الهدية أو جودتها؛ اذكر سبب اختيارها فقط إذا كان يضيف معنى شخصياً.",
          },
        ],
        bullets: [
          {
            en: "For a mother: «أمي الغالية، رمضان أجمل بقربك. لكِ هذه الهدية الصغيرة مع كل حبي وامتناني.» Meaning: Dear Mum, Ramadan is lovelier with you close. This small gift comes with all my love and gratitude.",
            ar: "للأم: «أمي الغالية، رمضان أجمل بقربك. لكِ هذه الهدية الصغيرة مع كل حبي وامتناني.»",
          },
          {
            en: "For a father: «أبي الغالي، أسأل الله أن يملأ أيامك طمأنينة، وأن يجمعنا على الخير في رمضان.» Meaning: Dear Dad, may God fill your days with peace and bring us together in goodness this Ramadan.",
            ar: "للأب: «أبي الغالي، أسأل الله أن يملأ أيامك طمأنينة، وأن يجمعنا على الخير في رمضان.»",
          },
          {
            en: "For the family: «إلى أهلنا الأحبة، رمضان يجمعنا بالمحبة ولو باعدت بيننا المسافات. كل عام وأنتم بخير.» Meaning: To our dear family, Ramadan brings us together in affection even across the distance. Wishing you well, always.",
            ar: "للأسرة: «إلى أهلنا الأحبة، رمضان يجمعنا بالمحبة ولو باعدت بيننا المسافات. كل عام وأنتم بخير.»",
          },
        ],
      },
      {
        heading: {
          en: "For a friend or a thoughtful personal gift",
          ar: "لصديق أو لهدية شخصية",
        },
        paragraphs: [
          {
            en: "A message to a friend can be relaxed while still feeling considered. Mention what made you think of them: a colour they enjoy, a design they showed you or a scent they already like. Keep that explanation separate from claims about the product. Saying that a piece reminded you of their style is personal; saying that a stone guarantees happiness or that a fragrance brings a particular benefit makes a claim the gift does not need.",
            ar: "يمكن أن تكون رسالة الصديق بسيطة مع بقائها مدروسة. اذكر ما ذكّرك به: لوناً يحبه أو تصميماً أراك إياه أو رائحة تعرف أنه يفضلها. افصل هذا المعنى عن الادعاءات المتعلقة بالمنتج؛ فالقول إن قطعة ذكّرتك بذوقه تعبير شخصي، أما ربط حجر بضمان السعادة أو عطر بفائدة محددة فلا تحتاج إليه الهدية.",
          },
          {
            en: "If you are not used to writing Arabic, choose a straightforward sentence and ask a fluent speaker to check the final wording, especially when changing the recipient's gender or making the message plural. Keep the English meaning natural rather than translating every word mechanically. A short accurate message is easier to read and more personal than an ornate paragraph whose tone does not match your friendship.",
            ar: "إذا لم تكن معتاداً على الكتابة بالعربية، فاختر جملة مباشرة واطلب من متحدث متمكن مراجعتها، وخصوصاً عند تغيير التذكير والتأنيث أو المفرد والجمع. وعند إضافة الإنجليزية، احرص على نقل المعنى بصورة طبيعية لا على ترجمة كل كلمة حرفياً. رسالة قصيرة سليمة أقرب إلى القلب من فقرة مزخرفة لا تشبه صداقتكما.",
          },
        ],
        bullets: [
          {
            en: "For a close friend: «صديقتي الغالية، اخترت لكِ هذه الهدية لأن تفاصيلها ذكّرتني بذوقك. رمضان مليء بالخير واللحظات الجميلة.» Meaning: Dear friend, I chose this because its details reminded me of your style. Wishing you a Ramadan full of goodness and lovely moments.",
            ar: "لصديقة مقرّبة: «صديقتي الغالية، اخترت لكِ هذه الهدية لأن تفاصيلها ذكّرتني بذوقك. رمضان مليء بالخير واللحظات الجميلة.»",
          },
          {
            en: "For a friend: «إلى صديقي العزيز، هدية بسيطة تحمل كثيراً من التقدير. أتمنى لك رمضاناً هادئاً وأياماً طيبة.» Meaning: To my dear friend, a small gift with much appreciation. Wishing you a peaceful Ramadan and good days ahead.",
            ar: "لصديق: «إلى صديقي العزيز، هدية بسيطة تحمل كثيراً من التقدير. أتمنى لك رمضاناً هادئاً وأياماً طيبة.»",
          },
          {
            en: "A short neutral card: «مع أطيب الأمنيات برمضان يملؤه الخير والسكينة.» Meaning: With warm wishes for a Ramadan filled with goodness and peace.",
            ar: "لبطاقة قصيرة: «مع أطيب الأمنيات برمضان يملؤه الخير والسكينة.»",
          },
        ],
      },
      {
        heading: {
          en: "For a host or a family visit",
          ar: "للمضيف أو للزيارة العائلية",
        },
        paragraphs: [
          {
            en: "A host's card can focus on the welcome rather than the gift. Thank them for inviting you, for a shared evening or for making your family feel at home. Use the future tense if the gathering has not happened yet, and the past tense only when you are thanking them afterwards. That small distinction makes a printed note feel considered. If the gift is addressed to the whole household, use the family name they prefer and check it carefully.",
            ar: "يمكن أن تركز بطاقة المضيف على الترحيب بدلاً من الهدية. اشكره على الدعوة أو الأمسية المشتركة أو حسن استقبال الأسرة. وإذا لم يحدث اللقاء بعد، فاستخدم صيغة تتطلع إليه، ولا تكتب شكرًا على أمسية مضت. هذا التفصيل البسيط يجعل البطاقة المطبوعة أكثر اهتماماً. وعند مخاطبة أهل البيت جميعاً، استخدم اسم الأسرة الذي يفضلونه وراجعه بدقة.",
          },
          {
            en: "Do not feel obliged to make the note more formal because the gift is being given in Abu Dhabi. Follow the relationship and the tone of the invitation. Experience Abu Dhabi's Ramadan pages describe gatherings and hospitality as part of the local season; the wording you choose can remain simple and individual. Avoid making a promise about a future visit or event on behalf of other family members unless everyone has agreed to it.",
            ar: "لا تحتاج إلى زيادة رسمية الرسالة لمجرد تقديم الهدية في أبوظبي. اتبع طبيعة العلاقة ونبرة الدعوة. تعرض صفحات رمضان لدى «حياكم في أبوظبي» اللقاءات والضيافة ضمن أجواء الشهر، ويمكن أن تبقى عبارتك بسيطة وشخصية. وتجنّب الوعد بزيارة أو مناسبة مقبلة نيابة عن أفراد الأسرة من دون اتفاق معهم.",
          },
        ],
        bullets: [
          {
            en: "Before a visit: «شكراً لدعوتكم الكريمة. يسعدنا أن نشارككم أمسية من أمسيات رمضان، وهذه هدية بسيطة تقديراً لمحبتكم.» Meaning: Thank you for your kind invitation. We are happy to share a Ramadan evening with you; this small gift comes with our appreciation.",
            ar: "قبل الزيارة: «شكراً لدعوتكم الكريمة. يسعدنا أن نشارككم أمسية من أمسيات رمضان، وهذه هدية بسيطة تقديراً لمحبتكم.»",
          },
          {
            en: "After a gathering: «شكراً لحسن ضيافتكم وللوقت الجميل الذي جمعنا. رمضان مبارك لكم ولأحبتكم.» Meaning: Thank you for your warm hospitality and the lovely time together. A blessed Ramadan to you and your loved ones.",
            ar: "بعد اللقاء: «شكراً لحسن ضيافتكم وللوقت الجميل الذي جمعنا. رمضان مبارك لكم ولأحبتكم.»",
          },
        ],
      },
      {
        heading: {
          en: "For colleagues, clients and company gifts",
          ar: "للزملاء والعملاء وهدايا الشركات",
        },
        paragraphs: [
          {
            en: "A business message should make the sender clear and keep the relationship accurate. Thank a colleague for their contribution or a client for the relationship you genuinely have. Avoid inserting praise about a project that the recipient was not involved in. For a mixed group, use a respectful seasonal wish without assuming how each person observes the month. Agree whether the card is signed by an individual, a team or the organisation before it goes to print.",
            ar: "ينبغي أن توضح رسالة العمل هوية المرسل وأن تصف العلاقة بدقة. اشكر الزميل على مساهمته أو العميل على العلاقة القائمة فعلاً، ولا تضف مديحاً عن مشروع لم يشارك فيه المستلم. وللمجموعة المتنوعة، استخدم أمنية موسمية محترمة من دون افتراض كيفية قضاء كل فرد للشهر. واتفق على ما إذا كان التوقيع لشخص أو فريق أو مؤسسة قبل الطباعة.",
          },
          {
            en: "Keep a corporate card focused on appreciation. A sales pitch, discount message or long list of services can overwhelm the gesture. If the box needs a company logo, check that it leaves enough space for a legible message. Prepare one final approved wording file in each language and use it consistently across cards. Personal names can be added as a separate field after their spelling is confirmed, which helps avoid accidental differences between otherwise identical gifts.",
            ar: "اجعل بطاقة الشركة مركزة على التقدير. فقد تطغى العروض التجارية أو رسائل الخصم أو قائمة الخدمات على معنى الهدية. وإذا وُضع الشعار، فاترك مساحة لنص مقروء. جهّز نصاً نهائياً معتمداً بكل لغة واستخدمه بصورة متسقة. ويمكن إضافة أسماء الأفراد في حقل منفصل بعد تأكيد كتابتها، بما يقلل الاختلافات غير المقصودة بين البطاقات.",
          },
        ],
        bullets: [
          {
            en: "For a colleague: «تقديراً لجهودكم وروح التعاون التي تجمعنا، نهديكم أطيب التمنيات برمضان مليء بالخير والطمأنينة.» Meaning: In appreciation of your efforts and our spirit of cooperation, we send warm wishes for a Ramadan full of goodness and peace.",
            ar: "لزميل أو فريق: «تقديراً لجهودكم وروح التعاون التي تجمعنا، نهديكم أطيب التمنيات برمضان مليء بالخير والطمأنينة.»",
          },
          {
            en: "For a client or partner: «بمناسبة شهر رمضان، نتقدم إليكم بأطيب التمنيات. نشكركم على ثقتكم، ونتطلع إلى استمرار تعاوننا.» Meaning: On the occasion of Ramadan, please accept our warm wishes. Thank you for your trust; we look forward to continuing our work together.",
            ar: "لعميل أو شريك: «بمناسبة شهر رمضان، نتقدم إليكم بأطيب التمنيات. نشكركم على ثقتكم، ونتطلع إلى استمرار تعاوننا.»",
          },
        ],
      },
      {
        heading: {
          en: "Check the final card as an object",
          ar: "راجع البطاقة بشكلها النهائي",
        },
        paragraphs: [
          {
            en: "Read the final card at the size it will be printed, not only enlarged on a screen. Check names, punctuation, Arabic letter connections and the direction of each language. Keep the Arabic and English in separate readable blocks if a combined line becomes crowded. Ask a fluent Arabic reader to review changes to the samples, especially formal titles and names. A correct draft can still acquire an error when it is copied into a design.",
            ar: "اقرأ البطاقة بحجم الطباعة الفعلي، لا وهي مكبّرة على الشاشة فقط. راجع الأسماء وعلامات الترقيم واتصال الحروف العربية واتجاه كل لغة. ضع العربية والإنجليزية في مساحتين واضحتين إذا ازدحم السطر المختلط. واطلب مراجعة التعديلات من قارئ متمكن بالعربية، وخصوصاً الألقاب والأسماء؛ فقد يُضاف خطأ عند نقل نص سليم إلى التصميم.",
          },
          {
            en: "Match each card to the correct gift before the package is closed. If you are arranging a custom message through Arabian Souq, confirm that the requested card and printing option are available and approve the exact wording through the order process. Keep the greeting separate from delivery instructions and product care information. Then add your signature or one handwritten line if it suits the occasion. The message should leave the recipient feeling remembered, with no need to decode the intention behind it.",
            ar: "طابق كل بطاقة مع هديتها قبل الإغلاق. وإذا طلبت رسالة مخصصة عبر السوق العربي، فأكّد توفر البطاقة والطباعة المطلوبة واعتمد النص نفسه ضمن إجراءات الطلب. وافصل التهنئة عن تعليمات التوصيل والعناية بالمنتج. ثم أضف توقيعك أو سطراً بخط اليد إن ناسب المناسبة. ينبغي أن يشعر المستلم بأنه حاضر في بالك من دون حاجة إلى تخمين مقصد الرسالة.",
          },
        ],
      },
    ],
    relatedProducts: [],
    relatedGuides: [
      "ramadan-gifts-abu-dhabi-guide",
      "choosing-tasbih-gift",
      "corporate-ramadan-gift-planning",
    ],
    relatedLinks: [
      {
        href: "/ramadan-gifts",
        label: { en: "Explore Ramadan gifting", ar: "اكتشف الهدايا الرمضانية" },
      },
      {
        href: "/gift-builder",
        label: {
          en: "Plan a gift with a personal message",
          ar: "نسّق هدية برسالة شخصية",
        },
      },
      {
        href: "/collections/gifts",
        label: { en: "Explore gifting", ar: "استكشف الهدايا" },
      },
    ],
    sources: [
      {
        title: {
          en: "Experience Abu Dhabi: Ramadan in Abu Dhabi",
          ar: "حياكم في أبوظبي: رمضان في أبوظبي",
        },
        url: "https://visitabudhabi.ae/en/campaign/ramadan-in-Abu-Dhabi",
        supports: {
          en: "Local context for Ramadan gatherings and hospitality. All sample card wording and English meanings are original editorial suggestions.",
          ar: "السياق المحلي للقاءات والضيافة في رمضان. جميع عبارات البطاقات ومعانيها الإنجليزية صيغ تحريرية أصلية مقترحة.",
        },
      },
    ],
    status: "published",
    sample: false,
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02",
  },
];
