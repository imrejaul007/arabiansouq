import type { GiftGuide } from "./gift-guide-types";

const t = (en: string, ar: string) => ({ en, ar });

export const budgetGiftGuides: GiftGuide[] = [
  {
    slug: "under-50-aed",
    group: "preferences",
    belowAed: 50,
    label: t("Under AED 50", "أقل من ٥٠ درهماً"),
    title: t(
      "Small gifts under AED 50 in the UAE",
      "هدايا بسيطة بأقل من ٥٠ درهماً في الإمارات",
    ),
    summary: t(
      "Choose a small thank-you or exchange gift under AED 50. Allow for a card or delivery, and work out what you can spend per person.",
      "أفكار لهدية شكر أو تبادل هدايا بأقل من ٥٠ درهماً، مع طريقة حساب نصيب كل شخص وتكلفة البطاقة أو التوصيل.",
    ),
    intro: t(
      "At this budget, one detail can do most of the work. A bookmark tucked into the book a friend lent you says more than a parcel full of unrelated extras. For an office exchange, find out whether AED 50 is the limit for the item or for everything you hand over. Ask about the price of the exact piece you have in mind.",
      "بهذه الميزانية، تكفي لفتة واحدة يعرف صاحبها لماذا اخترتها. حين تعيد لصديقك رواية استعرْتها منه، ضع له علامة كتاب عند الفصل الذي تحدّثتما عنه. وفي تبادل الهدايا بالدوام، تأكّد إن كان سقف الخمسين درهماً لسعر القطعة وحدها أو للقطعة وتغليفها معاً.",
    ),
    choices: [
      {
        title: t("A card written for one person", "بطاقة بكلمات تخصّ صاحبها"),
        body: t(
          "Write one sentence about the lift home, lunch invitation or favour you remember. If you are returning something borrowed, slip the card inside. It works as the entire thank-you.",
          "اكتب جملة عن يوم وصّلك فيه زميلك إلى البيت، أو عزيمة تتذكّرها، أو معروف قدّمه لك. وإذا كنت تردّ له غرضاً استعرته، ضع البطاقة معه. تصلح الكلمات وحدها هدية شكر.",
        ),
      },
      {
        type: "tasbih",
        title: t(
          "A small everyday object they already use",
          "قطعة خفيفة من الأشياء التي يستعملها",
        ),
        body: t(
          "A reader may use a slim bookmark daily. For someone who carries a misbaha, first check whether they prefer a short strand and small beads. Compare the complete piece and its price before adding any presentation pouch.",
          "علامة رفيعة تناسب قارئاً يحمل كتابه كل يوم. ولمن يحمل سبحة، اسأله إن كان يفضّلها قصيرة وبحبّات صغيرة. تحقّق من ثمن القطعة كاملة قبل إضافة كيس أو علبة لها.",
        ),
      },
    ],
    scenarios: [
      {
        title: t(
          "Three thank-yous from one AED 50 envelope",
          "ثلاث هدايا شكر من خمسين درهماً",
        ),
        body: t(
          "If the three colleagues will open their gifts together, set aside the shared wrapping cost. With AED 5 allocated to paper, AED 45 remains. Three items below AED 15 each keep the combined spend below AED 50. A different handwritten line for each colleague makes the gifts personal.",
          "إذا سيفتح ثلاثة زملاء هداياهم معاً، احسب التغليف أولاً. لو خصّصت ٥ دراهم للورق يبقى ٤٥ درهماً. اختيار ثلاث قطع يقل سعر الواحدة عن ١٥ درهماً يُبقي المجموع دون الخمسين. اكتب لكل زميل عبارة تخصّه.",
        ),
      },
      {
        title: t(
          "A gift you will hand over at dinner",
          "هدية تسلّمها على العشاء",
        ),
        body: t(
          "Ask the host whether the table is already organised. A card they can open the next morning takes no counter space. If you choose a small extra, carry it with you and use a simple envelope so the presentation fits the visit.",
          "اسأل المضيف إن كانت تجهيزات المائدة اكتملت. بطاقة يقرؤها في الصباح لا تشغل مكاناً أثناء العزيمة. وإن أضفت قطعة بسيطة، خذها معك في ظرف مناسب يسهل على أهل البيت وضعه جانباً.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "Does a gift priced exactly AED 50 qualify?",
          "هل تدخل قطعة بسعر ٥٠ درهماً بالضبط؟",
        ),
        a: t(
          "The selection uses item prices below AED 50. If the group has agreed to allow exactly AED 50, that item fits the group's rule. Add any wrapping or delivery separately when you compare the final spend.",
          "تعرض هذه الفئة قطعاً يقل سعرها عن ٥٠ درهماً. إذا سمحت مجموعتكم بهدية قيمتها ٥٠ بالضبط، فهي تناسب اتفاقكم. أضف رسوم التغليف والتوصيل عند حساب ما ستدفعه فعلاً.",
        ),
      },
      {
        q: t(
          "What if I do not know my office Secret Santa recipient?",
          "ماذا أختار إذا كنت لا أعرف زميلي في تبادل الهدايا؟",
        ),
        a: t(
          "Ask the organiser for one interest they are happy to share. A colleague who reads on the metro gives you a reason to choose a bookmark. If you have no clue, write a friendly card and leave perfume preferences to the recipient.",
          "اطلب من المنظّم أن يذكر اهتماماً واحداً يرضى الزميل بمشاركته. إذا كان يقرأ في المترو، صارت لعلامة الكتاب فائدة واضحة. وإن لم تعرف شيئاً عن ذوقه، اكتب بطاقة لطيفة ودعه يختار عطره بنفسه.",
        ),
      },
      {
        q: t(
          "How do I keep delivery inside my AED 50 budget?",
          "كيف أحسب التوصيل ضمن ميزانية الخمسين؟",
        ),
        a: t(
          "Get the charge for the actual address and subtract it first. If the quoted fee is AED 12, an item below AED 38 keeps the order under AED 50 before any optional extras. Meeting the person soon may make a hand-delivered gift easier.",
          "اعرف الرسم للعنوان المقصود واطرحه أولاً. إذا كان الرسم المعروض ١٢ درهماً، فاختر قطعة بأقل من ٣٨ درهماً ليبقى الطلب دون الخمسين قبل الإضافات الاختيارية. وإذا ستراه قريباً، يمكنك تسليم الهدية بيدك.",
        ),
      },
    ],
    related: ["secret-santa", "thank-you", "under-100-aed"],
    sources: [
      {
        label: t(
          "Tashkeel’s Dubai guide to small art and design gifts",
          "دليل تشكيل في دبي للهدايا الفنية الصغيرة",
        ),
        url: {
          en: "https://shop.tashkeel.org/blogs/news/art-design-gifts-under-aed-250",
        },
      },
    ],
  },
  {
    slug: "under-100-aed",
    group: "preferences",
    belowAed: 100,
    label: t("Under AED 100", "أقل من ١٠٠ درهم"),
    title: t(
      "Gifts under AED 100 for someone you know well",
      "هدايا بأقل من ١٠٠ درهم لشخص تعرف ذوقه",
    ),
    summary: t(
      "Use a hobby, favourite scent or family routine to choose a UAE gift below AED 100. Compare the actual pack, serving size and all-in spend.",
      "اختر هدية في الإمارات بأقل من ١٠٠ درهم من هواية الشخص أو عطره المفضّل أو جلسة العائلة، وراجع حجم العبوة والتكلفة الكاملة.",
    ),
    intro: t(
      "Think of what the person did last weekend. A sister who filled a sketchbook on a day out and a family that plays cards after lunch give you two very different shortlists. If they have mentioned a scent, note the name and whether they use it as an oil or a spray. You can then compare one well-chosen item with a small shared gift.",
      "تذكّر كيف قضى صاحب الهدية إجازته الأخيرة. أخت ملأت دفترها بالرسوم في طلعة، وعائلة تجتمع للعب الورق بعد الغداء، لكلٍّ منهما هدية مختلفة. وإذا ذكر عطراً يحبّه، سجّل اسمه واسأل إن كان يستعمله دهناً أم بخّاخاً. تصير المقارنة بعدها بين قطعة يعرف قيمتها وهدية يمكن أن يشاركها مع الآخرين.",
    ),
    choices: [
      {
        type: "attar",
        title: t(
          "Their usual scent in a size they will finish",
          "عطره المعتاد بحجم يستعمله إلى آخره",
        ),
        body: t(
          "Take the bottle name with you. Check the number of millilitres, the applicator and the actual variant price. For someone who keeps a scent in a work bag, a secure cap can matter more than extra packaging.",
          "احتفظ باسم الزجاجة وتحقّق من عدد الملليلترات وطريقة الاستعمال وسعر الحجم المختار. ولمن يضع العطر في حقيبة الدوام، قد تكون جودة إغلاق الغطاء أهم من علبة التقديم.",
        ),
      },
      {
        title: t(
          "Something the household will use together",
          "شيء تستعمله العائلة معاً",
        ),
        body: t(
          "A pack of playing cards or a small game suits a household that already gathers to play. Ask which games they own and how many people usually join. Check the number of pieces in the pack and the language of any instructions.",
          "لأسرة تجتمع للّعب، اختر ورق لعب أو لعبة صغيرة بعد أن تعرف ما لديهم وعدد المشاركين عادةً. راجع محتويات العبوة ولغة التعليمات إذا كانت اللعبة جديدة عليهم.",
        ),
      },
    ],
    scenarios: [
      {
        title: t(
          "Your sister draws on her commute",
          "أختك ترسم في طريقها إلى العمل",
        ),
        body: t(
          "Find out which notebook fits in her daily bag and whether she draws in pencil or ink. A pad she can open flat will get used on the journey. Slip in a note naming the place you would love her to sketch next.",
          "اعرف حجم الدفتر الذي يدخل حقيبتها اليومية، وهل ترسم بالقلم الرصاص أم بالحبر. الدفتر الذي ينفتح بسهولة يفيدها أثناء الطريق. ضع داخله ورقة تذكر مكاناً تتمنى أن ترسمه في المرة المقبلة.",
        ),
      },
      {
        title: t(
          "AED 100 covers the whole visit",
          "مئة درهم للزيارة بكل تفاصيلها",
        ),
        body: t(
          "If you have set aside AED 10 for a card and the delivery quote is AED 15, a gift below AED 75 keeps the total below AED 100. For a family game delivered to your own address, check the arrival date before planning to take it to lunch.",
          "لو خصّصت ١٠ دراهم للبطاقة وكان عرض التوصيل ١٥ درهماً، فاختر هدية بأقل من ٧٥ درهماً كي يبقى الإجمالي دون المئة. وإذا ستصلك اللعبة في البيت لتأخذها معك إلى الغداء، راجع موعد وصولها أولاً.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "What works under AED 100 for a friend who chooses their own perfume?",
          "ماذا أهدي بأقل من مئة درهم لصديق يختار عطره بنفسه؟",
        ),
        a: t(
          "Use an interest you can recognise without guessing a fragrance. A sketchbook in their usual size, or a game you have played together, gives you a useful place to start. Keep the receipt if they may already have the same edition.",
          "اختر مما تعرفه عن اهتماماته. دفتر رسم بالحجم الذي يحمله، أو لعبة جرّبتماها معاً، يمنحك نقطة بداية واضحة. احتفظ بالإيصال إذا احتمل أن تكون لديه النسخة نفسها.",
        ),
      },
      {
        q: t(
          "Should I buy a smaller bottle or a box of several scents?",
          "هل أختار زجاجة صغيرة أم علبة بعدة روائح؟",
        ),
        a: t(
          "A smaller bottle suits a known favourite. For a set, check how many different scents it contains, how much is in each and whether the wearer can identify each one afterwards. Compare the total for the selected option with your ceiling.",
          "الزجاجة الصغيرة تناسب من عرفت رائحته المفضلة. أمّا العلبة، فاسأل عن عدد الروائح المختلفة وكمية كل عبوة ووضوح اسمها حتى يستطيع تمييز ما أعجبه لاحقاً. قارن سعر الخيار المحدّد بسقفك.",
        ),
      },
      {
        q: t(
          "Is AED 99.99 within this gift selection?",
          "هل تدخل قطعة بسعر ٩٩٫٩٩ درهماً ضمن هذه الفئة؟",
        ),
        a: t(
          "Yes, an item priced AED 99.99 is below AED 100. At that price there is almost no room for extras within a total budget of AED 100, so check the delivery and wrapping choices before placing the order.",
          "نعم، فسعر ٩٩٫٩٩ درهماً أقل من مئة. عند هذا السعر يكاد لا يبقى مجال للإضافات إذا كان سقفك الإجمالي مئة درهم، لذا راجع خياري التوصيل والتغليف قبل تأكيد الطلب.",
        ),
      },
    ],
    related: ["for-sister", "for-family", "under-50-aed"],
    sources: [
      {
        label: t(
          "Tashkeel’s UAE-made gift guide by budget",
          "دليل تشكيل للهدايا المصنوعة في الإمارات حسب الميزانية",
        ),
        url: {
          en: "https://shop.tashkeel.org/blogs/news/uae-made-gifts-dubai-guide",
        },
      },
    ],
  },
  {
    slug: "under-500-aed",
    group: "preferences",
    belowAed: 500,
    label: t("Under AED 500", "أقل من ٥٠٠ درهم"),
    title: t(
      "Gifts under AED 500 for a milestone or a shared celebration",
      "هدايا بأقل من ٥٠٠ درهم لمناسبة مميزة أو احتفال عائلي",
    ),
    summary: t(
      "Plan a graduation keepsake, a pooled family gift or a UAE fragrance set below AED 500. Compare specifications, sizes and the final price.",
      "خطّط لهدية تخرّج أو هدية مشتركة من العائلة أو مجموعة عطور بأقل من ٥٠٠ درهم، وقارن المواصفات والأحجام والسعر النهائي.",
    ),
    intro: t(
      "Before a group collects money, agree whether the recipient will open one keepsake or several pieces. For a graduation necklace, get the preferred length and fastening. For a fragrance collection, find out whether several people will share it. Decide how much of the AED 500 ceiling belongs to the gift and how much you want to keep for a card or delivery.",
      "قبل أن تجمع المجموعة مساهماتها، اتفقوا إن كانت الهدية تذكاراً واحداً أو عدة قطع. لعقد التخرّج، اسألوا عن الطول والقفل المفضّلين. ولمجموعة عطور، اعرفوا هل سيستعملها شخص واحد أم ستتوزّع بين أكثر من شخص. حدّدوا نصيب الهدية من سقف الخمسمئة واتركوا ما تحتاجونه للبطاقة أو التوصيل.",
    ),
    choices: [
      {
        type: "jewellery",
        title: t(
          "One piece to wear beyond graduation",
          "قطعة تُلبس بعد يوم التخرّج",
        ),
        body: t(
          "Measure a chain the graduate wears and ask for the metal description, clasp and pendant dimensions. If the chain and pendant are priced separately, add them before comparing with the budget. Check exchange terms before ordering an engraving.",
          "قِس سلسلة ترتديها الخرّيجة واسأل عن وصف المعدن والقفل وأبعاد التعليقة. إذا عُرض للسلسلة والتعليقة سعران، فاجمعهما قبل المقارنة. راجع شروط الاستبدال قبل طلب النقش.",
        ),
      },
      {
        type: "gift-set",
        title: t(
          "A fragrance set with a purpose for every bottle",
          "مجموعة عطرية لكل عبوة فيها استخدام",
        ),
        body: t(
          "Get the scent name, format and fill size for each bottle. A duo made up of a large spray and its matching travel spray suits one wearer. Two different, individually labelled scents may suit siblings who plan to divide the gift.",
          "اسأل عن اسم العطر وصيغته وسعة كل زجاجة. زجاجة بخّاخ كبيرة ومعها حجم سفر من الرائحة نفسها تناسبان مستخدماً واحداً. أما أخوان سيتقاسمان الهدية فقد يستفيدان من رائحتين مختلفتين تحمل كلٌّ منهما اسمها.",
        ),
      },
    ],
    scenarios: [
      {
        title: t(
          "Four relatives contribute to one present",
          "أربعة من الأهل يشاركون في هدية واحدة",
        ),
        body: t(
          "Four contributions of AED 120 make AED 480. If AED 30 is set aside for presentation and handover, the group has AED 450 for the item. Ask one person to confirm the chain length or fragrance size and share the final total before anyone pays.",
          "أربع مساهمات بقيمة ١٢٠ درهماً تعطي ٤٨٠ درهماً. إذا خصّصتم ٣٠ درهماً للتقديم والتسليم، تبقى ٤٥٠ للقطعة. كلّفوا شخصاً بتأكيد طول السلسلة أو حجم العطر ومشاركة الإجمالي قبل الدفع.",
        ),
      },
      {
        title: t(
          "A set for Eid or an individual gift for each sibling",
          "طقم للعيد أو هدية مستقلة لكل أخ وأخت",
        ),
        body: t(
          "Ask who will keep each piece. If two people share one sealed presentation box, check whether the bottles have their own labels and caps. If the gifts will travel to different homes, compare the cost of two handovers before choosing the presentation.",
          "اسألوا منذ البداية لمن ستكون كل قطعة. إذا ستتوزّع عبوات علبة واحدة على شخصين، فتحقّقوا من وجود اسم وغطاء لكل عبوة. وإذا اختلف عنوانا التسليم، فقارنوا رسوم التوصيل إلى البيتين قبل اختيار التغليف.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "What should I check when comparing two gift sets under AED 500?",
          "ماذا أراجع عند المقارنة بين طقمين بأقل من ٥٠٠ درهم؟",
        ),
        a: t(
          "Write down what the recipient will actually receive in each set, including bottle sizes, accessories and wrapping. Check whether a photographed extra is part of the chosen variant. Compare the full price of both options after any add-ons you want.",
          "اكتب محتويات كل طقم كما سيتسلّمها صاحب الهدية، بما فيها أحجام العبوات والملحقات والتغليف. تأكّد من أن القطعة الظاهرة في الصورة داخلة في الخيار المحدّد. وقارن السعر النهائي بعد الإضافات المطلوبة.",
        ),
      },
      {
        q: t(
          "Can I keep a milestone gift personal without engraving it?",
          "كيف أعطي هدية المناسبة لمسة شخصية من دون نقش؟",
        ),
        a: t(
          "Write a dated note about the milestone and tuck it into the box. The recipient can keep the message even if they exchange the piece for a different size. Confirm the exchange conditions for the exact item before buying.",
          "اكتب كلمة عن المناسبة مع تاريخها وضعها داخل العلبة. تبقى الذكرى مع صاحب الهدية حتى لو استبدل القطعة بمقاس آخر. تأكّد من شروط استبدال القطعة المحدّدة قبل الشراء.",
        ),
      },
      {
        q: t(
          "Is an item below AED 500 still within budget after delivery?",
          "إذا كان سعر القطعة أقل من الخمسمئة، فهل تكفي الميزانية بعد التوصيل؟",
        ),
        a: t(
          "Check the total for the destination. An illustrative AED 485 item with AED 20 delivery comes to AED 505. If your total must stay strictly below AED 500, the item needs to cost less than AED 480 with that quoted fee.",
          "راجِع إجمالي الطلب للعنوان المقصود. على سبيل المثال، قطعة بقيمة ٤٨٥ درهماً مع توصيل بقيمة ٢٠ درهماً يصل مجموعها إلى ٥٠٥ دراهم. مع هذا الرسم، اختَر قطعة بأقل من ٤٨٠ درهماً ليبقى الإجمالي دون الخمسمئة.",
        ),
      },
    ],
    related: ["graduation", "group-gift", "for-siblings", "under-250-aed"],
    sources: [
      {
        label: t(
          "Galeries Lafayette UAE gift selection under AED 499",
          "اختيارات غاليري لافاييت الإمارات للهدايا بأقل من ٤٩٩ درهماً",
        ),
        url: {
          en: "https://www.galerieslafayette.ae/ae/en/category/gifts-by-budget-under-499-aed",
        },
      },
    ],
  },
];
