import type { Localized } from "../catalog";

const t = (en: string, ar: string) => ({ en, ar });

export const giftHubCopy = {
  title: t(
    "Arabian gift ideas by recipient, occasion and budget",
    "أفكار هدايا عربية حسب الشخص والمناسبة والميزانية",
  ),
  heading: t("Who are you choosing a gift for?", "لمن تختار الهدية؟"),
  summary: t(
    "Find Arabian gift ideas for sisters, siblings, families, friends and wedding celebrations. Compare fragrance, oud, dress and jewellery by taste, fit and budget.",
    "أفكار هدايا عربية للأخت والإخوة والعائلة والأصدقاء والأعراس. قارن بين العطور والعود والملابس والمجوهرات حسب الذوق والمقاس والميزانية.",
  ),
  intro: t(
    "A sister who wears rose attar every day is easy to buy for. Two siblings with different tastes, or a family you are visiting for the first time, need a different idea. Choose the person or occasion below to compare gifts, decide what to check and get an answer when you are unsure.",
    "يسهل الاختيار لأخت تعرف أنها تتعطّر بدهن الورد كل يوم. ويختلف الأمر حين تختار لأخوين بذوقين مختلفين، أو لأسرة تزورها لأول مرة. اختر الشخص أو المناسبة لتقارن الأفكار وتعرف ما تسأل عنه قبل أن تقرّر.",
  ),
  situationsTitle: t(
    "One person, several gifts or a present for the home?",
    "هدية لشخص، أم هدايا للإخوة، أم هدية للبيت؟",
  ),
  situations: [
    {
      title: t(
        "I want each sibling to open something of their own",
        "أريد أن يفتح كل واحد من إخوتي هديته",
      ),
      body: t(
        "Decide the budget per person and check which parts of a set can actually be given separately. Two oils with names and volumes on their own bottles make two identifiable gifts. One bottle with a stopper and a presentation stand may be a lovely gift for one sister. Count the usable gifts before you count the pieces in the box.",
        "حدّد نصيب كل شخص من الميزانية، وراجع ما يمكن تقديمه منفرداً. عبوتا دهن على كل منهما اسم وحجم تصلحان هديتين. أمّا زجاجة وسدّادتها وقاعدة العرض فقد تكون هدية جميلة لأخت واحدة. احسب الهدايا التي سيستخدمها أصحابها قبل أن تعدّ قطع العلبة.",
      ),
      links: [
        "for-sister",
        "for-siblings",
        "choosing-a-gift-set",
        "under-250-aed",
      ],
    },
    {
      title: t(
        "We are visiting one household and want to bring one gift",
        "نحن ذاهبون لزيارة عائلة ونريد هدية مشتركة",
      ),
      body: t(
        "Ask what the people who live there enjoy doing together. If they pass the mabkhara around after coffee, oud wood or their familiar bakhoor gives the gift a purpose. If you know only the host’s taste, bring something addressed to the host. When you want to include relatives in several households, agree on separate items before choosing one large box.",
        "اسأل عمّا يستمتع به أهل البيت معاً. إذا كانوا يتبادلون المبخرة بعد القهوة، فخشب عود أو بخور مألوف هدية يعرفون متى يستخدمونها. وإذا كنت تعرف ذوق المضيف وحده، فقدّمها له باسمه. أمّا إذا كان المقصود أقارب يعيشون في بيوت مختلفة، فاتفقوا على القطع التي ستوزّعونها قبل اختيار صندوق واحد كبير.",
      ),
      links: ["for-family", "for-hosts", "housewarming", "for-a-stepparent"],
    },
    {
      title: t(
        "There’s a new baby in the family. Who is the gift for?",
        "وصل مولود جديد للعائلة. لمن الهدية؟",
      ),
      body: t(
        "If the parcel is for the baby, ask what the family already has before choosing a size or adding a name. If it is for both parents, offer something they can use on a day of their choosing. When you are bringing a present for the older child, put their own name on it and choose something you can enjoy together after the visit.",
        "إذا كانت الهدية للمولود، اسأل الأهل عمّا جهّزوه قبل اختيار المقاس أو كتابة الاسم. وإذا كانت للوالدين، فاختر شيئاً يستفيدان منه في يوم يناسبهما. أمّا إذا كانت للأخ أو الأخت الكبيرة، فاكتب اسم الطفل على هديته واختر شيئاً تستمتعان به معاً بعد الزيارة.",
      ),
      links: [
        "for-a-newborn",
        "for-new-parents",
        "becoming-an-older-sibling",
        "for-new-mother",
        "for-new-father",
        "baptism",
      ],
    },
    {
      title: t(
        "I’m visiting someone in hospital or thanking the person caring for them",
        "أزور مريضاً أو أريد أن أشكر من يرعاه",
      ),
      body: t(
        "Ask the patient whether a visit would be welcome and check what their ward allows. If the gift is for a relative who has been caring for them, ask what would give that person some time back. A note to a professional carer can name the particular thing you appreciated.",
        "اسأل المريض إن كانت الزيارة تناسبه وتحقّق ممّا يسمح به القسم. وإذا كانت الهدية للقريب الذي يرعاه، فاسأله أيّ مهمّة يمكنك أن تتولّاها لتمنحه بعض الوقت. ولشكر أحد أفراد الفريق، اذكر في البطاقة الموقف الذي تقدّره.",
      ),
      links: ["hospital-visit", "for-a-caregiver", "thank-you"],
    },
    {
      title: t(
        "I know the piece I want to give",
        "أعرف نوع الهدية التي أريدها",
      ),
      body: t(
        "For an abaya or jalabiya, compare a garment the recipient wears with the chart for the piece you’re considering. For scent, start with where they enjoy it. Bakhoor belongs with someone who uses a burner, while dehn al oud is a personal fragrance oil.",
        "للعباية أو الجلابية، قارن قياس قطعة تلبسها صاحبة الهدية بجدول القطعة التي اخترتها. وللروائح، فكّر أين يحبّها الشخص: البخور لمن يستخدم المبخرة، ودهن العود لمن يحبّ التعطّر بالدهن.",
      ),
      links: [
        "choosing-an-abaya-as-a-gift",
        "choosing-a-jalabiya-as-a-gift",
        "choosing-bakhoor-as-a-gift",
        "choosing-dehn-al-oud-as-a-gift",
        "choosing-prayer-beads-as-a-gift",
        "choosing-a-gift-set",
      ],
    },
  ],
  tools: [
    {
      title: t(
        "Plan a box around what each person will use",
        "رتّب الصندوق بحسب من سيستخدم كل قطعة",
      ),
      body: t(
        "Start with the item you know they want. Add a second piece only if it serves another purpose, then make a note of the sizes or volumes you need to confirm.",
        "ابدأ بالقطعة التي تعرف أنهم يرغبون فيها. أضف ثانية إذا كانت لها فائدة مختلفة، ودوّن المقاسات أو الأحجام التي تريد التأكّد منها.",
      ),
      label: t("Plan a gift selection", "خطّط لاختياراتك"),
      path: "/gift-builder",
    },
    {
      title: t(
        "Check the measurements before choosing clothing",
        "راجع القياسات قبل اختيار الملابس",
      ),
      body: t(
        "Compare the sleeve and length of an abaya they wear with the listed garment measurements. For jewellery, look at chain length or bracelet fit before picking a finish.",
        "قارن طول عباية تلبسها صاحبة الهدية وقياس كمّها بالقياسات المذكورة. وللمجوهرات، ابدأ بطول السلسلة أو مقاس السوار قبل اختيار اللون.",
      ),
      label: t("Read the size guide", "اطّلع على دليل المقاسات"),
      path: "/size-guide",
    },
    {
      title: t(
        "Buying for clients or a whole team",
        "إذا كنت تختار هدايا لعملاء أو لفريق كامل",
      ),
      body: t(
        "Write down the number of recipients, budget per person, handover date and where the gifts need to go. This makes it easier to check a proposed company gift against the actual order.",
        "دوّن عدد المستلمين وميزانية الشخص وموعد التسليم والأماكن التي ستصلها الهدايا. تساعدك هذه التفاصيل على معرفة ما إذا كان المقترح يلائم طلب الشركة.",
      ),
      label: t("Plan corporate gifts", "خطّط لهدايا الشركات"),
      path: "/corporate-gifting",
    },
  ],
} satisfies {
  title: Localized;
  heading: Localized;
  summary: Localized;
  intro: Localized;
  situationsTitle: Localized;
  situations: { title: Localized; body: Localized; links: string[] }[];
  tools: {
    title: Localized;
    body: Localized;
    label: Localized;
    path: string;
  }[];
};
