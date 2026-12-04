import type { GiftGuide } from "./gift-guide-types";

export const preferenceGiftGuides: GiftGuide[] = [
  {
    slug: "under-250-aed",
    group: "preferences",
    belowAed: 250,
    label: { en: "Under AED 250", ar: "أقل من ٢٥٠ درهماً" },
    title: {
      en: "Gift ideas under AED 250",
      ar: "أفكار هدايا بأقل من ٢٥٠ درهماً",
    },
    intro: {
      en: "If AED 250 is your limit, choose one thing the recipient will use. A small bottle of a familiar attar or a modest quantity of oud can make more sense than a large set with pieces they will put away.",
      ar: "إذا كانت ميزانيتك ٢٥٠ درهماً، فاختر قطعة واحدة يستفيد منها صاحب الهدية. قد يسعده عطر زيتي صغير من الروائح التي يحبها أو كمية قليلة من خشب العود أكثر من طقم يترك معظم قطعه في العلبة.",
    },
    choices: [
      {
        type: "attar",
        title: {
          en: "A smaller bottle of a familiar scent",
          ar: "عبوة صغيرة من عطر مألوف",
        },
        body: {
          en: "Look at the price beside the actual bottle size. If the person already wears rose or musk, that detail is a better starting point than the size of the box.",
          ar: "قارن السعر المكتوب بجانب حجم العبوة التي ستختارها. إذا كان صاحب الهدية يستخدم الورد أو المسك، فهذه إشارة تفيدك في الاختيار أكثر من حجم العلبة.",
        },
      },
      {
        type: "oud",
        title: {
          en: "A small weight of oud for someone with a burner",
          ar: "كمية صغيرة من العود لمن لديه مبخرة",
        },
        body: {
          en: "For a friend who already burns wood chips, compare the net weight and the total price of each pack. The lowest price per gram can still put the whole purchase above budget.",
          ar: "إذا كان صديقك يبخّر بالعود، فقارن وزن الخشب الصافي وسعر العبوة كاملة. حتى لو كان سعر الغرام أقل في العبوة الكبيرة، فقد يتجاوز ثمنها ميزانيتك.",
        },
      },
    ],
    questions: [
      {
        q: {
          en: "Does under AED 250 include delivery?",
          ar: "هل تشمل ميزانية ٢٥٠ درهماً التوصيل؟",
        },
        a: {
          en: "The selection uses the item price. If your entire gift must come in under AED 250, leave room for any delivery charge and check the total for the recipient’s address before paying.",
          ar: "يعتمد الاختيار هنا على سعر القطعة. إذا كان سقفك يشمل الهدية والتوصيل معاً، فاترك جزءاً من المبلغ للرسوم وراجع الإجمالي لعنوان المستلم قبل الدفع.",
        },
      },
      {
        q: {
          en: "How do I divide the budget between two people?",
          ar: "كيف أقسّم الميزانية بين شخصين؟",
        },
        a: {
          en: "Set aside delivery first, then divide the balance. For a couple who use the same burner, one shared oud pack may be a better gift than two very small personal fragrances.",
          ar: "احسب تكلفة التوصيل أولاً ثم قسّم المبلغ المتبقي. ولزوجين يستعملان المبخرة نفسها، قد تكون عبوة عود واحدة للبيت أنسب من عطرين صغيرين.",
        },
      },
    ],
    related: ["for-siblings", "for-colleague"],
  },
  {
    slug: "without-knowing-their-size",
    group: "preferences",
    sizeUnknown: true,
    label: { en: "When you don’t know their size", ar: "إذا لم تعرف المقاس" },
    title: {
      en: "Gifts you can choose without knowing their size",
      ar: "هدايا تختارها من دون معرفة المقاس",
    },
    intro: {
      en: "Start with something the recipient enjoys that needs no fitting. A wearable oil works if you know a scent they like. Oud wood suits someone who already uses a burner at home.",
      ar: "ابدأ بشيء يحبّه صاحب الهدية ولا يحتاج إلى تجربة مقاسه. اختر عطراً زيتياً إذا عرفت ذوقه في العطور، أو خشب عود إذا كان يستعمل المبخرة في بيته.",
    },
    choices: [
      {
        type: "dehn-al-oud",
        title: {
          en: "Oud oil for someone who wears fragrance",
          ar: "دهن عود لمن يحب التعطّر",
        },
        body: {
          en: "If they dab oil on before going out, ask which bottle they reach for most. Compare the scent description and volume with that reference before choosing your gift.",
          ar: "إذا كان يتعطّر بالدهن قبل الخروج، اسأل عن العبوة التي يفضّلها. قارن وصف الرائحة وحجم العبوة بما يستخدمه فعلاً.",
        },
      },
      {
        type: "bakhoor",
        title: {
          en: "Bakhoor for an established home ritual",
          ar: "بخور لمن اعتاد تبخير بيته",
        },
        body: {
          en: "If they already enjoy bakhoor, find out which blend they buy and whether they own a suitable burner. This choice makes sense even if you have never seen a garment label.",
          ar: "إذا كانوا يحبّون البخور، اسأل عن الخلطة التي يشترونها وعن المبخرة التي يستخدمونها. ويمكنك اختيار هذه الهدية من دون سؤالهم عن قياسات ملابسهم.",
        },
      },
    ],
    questions: [
      {
        q: {
          en: "Can I buy an abaya as a surprise if I only know her height?",
          ar: "هل أستطيع إهداء عباية إذا كنت أعرف طولها فقط؟",
        },
        a: {
          en: "Ask for the length and width of an abaya she already likes and compare them with the garment’s measurements. If that would spoil the surprise, invite her to choose the abaya with you.",
          ar: "اطلب طول عباية ترتاح فيها وعرضها، ثم قارنهما بقياسات القطعة المعروضة. وإن أردت أن تبقى الهدية مفاجأة، فاجعل اختيار العباية معاً جزءاً من المناسبة.",
        },
      },
      {
        q: {
          en: "Do I need measurements for jewellery?",
          ar: "هل أحتاج إلى قياسات عند اختيار المجوهرات؟",
        },
        a: {
          en: "Rings and rigid bangles depend on fit. Even a necklace sits differently depending on chain length. A photo of a piece they wear often can guide style, but ask for measurements if the fit matters.",
          ar: "تحتاج الخواتم والأساور الصلبة إلى مقاس دقيق، وحتى موضع العقد يتغيّر بطول السلسلة. صورة قطعة يلبسونها كثيراً تعرّفك بذوقهم، واسأل عن القياس إذا كان ضرورياً لراحة اللبس.",
        },
      },
    ],
    related: ["for-sister", "for-friend"],
  },
  {
    slug: "for-someone-who-doesnt-wear-perfume",
    group: "preferences",
    label: { en: "For someone who skips perfume", ar: "لمن لا يستخدم العطر" },
    title: {
      en: "Gifts for someone who doesn’t wear perfume",
      ar: "أفكار هدايا لمن لا يستخدم العطر",
    },
    intro: {
      en: "Start with the clothes or accessories they reach for most. A piece of jewellery in a familiar style or a garment with a confirmed fit gives you a personal choice without introducing a scent.",
      ar: "انتبه إلى الملابس والإكسسوارات التي يختارها صاحب الهدية عادةً. قطعة حلي بأسلوب مألوف أو قطعة ملابس عرفت مقاسها تتيح لك اختيار هدية شخصية بعيداً عن العطور.",
    },
    choices: [
      {
        type: "jewellery",
        title: {
          en: "Jewellery in a finish they wear",
          ar: "قطعة حلي بلمسة يحبّها",
        },
        body: {
          en: "Look at whether they wear plain, textured or stone-set pieces. Confirm the piece’s material, fastening and measurements, especially for rings and closed bangles.",
          ar: "لاحظ هل يفضّل القطع السادة أم المنقوشة أم المرصّعة. راجع مادة القطعة وطريقة إغلاقها وقياسها، خصوصاً للخواتم والأساور المغلقة.",
        },
      },
      {
        type: "jalabiya",
        title: {
          en: "A jalabiya for a familiar setting",
          ar: "جلابية تناسب جلساتها المعتادة",
        },
        body: {
          en: "For someone who wears jalabiyas, choose around the setting they dress for. A relaxed family lunch and a formal evening call for different sleeves, embellishment and ease of movement.",
          ar: "لمن ترتدي الجلابيات، فكّر أين ستلبس القطعة. جلابية غداء عائلي تختلف عن قطعة سهرة من حيث الأكمام والتطريز وسهولة الحركة.",
        },
      },
    ],
    questions: [
      {
        q: {
          en: "Would bakhoor work if they dislike perfume?",
          ar: "هل يصلح البخور هدية لمن لا يحب العطر؟",
        },
        a: {
          en: "Ask whether they enjoy scent in the home. Some people like a scented room but rarely wear perfume. If they prefer to avoid fragrance altogether, choose clothing or jewellery and leave out scented extras.",
          ar: "اسأل إن كانوا يحبّون تعطير البيت. بعض الناس يستمتعون برائحة البخور مع أنهم لا يتعطّرون. وإذا كانوا يفضّلون تجنّب الروائح كلها، فاختر ملابس أو حلياً من دون إضافات معطّرة.",
        },
      },
      {
        q: {
          en: "What if I don’t know their style either?",
          ar: "ماذا أهدي إذا كنت لا أعرف ذوقهم أيضاً؟",
        },
        a: {
          en: "Show them two very different styles and ask which they would actually wear. You can keep the final piece a surprise and still learn whether they prefer something subtle or noticeable.",
          ar: "اعرض عليهم صورتين لأسلوبين مختلفين واسأل أيهما يختارون للبس. ستعرف إن كانوا يفضّلون القطع الهادئة أو اللافتة، وتبقى القطعة النهائية مفاجأة.",
        },
      },
    ],
    related: ["without-knowing-their-size", "birthday"],
  },
];
