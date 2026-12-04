import type { Localized } from "../catalog";
import type { GiftProductType } from "../gifting";
import type { GiftGuide } from "./gift-guide-types";

const words = (en: string, ar: string): Localized => ({ en, ar });
const scenario = (title: Localized, body: Localized) => ({ title, body });
const choice = (type: GiftProductType, title: Localized, body: Localized) => ({
  type,
  title,
  body,
});
const question = (q: Localized, a: Localized) => ({ q, a });

export const additionalGiftGuides: GiftGuide[] = [
  {
    slug: "for-niece",
    group: "family",
    label: words("A niece", "بنت الأخ أو الأخت"),
    title: words(
      "Gift ideas for your niece as she grows up",
      "أفكار هدايا لابنة أخيك أو أختك",
    ),
    summary: words(
      "Choose a necklace in your niece’s usual style or an attar you tried together. Her current favourites can guide a surprise for university or a birthday.",
      "قلادة بالطول الذي تحبّه ابنة أخيك أو أختك، أو عطر زيتي جرّبتماه معاً. استعن بذوقها اليوم لاختيار هدية للجامعة أو ليوم ميلادها.",
    ),
    intro: words(
      "An aunt or uncle sometimes remembers a niece's favourite colour long after she has moved on. Ask her to show you one thing she likes now. A photo of the necklace she wears to university, or the name of a scent she borrowed at a family wedding, gives you a starting point she chose herself.",
      "قد تتذكّر لون بنت أخوك المفضّل أيام المدرسة فيما تكون هي قد غيّرت ذوقها أكثر من مرة. اسألها عن شيء يعجبها اليوم. صورة القلادة التي تلبسها للجامعة، أو اسم العطر الذي استعارته في عرس عائلي، يعطيانك نقطة بداية من اختيارها.",
    ),
    scenarios: [
      scenario(
        words("Her first university term", "أول فصل لها في الجامعة"),
        words(
          "If she wants something to wear often, let her compare a short chain with a longer pendant against the neckline of her usual clothes. Check the selected length, including any extender, before choosing.",
          "إذا أرادت قطعة يومية، دعها تقارن سلسلة قصيرة بقلادة أطول مع ياقة ملابسها المعتادة. راجع طول القطعة التي اخترتماها وهل يشمل وصلة التمديد.",
        ),
      ),
      scenario(
        words(
          "A niece you see on family visits",
          "بنت أختك التي تراها في الزيارات",
        ),
        words(
          "Arrange ten minutes together at the next gathering to browse two gifts. Choosing with her can be the part she remembers. Tell her your budget beforehand so both choices are genuinely on the table.",
          "خصّص لها عشر دقائق في الزيارة القادمة لتشاهدا فكرتين معاً. ربما يبقى وقت الاختيار في ذاكرتها أكثر من فتح العلبة. أخبرها بالميزانية مسبقاً حتى يكون الخياران متاحين فعلاً.",
        ),
      ),
    ],
    choices: [
      choice(
        "jewellery",
        words("A necklace in a length she wears", "قلادة بالطول الذي ترتاح له"),
        words(
          "Look at where her favourite pendant falls. Match the chain measurement and check the material description if she has a preference. A motif connected to a shared outing makes a simple piece feel personal.",
          "لاحظ أين تنتهي قلادتها المفضّلة واختر طولاً قريباً منها. راجع وصف المعدن إذا كانت تفضّل خامة معيّنة. ويمكن أن تختار رسمة تذكّركما بمشوار له معنى عندها.",
        ),
      ),
      choice(
        "attar",
        words("An attar she has actually tried", "عطر زيتي سبق أن جرّبته"),
        words(
          "For an adult niece interested in fragrance, start with the oil she tried on and asked about. Confirm the exact name and bottle size. Two oils described as rose can smell quite different.",
          "لبنت الأخ أو الأخت البالغة التي تحب العطور، ابدأ بالزيت الذي جرّبته وسألت عن اسمه. تأكد من الاسم الكامل وحجم العبوة، فقد تختلف رائحة زيتين كثيراً حتى لو وُصف كلاهما بالورد.",
        ),
      ),
    ],
    questions: [
      question(
        words(
          "What if my niece is still a child?",
          "ماذا أختار إذا كانت بنت أخوي لا تزال طفلة؟",
        ),
        words(
          "Ask her parent about her age, interests and a suitable gift first. For a child who enjoys drawing, an afternoon making a card together can suit her better than an adult jewellery or fragrance set.",
          "اسأل أهلها عن عمرها واهتماماتها والهدية المناسبة لها. إذا كانت تحب الرسم مثلاً، فقد تفرح بوقت تصنعان فيه بطاقة معاً أكثر من طقم مجوهرات أو عطر مخصّص للكبار.",
        ),
      ),
      question(
        words("Can I keep the gift a surprise?", "كيف أحافظ على المفاجأة؟"),
        words(
          "Ask for two or three favourites in advance and keep the final choice to yourself. You still know each option is something she wants.",
          "اطلب منها ترشيح شيئين أو ثلاثة تحبّها واترك الاختيار النهائي مفاجأة. بهذه الطريقة تعرف أن كل خيار يعجبها فعلاً.",
        ),
      ),
      question(
        words(
          "What should an aunt or uncle write?",
          "ماذا أكتب لها على البطاقة؟",
        ),
        words(
          "Recall one moment you spent together and say what you admire about who she is today. For example, mention the afternoon she taught you something she had learned.",
          "اذكر لحظة قضيتماها معاً وما يعجبك في شخصيتها اليوم. يمكنك تذكيرها بالعصر الذي جلست فيه تشرح لك شيئاً تعلّمته بنفسها.",
        ),
      ),
    ],
    related: ["graduation", "birthday", "without-knowing-their-size"],
  },
  {
    slug: "for-nephew",
    group: "family",
    label: words("A nephew", "ابن الأخ أو الأخت"),
    title: words(
      "Gift ideas for a nephew finding his own taste",
      "أفكار هدايا لابن أخيك أو أختك",
    ),
    summary: words(
      "For a grown nephew discovering oud, compare oil he can wear with wood for a burner. Trying them together gives the gift a story.",
      "لابن أخيك أو أختك البالغ المهتم بالعود، قارن بين دهن يتعطّر به وخشب للمبخرة. وقد تصبح جلسة تجربة الروائح جزءاً من الهدية.",
    ),
    intro: words(
      "Perhaps your nephew has started asking what his relatives wear to Friday lunch. Ask what caught his attention last time: the scent on someone's wrist or the wood in the mabkhara. Those lead to two different gifts, and either gives you a good excuse to spend an afternoon comparing favourites.",
      "ربما بدأ ولد أختك يسأل عن اسم العطر الذي شمّه في غداء الجمعة. اسأله عمّا لفت انتباهه بالضبط: رائحة الدهن على معصم أحد الحاضرين أم خشب العود في المبخرة؟ الإجابة تقودك إلى هديتين مختلفتين وإلى جلسة جميلة تتبادلان فيها الآراء.",
    ),
    scenarios: [
      scenario(
        words("He is leaving for university", "يستعد للسكن قرب الجامعة"),
        words(
          "Ask what he can use in his room and what he would use when visiting home. A wearable oil suits an adult who wants a personal fragrance in accommodation where burning incense is impractical.",
          "اسأله عمّا يستطيع استخدامه في غرفته وعمّا يحبّه في زيارات البيت. إذا تعذّر عليه التبخير في سكن الجامعة وكان يحب التعطّر، فالدهن الشخصي أقرب إلى يومه.",
        ),
      ),
      scenario(
        words("He enjoys oud with an older relative", "يحب جلسات العود مع جدّه"),
        words(
          "Invite the relative to pick two woods they could compare during their next visit. Keep the names with each piece so your nephew can remember which one he liked.",
          "اطلب من جدّه ترشيح نوعين يقارنان بينهما في الزيارة القادمة. اترك اسم كل نوع مع قطعته حتى يعرف ولد أخوك أيهما أعجبه عندما يفكّر في اختياره مجدداً.",
        ),
      ),
    ],
    choices: [
      choice(
        "dehn-al-oud",
        words("A first bottle of dehn al oud", "أول زجاجة دهن عود له"),
        words(
          "Compare the description with an oil he liked in person. If he has only tried sprays, explain the difference in format and let him decide whether he enjoys applying a small amount of oil.",
          "قارن الوصف بدهن سبق أن أعجبه. إذا كان معتاداً على العطور البخّاخة فقط، فعرّفه بشكل العبوة ودعه يقرّر إن كان يحب طريقة وضع الدهن بكمية صغيرة.",
        ),
      ),
      choice(
        "oud",
        words("Wood for an existing burner", "خشب عود لمبخرته الحالية"),
        words(
          "For someone who already burns oud, use the listed weight and description to decide between another portion of a favourite and a second variety to compare. Check whether the listing includes wood alone.",
          "إذا كان يتبخّر بالعود بالفعل، فراجع الوزن والوصف واختر بين كمية من نوعه المفضّل ونوع آخر للمقارنة. تأكد مما إذا كانت العبوة تضم الخشب وحده.",
        ),
      ),
    ],
    questions: [
      question(
        words(
          "What if he called both products ‘oud’?",
          "ماذا يقصد إذا قال لي فقط «أبغي عود»؟",
        ),
        words(
          "Ask where he remembers the smell. If he remembers someone wearing it, browse personal fragrance together. If he remembers it filling the room, start with the wood or incense used there.",
          "اسأله أين شمّ الرائحة. إذا تذكّرها على شخص، فابحثا في العطور الشخصية. وإذا تذكّرها في المجلس كله، فابدآ بالتعرّف إلى الخشب أو البخور المستخدم هناك.",
        ),
      ),
      question(
        words(
          "Do I need to buy a matching burner?",
          "هل أحتاج إلى إهدائه مبخرة أيضاً؟",
        ),
        words(
          "Find out what equipment he or his household already owns. If the gift depends on a new burner, work out that cost and whether he actually wants one before buying the wood.",
          "اعرف أولاً ما لديه أو ما تستخدمه العائلة في البيت. وإذا احتاج العود إلى مبخرة جديدة، فتأكد من رغبته فيها واحسب تكلفتها قبل اختيار الخشب.",
        ),
      ),
      question(
        words(
          "Is this suitable for a very young nephew?",
          "وماذا لو كان ولد أختي صغيراً؟",
        ),
        words(
          "These choices are for a nephew old enough to choose his own fragrance. Ask a parent for a child-specific idea when buying for a younger boy, or plan an outing based on his present interests.",
          "هذه الأفكار لمن بلغ سناً يختار فيها عطره بنفسه. أمّا الطفل الأصغر فاسأل أحد والديه عن هدية تناسب عمره، أو خطّط لمشوار يوافق هوايته الحالية.",
        ),
      ),
    ],
    related: ["for-oud-lovers", "graduation", "for-niece"],
  },
  {
    slug: "for-sister-in-law",
    group: "family",
    label: words("A sister-in-law", "زوجة الأخ أو أخت الزوج أو الزوجة"),
    title: words(
      "A personal gift for your sister-in-law",
      "هدية شخصية لزوجة أخيك أو أخت شريك حياتك",
    ),
    summary: words(
      "Choose a gift for your sister-in-law’s own routine. A pendant she admired or an attar she wears is a good starting point for a personal occasion.",
      "للمناسبة التي تخصّ زوجة أخيك أو أخت شريك حياتك، اختر قطعة أعجبتها أو عطراً زيتياً اعتادت استعماله. ابدأ مما تحبّه هي في يومها.",
    ),
    intro: words(
      "There is a difference between taking a gift to your in-laws' home and celebrating your sister-in-law herself. If this is her birthday or an achievement of her own, think of a conversation you had directly with her. What did she linger over, wear again or ask to borrow?",
      "زيارة أهل الزوج أو الزوجة لها هداياها، أمّا يوم ميلاد زوجة أخوك أو نجاح أخت شريك حياتك فهو مناسبة تخصّها هي. تذكّر حديثاً دار بينكما: ما القطعة التي توقّفت عندها، أو أعادت ارتداءها، أو طلبت استعارتها؟",
    ),
    scenarios: [
      scenario(
        words(
          "You are still getting to know her",
          "ما زلتما تتعرّفان إلى بعضكما",
        ),
        words(
          "Ask about one detail you have noticed, such as whether she likes fine chains or wears the same pendant for sentimental reasons. Her answer can also tell you to choose a different category.",
          "اسألها عن تفصيل لاحظته، مثلاً هل تحب السلاسل الرفيعة أم ترتدي قلادتها نفسها لأنها ذكرى؟ جوابها قد يشجّعك على قطعة مشابهة أو يقودك إلى فكرة أخرى تماماً.",
        ),
      ),
      scenario(
        words(
          "She is hosting on her own birthday",
          "هي صاحبة العزيمة ويصادف أنه يوم ميلادها",
        ),
        words(
          "Address the gift to her and give it when she has a moment to open it. A short note about something you enjoy doing together helps distinguish it from a contribution to dinner.",
          "اكتب اسمها على الهدية وقدّمها في وقت يسمح لها بفتحها على راحتها. سطر عن مشوار تحبّان القيام به معاً يجعل المناسبة شخصية حتى لو قُدّمت الهدية وسط العزيمة.",
        ),
      ),
    ],
    choices: [
      choice(
        "jewellery",
        words("A pendant in her usual style", "تعليقة من الطراز الذي تلبسه"),
        words(
          "Check the length and finish of a piece she wears herself. If she mentioned a motif she likes, look for that detail and read the material description before settling on a piece.",
          "لاحظ طول قطعة ترتديها ولونها ولمعتها. وإذا ذكرت رسمة تحبّها فابحث عنها، ثم اقرأ وصف الخامة قبل أن تحسم اختيارك.",
        ),
      ),
      choice(
        "attar",
        words(
          "An oil from a conversation you remember",
          "عطر زيتي تذكّرك به جلسة بينكما",
        ),
        words(
          "If she already wears oil perfumes, find out whether the one she praised was a floral attar, musk or oud oil. Use the actual bottle name if your family can confirm it discreetly.",
          "إذا كانت تستخدم العطور الزيتية، فتحقّق إن كان العطر الذي أعجبها زهرياً أو مسكاً أو دهن عود. ويمكن لأحد أفراد الأسرة التأكد من اسم العبوة بهدوء إذا أراد إبقاءها مفاجأة.",
        ),
      ),
    ],
    questions: [
      question(
        words(
          "Should I choose something for her new home?",
          "هل أختار لها شيئاً للبيت؟",
        ),
        words(
          "If the occasion marks her move, ask what she still needs for the house. If it marks something she personally achieved, let the gift reflect an interest of hers outside hosting.",
          "إذا كانت المناسبة انتقالها إلى بيت جديد، فاسألها عمّا تحتاجه فيه. أمّا إذا كنت تحتفل بإنجاز يخصّها فاختر شيئاً يعبّر عن اهتمام من اهتماماتها خارج الضيافة.",
        ),
      ),
      question(
        words(
          "What if another relative has the same gift idea?",
          "ماذا لو فكّر قريب آخر في الهدية نفسها؟",
        ),
        words(
          "Compare selections privately before purchasing. If you both have your eye on the exact same item, agree to give it together or choose a different occasion for the second gift.",
          "تبادلا اسم القطعة على انفراد قبل الشراء. وإذا اخترتما القطعة نفسها، فيمكنكما إهداؤها معاً أو الاحتفاظ بفكرة أخرى لمناسبة لاحقة.",
        ),
      ),
      question(
        words(
          "Is an abaya too difficult to choose?",
          "هل يصعب اختيار العباية لها؟",
        ),
        words(
          "Ask for the cut and length of one she likes. If those details are a guess and the occasion is close, a jewellery piece with known measurements is easier to select.",
          "اسألها عن قصّة وطول عباية ترتاح لها. إذا بقي المقاس تخميناً واقتربت المناسبة، فاختيار قلادة تعرف طولها المفضّل أسهل.",
        ),
      ),
    ],
    related: ["for-in-laws", "birthday", "without-knowing-their-size"],
  },
  {
    slug: "for-brother-in-law",
    group: "family",
    label: words("A brother-in-law", "زوج الأخت أو أخو الزوج أو الزوجة"),
    title: words(
      "Gift ideas for your brother-in-law",
      "أفكار هدايا لزوج أختك أو أخي شريك حياتك",
    ),
    summary: words(
      "Find out whether your brother-in-law wears oud oil or enjoys choosing wood for the majlis. Match the gift to the part he likes most.",
      "هل يفضّل زوج أختك أو أخو شريك حياتك التعطّر بدهن العود أم اختيار الخشب للمجلس؟ حدّد اهتمامه أولاً ثم اختر ما سيستخدمه.",
    ),
    intro: words(
      "At a family gathering, the person who passes the mabkhara may have chosen the oud himself, or he may simply be helping the host. If you are buying for your brother-in-law, ask what he would choose for himself. Listen for the product name or the moment he enjoys using it.",
      "قد يكون زوج أختك هو من اختار العود الذي مرّره في المجلس، وقد يكون فقط يساعد صاحب البيت في الضيافة. اسأله عمّا سيختاره لنفسه. اسم النوع أو وصف الوقت الذي يستمتع به يكفيان لتعرف من أين تبدأ.",
    ),
    scenarios: [
      scenario(
        words(
          "His first birthday since joining the family",
          "أول يوم ميلاد له بعد انضمامه إلى العائلة",
        ),
        words(
          "Ask his partner for a clue that belongs to him alone: a bottle he is finishing or a fragrance he has on his wish list. Address the card to him even if you give it at a family gathering.",
          "اسأل شريكة حياته عن تفصيل يخصّه هو، مثل عبوة قاربت على الانتهاء أو عطر يفكّر في شرائه. اكتب البطاقة باسمه حتى لو قدّمتها في جمعة عائلية.",
        ),
      ),
      scenario(
        words(
          "He already has a carefully chosen collection",
          "لديه مجموعة اختارها بعناية",
        ),
        words(
          "Ask to see the two oils he uses most. An exact replacement can be welcome. For an unfamiliar style, let him shortlist a couple of options before you choose one.",
          "اطلب منه أن يريك الدهنين الأكثر استخداماً لديه. قد يسعد بعبوة جديدة من أحدهما. وإذا أردت نوعاً لم يجرّبه، فدعه يرشّح خيارين ثم اختر أحدهما له.",
        ),
      ),
    ],
    choices: [
      choice(
        "oud",
        words(
          "An addition to his own wood selection",
          "إضافة إلى مجموعة العود التي يختارها بنفسه",
        ),
        words(
          "If he compares different woods, find out what's in his collection and why he likes it. A new variety makes sense when the listing clearly identifies the wood and quantity so he can compare it with his own.",
          "إذا كان يقارن أنواع الخشب، فاسأله ماذا يملك وما الذي يعجبه فيه. ويفيد اختيار نوع جديد حين يذكر وصف المنتج نوع الخشب ووزنه بوضوح، فيستطيع مقارنته بما عنده.",
        ),
      ),
      choice(
        "dehn-al-oud",
        words(
          "A wearable oud for family evenings",
          "دهن عود لأمسياته العائلية",
        ),
        words(
          "If he wears dehn al oud to visit relatives, compare a candidate with the one he uses on those evenings. A small familiar choice makes more sense than a large bottle picked by price alone.",
          "إذا كان يتعطّر بدهن العود في الزيارات، فقارن الدهن المقترح بما يستخدمه عادة. عبوة من نوع يعرفه ويحبّه قد تسعده أكثر من عبوة كبيرة اختيرت بسبب سعرها فقط.",
        ),
      ),
    ],
    questions: [
      question(
        words(
          "Should the gift be for him or for the couple?",
          "هل أهديه هو أم أهدي الزوجين؟",
        ),
        words(
          "For his birthday or a personal milestone, choose for him and mention the occasion. When visiting their first home, ask both partners what they would enjoy using there.",
          "في يوم ميلاده أو مناسبة تخصّه اختر له واكتب سبب الهدية. أمّا في أول زيارة لبيتهما الجديد فاسأل الزوجين عمّا يودّان استخدامه فيه.",
        ),
      ),
      question(
        words(
          "Is it fine to ask him for the exact name?",
          "هل من المناسب أن أسأله عن اسم العطر مباشرة؟",
        ),
        words(
          "Yes. Ask the next time you notice it. If he says it has several versions, write down the concentration or take a photo of the label with his permission.",
          "نعم. اسأله عندما تلاحظ الرائحة عليه. وإذا ذكر أن للاسم أكثر من إصدار، فدوّن التركيز أو صوّر ملصق العبوة بعد استئذانه.",
        ),
      ),
      question(
        words(
          "What if he's new to fragrance?",
          "ماذا لو كان جديداً على العطور؟",
        ),
        words(
          "Let him try something from the family collection first and say what appeals to him. If he shows little interest, ask about a different hobby before buying.",
          "دعه يجرّب من مجموعة العائلة أولاً ويصف ما يعجبه. وإذا بدا غير مهتم، فاسأله عن هواية أخرى قبل أن تشتري.",
        ),
      ),
    ],
    related: ["for-in-laws", "for-oud-lovers", "for-couples"],
  },
  {
    slug: "retirement",
    group: "occasion",
    label: words("Retirement", "التقاعد"),
    title: words(
      "Retirement gifts for the life they are looking forward to",
      "هدايا تقاعد تناسب ما يتطلّع إليه المتقاعد",
    ),
    summary: words(
      "Choose a retirement gift around their plans, from hosting friends to travelling. Add a favourite memory from the people they worked with.",
      "اختر هدية التقاعد بحسب ما يتطلّع إليه صاحب المناسبة، من استقبال الأصدقاء إلى السفر. وأرفق بها ذكرى محبّبة يرويها زملاؤه.",
    ),
    intro: words(
      "Ask what they are looking forward to on a weekday they finally have to themselves. A parent who wants to host old friends and a colleague who plans to travel light may appreciate very different gifts. At a farewell, keep a little time for the stories behind the signatures on the card.",
      "اسأل المتقاعد عن أول يوم من أيام الأسبوع يتطلّع إلى قضائه على راحته. من يخطّط لاستقبال أصدقاء العمل في البيت يختلف عمّن ينتظر فرصة السفر بخفّة. وفي حفل الوداع اتركوا وقتاً للذكريات وراء تواقيع البطاقة.",
    ),
    scenarios: [
      scenario(
        words("A family celebration at home", "احتفال عائلي في البيت"),
        words(
          "If they have invited friends to visit more often, ask whether they have a preferred bakhoor blend for guests. Let a family member write down a favourite memory of one of those gatherings.",
          "إذا دعوا الأصدقاء لزيارات أكثر بعد التقاعد، فاسأل عن البخور الذي يفضّلون تقديمه للضيوف. وليكتب أحد أفراد الأسرة ذكرى من جمعة سابقة يحبّونها.",
        ),
      ),
      scenario(
        words(
          "A farewell from several departments",
          "وداع يشارك فيه أكثر من قسم",
        ),
        words(
          "Have one person collect short memories without asking people to share their contributions publicly. Ask the recipient whether they would like the card read aloud or to take it home.",
          "ليتولّ شخص واحد جمع الذكريات القصيرة مع إبقاء قيمة المساهمات خاصة. واسألوا صاحب المناسبة إن كان يحب قراءة البطاقة أمام الجميع أو يفضّل أن يطّلع عليها في البيت.",
        ),
      ),
    ],
    choices: [
      choice(
        "bakhoor",
        words(
          "Bakhoor for gatherings they've planned",
          "بخور للجمعات التي يخطّط لها",
        ),
        words(
          "Choose a blend the retiree uses at home and check the quantity. This is particularly fitting if they talk about welcoming former colleagues into their own majlis after their last day.",
          "اختر خلطة يعرفها المتقاعد ويستعملها في بيته وراجع كميّتها. تزداد الهدية معنى إذا كان قد دعا زملاءه إلى مجلسه بعد آخر يوم عمل.",
        ),
      ),
      choice(
        "jewellery",
        words("A small keepsake they would wear", "قطعة تذكارية يلبسها صاحبها"),
        words(
          "If they like jewellery, look for a piece whose proportions match what they wear. Put the retirement date and an anecdote on your own card so the keepsake has a story even without engraving.",
          "إذا كان صاحب المناسبة يحب الحليّ، فاختر قطعة تشبه ما يعتاد ارتداءه في حجمها وشكلها. اكتب تاريخ التقاعد وموقفاً جميلاً على بطاقة منكم لترتبط القطعة بذكرى من دون الحاجة إلى نقش.",
        ),
      ),
    ],
    questions: [
      question(
        words(
          "How do we choose between a work gift and a family gift?",
          "كيف نختار بين هدية الفريق وهدية العائلة؟",
        ),
        words(
          "Colleagues can mark what the person contributed at work. Family can celebrate something they want to do next. Compare ideas beforehand if both gifts will be opened together.",
          "يستطيع الزملاء تقدير ما قدّمه صاحب المناسبة في العمل، بينما تحتفل الأسرة بخطوة يتطلّع إليها. قارنوا الفكرتين مسبقاً إذا كانت الهديتان ستُفتحان في الجلسة نفسها.",
        ),
      ),
      question(
        words(
          "What can we write after years of working together?",
          "ماذا نكتب بعد سنوات من العمل معاً؟",
        ),
        words(
          "Mention a specific lesson or moment and who benefited. A memory of how they welcomed a new colleague can mean more to them than a list of job titles.",
          "اذكروا درساً أو موقفاً محدداً ومن استفاد منه. قد تكون ذكرى استقبالهم زميلاً جديداً أقرب إلى قلبهم من قائمة بالمناصب التي شغلوها.",
        ),
      ),
      question(
        words(
          "What if they asked for a quiet farewell?",
          "ماذا لو طلب المتقاعد وداعاً بسيطاً؟",
        ),
        words(
          "Ask whether they would enjoy a private coffee with a few friends. Give the card there and respect any request to skip a presentation or a large gift.",
          "اسألوه إن كان يرغب في قهوة هادئة مع بضعة أصدقاء. قدّموا البطاقة في تلك الجلسة واحترموا رغبته إن فضّل ترك التكريم العلني أو الهدية الكبيرة.",
        ),
      ),
    ],
    related: ["for-colleague", "group-gift", "thank-you"],
  },
  {
    slug: "new-job-or-promotion",
    group: "occasion",
    label: words("A new job or promotion", "وظيفة جديدة أو ترقية"),
    title: words(
      "Congratulations gifts for a new job or promotion",
      "هدايا تهنئة بالوظيفة الجديدة أو الترقية",
    ),
    summary: words(
      "Celebrate a new job or promotion with a keepsake or a familiar fragrance. Ask when and where they would enjoy opening the gift.",
      "هنّئ صاحب الوظيفة الجديدة أو الترقية بعطر يعرفه أو قطعة تذكارية، واتفق معه على الوقت والمكان اللذين يودّ فتح الهدية فيهما.",
    ),
    intro: words(
      "A first day in a new role can be busy. Ask when they would actually enjoy opening a present. If they want to celebrate after work, you can choose something for dinner or the evening and spare them a parcel to carry around on day one.",
      "قد يكون أول يوم في الدور الجديد مزدحماً. اسأل صاحب المناسبة متى يودّ فتح الهدية على راحته. وإذا فضّل الاحتفال بعد العمل، فاختر شيئاً يناسب عشاء التهنئة ووفّر عليه حمل طرد خلال أول يوم دوام.",
    ),
    scenarios: [
      scenario(
        words(
          "Your friend has landed their first job",
          "صديقك حصل على أول وظيفة",
        ),
        words(
          "Offer a choice between a familiar scent for a celebration and a small keepsake for the day they signed the contract. Ask which moment matters more to them before choosing.",
          "اقترح عطراً يعرفه لأمسية الاحتفال أو قطعة تذكّره بيوم توقيع العقد. اسأله أي اللحظتين أقرب إلى قلبه قبل أن تختار.",
        ),
      ),
      scenario(
        words(
          "A colleague was promoted internally",
          "ترقّى زميل داخل جهة العمل",
        ),
        words(
          "Wait until the news has been shared by the person or team. If colleagues want to contribute, check workplace gift practice and choose the time together so the celebration feels comfortable.",
          "انتظر حتى يعلن الزميل أو الفريق الخبر. وإذا أراد زملاؤه المشاركة، فتعرّفوا إلى سياسة الهدايا في جهة العمل واتفقوا معه على وقت التهنئة.",
        ),
      ),
    ],
    choices: [
      choice(
        "attar",
        words(
          "A fragrance for the evening they celebrate",
          "عطر لأمسية الاحتفال",
        ),
        words(
          "Choose a finished personal fragrance in a scent they already wear. Choosing for their celebration leaves them free to work out what they like to wear in the new office.",
          "اختر عطراً شخصياً جاهزاً من الروائح التي يستخدمها صاحب المناسبة. وعندما تخصّصه لأمسية التهنئة، تترك له حرية معرفة ما يناسب بيئة الدوام الجديد.",
        ),
      ),
      choice(
        "jewellery",
        words("A keepsake for a milestone date", "قطعة ترتبط بتاريخ الإنجاز"),
        words(
          "Look for the same metal colour and scale as the pieces they wear to important meetings. Write why you admire the work that led to this role and put the start date on the card.",
          "اختر لوناً معدنياً وحجماً قريبين من القطع التي يرتديها صاحب المناسبة في لقاءاته المهمة. اكتب ما تقدّره في الجهد الذي أوصله إلى هذه الفرصة وأضف تاريخ البداية إلى البطاقة.",
        ),
      ),
    ],
    questions: [
      question(
        words(
          "Should I send the gift to the new office?",
          "هل أرسلها إلى مقر العمل الجديد؟",
        ),
        words(
          "Ask whether personal deliveries are accepted and where the recipient can collect one. If the first-day schedule is uncertain, agree on a handover outside work.",
          "اسأل عن استقبال الطرود الشخصية ومكان استلامها. وإذا كان جدول اليوم الأول غير واضح، فاتفق معه على تقديم الهدية خارج الدوام.",
        ),
      ),
      question(
        words(
          "What if the promotion is not public yet?",
          "ماذا لو كانت الترقية لم تُعلن بعد؟",
        ),
        words(
          "Congratulate them privately. Leave their new title off any visible packaging and wait for their cue before organising a group presentation.",
          "هنّئه على انفراد. اترك المسمّى الجديد خارج أي تغليف ظاهر وانتظر إشارته قبل ترتيب تهنئة جماعية.",
        ),
      ),
      question(
        words(
          "How can I celebrate a career change on a small budget?",
          "كيف أحتفل بالتغيير المهني بميزانية بسيطة؟",
        ),
        words(
          "Put one moment from their journey in a card, such as the interview they prepared for with you. Set a comfortable total and choose a single item they will enjoy opening.",
          "اكتب في البطاقة موقفاً من رحلته، مثل مقابلة تدربتما عليها معاً. حدّد مبلغاً مريحاً واختر قطعة واحدة يفرح بها.",
        ),
      ),
    ],
    related: ["graduation", "for-colleague", "first-salary"],
  },
  {
    slug: "first-salary",
    group: "occasion",
    label: words("A gift from your first salary", "هدية من أول راتب"),
    title: words(
      "What to give your parents or supporters from your first salary",
      "ماذا تهدي أهلك أو من ساندك من أول راتب؟",
    ),
    summary: words(
      "Thank the person who supported you with a gift from your first salary. Set a comfortable budget and recall one moment when they helped.",
      "اشكر من ساندك بهدية من أول راتب. حدّد ميزانية مريحة واختر ما يرتبط بموقف ساعدك فيه، ثم اذكره في بطاقة بخطك.",
    ),
    intro: words(
      "Start with the person who helped make the first pay day possible. Perhaps they drove you to interviews, paid for a course or made dinner after a late shift. Mention that detail in the gift. You can thank several people over time without turning the first salary into a list of obligations.",
      "ابدأ بالشخص الذي كان له دور في وصولك إلى يوم الراتب الأول. ربما أوصلك إلى المقابلات، أو ساعدك في رسوم دورة، أو جهّز لك العشاء بعد دوام طويل. اذكر هذا التفصيل مع الهدية. ويمكنك شكر أكثر من شخص على فترات من دون أن تحوّل أول راتب إلى قائمة التزامات.",
    ),
    scenarios: [
      scenario(
        words("One present for both parents", "هدية واحدة للوالدين"),
        words(
          "If the family gathers in their majlis each week, something they like to use there can thank them together. Write one personal line to each parent about what their help meant.",
          "إذا كانت العائلة تجتمع أسبوعياً في مجلس الوالدين، فاختر شيئاً يحبّان استخدامه هناك. واكتب لكل واحد منهما سطراً يذكر مساعدة بعينها بقيت في بالك.",
        ),
      ),
      scenario(
        words(
          "A thank-you for the person who backed you",
          "شكر لمن شجّعك في البداية",
        ),
        words(
          "A sibling, aunt or friend may be the first person you want to thank. Meet them for coffee, give one familiar item and tell them which part of their encouragement stayed with you.",
          "قد يكون أول من تود شكره أخاً أو خالة أو صديقاً. ادعه إلى القهوة وقدّم له شيئاً تعرف أنه يحبه، ثم حدّثه عن كلمة تشجيع بقي أثرها معك.",
        ),
      ),
    ],
    choices: [
      choice(
        "bakhoor",
        words(
          "Something to open at the next family gathering",
          "شيء تفتحونه في الجمعة العائلية القادمة",
        ),
        words(
          "Ask which incense the household already uses and whether they want more of it. If they enjoy gathering around that familiar scent, the next visit gives you a natural moment to present it.",
          "اسأل عن البخور الذي يستخدمه أهل البيت وما إذا كانوا يرغبون في عبوة أخرى منه. وإذا كانت رائحته ترتبط بجمعاتهم، فالزيارة القادمة وقت جميل لإهدائه.",
        ),
      ),
      choice(
        "attar",
        words("A familiar scent for one supporter", "رائحة مألوفة لمن ساندك"),
        words(
          "Choose the oil they reach for most often and check the label before buying. A small bottle they use regularly is an easy way for this pay day to become part of their routine.",
          "اختر الدهن الذي يكثر استعماله وراجع ملصق العبوة قبل الشراء. زجاجة صغيرة يستخدمها باستمرار تبقي ذكرى هذا اليوم حاضرة في تفاصيل يومه.",
        ),
      ),
    ],
    questions: [
      question(
        words(
          "How much of my first salary should I spend?",
          "كم أخصّص من أول راتب للهدية؟",
        ),
        words(
          "There is no set share. Decide what feels comfortable after covering what you need for the month, then compare items within that amount. A home-cooked meal and a letter can be your entire gift.",
          "لا توجد نسبة محددة. اختر مبلغاً ترتاح إليه بعد مراعاة احتياجات الشهر ثم قارن الخيارات داخله. وقد تكون وجبة تعدّها بنفسك مع رسالة بخطك هي الهدية كاملة.",
        ),
      ),
      question(
        words(
          "Do both parents need identical presents?",
          "هل يجب أن تكون هدية الوالدين متطابقة؟",
        ),
        words(
          "If they use different things, you can choose two personal gifts of similar value or one shared gift with two separate notes. The words can acknowledge each person's part.",
          "إذا اختلفت عاداتهما، فيمكن اختيار هديتين متقاربتين في القيمة أو هدية مشتركة مع رسالتين منفصلتين. بالكلمات تستطيع تقدير دور كل واحد منهما.",
        ),
      ),
      question(
        words("What do I write on the card?", "ماذا أكتب في البطاقة؟"),
        words(
          "Name the moment and your reason for remembering it. For example, ‘This is from my first salary. I still remember you waiting outside while I did that first interview.’",
          "اذكر المناسبة والموقف الذي لم تنسه. مثلاً: «هذه من أول راتب لي، ولا أنسى أنك انتظرتني خارج المبنى إلى أن انتهيت من أول مقابلة».",
        ),
      ),
    ],
    related: ["for-parents", "thank-you", "under-250-aed"],
  },
  {
    slug: "group-gift",
    group: "preferences",
    label: words("One gift from several people", "هدية واحدة من مجموعة"),
    title: words(
      "How to choose one group gift for one person",
      "كيف تختارون هدية مشتركة لشخص واحد؟",
    ),
    summary: words(
      "Agree on a budget, pick one organiser and choose a gift the recipient actually wants. Leave room for everyone’s message on the card.",
      "اتفقوا على الميزانية، واختاروا منسّقاً وقطعة يرغب فيها صاحب المناسبة. واتركوا مكاناً في البطاقة لكلمة من كل مشارك.",
    ),
    intro: words(
      "A gift from five people need not contain five pieces. First ask what the recipient would most like to use. Then decide who will check the specification, place the order and keep the receipt. Settle contributions privately so the card can be about the person you are celebrating.",
      "الهدية من خمسة أشخاص لا يلزم أن تضم خمس قطع. اسألوا أولاً ما الذي يتمنى صاحب المناسبة استخدامه. ثم عيّنوا شخصاً يراجع المواصفات ويطلب الهدية ويحفظ الإيصال. رتّبوا المساهمات على انفراد واتركوا البطاقة للتهنئة.",
    ),
    scenarios: [
      scenario(
        words(
          "Siblings are buying for a parent",
          "الإخوة يشتركون في هدية لأحد الوالدين",
        ),
        words(
          "Let the sibling who sees the recipient most often check what they already own. Share the exact product link in the family chat and agree the size or variation before anyone pays.",
          "ليتحقّق الأخ أو الأخت الأكثر زيارة من القطع الموجودة لدى صاحب الهدية. شاركوا رابط المنتج نفسه في مجموعة العائلة واتفقوا على الحجم أو الخيار المطلوب قبل الدفع.",
        ),
      ),
      scenario(
        words("Friends have different budgets", "الأصدقاء بميزانيات مختلفة"),
        words(
          "Ask people privately what they are comfortable contributing and set a closing date. Choose the present from the amount collected by then. Anyone can add a message, including a friend joining from another city.",
          "اسألوا كل مشارك على انفراد عمّا يناسبه وحدّدوا موعداً لإغلاق المساهمات. اختاروا الهدية بالمبلغ المتوفر في ذلك اليوم. ويمكن للجميع إضافة كلمة في البطاقة، حتى الصديق الذي يشارك من مدينة أخرى.",
        ),
      ),
    ],
    choices: [
      choice(
        "gift-set",
        words(
          "A set whose contents all have a purpose",
          "طقم لكل قطعة فيه استخدام",
        ),
        words(
          "One person should read all contents, quantities and sizes aloud to the group. If a single component is the reason everyone likes the box, compare the price and usefulness of giving that item on its own.",
          "ليقرأ المنسّق محتويات الطقم وكمياتها وأحجامها على المجموعة. وإذا كانت قطعة واحدة هي سبب الإعجاب بالصندوق، فقارنوا قيمة إهدائها منفردة ومدى استفادة صاحبها من بقية القطع.",
        ),
      ),
      choice(
        "jewellery",
        words(
          "One piece chosen by the recipient",
          "قطعة واحدة يختارها صاحب الهدية",
        ),
        words(
          "For a meaningful keepsake, get the exact length or size and agree the model in writing. Choose a custodian for the receipt so the recipient knows who to contact about any permitted exchange.",
          "لقطعة تذكارية، اطلبوا الطول أو المقاس الدقيق واتفقوا على الموديل كتابة. وليحتفظ شخص محدد بالإيصال حتى يعرف صاحب الهدية من يسأل عن أي استبدال تسمح به الشروط.",
        ),
      ),
    ],
    questions: [
      question(
        words(
          "Do we have to contribute equally?",
          "هل علينا المساهمة بمبالغ متساوية؟",
        ),
        words(
          "Agree together what feels comfortable. Different amounts can remain private. Decide the final spending limit after people have confirmed so nobody has to cover a last-minute gap.",
          "اتفقوا على ما يريح الجميع مع إمكان إبقاء المبالغ المختلفة خاصة. وحدّدوا سقف الشراء بعد تأكيد المشاركات حتى لا يضطر أحد إلى تغطية فرق في آخر لحظة.",
        ),
      ),
      question(
        words(
          "Can we use several payment cards for one gift?",
          "هل يمكن استخدام عدة بطاقات دفع لهدية واحدة؟",
        ),
        words(
          "Check the payment options shown for the order. If separate payments are unavailable, arrange contributions directly among yourselves and let the organiser submit one payment.",
          "راجعوا وسائل الدفع الظاهرة عند الطلب. وإذا لم يتوفر تقسيم الدفع، فرتّبوا المساهمات بينكم مباشرة وليتولَّ المنسّق الدفع مرة واحدة.",
        ),
      ),
      question(
        words(
          "How do we keep the gift a surprise and avoid duplicates?",
          "كيف نحافظ على المفاجأة ونتفادى تكرار الهدية؟",
        ),
        words(
          "Ask the person closest to the recipient to check their wish list. Circulate the final selection only to contributors and tell other gift organisers once the purchase is confirmed.",
          "ليتحقق أقرب المشاركين إلى صاحب المناسبة من قائمة رغباته. شاركوا الاختيار النهائي مع المساهمين فقط وأبلغوا من ينسّق هدايا أخرى بعد تأكيد الشراء.",
        ),
      ),
    ],
    related: ["for-parents", "for-colleague", "retirement", "for-siblings"],
  },
  {
    slug: "for-someone-who-has-everything",
    group: "preferences",
    label: words("Someone who has everything", "شخص عنده كل شيء"),
    title: words(
      "Gift ideas for someone who says they have everything",
      "ماذا تهدي شخصاً يقول إن عنده كل شيء؟",
    ),
    summary: words(
      "For someone who has everything, consider a favourite they’ve finished, something they want to try, or an evening you can enjoy together.",
      "لمن يقول إن عنده كل شيء، فكّر في عطره المفضّل الذي قارب على الانتهاء، أو شيء يودّ تجربته، أو أمسية تستمتعان بها معاً.",
    ),
    intro: words(
      "When someone says they have everything, take the answer seriously. Ask whether they mean their cupboards are full, they prefer choosing for themselves, or they would really rather spend an evening with you. Their reason changes what a thoughtful gift looks like.",
      "إذا قال لك أحد «عندي كل شيء» خذ جوابه بجدية. هل يقصد أن الخزائن امتلأت، أم أنه يحب الاختيار بنفسه، أم يفضّل ببساطة قضاء أمسية معك؟ حين تعرف السبب يصبح اختيار الهدية أسهل.",
    ),
    scenarios: [
      scenario(
        words(
          "Their favourite bottle is almost empty",
          "عطره المفضّل شارف على الانتهاء",
        ),
        words(
          "Ask whether they want the same fragrance again and note the full name and size. A nearly finished bottle is a useful clue, but some people enjoy trying something different each time.",
          "اسأله إن كان يريد الرائحة نفسها مرة أخرى ودوّن اسمها الكامل وحجم العبوة. قرب نفادها مؤشر مفيد، لكن بعض الناس يحب تجربة شيء مختلف كل مرة.",
        ),
      ),
      scenario(
        words(
          "They own a serious oud collection",
          "لديه مجموعة عود اختارها بعناية",
        ),
        words(
          "Invite them to show you two woods they like comparing. You can plan an evening with their existing collection, or buy a particular missing variety once they have named it.",
          "اطلب منه أن يريك نوعين يحب المقارنة بينهما. يمكنك تنظيم جلسة من مجموعته الموجودة، أو اختيار نوع يرغب في إضافته بعد أن يسمّيه بنفسه.",
        ),
      ),
    ],
    choices: [
      choice(
        "attar",
        words(
          "An exact replacement of a daily favourite",
          "عبوة جديدة من دهنه اليومي المفضّل",
        ),
        words(
          "Use a photo of the label, including any version name. Check whether they want a bottle of the finished fragrance or a different concentration; a similar colour or brand name is not enough to match it.",
          "استعن بصورة الملصق بما فيه اسم الإصدار. تحقّق مما إذا كان يريد عبوة من العطر نفسه أو تركيزاً مختلفاً، فاللون المتشابه واسم العلامة وحده لا يكفيان للمطابقة.",
        ),
      ),
      choice(
        "oud",
        words(
          "A specific addition to a comparison evening",
          "نوع محدد لجلسة مقارنة",
        ),
        words(
          "Buy wood only after the recipient has described what is missing. Compare the listing with their description and keep the label with the gift so they can refer back to it later.",
          "اختر خشب العود بعد أن يصف صاحب المجموعة النوع الذي يبحث عنه. قارن وصف المنتج بما قاله واحتفظ بملصق العبوة معه حتى يرجع إليه عند التجربة.",
        ),
      ),
    ],
    questions: [
      question(
        words(
          "What if they specifically asked for no gifts?",
          "ماذا لو طلب صراحة ألّا أهديه شيئاً؟",
        ),
        words(
          "Honour that request. Offer a visit, a meal together or a short letter if those would be welcome. The invitation can be the whole gesture.",
          "احترم رغبته. يمكنك اقتراح زيارة أو وجبة معاً أو إرسال رسالة قصيرة إذا كان سيرحّب بها. وقد تكون الدعوة بحد ذاتها كل ما يحتاجه.",
        ),
      ),
      question(
        words(
          "Is a larger set a better present for a collector?",
          "هل الطقم الأكبر أفضل لمن يقتني العطور؟",
        ),
        words(
          "Compare the contents with what they already own. One item the collector has been looking for can earn a place in the collection where a larger set would repeat several pieces.",
          "قارن المحتويات بما يملكه بالفعل. قطعة واحدة ظلّ يبحث عنها قد تجد مكاناً حقيقياً في مجموعته، بينما يكرّر طقم أكبر عدداً من القطع الموجودة لديه.",
        ),
      ),
      question(
        words(
          "How can a familiar item still feel special?",
          "كيف أجعل هدية يعرفها تبدو شخصية؟",
        ),
        words(
          "Attach a memory connected to it. A few lines about how their home smelled on your first visit explain why you chose that particular bakhoor or oil.",
          "أرفق بها ذكرى تخصّها. سطور عن رائحة بيتهم يوم زرتهم أول مرة تبيّن لهم لماذا اخترت هذا البخور أو الدهن بالذات.",
        ),
      ),
    ],
    related: ["for-oud-lovers", "thank-you", "group-gift"],
  },
  {
    slug: "sending-a-gift-from-abroad",
    group: "preferences",
    label: words("Sending a gift from abroad", "إرسال هدية وأنت خارج الإمارات"),
    title: words(
      "Choosing a gift from abroad for someone in the UAE",
      "كيف تختار هدية لشخص في الإمارات وأنت في الخارج؟",
    ),
    summary: words(
      "Ordering from abroad for someone in the UAE? Confirm their delivery address, who can receive the gift and what date the shop can support.",
      "تطلب هدية من الخارج لشخص في الإمارات؟ تأكّد من عنوان التسليم ومن سيستلمها، واسأل المتجر عن الموعد الممكن قبل ترتيب المفاجأة.",
    ),
    intro: words(
      "If you live abroad and your sister is in Abu Dhabi, the first practical question is where she can receive the gift. Confirm the emirate, building or villa details and a suitable contact with her permission. Then choose what to send. A gift tied to a precise evening needs firmer delivery information than an open-ended surprise.",
      "إذا كنت خارج الدولة وأختك في أبوظبي، فابدأ بالسؤال عن المكان الذي تستطيع فيه استلام الهدية. تأكّد من الإمارة وتفاصيل المبنى أو الفيلا ورقم تواصل مناسب بموافقتها. ثم اختر الهدية. إذا ارتبطت بأمسية محددة فستحتاج إلى تأكيد وقت التسليم بدقة أكبر.",
    ),
    scenarios: [
      scenario(
        words(
          "A relative can help with the handover",
          "قريب يستطيع التنسيق للاستلام",
        ),
        words(
          "Ask whether the relative is happy to receive the parcel and keep it until the occasion. Put their details in the delivery contact fields only with their agreement, and keep your own email for order updates.",
          "اسأل قريبك إن كان يستطيع استلام الطرد والاحتفاظ به إلى يوم المناسبة. استخدم بياناته للتسليم بعد موافقته، واترك بريدك أنت لتحديثات الطلب.",
        ),
      ),
      scenario(
        words(
          "You are coordinating across time zones",
          "تنسّق التهنئة بين توقيتين",
        ),
        words(
          "Write the desired celebration day in UAE local time and check the shop's current delivery terms. Agree a window when the recipient is home and save your video call for after they confirm receipt.",
          "دوّن يوم المناسبة بتوقيت الإمارات وراجع شروط التوصيل الحالية. اتفق على فترة يكون فيها صاحب الهدية في البيت واترك مكالمة الفيديو إلى ما بعد تأكيد الاستلام.",
        ),
      ),
    ],
    choices: [
      choice(
        "jewellery",
        words(
          "A piece you can choose over a video call",
          "قطعة يمكن اختيارها في مكالمة فيديو",
        ),
        words(
          "Ask them to show where a necklace they own sits, or to measure the chain laid flat. Compare that measurement with the selected option and check how an exchange would work at their address.",
          "اطلب منه أن يريك إلى أين تصل قلادة يملكها أو أن يقيس السلسلة وهي ممدودة. قارن القياس بالخيار المحدد وتعرّف إلى شروط الاستبدال من عنوانه.",
        ),
      ),
      choice(
        "attar",
        words("A scent you both remember by name", "عطر تتذكّران اسمه"),
        words(
          "Use the name from the recipient's own bottle and check the fragrance format and size. For a local delivery, ask the seller to confirm destination availability before setting a date with the family.",
          "اعتمد الاسم المكتوب على عبوة صاحب الهدية وتحقق من نوع العطر وحجمه. وللتوصيل داخل الدولة اطلب تأكيد خدمة العنوان قبل تحديد موعد مع الأسرة.",
        ),
      ),
    ],
    questions: [
      question(
        words(
          "Does ordering from outside the UAE mean the gift is shipped internationally?",
          "هل طلبي من الخارج يعني أن الهدية ستُشحن دولياً؟",
        ),
        words(
          "The sender's location and the fulfilment route are different details. Check where the seller dispatches the item and whether the recipient's UAE address is covered. Confirm the full payable amount before completing an order.",
          "مكان وجود المرسل يختلف عن مسار شحن القطعة. تحقّق من مكان إرسالها ومن شمول عنوان المستلم داخل الإمارات، ثم راجع المبلغ النهائي قبل إتمام الطلب.",
        ),
      ),
      question(
        words("Can I arrange it as a surprise?", "هل أستطيع ترتيبها كمفاجأة؟"),
        words(
          "Ask how the seller or courier contacts recipients and whether an invoice accompanies the parcel. A trusted local relative can coordinate timing if the gift itself is to stay a surprise.",
          "اسأل كيف يتواصل المتجر أو المندوب مع المستلم وما إذا كان الطرد يتضمن فاتورة. ويمكن لقريب موثوق داخل الدولة تنسيق الوقت إذا أردت إبقاء محتوى الهدية مفاجأة.",
        ),
      ),
      question(
        words(
          "What if the delivery estimate is too late?",
          "ماذا إذا كان موعد التسليم بعد المناسبة؟",
        ),
        words(
          "Ask about the exact item and address before relying on a date. If the estimate misses the occasion, send your own message on the day and tell the recipient when the gift is confirmed to arrive.",
          "اسأل عن القطعة والعنوان المحددين قبل الاعتماد على التاريخ. وإذا لم يلحق الموعد بالمناسبة، فأرسل كلمتك في يومها وأخبر صاحب الهدية بموعدها عند تأكيده.",
        ),
      ),
    ],
    related: ["for-family", "birthday", "without-knowing-their-size"],
  },
  {
    slug: "for-a-visitor-to-the-uae",
    group: "people",
    label: words("A visitor to the UAE", "زائر للإمارات"),
    title: words(
      "Gifts a visitor can take home from the UAE",
      "هدايا يأخذها زائر الإمارات معه عند العودة",
    ),
    summary: words(
      "Choose a UAE keepsake tied to a moment your visitor enjoyed. Check the packed size and how they plan to carry it home.",
      "اختر تذكاراً من الإمارات يذكّر ضيفك بلحظة أحبّها في الزيارة. تحقّق من حجمه بعد التغليف وكيف سيحمله معه عند العودة.",
    ),
    intro: words(
      "Think of the moment the visitor will talk about after they return home. Perhaps it was trying a fragrant oil together in the souk, or noticing a particular piece of jewellery. A reminder of something you actually did together makes a more personal souvenir than a last-minute search for any gift from the UAE.",
      "تذكّر الموقف الذي قد يرويه ضيفك عندما يعود إلى بلده. ربما كانت تجربة دهن عطري معاً في السوق، أو قطعة حليّ لفتت انتباهه في نزهة. ما يذكّره بتجربة عشتماها معاً يصبح تذكاراً أقرب إليه من أي هدية تُختار في اللحظة الأخيرة.",
    ),
    scenarios: [
      scenario(
        words("They travel with one small bag", "يسافر بحقيبة صغيرة واحدة"),
        words(
          "Ask how much space remains and compare the dimensions of the packed gift. If it contains liquid, have the traveller check their carrier, airport and destination requirements for the actual product before choosing it.",
          "اسأله عن المساحة المتبقية وقارنها بأبعاد الهدية بعد تغليفها. وإذا تضمنت سائلاً، فليتحقّق المسافر من تعليمات الناقل والمطار والوجهة بشأن المنتج نفسه قبل اختياره.",
        ),
      ),
      scenario(
        words(
          "The fragrance shop was the highlight",
          "زيارة محل العطور كانت أجمل محطة",
        ),
        words(
          "If the visitor remembers a scent but not the name, ask which bottle they tried or look at a photo you took. Give them the product name in writing and add the name of the place you visited together.",
          "إذا تذكّر ضيفك الرائحة ونسي اسمها، فاسأله عن شكل العبوة أو ارجع إلى صورة من الزيارة. اكتب له اسم المنتج وأضف اسم المكان الذي زرتموه معاً.",
        ),
      ),
    ],
    choices: [
      choice(
        "attar",
        words("A wearable scent tied to the trip", "عطر شخصي مرتبط بالرحلة"),
        words(
          "Pick the finished perfume oil they enjoyed and compare available bottle sizes. Check the closure and packed dimensions, and keep its identifying label with it. Only describe the origin when the product record supports it.",
          "اختر العطر الزيتي الجاهز الذي أعجب ضيفك وقارن أحجام العبوات المتاحة. تحقّق من الإغلاق وأبعاد العبوة مع التغليف واترك ملصق التعريف عليها. وعند ذكر المنشأ اعتمد ما يوضحه المنتج نفسه.",
        ),
      ),
      choice(
        "jewellery",
        words(
          "A keepsake they can wear again at home",
          "قطعة تذكارية يلبسها بعد العودة",
        ),
        words(
          "Choose the scale and finish they admired during the trip. Slip your own note about that day into the box. Check the stated material if the description of the piece will be part of its story.",
          "اختر حجماً ولمعة قريبين من القطعة التي لفتت نظره خلال الرحلة. ضع في العلبة كلمة بخطك عن ذلك اليوم. وراجع الخامة المذكورة إذا كنت ستروي قصة القطعة عند إهدائها.",
        ),
      ),
    ],
    questions: [
      question(
        words(
          "Can I call it Emirati-made if I bought it in the UAE?",
          "هل أصف الهدية بأنها صناعة إماراتية إذا اشتريتها هنا؟",
        ),
        words(
          "Look for the maker or stated country of manufacture. If that information is unavailable, say where you chose the gift and what happened there. That is a true part of its story.",
          "ابحث عن اسم الصانع أو بلد التصنيع المبيّن. وإذا لم تتوفر هذه المعلومة، فاذكر أين اخترت الهدية وما الذي فعلتماه هناك؛ فهذا جزء حقيقي من قصتها.",
        ),
      ),
      question(
        words(
          "Is oud wood a good choice for a first-time visitor?",
          "هل خشب العود هدية مناسبة لزائر يأتي للمرة الأولى؟",
        ),
        words(
          "First ask whether they have a burner and want to use wood at home. For international travel with raw wood, have them check the applicable departure and destination rules for the specific item before purchase.",
          "اسأل أولاً إن كانت لديه مبخرة ويرغب في استخدام الخشب في بيته. وإذا سيسافر بالخشب خارج الدولة، فليتحقّق قبل الشراء من تعليمات المغادرة والدخول الخاصة بالقطعة التي ينوي حملها.",
        ),
      ),
      question(
        words(
          "What if I see them only on the day they leave?",
          "ماذا إذا كنت سأقابل الضيف يوم مغادرته فقط؟",
        ),
        words(
          "Choose something you can hand over while they still have room to repack. If timing or luggage is uncertain, share a photo and the name of the item and decide together after their journey.",
          "اختر شيئاً يمكنك تسليمه وفي الوقت متسع لإعادة ترتيب الحقيبة. وإذا كان الموعد أو المساحة غير واضحين، فأرسل صورة واسم القطعة واتفقا عليها بعد الرحلة.",
        ),
      ),
    ],
    related: ["moving-away", "for-oud-lovers", "without-knowing-their-size"],
  },
  {
    slug: "moving-away",
    group: "occasion",
    label: words("Moving away", "الانتقال إلى مدينة أو بلد آخر"),
    title: words(
      "Farewell gifts for a friend or relative moving away",
      "هدايا وداع لصديق أو قريب ينتقل إلى مكان جديد",
    ),
    summary: words(
      "For someone moving away, choose a keepsake that fits their luggage or a gift for after the move. A handwritten memory can travel either way.",
      "لمن ينتقل إلى مكان جديد، اختر تذكاراً يتّسع له في الحقيبة أو هدية بعد الاستقرار. ويمكن تقديم ذكرى بخطّك في يوم الوداع.",
    ),
    intro: words(
      "Find out what stage of the move they are in. Someone with a week to pack has more options than a friend whose shipment left yesterday. Ask which everyday thing they expect to miss and whether they would prefer to carry a keepsake now or receive something at the new home later.",
      "اسأل في أي مرحلة من الانتقال هم الآن. من بقي له أسبوع للتوضيب أمامه خيارات أكثر من صديق غادرت شحنته بالأمس. اسأل عمّا سيفتقده من تفاصيل يومه، وهل يود حمل تذكار الآن أم استلام هدية بعد أن يستقر في بيته الجديد.",
    ),
    scenarios: [
      scenario(
        words("The boxes are already sealed", "صناديق النقل أُغلقت بالفعل"),
        words(
          "Meet for a last coffee and give a letter or something you have agreed will fit. If you want to send a larger gift later, wait for a confirmed address and check delivery with the seller then.",
          "التقوا على قهوة قبل السفر وقدّم رسالة أو قطعة تعرف أن لها مكاناً في الحقيبة. وإذا رغبت في هدية أكبر لاحقاً، فانتظر تثبيت العنوان الجديد ثم استفسر عن إمكانية التوصيل إليه.",
        ),
      ),
      scenario(
        words(
          "They are taking a familiar routine with them",
          "يريد الاحتفاظ بعادة من البيت",
        ),
        words(
          "A friend who always wore a certain oil at family lunches might enjoy that scent again on the first evening in their new place. Ask whether they already packed a bottle before buying another.",
          "الصديق الذي يتعطّر بدهن معيّن في الغداء العائلي قد يحب أن يجد الرائحة نفسها في أمسيته الأولى في المكان الجديد. اسأله إن كان قد حزم عبوة بالفعل قبل شراء أخرى.",
        ),
      ),
    ],
    choices: [
      choice(
        "jewellery",
        words(
          "A wearable reminder of a shared chapter",
          "قطعة تُلبس وتذكّر بفترة عشتماها معاً",
        ),
        words(
          "Choose a piece that suits their usual activities and write one memory of the neighbourhood or people they are leaving. If their baggage is already full, let them choose whether to take the presentation box.",
          "اختر قطعة تناسب أنشطته اليومية واكتب معها ذكرى من الحي أو من الأصدقاء الذين يودّعهم. وإذا امتلأت حقائبه، فاترك له قرار حمل علبة التقديم معه.",
        ),
      ),
      choice(
        "attar",
        words(
          "One bottle they recognise at once",
          "زجاجة يتعرّف إلى رائحتها فوراً",
        ),
        words(
          "Confirm that the scent is a favourite and ask whether they want a replacement. For a move abroad, let them check carriage and destination requirements for the actual product before you wrap it.",
          "تأكّد من أن الرائحة من مفضلاته ومن أنه يرغب في عبوة جديدة. وإذا كان الانتقال إلى الخارج، فدعه يتحقّق من تعليمات النقل والوجهة الخاصة بهذه العبوة قبل تغليفها.",
        ),
      ),
    ],
    questions: [
      question(
        words(
          "Should I choose something for the old home or the new one?",
          "هل أختار تذكاراً من البيت القديم أم هدية للبيت الجديد؟",
        ),
        words(
          "For the farewell itself, a memory of the place you shared gives you something to talk about. A home gift is easier to choose after they know their new space and what it needs.",
          "في الوداع نفسه يمنحكما تذكار من مكان جمَعكما فرصة لاستعادة قصة مشتركة. أمّا هدية المنزل فيسهل اختيارها بعد أن يتعرّف صاحبها إلى مساحته الجديدة وما يحتاجه فيها.",
        ),
      ),
      question(
        words(
          "What can several friends give without adding luggage?",
          "كيف يشارك الأصدقاء من دون زيادة أمتعة المسافر؟",
        ),
        words(
          "Each person can write one memory and one suggestion for keeping in touch. Give the notes in a single envelope; if the group also wants an item, let the recipient pick it after the move.",
          "يمكن لكل صديق كتابة ذكرى وطريقة يرغب أن يبقى بها على تواصل. اجمعوا الرسائل في ظرف واحد، وإذا أردتم قطعة أيضاً فاتركوا لصاحبها اختيارها بعد الانتقال.",
        ),
      ),
      question(
        words(
          "What if there is no confirmed arrival date?",
          "ماذا لو لم يتحدد موعد الوصول بعد؟",
        ),
        words(
          "Give the farewell card on the day you meet. Keep any later delivery separate until the recipient confirms the address and when someone can receive it.",
          "قدّم بطاقة الوداع يوم اللقاء. وأجّل أي ترتيب للتوصيل إلى أن يؤكد صاحب الهدية عنوانه والوقت الذي سيكون فيه من يستقبلها.",
        ),
      ),
    ],
    related: [
      "for-friend",
      "for-a-visitor-to-the-uae",
      "housewarming",
      "group-gift",
    ],
  },
];
