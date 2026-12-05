import type { CategoryId, Localized } from "../catalog";

const t = (en: string, ar: string) => ({ en, ar });

type CollectionGiftCopy = {
  title: Localized;
  description: Localized;
  heading: Localized;
  sections: { title: Localized; body: Localized }[];
  guides: string[];
};

export const collectionGiftCopy: Record<CategoryId, CollectionGiftCopy> = {
  fragrance: {
    title: t(
      "Arabian perfumes, attar and fragrance oils",
      "العطور العربية والعطور الزيتية",
    ),
    description: t(
      "Explore Arabian fragrance by how it is worn. Compare perfume sprays, attar and oud oil, and choose a scent by the notes and formats the recipient enjoys.",
      "تعرّف إلى العطور العربية بحسب طريقة التعطّر بها. قارن بين البخاخ والعطر الزيتي ودهن العود، واختر الرائحة بحسب النفحات التي يفضّلها صاحب الهدية.",
    ),
    heading: t(
      "How to choose an Arabian fragrance as a gift",
      "كيف تختار عطراً عربياً هدية؟",
    ),
    sections: [
      {
        title: t("Match the way they wear it", "ابدأ بطريقة التعطّر"),
        body: t(
          "Ask the recipient to show you the fragrance they reach for before leaving home. The name gets you started. The label tells you whether to look for a spray, a finished perfume oil or a particular oud oil. A familiar rose note can smell quite different in two compositions, so compare the other notes as well. If the original is still their favourite, ask whether they want to replace that exact version.",
          "اطلب من صاحب الهدية أن يريك العطر الذي يضعه قبل خروجه من البيت. خذ الاسم واقرأ على الملصق هل هو بخاخ أو عطر زيتي جاهز للتعطّر أو دهن عود بعينه. قد يختلف حضور الورد من تركيبة إلى أخرى، لذا قارن بقية النفحات أيضاً. وإذا بقي العطر القديم هو المفضّل، فاسأل إن كان يودّ عبوة من الإصدار نفسه.",
        ),
      },
      {
        title: t(
          "Read a set one bottle at a time",
          "اقرأ تفاصيل كل عبوة في الطقم",
        ),
        body: t(
          "For a duo, check whether it contains two different scents or one scent in two formats. Someone who loves comparing perfumes may enjoy the first. Someone who already knows their favourite may use both versions of the second. Check the volume of each bottle and whether any item is intended for the home before choosing a set for personal wear.",
          "عند اختيار طقم ثنائي، تحقّق إن كان يجمع رائحتين مختلفتين أو رائحة واحدة بصيغتين. من يحب تجربة الروائح قد يستمتع بالأول، ومن يعرف عطره المفضّل قد يستخدمه كبخاخ ودهن. راجع حجم كل عبوة وما إذا كانت هناك قطعة لتعطير البيت قبل اختيار طقم للتعطّر الشخصي.",
        ),
      },
    ],
    guides: [
      "for-perfume-lovers",
      "choosing-dehn-al-oud-as-a-gift",
      "for-her",
      "for-him",
      "for-friend",
    ],
  },
  oud: {
    title: t("Oud wood, bakhoor and oud oil", "خشب العود والبخور ودهن العود"),
    description: t(
      "Compare oud wood, bakhoor and oud oil for gifting. Check the burner or wearing preference, net weight and bottle volume before choosing a pack or set.",
      "قارن بين خشب العود والبخور ودهن العود للإهداء. حدّد هل الهدية للمبخرة أو للتعطّر، ثم راجع وزن الخشب أو حجم الدهن ومحتويات المجموعة.",
    ),
    heading: t(
      "Oud wood, bakhoor or oud oil for a gift?",
      "للإهداء، هل تختار خشب عود أم بخوراً أم دهن عود؟",
    ),
    sections: [
      {
        title: t(
          "For the person who puts out the mabkhara",
          "لمن يجهّز المبخرة للضيوف",
        ),
        body: t(
          "Ask what they last put in their burner. They may show you pieces of oud wood or a pack of scented bakhoor they like for visits. Compare the pack name, description and net weight in grams. If you plan to give a whole set, read the included items to see whether the burner in the photograph is part of the gift. Someone who already owns a favourite mabkhara may appreciate a refill more.",
          "اسأل عمّا وضعه المضيف في مبخرته آخر مرة. قد يريك قطع خشب عود، أو عبوة بخور معطّر يحبّها للضيوف. قارن اسم العبوة والوصف والوزن الصافي بالجرام. وعند اختيار طقم كامل، اقرأ المحتويات لتعرف هل المبخرة الظاهرة في الصورة مشمولة. من عنده مبخرة يحبّها قد تسعده عبوة بخور يستخدمها معها.",
        ),
      },
      {
        title: t("For the person who wears oud", "لمن يتعطّر بالعود"),
        body: t(
          "If the oud they remember came from a small bottle, ask whether it was dehn al oud or an oud perfume blend. Look for the product's own description and volume. A comparison between two oils is easier when you know how much each bottle holds and one scent quality the recipient likes. Origin, purity or grade should come from the specific listing or the seller.",
          "إذا كانت الرائحة التي أعجبته من عبوة صغيرة، فاسأل إن كان ما جرّبه دهن عود أو عطراً مركّباً بنفحة العود. ارجع إلى وصف المنتج وحجم العبوة. تسهل المقارنة بين دهنين عندما تعرف كمية كل واحد وصفة يحبّها في الرائحة. أمّا المنشأ والنقاء والدرجة فاطلب تفاصيلها من البائع أو من وصف الصنف نفسه.",
        ),
      },
    ],
    guides: [
      "choosing-bakhoor-as-a-gift",
      "for-oud-lovers",
      "choosing-dehn-al-oud-as-a-gift",
      "for-family",
      "for-father",
    ],
  },
  fashion: {
    title: t(
      "Abayas, jalabiyas and Arabian dress",
      "العبايات والجلابيات والأزياء العربية",
    ),
    description: t(
      "Explore abayas and jalabiyas for visits, celebrations and everyday wear. Compare garment measurements, sleeve shape and how the recipient layers a look.",
      "اكتشف العبايات والجلابيات للزيارات والمناسبات واللبس اليومي. قارن قياسات القطعة وشكل الأكمام مع ما تفضّله صاحبة الهدية في إطلالتها.",
    ),
    heading: t(
      "Choosing an abaya or jalabiya as a gift",
      "كيف تختار عباية أو جلابية هدية؟",
    ),
    sections: [
      {
        title: t(
          "Measure a garment she reaches for",
          "استعن بقطعة ترتاح في لبسها",
        ),
        body: t(
          "With her help, lay a garment with a similar cut flat. For the length, measure from the shoulder to the hem and check where the seller starts its measurement. Record the sleeve length and width the chart asks for. Keep the units with each number. If one chart gives a flat width and another a circumference, ask the seller to clarify before selecting the size.",
          "بمساعدتها، افرد قطعة ترتاح فيها وتُشبه القصّة المطلوبة. قِس الطول من الكتف إلى الحافة السفلية، وراجع نقطة البداية التي يعتمدها البائع. دوّن طول الكمّ والعرض المطلوبين في الجدول مع وحدة كل قياس. إذا كان أحد الأرقام للعرض والقطعة مفرودة والآخر للمحيط الكامل، فاطلب توضيحاً قبل اختيار المقاس.",
        ),
      },
      {
        title: t("Consider where she will wear it", "فكّر أين ستلبسها"),
        body: t(
          "An open abaya for a visit has to work over an outfit she already owns. Ask what sleeve shape will sit comfortably underneath. For a jalabiya she wants to wear on its own, ask about fabric, lining and the fit she likes when seated. Where a photograph shows a belt, shayla or inner dress, check which pieces the listing actually includes.",
          "تلبس العباية المفتوحة في الزيارة فوق ملابس أخرى، لذا اسأل عن وسع الكمّ الذي يريحها فوق ملابسها. أمّا الجلابية التي ستلبسها بمفردها، فاسأل عن القماش والبطانة والوسع الذي ترتاح فيه عند الجلوس. وإذا ظهر حزام أو شيلة أو فستان داخلي في الصورة، فتأكّد أيّها داخل في السعر.",
        ),
      },
    ],
    guides: [
      "choosing-an-abaya-as-a-gift",
      "choosing-a-jalabiya-as-a-gift",
      "for-sister",
      "eid",
      "without-knowing-their-size",
    ],
  },
  jewellery: {
    title: t(
      "Jewellery, necklaces and bracelets",
      "المجوهرات والقلادات والأساور",
    ),
    description: t(
      "Choose jewellery for a gift by chain length, bracelet fit, material and finish. Compare a piece the recipient already wears with pieces for an occasion.",
      "اختر المجوهرات للإهداء بحسب طول السلسلة ومقاس السوار والخامة والتشطيب. قارن بقطعة تلبسها صاحبة الهدية عادة أو بإطلالة تنوي ارتداءها في مناسبة.",
    ),
    heading: t(
      "Buying jewellery as a personal gift",
      "كيف تختار قطعة مجوهرات لشخص عزيز؟",
    ),
    sections: [
      {
        title: t("Start at the neckline or wrist", "ابدأ من الياقة أو المعصم"),
        body: t(
          "For a necklace, measure an existing chain end to end and compare the pendant dimensions separately. A short chain with a long drop can sit differently from a longer plain chain. For a bracelet, find out whether they like a close fit or room to move. A rigid bangle must also pass over the hand, so check its inner diameter when comparing it with one they own.",
          "للقِلادة، قِس السلسلة كاملة وقارن أبعاد التعليقة على حدة. قد يصل عقد قصير بتعليقة طويلة إلى موضع يختلف عن سلسلة طويلة بلا تعليقة. وللسوار، اسأل هل تفضّله صاحبته قريباً من المعصم أو واسعاً قليلاً. أمّا الإسورة الجامدة فيجب أن تمرّ فوق اليد، فقارن قطرها الداخلي بإسورة تلبسها.",
        ),
      },
      {
        title: t(
          "Separate colour, material and what is included",
          "ميّز لون القطعة من خامتها واقرأ محتوياتها",
        ),
        body: t(
          "A gold-coloured photograph tells you the look. The material description tells you what the piece is made of and whether a finish is listed. Check that a pendant comes with the chain you want and that earrings have the fastening the recipient uses. For a wedding outfit, show the wearer the dimensions in advance if the piece needs to fit with family jewellery.",
          "تعطي الصورة الذهبية فكرة عن اللون، وتجد في وصف الخامة المعدن المصنوعة منه القطعة والتشطيب المذكور لها. تأكّد هل تشمل التعليقة السلسلة المطلوبة، وهل قفل الأقراط من النوع الذي تستخدمه صاحبتها. ولإطلالة زواج، راجع معها الأبعاد مسبقاً إن كانت ستلبس القطعة مع حليّ العائلة.",
        ),
      },
    ],
    guides: [
      "for-jewellery-lovers",
      "for-the-bride",
      "for-sister",
      "graduation",
    ],
  },
  gifts: {
    title: t(
      "Arabian gift sets and gift boxes",
      "مجموعات الهدايا العربية وصناديق الهدايا",
    ),
    description: t(
      "Compare Arabian gift boxes for one person, several siblings or a whole household. Check the contents, quantities, sizes and who will use each piece.",
      "قارن بين صناديق الهدايا العربية لشخص أو لعدة إخوة أو للبيت كله. راجع محتويات كل علبة وعدد القطع ومقاساتها ومن سيستخدمها.",
    ),
    heading: t(
      "How to compare two Arabian gift boxes",
      "كيف تقارن بين صندوقَي هدايا؟",
    ),
    sections: [
      {
        title: t(
          "Count what can be used separately",
          "احسب ما يمكن استخدامه على حدة",
        ),
        body: t(
          "For one recipient, an abaya and an attar can make sense if you know both their measurements and their taste in fragrance. For siblings who live apart, write a name beside every item. Four separate oils can go to four people. A single bottle with three accessories may serve one person very well, but it answers a different gifting need.",
          "لشخص واحد قد تجمع الهدية بين عباية وعطر زيتي إذا عرفت المقاس والذوق في العطور. ولإخوة يسكنون بيوتاً مختلفة، اكتب اسماً إلى جانب كل قطعة. يمكن توزيع أربع عبوات دهن على أربعة أشخاص، بينما تناسب زجاجة واحدة وثلاثة ملحقات شخصاً واحداً يستعمل المجموعة معاً.",
        ),
      },
      {
        title: t(
          "Check the detail that could change your choice",
          "تأكّد من التفصيل الذي قد يغيّر اختيارك",
        ),
        body: t(
          "Ask for the item count, sizes or volumes, the included presentation and the price of the exact combination. If a box is an illustration, use it to describe the pairing you have in mind. An enquiry about the design should name the pieces you want, the number of recipients and any spending limit. That gives the seller enough information to check a specific combination.",
          "اسأل عن عدد القطع ومقاساتها أو أحجامها وما يشمله التغليف وثمن التشكيلة المحدّدة. وإذا كان الصندوق رسماً توضيحياً، فاستعن به لشرح الفكرة التي تريدها. اذكر في استفسارك القطع المقصودة وعدد الأشخاص والميزانية إن كانت محدّدة. بذلك يستطيع البائع مراجعة تركيبة واضحة.",
        ),
      },
    ],
    guides: [
      "choosing-a-gift-set",
      "choosing-prayer-beads-as-a-gift",
      "for-siblings",
      "group-gift",
      "under-250-aed",
    ],
  },
};
