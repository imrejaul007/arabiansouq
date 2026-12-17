import "server-only";
import type { Locale, Localized } from "./catalog";
import type { GiftGuide } from "./content/gift-guide-types";
import { referenceFile } from "./supplier-photos";
import { productPath } from "./product-presentation";
import { getRamadanConceptPreviews } from "./store-catalog";

type Pairing = { slug: string; reason: Localized };

function pairing(design: string, en: string, ar: string): Pairing {
  return { slug: `ramadan-${design}-gift-set`, reason: { en, ar } };
}

// Editorial reasons describe the illustrated combination. Publication, artwork
// and display names always come from the same public catalogue as the gallery.
const selections: ReadonlyMap<string, readonly Pairing[]> = new Map([
  [
    "for-sister",
    [
      pairing(
        "jewellery-and-attar",
        "Picture a piece she can wear on graduation day beside an oil with a note she already loves.",
        "تخيّل قطعة تلبسها أختك يوم التخرّج مع عطر زيتي فيه نفحة تحبّها.",
      ),
      pairing(
        "abaya-and-attar",
        "For Eid visits, start with her favourite abaya cut, then choose a scent to go with it.",
        "لزيارات العيد، ابدأ بقصّة العباية التي ترتاح فيها ثم فكّر في رائحة تلبسها معها.",
      ),
    ],
  ],
  [
    "for-brother",
    [
      pairing(
        "oud-and-dehnal-oud",
        "The two formats make sense together if your brother wears oud oil and enjoys wood in his mabkhara.",
        "يناسب الجمع بين النوعين أخاً يتعطّر بدهن العود ويستمتع أيضاً بخشب العود في مبخرته.",
      ),
      pairing(
        "four-dehnal-oud-oils",
        "For a brother who compares oils, use the four-bottle layout to discuss which scents he would like to explore.",
        "إذا كان أخوك يقارن بين الأدهان، استعن بتنسيق الزجاجات الأربع لتسأله أي روائح يودّ تجربتها.",
      ),
    ],
  ],
  [
    "for-siblings",
    [
      pairing(
        "four-dehnal-oud-oils",
        "Imagine a family of adult siblings each choosing a different oil. Check how many people actually want a fragrance before dividing a gift.",
        "تخيّل أن يختار كل أخ أو أخت من البالغين دهناً مختلفاً. اسأل أولاً كم واحداً منهم يرغب في عطر قبل تقسيم الهدية.",
      ),
      pairing(
        "ramadan-family-deluxe",
        "A mixed selection is another way to share. Give each person a say in which piece would go home with them.",
        "المجموعة المتنوّعة فكرة أخرى للمشاركة. اسأل كل واحد عن القطعة التي يحب أن يأخذها معه إلى بيته.",
      ),
    ],
  ],
  [
    "for-family",
    [
      pairing(
        "oud-and-bakhoor",
        "For a family whose mabkhara comes out after coffee, this pairs two ideas for their next gathering.",
        "لعائلة تمرّر المبخرة بعد القهوة، يجمع هذا التصوّر فكرتين لجمعتهم القادمة.",
      ),
      pairing(
        "ramadan-family-deluxe",
        "Use the mixed box to plan separate gifts for relatives visiting from different homes. Agree who would enjoy each piece.",
        "استعن بالصندوق المتنوّع لتخطيط هدايا منفصلة للأقارب القادمين من بيوت مختلفة، وحدّد لمن تناسب كل قطعة.",
      ),
    ],
  ],
  [
    "for-mother",
    [
      pairing(
        "jalabiya-and-attar",
        "Build an Eid look around a jalabiya with her preferred sleeves and an oil she would choose for herself.",
        "نسّق إطلالة للعيد حول جلابية بأكمام تحبّها والدتك وعطر زيتي تختاره لنفسها.",
      ),
      pairing(
        "jewellery-and-attar",
        "If Mum enjoys jewellery, picture a piece that works with her usual necklace alongside a familiar scent.",
        "إذا كانت والدتك تحب الحلي، فكّر في قطعة تنسجم مع عقدها المعتاد وإلى جانبها عطر مألوف.",
      ),
    ],
  ],
  [
    "for-father",
    [
      pairing(
        "tasbih-and-dehnal-oud",
        "Consider the strand he likes to hold and the oud he likes to wear. Each part of this pairing has a different use.",
        "فكّر في المسبحة التي يرتاح لها في يده والدهن الذي يتعطّر به. لكل قطعة في هذا التنسيق استخدام مختلف.",
      ),
      pairing(
        "four-oud-woods",
        "For a father who enjoys his mabkhara, four separate wood portions offer an idea for comparing aromas together during your next visit.",
        "للوالد الذي يستمتع بمبخرته، توحي فكرة الحصص الأربع بجلسة تقارنان فيها روائح الأخشاب في الزيارة المقبلة.",
      ),
    ],
  ],
  [
    "for-parents",
    [
      pairing(
        "oud-and-bakhoor",
        "A joint gift works when both parents enjoy the scent. Ask which bakhoor they choose for an evening on their own.",
        "تصلح الهدية المشتركة عندما يحبّ الوالدان الرائحة معاً. اسألهما عن البخور الذي يختارانه لأمسية هادئة لهما.",
      ),
      pairing(
        "four-dehnal-oud-oils",
        "If both wear oud but their tastes differ, separate bottles let each parent choose a favourite.",
        "إذا كان كلاهما يستعمل دهن العود مع اختلاف ذوقيهما، ففكرة العبوات المنفصلة تتيح لكل واحد اختيار ما يحبّه.",
      ),
    ],
  ],
  [
    "for-grandparents",
    [
      pairing(
        "oud-and-bakhoor",
        "Use the illustration to ask about the scent you remember from their house. The name may bring back a particular Eid visit.",
        "استعن بالصورة لتسألهما عن الرائحة التي تتذكّرها من بيتهما. وقد يعيد اسمها إليهما ذكرى زيارة عيد بعينها.",
      ),
      pairing(
        "tasbih-and-dehnal-oud",
        "For a grandparent who uses both, compare the feel of their favourite beads and the oil they wear before choosing.",
        "للجد أو الجدة ممن يستخدمون الاثنين، تعرّف إلى ملمس المسبحة المفضّلة والدهن الذي يحبّه صاحب الهدية.",
      ),
    ],
  ],
  [
    "for-daughter",
    [
      pairing(
        "abaya-jewellery-perfume",
        "Imagine the abaya she would choose for graduation, then ask which accessory she would still wear the following week.",
        "تخيّل العباية التي تختارها ابنتك للتخرّج ثم اسألها أي قطعة من الحلي ستظلّ تلبسها في الأسبوع التالي.",
      ),
      pairing(
        "jewellery-and-attar",
        "A keepsake and a scent offer two ways to remember the day. Let your daughter choose the jewellery finish herself.",
        "قطعة تبقى معها ورائحة تذكّرها بيومها. اترك لابنتك اختيار لون الحلي وتشطيبها.",
      ),
    ],
  ],
  [
    "for-son",
    [
      pairing(
        "oud-and-dehnal-oud",
        "For a son moving home, the oil is a personal gift. Consider the wood too if he has a burner and plans to use it in his new place.",
        "عندما ينتقل ابنك إلى بيته، يكون الدهن هدية له شخصياً. ويمكن التفكير في الخشب أيضاً إن كانت لديه مبخرة سيستخدمها في البيت الجديد.",
      ),
    ],
  ],
  [
    "for-wife",
    [
      pairing(
        "abaya-jewellery-perfume",
        "Compare the abaya and jewellery as an outfit for an evening together. Start with the colour and silhouette she likes.",
        "تأمّل تنسيق العباية والحلي لأمسية تجمعكما، وابدأ من اللون والقصّة اللذين تحبّهما زوجتك.",
      ),
      pairing(
        "jewellery-and-attar",
        "Let a piece she wore on a memorable date guide the jewellery choice, then look for a scent that recalls the same evening.",
        "استوحِ اختيار الحلي من قطعة لبستها في موعد تتذكّرانه، ثم فكّر في رائحة تعيد إليها تلك الأمسية.",
      ),
    ],
  ],
  [
    "for-husband",
    [
      pairing(
        "oud-and-dehnal-oud",
        "One format is worn and the other goes in the mabkhara. Which one brings back a memory of an evening together?",
        "أحد النوعين للتعطّر والآخر للمبخرة. أيّهما يذكّركما بأمسية قضيتماها معاً؟",
      ),
      pairing(
        "four-oud-woods",
        "If he likes to compare wood, imagine choosing one portion together for each of four evenings.",
        "إذا كان يحب مقارنة الأخشاب، تخيّلي أن تختارا حصة مختلفة لكل أمسية من أربع أمسيات.",
      ),
    ],
  ],
  [
    "for-in-laws",
    [
      pairing(
        "oud-and-bakhoor",
        "For a visit to your partner’s family, ask which wood or bakhoor the hosts use in their own home.",
        "قبل زيارة أهل الزوج أو الزوجة، اسأل عن خشب العود أو البخور الذي يستخدمه أهل البيت بأنفسهم.",
      ),
    ],
  ],
  [
    "for-aunt",
    [
      pairing(
        "jewellery-and-attar",
        "A keepsake and a perfume oil can be gifts for your aunt herself on her birthday. Match them to what she wears.",
        "في عيد ميلاد خالتك أو عمّتك، يمكن أن تكون قطعة الحلي والعطر الزيتي هدية لها شخصياً. استلهم الاختيار مما ترتديه.",
      ),
      pairing(
        "oud-and-bakhoor",
        "If she passes the mabkhara after a family lunch, this pairing gives you a way to thank her for those gatherings.",
        "إذا كانت تمرّر المبخرة بعد الغداء العائلي، في هذا التنسيق فكرة تشكرها بها على تلك الجلسات.",
      ),
    ],
  ],
  [
    "for-uncle",
    [
      pairing(
        "four-oud-woods",
        "For an uncle who enjoys teaching you about oud, imagine comparing different portions at your next visit.",
        "لعمّ أو خال يفرح بتعريفك إلى العود، تخيّل جلسة تقارنان فيها روائح حصص مختلفة عند الزيارة القادمة.",
      ),
      pairing(
        "tasbih-and-dehnal-oud",
        "If he keeps a misbaha with him, ask what bead size he likes before pairing it with an oil.",
        "إذا حمل مسبحته معه، اسأله عن حجم الحبّات الذي يرتاح له قبل تنسيقها مع دهن عود.",
      ),
    ],
  ],
  [
    "for-cousin",
    [
      pairing(
        "jewellery-and-attar",
        "For a cousin celebrating a graduation or engagement, use this pairing to compare a keepsake with the fragrance they remember from a family occasion.",
        "لقريب يحتفل بتخرّجه أو خطوبته، تتيح لك الفكرة تنسيق قطعة تذكارية مع رائحة يعرفها من مناسبة عائلية.",
      ),
    ],
  ],
  [
    "for-friend",
    [
      pairing(
        "jewellery-and-attar",
        "If your friend once asked about a piece you wore or a perfume you shared, let that memory guide which part of the pairing to choose.",
        "إذا سألك صديق عن قطعة ارتديتها أو عطر جرّبه معك، فاستعن بتلك الذكرى لتختار من هذا التنسيق ما يعجبه.",
      ),
    ],
  ],
  [
    "for-hosts",
    [
      pairing(
        "oud-and-bakhoor",
        "For a host who already enjoys incense, think of a wood or bakhoor they can save for a future gathering.",
        "لصاحب دعوة يحب التبخير، فكّر في عود أو بخور يحتفظ به لجمعة مقبلة.",
      ),
    ],
  ],
  [
    "for-couples",
    [
      pairing(
        "four-dehnal-oud-oils",
        "If both partners wear oud, separate bottles let them compare favourites together while each keeps their own choice.",
        "إذا كان الاثنان يستخدمان دهن العود، تتيح لهما فكرة العبوات المنفصلة مقارنة الروائح معاً واختيار كل واحد ما يفضّله.",
      ),
      pairing(
        "oud-and-bakhoor",
        "If they share a home and both enjoy the mabkhara, a scent chosen for their evenings is another joint option.",
        "إذا كانا يسكنان معاً ويحبّان التبخير، فقد تناسبهما رائحة يختارانها لأمسياتهما.",
      ),
    ],
  ],
  [
    "for-newlyweds",
    [
      pairing(
        "oud-and-bakhoor",
        "Before choosing a scent for the newlyweds’ first home, ask both partners whether they plan to use a mabkhara there.",
        "قبل اختيار رائحة لبيت العروسين، اسألهما إن كانا يخططان لاستخدام المبخرة في منزلهما.",
      ),
    ],
  ],
  [
    "for-perfume-lovers",
    [
      pairing(
        "four-dehnal-oud-oils",
        "If they already wear dehn al oud and enjoy comparing oils, use this four-bottle design to ask which scents could go together. For someone who prefers a spray, ask about the spray they wear instead.",
        "إذا كان صاحب الهدية يتعطّر بدهن العود ويستمتع بمقارنة الأدهان، فاستعن بتصميم الزجاجات الأربع لتسأل عن الروائح التي يمكن جمعها. أمّا من يفضّل البخّاخ، فاسأله عن البخّاخ الذي يستخدمه.",
      ),
    ],
  ],
  [
    "for-oud-lovers",
    [
      pairing(
        "four-oud-woods",
        "Four wood portions suggest a comparison for someone who enjoys the scent from a burner. Ask which woods they want to put side by side.",
        "توحي حصص الخشب الأربع بمقارنة يستمتع بها محبّ المبخرة. اسأله عن الأخشاب التي يود تجربة روائحها جنباً إلى جنب.",
      ),
      pairing(
        "four-dehnal-oud-oils",
        "For someone interested in wearable oud, the four-bottle idea lets you compare oils within the same format.",
        "لمن يهتم بالعود الذي يتعطّر به، تمنحك فكرة الزجاجات الأربع مجالاً للمقارنة بين أدهان من النوع نفسه.",
      ),
    ],
  ],
  [
    "graduation",
    [
      pairing(
        "jewellery-and-attar",
        "For a graduate who wears jewellery, imagine a piece for the ceremony and an oil they will enjoy after it.",
        "للخرّيج الذي يحب الحلي، تخيّل قطعة تلبس في الحفل وعطراً زيتياً يستمتع به بعد المناسبة.",
      ),
    ],
  ],
  [
    "anniversary",
    [
      pairing(
        "jewellery-and-attar",
        "Start with a date you both remember. A jewellery detail or a scent can recall that particular evening.",
        "انطلق من موعد تتذكّرانه معاً. قد يعيد تفصيل في قطعة حلي أو نفحة عطر ذكرى تلك الأمسية.",
      ),
      pairing(
        "oud-and-dehnal-oud",
        "When oud is part of your shared routine, consider a wood for a quiet evening and an oil for the partner who wears it.",
        "إذا كان العود جزءاً من روتينكما، فكّرا في خشب لأمسية هادئة ودهن لمن يحب التعطّر به.",
      ),
    ],
  ],
  [
    "housewarming",
    [
      pairing(
        "oud-and-bakhoor",
        "A mabkhara already in use is a clue that the household may enjoy this pairing. Ask which scent belongs in their new space.",
        "وجود مبخرة يستعملها أهل البيت يوحي بأن هذا التنسيق قد يناسبهم. اسألهم أي رائحة يحبّونها في منزلهم الجديد.",
      ),
    ],
  ],
  [
    "eid",
    [
      pairing(
        "abaya-and-attar",
        "For someone who enjoys choosing an Eid outfit, the abaya gives you a starting point and their favourite oil completes the idea.",
        "لمن تستمتع باختيار إطلالة العيد، ابدأ من العباية وأكمل التنسيق بعطر زيتي تحبّه.",
      ),
      pairing(
        "oud-and-bakhoor",
        "For an Eid visit to the whole family, consider the scent that comes out when everyone gathers for coffee.",
        "لزيارة العائلة كلها في العيد، فكّر في الرائحة التي يحبّها أهل البيت حين يجتمعون على القهوة.",
      ),
    ],
  ],
  [
    "engagement",
    [
      pairing(
        "jewellery-and-attar",
        "If the gift is for one partner, ask what jewellery they would wear after the engagement celebrations as well as on the day.",
        "إذا كانت الهدية لأحد الخطيبين، فاسأل عن الحلي التي سيحبّ ارتداءها بعد احتفالات الخطوبة أيضاً.",
      ),
    ],
  ],
]);

export async function getGiftGuideConcepts(
  guide: Pick<GiftGuide, "slug" | "belowAed" | "sizeUnknown">,
  locale: Locale,
  readPreviews = getRamadanConceptPreviews,
) {
  const pairs = selections.get(guide.slug);
  if (!pairs || guide.belowAed !== undefined || guide.sizeUnknown) return [];

  let published;
  try {
    published = await readPreviews(locale);
  } catch {
    console.error("Gift-box illustrations are temporarily unavailable.");
    return [];
  }

  return pairs.flatMap(({ slug, reason }) => {
    const preview = published.find((item) => item.slug === slug && item.sample);
    if (
      !preview ||
      (!/^\/images\/ramadan-gifts\/[a-z0-9-]+\.webp$/.test(preview.image) &&
        !(preview.enquiryListing && referenceFile(preview.image)))
    )
      return [];
    return [
      {
        name: preview.name[locale],
        image: preview.image,
        reason: reason[locale],
        href: `/${locale}${productPath(preview)}`,
      },
    ];
  });
}
