import type { GiftGuide } from "./gift-guide-types";

const t = (en: string, ar: string) => ({ en, ar });

export const aromaticGiftGuides: GiftGuide[] = [
  {
    slug: "choosing-bakhoor-as-a-gift",
    group: "preferences",
    label: t("Bakhoor as a gift", "البخور كهدية"),
    title: t("How to choose bakhoor as a gift", "كيف تختار البخور هديةً للبيت؟"),
    summary: t(
      "Choose bakhoor for an Eid visit, a new home or a host. Compare tablets and loose incense, check the household’s burner and find out what a gift box includes.",
      "اختر بخوراً لهدية عيد أو بيت جديد أو لشكر مضيف. قارن بين الأقراص والبخور السائب، واسأل عن مبخرة أهل البيت وما تضمه علبة الهدية.",
    ),
    intro: t(
      "Think of the last time the household used bakhoor. Which blend did they bring out, and what did they put in the mabkhara, their incense burner? A photo of the pack and the name of the burner can help you choose the prepared incense they enjoy. If you have never seen them use it, ask whether they would like a scent for their home.",
      "تذكّر آخر مرة بخّر فيها أهل البيت المجلس. ما اسم الخلطة التي اختاروها، وماذا وضعوا في المبخرة؟ تساعدك صورة العبوة واسم المبخرة على اختيار البخور المحضّر الذي يحبّونه. وإذا لم ترهم يستعملونه من قبل، فاسألهم إن كانت تعجبهم فكرة تعطير البيت بالبخور.",
    ),
    choices: [
      {
        type: "bakhoor",
        title: t(
          "A refill in the form the hosts use",
          "عبوة من البخور بالشكل الذي يستعمله المضيفون",
        ),
        body: t(
          "Ask whether they buy individual tablets or weigh out loose pieces from a jar. Match the name and form on their usual pack, then check the tablet count or the net weight in grams. This gives you a useful quantity to discuss even when the new box looks much larger than the old one.",
          "اسألهم هل يشترون أقراصاً منفصلة أم يأخذون حاجتهم من قطع البخور السائبة في علبة. طابق اسم الخلطة وشكلها مع عبوتهم المعتادة، ثم راجع عدد الأقراص أو الوزن الصافي بالغرام. هكذا تعرف كمية البخور حتى لو بدت علبة الهدية أكبر من عبوتهم القديمة.",
        ),
      },
      {
        type: "bakhoor",
        title: t(
          "Bakhoor with a burner for a new home",
          "بخور مع مبخرة لبيت جديد",
        ),
        body: t(
          "If they have asked for a mabkhara, find out which kind they want and check that its description names the form of incense you are buying. Read the contents for the selected set. Look for the burner and the named bakhoor as separate entries, with the quantity of incense stated.",
          "إذا طلب أهل البيت مبخرة، اسأل أيّ نوع يريدون، وراجع وصف المبخرة لتعرف هل تناسب شكل البخور الذي ستختاره. اقرأ قائمة محتويات الطقم المحدّد، وابحث فيها عن المبخرة واسم البخور كلّاً على حدة، وعن كمية البخور التي تأتي معها.",
        ),
      },
    ],
    scenarios: [
      {
        title: t(
          "Returning for Eid after remembering a scent from a previous visit",
          "بخور تتذكّره من زيارة سابقة وتودّ إهداءه في العيد",
        ),
        body: t(
          "You remember a rose scent in the sitting room. Ask the host which pack they used that day. The rose could have come from a room spray used before you arrived. If they show you the bakhoor, take down its full name. Give it with a note about that visit and leave them to choose when to open it.",
          "تتذكّر رائحة ورد في المجلس. اسأل المضيف أيّ عبوة استعمل يومها، فقد تكون الرائحة من معطّر رشّه قبل وصولك. وإذا أراك البخور، فدوّن اسمه كاملاً. أهدِه العبوة مع كلمة عن تلك الزيارة واترك له اختيار الوقت الذي يحبّ أن يفتحها فيه.",
        ),
      },
      {
        title: t(
          "Two relatives are putting together a housewarming present",
          "حين يشترك قريبان في هدية للبيت الجديد",
        ),
        body: t(
          "One relative has chosen a burner and you are choosing the bakhoor. Ask them to send the model name before you order. If the set already includes the blend the hosts requested, you can both sign the card. If it comes with the burner alone, choose a pack in the form the maker specifies and write the blend name on the card for a future refill.",
          "اختار أحد الأقارب المبخرة وتولّيت أنت اختيار البخور. اطلب منه اسم الطراز قبل الشراء. إن كان الطقم يضمّ الخلطة التي طلبها أهل البيت، فيمكنكما توقيع البطاقة معاً. وإن كانت المبخرة وحدها، فاختر عبوة بالشكل الذي تحدّده الشركة، ودوّن اسم الخلطة على البطاقة ليسهل عليهم شراؤها مرة أخرى.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "Can I give bakhoor to someone who already owns a mabkhara?",
          "هل أهدي البخور لمن يملك مبخرة بالفعل؟",
        ),
        a: t(
          "Yes, if they enjoy using it. Ask for the name of a blend they would like to replace or one they have been meaning to try. For an unfamiliar blend, a smaller pack lets the household decide how often they want to use it.",
          "نعم، إذا كانوا يستمتعون باستعمالها. اسأل عن خلطة أوشكت على النفاد عندهم أو عن نوع يودّون تجربته. وللخلطة الجديدة عليهم، تمنحهم العبوة الصغيرة فرصة لمعرفة كم مرة يحبّون استعمالها.",
        ),
      },
      {
        q: t(
          "Does a bakhoor gift set include everything in the picture?",
          "هل يشمل طقم البخور كل ما يظهر في الصورة؟",
        ),
        a: t(
          "Check the written list for the exact box you selected. For example, the BOD box from Emirates Pride lists an oud or dakhoon choice, a perfume and a picker. If a burner matters to your gift and you cannot find it in the list, ask the seller to confirm it before you choose the set.",
          "راجع القائمة المكتوبة للعلبة التي اخترتها. على سبيل المثال، يذكر وصف صندوق BOD من فخر الإمارات عطراً وخياراً من العود أو الدخون وملقطاً. إذا كانت المبخرة جزءاً أساسياً من هديتك ولم تجدها في القائمة، فاطلب من البائع تأكيد وجودها قبل اختيار الطقم.",
        ),
      },
      {
        q: t(
          "How do I compare a box marked in grams with one sold by tablet count?",
          "كيف أقارن علبة مكتوباً عليها الوزن بعلبة تذكر عدد أقراص البخور؟",
        ),
        a: t(
          "Use the pack details. Ten tablets marked 5 g each contain 50 g of incense in total. If a box lists only ten tablets, ask for the net weight before comparing it with a 50 g jar. The household’s preferred form still matters even when the weights match.",
          "ارجع إلى تفاصيل العبوة. عشرة أقراص وزن كلّ منها ٥ غرامات تضمّ ٥٠ غراماً من البخور. وإذا كُتب عدد الأقراص وحده، فاسأل عن الوزن الصافي قبل مقارنتها بعلبة من ٥٠ غراماً. وحتى مع تساوي الوزن، يبقى لشكل البخور الذي يرتاح أهل البيت لاستعماله أهميته.",
        ),
      },
    ],
    related: [
      "for-oud-lovers",
      "for-hosts",
      "for-family",
      "choosing-dehn-al-oud-as-a-gift",
    ],
    sources: [
      {
        label: t(
          "Al Haramain UAE bakhoor formats and pack quantities",
          "أشكال البخور وكميات العبوات لدى الحرمين في الإمارات",
        ),
        url: {
          en: "https://shop.alharamainperfumes.com/uae/incense/bukhoor.html",
          ar: "https://shop.alharamainperfumes.com/uae_ar/incense/bukhoor.html",
        },
      },
      {
        label: t(
          "Emirates Pride UAE contents of the BOD gift box",
          "محتويات صندوق BOD من فخر الإمارات",
        ),
        url: {
          en: "https://emiratespride.com/ae/product/bod-box",
          ar: "https://emiratespride.com/ae/ar/product/bod-box",
        },
      },
    ],
  },
  {
    slug: "choosing-dehn-al-oud-as-a-gift",
    group: "preferences",
    label: t("Dehn al oud as a gift", "دهن العود كهدية"),
    title: t(
      "How to choose dehn al oud as a gift",
      "كيف تختار دهن العود هديةً؟",
    ),
    summary: t(
      "Choose oud oil for someone who likes to dab on a personal scent. Compare a favourite bottle with a selection, check each volume and ask about trying the oil.",
      "اختر دهن العود لمن يحبّ التطيّب بلمسة من الدهن. قارن بين قارورة من عطره المفضّل ومجموعة روائح، وتحقّق من سعة كل قارورة وإمكان تجربة الدهن.",
    ),
    intro: t(
      "Ask which oud scent the person actually wears and how they put it on. If they dab a little oil from a bottle, the name of that oil is your best clue. If they reach for a spray, ask whether wearable dehn al oud appeals to them.",
      "اسأل عن عطر العود الذي يستعمله الشخص وكيف يتطيّب به. إذا كان يضع لمسة من الدهن من قارورة، فاسم ذلك الدهن أفضل ما تبدأ به. وإذا كان يفضّل البخاخ، فاسأله إن كان يودّ تجربة دهن العود للتطيّب.",
    ),
    choices: [
      {
        type: "dehn-al-oud",
        title: t(
          "One bottle of the oil they already wear",
          "قارورة من الدهن الذي يتطيّب به",
        ),
        body: t(
          "Get the maker’s name, the full oil name and the volume of their bottle in millilitres. Ask what they like about the way it is applied. If a familiar glass dipstick or roll-on matters to them, ask the seller which applicator comes with the particular bottle size you are considering.",
          "تعرّف إلى اسم الدار واسم الدهن كاملاً وسعة قارورة الشخص الذي تهديه بالملليلتر. اسأله كيف يفضّل وضع الدهن. فإذا اعتاد عوداً زجاجياً داخل الغطاء أو كرة دوّارة، فاسأل البائع أيّهما يأتي مع القارورة بالحجم الذي تريده.",
        ),
      },
      {
        type: "dehn-al-oud",
        title: t(
          "A selection for someone who enjoys comparing oils",
          "مجموعة لمن يستمتع بالمقارنة بين روائح الدهن",
        ),
        body: t(
          "Look for a separately named wearable oil and a volume beside each bottle. Ask which two scents the recipient would enjoy exploring together. In a mixed box, read the contents line by line so you can tell them exactly which bottles are oils and what else comes with the gift.",
          "ابحث عن اسم كل دهن مخصّص للتطيّب وعن سعة قارورته. اسأل الشخص أيّ رائحتين يستمتع بتجربتهما والمقارنة بينهما. وإذا اخترت صندوقاً يضمّ منتجات مختلفة، فاقرأ قائمة محتوياته بنداً بنداً لتعرف أيّ القوارير تحوي الدهن وماذا يرافقها.",
        ),
      },
    ],
    scenarios: [
      {
        title: t(
          "The writing has worn off their favourite bottle",
          "إذا مُحي الاسم عن قارورة الدهن المفضّل",
        ),
        body: t(
          "On a birthday visit, they mention that their oud oil is almost finished. Ask if they kept the outer box or the name in an old order. A photograph of the bottle alone may leave several possibilities. If the name is still unclear, offer to take them to try a short list and let them pick the scent they recognise.",
          "في زيارة عيد ميلاد، يذكر لك صاحب الدهن أن قارورته أوشكت على النفاد. اسأله إن كان احتفظ بالعلبة الخارجية أو باسم الدهن في طلب سابق. قد تشبه صور القوارير بعضها. وإذا بقي الاسم غير واضح، فادعه لتجربة خيارين أو ثلاثة واختيار الرائحة التي يتعرّف إليها بنفسه.",
        ),
      },
      {
        title: t(
          "Two people are choosing an Eid gift for an oud-oil collector",
          "شخصان يختاران هدية عيد لهاوٍ يجمع دهن العود",
        ),
        body: t(
          "One of you knows the oil the recipient uses most. The other remembers a second oil they wanted to try. Ask whether they would rather have a larger bottle of the favourite or a smaller bottle of each. For a selection, note the oil names and individual volumes on the card so they can find their favourite again.",
          "يعرف أحدكما اسم الدهن الأكثر استعمالاً عنده، ويتذكّر الآخر دهناً ثانياً تمنّى تجربته. اسألاه أيهما يفضّل، قارورة أكبر من دهنه المعتاد أم قارورتين أصغر لتجربة الرائحتين؟ وإذا اخترتما المجموعة، فاكتبا اسم كل دهن وسعته على البطاقة ليسهل عليه الرجوع إلى ما أعجبه.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "Is a small bottle of dehn al oud a sample?",
          "هل كل قارورة صغيرة من دهن العود عيّنة؟",
        ),
        a: t(
          "Check how the seller describes that exact size. Swiss Arabian UAE, for example, gives a volume of 6 ml for its Shaheen perfume oil. If you want the person to try a scent before choosing their gift, ask whether a tester or a sample of that same named oil is available and how much it contains.",
          "راجع وصف البائع للسعة نفسها. تذكر سويس أربيان في الإمارات، مثلاً، سعة ٦ مل لدهن العود شاهين. وإذا أردت أن يجرّب الشخص الرائحة قبل اختيار الهدية، فاسأل عن إمكان تجربة الدهن نفسه في المتجر أو الحصول على عيّنة تحمل اسمه، وعن سعتها.",
        ),
      },
      {
        q: t(
          "If a set includes two oils, how much of each scent am I giving?",
          "إذا ضمّ الطقم دهنين، فما كمية كل رائحة في الهدية؟",
        ),
        a: t(
          "Read the volume against each oil name. Two 3 ml bottles give the recipient 3 ml of each scent. A mixed set can also contain larger spray bottles or incense. Count only the volumes marked against the oils when comparing the set with a single bottle.",
          "اقرأ السعة بجوار اسم كل دهن. قارورتان بسعة ٣ مل لكل منهما تعنيان ٣ مل من كل رائحة. وقد يحتوي الطقم أيضاً على بخاخات أكبر أو بخور. عند مقارنته بقارورة دهن واحدة، احسب فقط السعات المكتوبة بجوار أسماء الأدهان.",
        ),
      },
      {
        q: t(
          "What should I ask someone who usually wears an oud spray?",
          "ماذا أسأل من يعتاد استعمال بخاخ برائحة العود؟",
        ),
        a: t(
          "Ask whether they enjoy applying a scent with a dab and which part of their spray they most enjoy. They might mention a woody smell or a rose note. Use their description to choose oils to smell together, then let them decide whether they would wear one regularly.",
          "اسأله هل يحبّ أن يضع عطراً بلمسة من الدهن، وما الذي يعجبه في بخّاخه المعتاد. ربما ذكر رائحة الخشب أو نفحة الورد. خذ كلماته معك لاختيار أدهان تشمّانها معاً، ثم دعه يقرّر إن كان يحبّ التطيّب بأحدها باستمرار.",
        ),
      },
    ],
    related: [
      "for-oud-lovers",
      "for-perfume-lovers",
      "without-knowing-their-size",
      "choosing-bakhoor-as-a-gift",
    ],
    sources: [
      {
        label: t(
          "Swiss Arabian UAE description and bottle size for Dehn El Oud Shaheen",
          "وصف دهن العود شاهين وسعة القارورة لدى سويس أربيان في الإمارات",
        ),
        url: {
          en: "https://uae.swissarabian.com/products/dehn-el-oud-shaheen",
          ar: "https://uae.swissarabian.com/ar/products/dehn-el-oud-shaheen",
        },
      },
      {
        label: t(
          "Emirates Pride UAE list of individual oud oils and bottle sizes in a mixed set",
          "قائمة فخر الإمارات بأسماء أدهان العود وسعاتها ضمن طقم متنوّع",
        ),
        url: {
          en: "https://emiratespride.com/ae/product/vip-box",
          ar: "https://emiratespride.com/ae/ar/product/vip-box",
        },
      },
    ],
  },
];
