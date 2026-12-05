import { getGiftBoxDesignReference } from "../gift-box-designs";
import type { Localized, Product } from "../catalog";

export type GiftBoxReading = {
  slug: string;
  forWhom: Localized;
  beforeChoosing: Localized;
  exampleQuestion: Localized;
  guideSlugs: string[];
};

// These editorial notes correspond to the public illustrated campaign, never
// to the separately named internal merchandising drafts.
export const giftBoxReadings: GiftBoxReading[] = [
  {
    slug: "ramadan-four-dehnal-oud-oils-gift-set",
    forWhom: {
      en: "A set of four oils makes sense for someone who wears dehn al oud and can tell you what they enjoy about a scent. They could choose an oil for an ordinary morning and another for a family visit. Several adult siblings could also use the idea to plan a gift together if each wants an individual bottle.",
      ar: "فكرة الأدهان الأربعة تناسب من يتعطّر بدهن العود ويحب الحديث عن الفروق التي يلاحظها بين الروائح. قد يختار دهناً لصباح عادي وآخر لزيارة عائلية. ويمكن للإخوة البالغين الاستفادة من الفكرة أيضاً إذا أراد كل واحد زجاجة تخصّه.",
    },
    beforeChoosing: {
      en: "Ask for the name and volume of each proposed oil. If the gift is meant to be shared, find out how the bottles would be identified once separated. Four similar-looking bottles are easier to enjoy when the recipient can remember which oil they wore and find that one again.",
      ar: "اسأل عن اسم كل دهن مقترح وحجم زجاجته. وإذا كنتم ستقسّمون الهدية، فاستفسر كيف يمكن تمييز كل عبوة بعد إخراجها من العلبة. وجود الأسماء يسهّل على كل شخص تذكّر الدهن الذي أعجبه والعودة إليه.",
    },
    exampleQuestion: {
      en: "My siblings and I would each like a different oil. Which four scents could we choose, and would each bottle carry its own name?",
      ar: "أنا وإخوتي نحب روائح مختلفة. ما الأدهان الأربعة التي يمكن أن نختار منها؟ وهل يكون اسم كل دهن مكتوباً على زجاجته؟",
    },
    guideSlugs: ["for-oud-lovers", "for-siblings", "for-perfume-lovers"],
  },
  {
    slug: "ramadan-four-premium-dehnal-oud-oils-gift-set",
    forWhom: {
      en: "The Reserve Quartet is an idea for an experienced oil wearer who already has a point of reference. Ask which bottle in their collection they would most like to compare with a new selection. That answer helps you decide whether a quartet would be interesting to them, or whether they would enjoy one carefully chosen oil more.",
      ar: "تصوّر المجموعة الرباعية مناسب لهاوي الأدهان الذي لديه ما يقارن به. اسأله أي زجاجة في مجموعته يود أن يقارنها باختيار جديد. من إجابته ستعرف إن كانت المجموعة ستثير اهتمامه أو إن كان سيفرح أكثر بدهن واحد يختاره بعناية.",
    },
    beforeChoosing: {
      en: "Read a description of each oil before relying on the word ‘Reserve’. Ask what distinguishes the selections, what volume is proposed for each and which details the seller can document. Leave origin, grade and other qualities open wherever only the name of the box has been provided.",
      ar: "اطلب وصفاً لكل دهن قبل أن تبني قرارك على اسم المجموعة. ما الذي يميّز الأدهان عن بعضها، وما الحجم المقترح لكل واحد، وأي التفاصيل يمكن توثيقها؟ اسم العلبة وحده لا يحدّد منشأ الدهن أو درجته.",
    },
    exampleQuestion: {
      en: "My father already wears dehn al oud. What distinguishes the oils in the Reserve Quartet, and how much of each would he receive?",
      ar: "والدي يتعطّر بدهن العود منذ سنوات. ما الذي يميّز كل دهن في المجموعة الرباعية، وما حجم كل زجاجة؟",
    },
    guideSlugs: ["for-oud-lovers", "for-father"],
  },
  {
    slug: "ramadan-four-oud-woods-gift-set",
    forWhom: {
      en: "For someone who already enjoys choosing wood for a mabkhara, four portions offer an occasion to compare. You might take one to your uncle’s next gathering and keep another for a quieter visit. Having time to notice each wood on its own gives the idea a purpose beyond the divided presentation.",
      ar: "لمن يستمتع باختيار الخشب لمبخرته، توحي الحصص الأربع بجلسات مقارنة. قد تتشاركان حصة في جمعة عند عمّك أو خالك وتحتفظان بأخرى لزيارة أهدأ. عندما يأخذ كل خشب فرصته، تصبح للهدية قيمة تتجاوز شكل التقسيم داخل العلبة.",
    },
    beforeChoosing: {
      en: "Ask for the weight and identifying name of each portion, then check whether the portions are meant to represent four distinct woods. The dimensions of a compartment and the apparent size of the pieces in an illustration cannot tell you how many grams of wood would be supplied.",
      ar: "اعرف وزن كل حصة واسمها، وهل المقصود بالفعل أربعة أخشاب مختلفة. أبعاد الخانات وحجم القطع كما تبدو في الرسم لا يكفيان لمعرفة عدد الجرامات المقترحة لكل حصة.",
    },
    exampleQuestion: {
      en: "My uncle likes comparing woods in his mabkhara. Which woods would you suggest for him, and how many grams would there be of each?",
      ar: "خالي يحب تجربة أنواع الخشب في مبخرته. أيّ الأنواع تقترحون له، وكم غراماً من كل نوع؟",
    },
    guideSlugs: ["for-uncle", "for-oud-lovers"],
  },
  {
    slug: "ramadan-oud-four-origins-gift-set",
    forWhom: {
      en: "This design suits someone whose curiosity is about provenance. They might like to compare how two named places are described by a seller and then notice what they personally enjoy about the woods. It is also an interesting idea for sitting down with a relative who first taught you to recognise oud.",
      ar: "يناسب هذا التصميم من يستهويه منشأ الخشب. قد يستمتع بقراءة كيف يصف البائع خشبين من مكانين مختلفين ثم يلاحظ ما يعجبه شخصياً في كل منهما. كما يصلح فكرة لجلسة مع قريب كان أول من عرّفك إلى العود.",
    },
    beforeChoosing: {
      en: "The four origins in this design still need verification. Ask which origin goes with each individual portion, whether the description refers to the wood itself and how the seller supports that attribution. Keep the stated weights beside the origin names when comparing the four pieces.",
      ar: "مناشئ الحصص الأربع في هذا التصوّر ما زالت بحاجة إلى توثيق. استفسر عن المنشأ المحدّد لكل حصة، وعمّا إذا كان الوصف يخصّ الخشب نفسه، وما الذي يستند إليه البائع في نسبته. وعند المقارنة سجّل وزن الحصة بجانب اسم منشئها.",
    },
    exampleQuestion: {
      en: "I’m choosing this for someone who collects oud. Which origin can you confirm for each portion, and how would we tell the four apart?",
      ar: "أفكّر في هذه الهدية لشخص يجمع العود. ما المنشأ الذي يمكنكم تأكيده لكل حصة، وكيف نميّز الحصص الأربع؟",
    },
    guideSlugs: ["for-oud-lovers", "for-brother"],
  },
  {
    slug: "ramadan-oud-and-dehnal-oud-gift-set",
    forWhom: {
      en: "Think of a person who pauses over the wood at a family gathering and also enjoys wearing oud oil. This pairing brings together those two separate habits. If the gift is for a brother who says he likes oud, ask which format he uses on an ordinary day and whether he would genuinely enjoy exploring the other.",
      ar: "فكّر في شخص يتوقّف عند رائحة الخشب في الجمعة العائلية ويحب أيضاً التعطّر بدهن العود. يجمع التصوّر بين عادتين مختلفتين. وإذا كان لأخ يقول إنه يحب العود، اسأله أي النوعين يستخدم عادة وهل يود فعلاً تجربة الآخر.",
    },
    beforeChoosing: {
      en: "Check two quantities in different units, the grams of wood and millilitres of oil. Ask for the individual descriptions, particularly if you want a particular origin or scent. Someone who only wears fragrance may prefer the oil alone, while a household gift depends on whether they use a mabkhara.",
      ar: "راجع كميتين بوحدتين مختلفتين، وزن الخشب بالجرام وحجم الدهن بالملليلتر. اسأل عن وصف كل منهما خصوصاً إذا كنت تبحث عن منشأ أو رائحة بعينها. من يتعطّر فقط ربما يفضّل الدهن وحده، أما اختيار الخشب للبيت فيعتمد على استخدام أهله للمبخرة.",
    },
    exampleQuestion: {
      en: "My brother wears oud oil and also burns wood at home. Which oil would go with the wood, and what quantity of each could you offer?",
      ar: "أخي يتعطّر بدهن العود ويبخّر بيته بالخشب أيضاً. أي دهن تقترحونه مع الخشب، وما الكمية الممكنة من كل منهما؟",
    },
    guideSlugs: ["for-brother", "for-husband"],
  },
  {
    slug: "ramadan-abaya-and-attar-gift-set",
    forWhom: {
      en: "For a sister who has already chosen how she wants to dress for Eid, an abaya and attar bring the outfit and its finishing scent into one conversation. Ask which abaya she would happily wear on another day too. Her everyday choice can be a better guide to the cut than a special-occasion photograph.",
      ar: "لأخت تعرف الإطلالة التي تتمناها للعيد، يجمع هذا التصوّر بين العباية والعطر الزيتي الذي يكمّلها. اسألها أي عباية ستفرح بارتدائها في يوم عادي أيضاً. قد تدلّك إجابتها على القصّة التي تفضّلها أكثر من صورة لمناسبة واحدة.",
    },
    beforeChoosing: {
      en: "The design pairs an Al Rida abaya with an Al Mutalib attar. Establish the garment’s exact cut, shoulder-to-hem length and sleeve dimensions. Then ask for the attar’s name and description as a separate choice. The person choosing the fit may want to choose the scent as well.",
      ar: "يقترح التصميم عباية من الرضا وعطراً زيتياً من المطالب. اعرف القصّة وطول العباية من الكتف إلى الحاشية وقياس الكم، ثم اسأل عن اسم العطر ووصفه كاختيار مستقل. قد ترغب صاحبة الهدية في اختيار الرائحة بنفسها كما تختار المقاس.",
    },
    exampleQuestion: {
      en: "My sister likes loose sleeves and rose attar. Which sleeve measurements should I send, and is there a rose oil we could consider?",
      ar: "أختي تحب الأكمام الواسعة وعطر الورد الزيتي. أي قياسات للكمّ أرسل لكم، وهل من دهن ورد يمكن أن نختاره؟",
    },
    guideSlugs: ["for-sister", "eid"],
  },
  {
    slug: "ramadan-abaya-and-fragrance-oil-gift-set",
    forWhom: {
      en: "This idea suits someone with a clear abaya preference and a specific interest in fragrance oils. It works especially well as a conversation between two people who enjoy choosing clothes and scents together. Begin with the garment she wears most and ask what kind of oil she actually has in mind.",
      ar: "هذه الفكرة تناسب من تعرف قصّة العباية التي تحبّها ولديها اهتمام محدد بالزيوت العطرية. وقد يكون اختيارها ممتعاً بين شخصين تعوّدا تنسيق الملابس والروائح معاً. انطلق من العباية التي تكثر من ارتدائها ثم اسألها أي نوع من الزيت العطري تقصد.",
    },
    beforeChoosing: {
      en: "‘Fragrance oil’ leaves the intended use open. Ask for the exact oil, its label and its stated application before choosing it as a personal fragrance. Separately, check the abaya’s measurements and whether the pictured shape matches the requested cut. The illustration alone establishes neither the oil’s use nor the garment’s fit.",
      ar: "تسمية «زيت عطري» لا توضّح وحدها الاستخدام المقصود. اطلب اسم الزيت والبيانات المكتوبة على ملصقه وطريقة استعماله قبل اختياره كعطر شخصي. وللعباية، تحقّق من القياسات ومدى مطابقة الموديل للقصّة المطلوبة بعيداً عن شكلها في الرسم.",
    },
    exampleQuestion: {
      en: "I know the length of her favourite abaya. What other measurement would you need, and what use does the proposed oil’s label specify?",
      ar: "أعرف طول عبايتها المفضّلة. ما القياس الآخر الذي تحتاجونه، ولأي استخدام خُصّص الزيت بحسب ملصقه؟",
    },
    guideSlugs: ["for-her", "for-sister"],
  },
  {
    slug: "ramadan-abaya-and-perfume-gift-set",
    forWhom: {
      en: "For someone planning what to wear to a celebration, the pairing starts with one question. Would they like the perfume to remind them of that particular evening, or to become something they use on ordinary days afterwards? Their answer helps you choose a scent while keeping the abaya practical for the occasions they actually attend.",
      ar: "لمن تخطّط لإطلالتها في مناسبة، ابدأ بسؤال صغير. هل تحب أن يذكّرها العطر بتلك الأمسية تحديداً، أم تريد عطراً تعود إليه في أيامها العادية؟ يوجّهك الجواب إلى الرائحة، ويبقى اختيار العباية مرتبطاً بالمناسبات التي تذهب إليها فعلاً.",
    },
    beforeChoosing: {
      en: "The proposed scent is a finished personal perfume. Confirm the perfume name, application format and volume, along with the abaya size and length. If both are meant for one date, leave the wearer an opportunity to check the garment with the clothes they plan to wear beneath it.",
      ar: "العطر المقترح هنا عطر شخصي جاهز. اسأل عن اسمه وحجمه وطريقة استخدامه، وعن مقاس العباية وطولها. وإذا كانت القطعتان ليوم بعينه، اترك لصاحبة الهدية فرصة لتجربة العباية مع الملابس التي تنوي ارتداءها تحتها.",
    },
    exampleQuestion: {
      en: "Her everyday abaya is open at the front and she wears a spray perfume. Could you suggest a similar cut and tell me the name of the spray?",
      ar: "عبايتها اليومية مفتوحة من الأمام وهي تحب العطر البخّاخ. هل تقترحون قصّة مشابهة وتذكرون لي اسم العطر؟",
    },
    guideSlugs: ["for-wife", "birthday"],
  },
  {
    slug: "ramadan-abaya-jewellery-perfume-gift-set",
    forWhom: {
      en: "This three-part idea suits a recipient who enjoys putting a whole occasion outfit together. For a graduation or family celebration, let them decide which part should draw the eye. A piece of jewellery can complement an understated abaya, while a more detailed garment may call for a smaller accessory.",
      ar: "فكرة القطع الثلاث تناسب من تستمتع بتنسيق إطلالة مناسبة كاملة. للتخرّج أو لفرح عائلي، دعها تقرّر أي جزء تريد إبرازه. قد تنسجم قطعة حلي لافتة مع عباية بسيطة، أو تفضّل إكسسواراً أصغر إذا كثرت تفاصيل اللباس.",
    },
    beforeChoosing: {
      en: "Check the Al Rida garment measurements and identify the specific 10 Stone accessory. Its dimensions, material and any fastening matter as much as its appearance. Ask for the perfume separately. A family contributing to the gift can divide the choices between them and ask one person to compare the three together.",
      ar: "تحقّق من قياسات عباية الرضا وحدّد قطعة الحلي المقترحة من 10 ستون وخامتها وأبعادها وطريقة إغلاقها إن وُجدت. اسأل عن العطر على حدة. وإذا اشترك الأهل في الهدية، فليتولَّ كل شخص اختيار جزء ثم يراجع أحدهم التنسيق كاملاً.",
    },
    exampleQuestion: {
      en: "My daughter has chosen a dark abaya for graduation. Which jewellery piece and perfume would you suggest with it, and could she choose the finish?",
      ar: "اختارت ابنتي عباية داكنة لتخرّجها. أي قطعة حلي وأي عطر تقترحون معها، وهل يمكنها اختيار لون القطعة؟",
    },
    guideSlugs: ["graduation", "for-daughter"],
  },
  {
    slug: "ramadan-abaya-and-dehnal-oud-gift-set",
    forWhom: {
      en: "The abaya and dehnal oud idea is for a wearer who already enjoys oud oil and would appreciate a garment chosen with the same care. A good question for an Eid visit is whether they want an abaya for several daytime calls or for one evening meal. That gives the clothing choice a real setting.",
      ar: "فكرة العباية ودهن العود لمن تحبّ التعطّر بالدهن وتقدّر لباساً اختير لها بالعناية نفسها. لزيارة العيد اسألها هل ترغب في عباية لزيارات نهارية متعددة أم لعشاء واحد في المساء. عندما تعرف المناسبة، يصبح اختيار اللباس أدق.",
    },
    beforeChoosing: {
      en: "Start with the abaya’s length, cut and the measurements of the proposed size. For the dehnal oud, confirm the volume and description of the particular oil. If the recipient collects oils of a named origin, ask which origin can be documented for this selection before making that part of the gift message.",
      ar: "ابدأ بطول العباية وقصّتها وقياسات المقاس المقترح. وللدهن، اعرف حجم العبوة ووصف الدهن المحدّد. وإذا كانت صاحبة الهدية تقتني أدهاناً من منشأ معيّن، فتأكّد من المنشأ الذي يمكن توثيقه لهذا الاختيار قبل أن تذكره في بطاقة الإهداء.",
    },
    exampleQuestion: {
      en: "I know the oud oil my wife wears. Could we start with that oil and choose an abaya to match the length of one she already owns?",
      ar: "أعرف دهن العود الذي تحبّه زوجتي. هل يمكننا أن نبدأ به ونختار عباية بطول عباية تلبسها عادةً؟",
    },
    guideSlugs: ["for-her", "for-oud-lovers"],
  },
  {
    slug: "ramadan-abaya-tasbih-attar-gift-set",
    forWhom: {
      en: "An abaya, a tasbih and an attar give three distinct reasons for choosing this design. It suits a recipient who has talked about a garment they want, uses prayer beads and wears perfume oil. For a gift from several relatives, each person could learn the recipient’s preference for one of the three.",
      ar: "للعباية والمسبحة والعطر الزيتي ثلاثة أسباب مختلفة للاختيار. يناسب التنسيق من تحدّثت عن عباية تتمناها، وتستخدم المسبحة وتتعطّر بالدهن. وإذا اشترك أقارب في الهدية، يمكن لكل واحد أن يتعرّف إلى رغبتها في قطعة من الثلاث.",
    },
    beforeChoosing: {
      en: "Alongside the abaya measurements and attar name, ask what size beads the recipient likes and whether they prefer a particular count. Confirm the specifications of the proposed strand. Colour alone cannot tell you the material or how the beads will feel in the hand.",
      ar: "إلى جانب قياسات العباية واسم العطر، اسأل عن حجم الحبّات الذي ترتاح له صاحبة الهدية، وهل تفضّل عدداً معيّناً. تحقّق من مواصفات المسبحة المقترحة، فاللون وحده لا يبيّن خامة الحبّات أو ملمسها في اليد.",
    },
    exampleQuestion: {
      en: "My mother prefers small tasbih beads. What bead size could you offer, and what would you need from me to choose the abaya?",
      ar: "والدتي تفضّل حبّات المسبحة الصغيرة. ما حجم الحبّات الذي يمكنكم اقتراحه، وماذا تحتاجون مني لاختيار العباية؟",
    },
    guideSlugs: ["for-mother", "group-gift"],
  },
  {
    slug: "ramadan-jalabiya-and-attar-gift-set",
    forWhom: {
      en: "Picture a mother or aunt who chooses a favourite jalabiya for long family lunches and enjoys a personal perfume oil. The attraction here is a garment she can sit and move in comfortably and an attar she can return to after the gathering. Ask her which jalabiya already gives her that feeling.",
      ar: "تخيّل أمّاً أو خالة تختار جلابية مفضّلة للغداء العائلي الطويل وتحب العطر الزيتي. ما يميّز هذه الفكرة لباس ترتاح فيه أثناء الجلوس والحركة ودهن تعود إليه بعد انفضاض الجمعة. اسألها أي جلابية لديها تمنحها هذه الراحة.",
    },
    beforeChoosing: {
      en: "Compare the proposed Al Rida jalabiya with a garment she likes, paying attention to the sleeve opening, width and length. Check whether the measurements describe the garment laid flat or a full circumference. For the attar, find out which scent and volume are under consideration.",
      ar: "قارن جلابية الرضا المقترحة بقطعة تحبّها، وانتبه لفتحة الكمّ والعرض والطول. اعرف إن كانت القياسات تخصّ الثوب مفروداً أو محيطه كاملاً. وللعطر الزيتي، استفسر عن الرائحة والحجم المقترحين.",
    },
    exampleQuestion: {
      en: "I’d like a jalabiya for my aunt to wear at a family lunch. How roomy are the sleeves, and which attar could she choose with it?",
      ar: "أبحث عن جلابية لخالتي للغداء العائلي. ما سعة الأكمام، وأي عطر زيتي يمكنها أن تختار معها؟",
    },
    guideSlugs: ["for-mother", "for-aunt"],
  },
  {
    slug: "ramadan-jalabiya-and-perfume-gift-set",
    forWhom: {
      en: "A jalabiya with perfume is an idea for someone who wants to get ready for a family celebration without assembling a whole outfit from scratch. Find out whether she pictures greeting guests at home or visiting another household. That detail can guide how relaxed or dressed-up she wants the garment to feel.",
      ar: "الجلابية مع العطر فكرة لمن تريد الاستعداد لمناسبة عائلية باختيارين متناسقين. اعرف هل تتخيّل نفسها تستقبل الضيوف في بيتها أم تذهب لزيارة بيت آخر. هذا التفصيل يساعدها في تحديد مدى بساطة الجلابية أو الزينة التي ترغب فيها.",
    },
    beforeChoosing: {
      en: "Ask for the jalabiya’s actual colour, fit and fabric description. Compare them with the recipient’s plans for wearing it. Check the perfume’s format, name and volume independently, especially if you know a favourite scent by its bottle shape but have never seen the name written down.",
      ar: "اسأل عن لون الجلابية الفعلي وقصّتها ووصف قماشها وقارنها بخطة صاحبة الهدية لارتدائها. وتحقّق بشكل مستقل من اسم العطر ونوعه وحجمه، خصوصاً إذا كنت تعرف عطرها المفضّل بشكل العبوة ولم تر اسمه مكتوباً من قبل.",
    },
    exampleQuestion: {
      en: "My mother likes a long jalabiya and a light spray. Which garment measurements and perfume names could we compare before choosing?",
      ar: "والدتي تحب الجلابية الطويلة والعطر البخّاخ الخفيف. ما قياسات الجلابية وأسماء العطور التي يمكننا مقارنتها قبل الاختيار؟",
    },
    guideSlugs: ["for-her", "eid"],
  },
  {
    slug: "ramadan-jalabiya-jewellery-perfume-gift-set",
    forWhom: {
      en: "For an engagement dinner at home or a family Eid gathering, the recipient may enjoy coordinating the details around a jalabiya. Ask whether they already have jewellery in mind for the occasion. That helps you decide whether a three-piece idea is welcome or the garment and fragrance would be enough.",
      ar: "لعشاء خطوبة في البيت أو جمعة عيد عائلية، قد تستمتع صاحبة الهدية بتنسيق التفاصيل حول الجلابية. اسألها إن كانت قد اختارت حليّاً للمناسبة بالفعل. من إجابتها ستعرف إن كانت ترغب في تنسيق ثلاث قطع أو إن كان اللباس والعطر يكفيانها.",
    },
    beforeChoosing: {
      en: "Identify the proposed 10 Stone accessory first. If it sits near the neck, compare its length with the jalabiya neckline. If it is worn at the wrist, look at the cuff and fastening. Confirm the garment measurements and personal perfume selection with the same wearer before settling on the combination.",
      ar: "حدّد أولاً قطعة الحلي المقترحة من 10 ستون. إن كانت للعنق، فقارن طولها بياقة الجلابية. وإن كانت للمعصم، فانتبه إلى فتحة الكم وطريقة إغلاق القطعة. تحقّق مع صاحبة الهدية من قياسات اللباس والعطر الذي تحبّه قبل الاستقرار على التنسيق.",
    },
    exampleQuestion: {
      en: "She likes keeping the neckline of her jalabiya clear. Could the jewellery be earrings, and what are their fastening and drop length?",
      ar: "تحب أن تترك ياقة الجلابية من دون عقد. هل يمكن اختيار أقراط، وما نوع قفلها وطولها؟",
    },
    guideSlugs: ["engagement", "for-wife"],
  },
  {
    slug: "ramadan-jewellery-and-attar-gift-set",
    forWhom: {
      en: "A jewellery piece with an attar brings together a keepsake and a scent. It can work for a sister’s graduation or a partner’s anniversary when you know a little about both preferences. Think of the piece the recipient would put on the following week and the oil they would still enjoy on an ordinary evening.",
      ar: "تجمع قطعة الحلي مع العطر الزيتي بين تذكار يبقى ورائحة تستعيد المناسبة. قد تناسب تخرّج أخت أو ذكرى زواج حين تعرف شيئاً عن ذوق المتلقّي في الاثنين. فكّر فيما سيحب ارتداءه في الأسبوع التالي وفي الدهن الذي سيختاره لأمسية عادية.",
    },
    beforeChoosing: {
      en: "Ask what the 10 Stone piece is, then check the dimensions that matter for that item and its stated material. Confirm which attar is proposed, its volume and the scent description. If jewellery is the main gift, agree on the piece first and choose the oil to suit the person who will wear it.",
      ar: "اسأل عن قطعة 10 ستون نفسها، ثم راجع الأبعاد التي تهمّ عند ارتدائها وخامتها المذكورة. اعرف اسم العطر الزيتي المقترح وحجمه ووصف رائحته. وإذا كانت الحلي أساس الهدية، فاتفق على القطعة أولاً ثم اختر الدهن لذوق من سيتعطّر به.",
    },
    exampleQuestion: {
      en: "My sister wears short necklaces and uses attar. Which chain lengths could we consider, and what scent and bottle size would go with the necklace?",
      ar: "أختي تلبس عقوداً قصيرة وتحب العطر الزيتي. ما أطوال السلاسل التي يمكن أن نختار منها، وما رائحة العطر وحجم زجاجته؟",
    },
    guideSlugs: ["for-sister", "anniversary", "for-jewellery-lovers"],
  },
  {
    slug: "ramadan-jewellery-and-fragrance-oil-gift-set",
    forWhom: {
      en: "Someone who enjoys jewellery and has asked about a particular fragrance oil gives you two clues for this idea. A friend might have shown you an accessory they would like to wear and mentioned an oil in a separate conversation. Check that both interests are current before combining the gifts.",
      ar: "تناسب الفكرة من يحبّ الحلي وسبق أن سأل عن زيت عطري محدّد. ربما أراك صديق قطعة أعجبته وحدّثك في جلسة أخرى عن زيت بعينه. اسأل عمّا إذا كانت الرغبتان ما زالتا قائمتين قبل جمعهما في هدية واحدة.",
    },
    beforeChoosing: {
      en: "Identify the accessory, including any size, material and closure details. For the fragrance oil, ask what the exact product is intended for and what its label says. Choose a personal attar instead if the intended recipient specifically wants wearable perfume and the proposed oil’s application remains unclear.",
      ar: "حدّد قطعة الحلي ومقاسها إن وُجد وخامتها وطريقة إغلاقها. وبالنسبة للزيت العطري، استفسر عمّا خُصّص له المنتج بالضبط وما يورده ملصقه. إذا كان المطلوب عطراً للجسم ولم يتضح استخدام الزيت المقترح، فابحث عن عطر زيتي شخصي واضح الوصف.",
    },
    exampleQuestion: {
      en: "What metal and clasp would the jewellery have, and is the oil you propose intended for personal perfume or for another use?",
      ar: "ما معدن قطعة الحلي ونوع قفلها؟ وهل الزيت المقترح مخصّص للتعطّر أم لاستخدام آخر؟",
    },
    guideSlugs: ["for-friend", "birthday"],
  },
  {
    slug: "ramadan-tasbih-and-dehnal-oud-gift-set",
    forWhom: {
      en: "This pairing suits a person who already carries a misbaha and wears dehnal oud. A useful starting point is the strand they actually reach for, even if they own several for display. Ask which part of the combination they would most enjoy choosing themselves. The other can remain your gift to select.",
      ar: "يناسب هذا التنسيق من يحمل مسبحته ويتعطّر بدهن العود. ابدأ بالمسبحة التي تمتد يده إليها عادةً، حتى لو كانت لديه سبح أخرى للعرض. اسأله أي جزء من الهدية يستمتع باختياره بنفسه، واترك الجزء الآخر لمفاجأتك.",
    },
    beforeChoosing: {
      en: "Compare the proposed bead count, bead size and strand length with the recipient’s preferences. Ask for the material rather than inferring it from the illustration. For the oud oil, check the bottle volume and which scent is proposed, particularly if the recipient already owns a similar oil.",
      ar: "قارن عدد الحبّات وحجمها وطول المسبحة بما يفضّله المتلقّي. واسأل عن الخامة لأن الرسم لا يحدّدها. وللدهن، تحقّق من حجم الزجاجة ووصف الرائحة المقترحة، خصوصاً إذا كان لديه دهن مشابه في مجموعته.",
    },
    exampleQuestion: {
      en: "My grandfather has a favourite 33-bead misbaha. Could you suggest a strand with a similar bead size and tell me which oud oil would accompany it?",
      ar: "لجدّي مسبحة يحبّها من ٣٣ حبّة. هل تقترحون مسبحة بحجم حبّات قريب منها، وما دهن العود الذي يمكن اختياره معها؟",
    },
    guideSlugs: ["for-father", "for-grandparents"],
  },
  {
    slug: "ramadan-oud-and-bakhoor-gift-set",
    forWhom: {
      en: "For a household that enjoys scenting the majlis, oud wood and bakhoor give the host two options for different gatherings. Ask which they bring out when relatives stay for coffee. As a thank-you after iftar, it can be particularly thoughtful to choose a scent they can enjoy on another evening at their own pace.",
      ar: "لبيت يحب أهله تبخير المجلس، يقدّم الخشب والبخور فكرتين لجلسات مختلفة. اسأل أيّهما يختار أهل البيت عند جلوس الأقارب للقهوة. وإذا كانت الهدية شكراً على الإفطار، فقد يفرحون برائحة يحتفظون بها لأمسية مقبلة يستمتعون بها على مهل.",
    },
    beforeChoosing: {
      en: "This design leaves the burner out, so check whether the household already has the equipment it uses for each format. Ask for the wood weight and the bakhoor quantity separately, and the description of each. A host’s preference for one particular bakhoor is worth recording before you choose.",
      ar: "المبخرة خارج مكوّنات هذا التصوّر، فاعرف إن كانت لدى أهل البيت الأدوات التي يستخدمونها لكل نوع. اسأل عن وزن الخشب وكمية البخور كلّاً على حدة، وعن وصف الاثنين. وإذا كان للمضيف بخور مفضّل، فمن المفيد تدوين اسمه قبل الاختيار.",
    },
    exampleQuestion: {
      en: "Our iftar hosts already have a mabkhara. Which wood and bakhoor would you suggest for them, and what would each portion weigh?",
      ar: "عند أهل البيت الذين دعونا للإفطار مبخرة. أي خشب وأي بخور تقترحون لهما، وما وزن كل حصة؟",
    },
    guideSlugs: ["for-hosts", "housewarming"],
  },
  {
    slug: "ramadan-majlis-luxury-oud-gift-set",
    forWhom: {
      en: "This majlis-themed idea is for a host who enjoys both preparing a room with oud wood and wearing oud oil personally. The two habits may belong to different people in the same household. Decide whether you are thanking one host or giving a shared gift, and address your note accordingly.",
      ar: "هذه الفكرة المستوحاة من المجلس تناسب مضيفاً يحب تعطير المكان بخشب العود والتعطّر بالدهن لنفسه. وقد تكون العادتان لشخصين مختلفين في البيت نفسه. حدّد إن كنت تشكر صاحب الدعوة وحده أو تقدّم هدية مشتركة، واكتب البطاقة على هذا الأساس.",
    },
    beforeChoosing: {
      en: "The proposed contents name oud wood and oil. Ask which wood and which oil, the amount of each, and how the household would like to use them. The word ‘majlis’ describes the gifting idea. If you are looking for a particular accessory or presentation detail, check its inclusion explicitly.",
      ar: "يذكر التصوّر خشب العود والدهن. استفسر عن نوع كل منهما وكميته وكيف يفضّل أهل البيت استخدامه. كلمة «المجلس» تصف فكرة الإهداء، وإذا كنت تبحث عن ملحق محدّد أو تفصيل معيّن في التقديم، فاسأل صراحة عمّا إذا كان ضمن المحتويات.",
    },
    exampleQuestion: {
      en: "This is for two hosts. One wears oud oil and the other burns wood in the majlis. Could you describe the two selections separately?",
      ar: "الهدية لمضيفَين، أحدهما يتعطّر بالدهن والآخر يبخّر المجلس بالخشب. هل يمكنكم وصف كل اختيار على حدة؟",
    },
    guideSlugs: ["for-hosts", "for-in-laws"],
  },
  {
    slug: "ramadan-ramadan-family-deluxe-gift-set",
    forWhom: {
      en: "A mixed idea makes sense when several adults will actually use different pieces. Before planning a family visit, write down who would choose the garment, who enjoys perfume or oud, and who would welcome jewellery or a tasbih. If everyone points to the same item, a smaller set or separate gifts may be easier to share.",
      ar: "تنجح الفكرة المتنوّعة حين يستخدم أكثر من شخص بالغ قطعاً مختلفة بالفعل. قبل الزيارة العائلية، حدّد من يرغب في اللباس، ومن يحب العطر أو العود، ولمن تناسب الحلي أو المسبحة. وإذا اختار الجميع القطعة نفسها فقد يكون تنسيق أصغر أو هدايا منفصلة أسهل للمشاركة.",
    },
    beforeChoosing: {
      en: "The illustration proposes five types of item. Establish the exact garment and fit, perfume format and volume, wood weight, jewellery specifications and tasbih details. Ask how many individual pieces the design would contain. A list of five categories alone cannot tell you how many people can each take a complete gift home.",
      ar: "يقترح الرسم خمس فئات من القطع. اعرف نوع اللباس ومقاسه، ونوع العطر وحجمه، ووزن الخشب، ومواصفات الحلي والمسبحة. واسأل عن عدد القطع المستقلة المقترحة. ذكر خمس فئات وحده لا يكفي لمعرفة كم شخصاً سيعود إلى بيته بهدية كاملة.",
    },
    exampleQuestion: {
      en: "We’re visiting three adult siblings. Which pieces in this design could each person take home, and which would need a size or fragrance preference?",
      ar: "سنزور ثلاثة إخوة بالغين. ما القطع التي يمكن أن يأخذها كل واحد معه، ولأيّها تحتاجون إلى معرفة المقاس أو الرائحة المفضّلة؟",
    },
    guideSlugs: ["for-family", "for-siblings"],
  },
];

const notesBySlug = new Map(
  giftBoxReadings.map((reading) => [reading.slug, reading]),
);

export function getGiftBoxReading(
  product: Pick<
    Product,
    "slug" | "category" | "sample" | "gifting" | "variants"
  >,
) {
  const reference = getGiftBoxDesignReference(product.slug);
  if (
    !reference ||
    !product.sample ||
    product.category !== "gifts" ||
    product.gifting?.productType !== "gift-set" ||
    !product.gifting.occasions.includes("ramadan") ||
    !product.variants.some((variant) => variant.sku === reference.sku)
  )
    return undefined;
  return notesBySlug.get(product.slug);
}
