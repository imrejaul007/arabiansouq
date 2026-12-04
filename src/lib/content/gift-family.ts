import type { GiftGuide } from "./gift-guide-types";

const t = (en: string, ar: string) => ({ en, ar });

export const familyGiftGuides: GiftGuide[] = [
  {
    slug: "for-sister",
    group: "family",
    label: t("Your sister", "الأخت"),
    title: t("Gifts for your sister", "أفكار هدايا للأخت"),
    intro: t(
      "Think of the piece your sister borrows from you, the scent she asked about, or the abaya she wears on repeat. Any of those clues can turn a birthday, graduation or Eid present into something she’ll recognise as her own style.",
      "هل سألتك أختك يوماً عن اسم عطرك أو استعارت منك عقداً أكثر من مرة؟ مثل هذه التفاصيل تدلّك على هدية تشبهها، سواء كانت لعيد ميلادها أو تخرّجها أو للعيد.",
    ),
    choices: [
      {
        type: "jewellery",
        title: t("A necklace for everyday wear", "عقد تلبسه كل يوم"),
        body: t(
          "Look at where her favourite chain sits and whether she wears it alone or in layers. Compare the listed length and pendant dimensions with that piece, especially if she likes fine jewellery that sits close to the collar.",
          "لاحظ أين يصل عقدها المفضل، وهل ترتديه بمفرده أو مع عقود أخرى. قارن طوله وحجم التعليقة بالقياسات المعروضة، خصوصاً إذا كانت تحب السلاسل الرفيعة القريبة من الرقبة.",
        ),
      },
      {
        type: "attar",
        title: t("An attar with a note she loves", "عطر زيتي فيه نفحة تحبّها"),
        body: t(
          "If she loved the rose in a perfume you wore, look for rose in the scent description. Check that she enjoys applying perfume oil. Someone who only wears sprays may prefer to smell an oil with you before choosing.",
          "إذا أعجبتها رائحة الورد في عطر جرّبته معك، ابحث عن الورد في وصف الرائحة. واسألها إن كانت تحب العطر الزيتي، فقد تفضّل تجربة الزيت معك أولاً إذا كانت معتادة على البخاخ.",
        ),
      },
      {
        type: "abaya",
        title: t("An abaya for an Eid visit", "عباية لزيارات العيد"),
        body: t(
          "Borrow the measurements of an abaya she likes. Length, sleeve shape and whether she wears the front open or closed tell you much more than a general dress size.",
          "استعن بقياسات عباية تحبها. طول العباية وشكل الأكمام وتفضيلها للموديل المفتوح أو المغلق تفاصيل أدق من مقاس الفستان وحده.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "What can I give my sister without knowing her size?",
          "شو أهدي أختي إذا ما أعرف مقاسها؟",
        ),
        a: t(
          "A perfume oil in a scent she has mentioned works without a fitting. For a keepsake, a pendant can also work if you can compare the chain length with one she already wears.",
          "إذا تعرف رائحة تحبّها، اختر لها عطراً زيتياً من نفس العائلة العطرية. وإذا كنت تريد هدية تبقى معها، فالعقد خيار جميل عندما تستطيع مقارنة طول سلسلته بعقد تلبسه.",
        ),
      },
      {
        q: t(
          "What makes a graduation gift feel personal?",
          "كيف أخلي هدية تخرّج أختي شخصية؟",
        ),
        a: t(
          "Choose something she can use after the ceremony, then write down one moment you remember from her studies. A chain she can wear to her first interview gives your note a particular occasion to look forward to.",
          "اختر قطعة تستخدمها بعد الحفل واكتب لها ذكرى من أيام دراستها. مثلاً، قدّم لها عقداً تلبسه في أول مقابلة عمل، وذكّرها بالمشروع الذي رأيت كم تعبت عليه.",
        ),
      },
    ],
    related: [
      "for-siblings",
      "for-cousin",
      "graduation",
      "without-knowing-their-size",
    ],
  },
  {
    slug: "for-brother",
    group: "family",
    label: t("Your brother", "الأخ"),
    title: t("Gifts for your brother", "أفكار هدايا للأخ"),
    intro: t(
      "If your brother likes oud, find out what he does with it. Oud oil suits someone who wears fragrance, while oud wood makes sense for someone who enjoys choosing what goes into his burner.",
      "إذا قال أخوك إنه يحب العود، اسأله كيف يستخدمه. دهن العود هدية لمن يحب التعطّر به، أما خشب العود فيناسب من يستمتع باختيار ما يضعه في المبخرة.",
    ),
    choices: [
      {
        type: "dehn-al-oud",
        title: t(
          "Oud oil for his fragrance collection",
          "دهن عود لمجموعة عطوره",
        ),
        body: t(
          "Ask what he likes about his current oil. If he talks about a woody opening or a softer finish, use those words to compare two descriptions. Bottle volume lets you compare options without relying on the size of the box.",
          "اسأله ما الذي يعجبه في الدهن الذي يستعمله. إذا وصف بداية خشبية أو رائحة هادئة بعد فترة، فابحث عن هذا الوصف عند المقارنة. وراجع حجم الدهن بالملليلتر، فقد تكون العبوة أصغر مما توحي به العلبة.",
        ),
      },
      {
        type: "oud",
        title: t(
          "Oud wood for a brother who already burns it",
          "خشب عود لأخ يحب التبخير",
        ),
        body: t(
          "Ask which wood he enjoyed last and how often he uses his burner. Compare the stated weight and the description of the particular wood. A familiar reference makes it easier to choose a different batch for him to explore.",
          "اسأله عن آخر خشب عود أعجبه وكم مرة يستخدم مبخرته. قارن الوزن بالجرام ووصف الخشب نفسه. معرفة الصنف الذي أحبه تساعدك على اختيار دفعة أخرى يجربها.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "My brother says he wants oud. Does he mean oil or chips?",
          "أخوي طلب عود، كيف أعرف إذا يقصد الدهن أو الخشب؟",
        ),
        a: t(
          "Ask whether he wants to wear it or use it in his mabkhara. Look for millilitres and a wearing description for oil, or grams and a wood description for chips. You can ask the question without revealing the gift.",
          "اسأله: «تحب العود للتعطّر أو للمبخرة؟» للدهن ابحث عن الحجم بالملليلتر ووصف الاستعمال، وللخشب عن الوزن بالجرام ووصف القطع. تقدر تسأله وأنت تتحدث عن العطر من غير ما تكشف الهدية.",
        ),
      },
      {
        q: t(
          "What if he already owns several oud oils?",
          "ماذا أهديه إذا عنده أكثر من دهن عود؟",
        ),
        a: t(
          "Ask him to name the bottle he would buy again. A repeat of a nearly finished favourite can be a better birthday present than a scent that duplicates an unopened bottle. Check the full product name with him or a family member.",
          "اسأله أي عبوة سيشتريها مرة ثانية. إذا قارب دهنه المفضّل على النفاد، قد يُسعده أكثر من إضافة عبوة شبيهة بأخرى لم يفتحها بعد. تأكّد من الاسم الكامل منه أو من أحد في البيت.",
        ),
      },
    ],
    related: ["for-siblings", "for-father", "birthday", "for-oud-lovers"],
  },
  {
    slug: "for-siblings",
    group: "family",
    label: t("Your siblings", "الإخوة والأخوات"),
    title: t(
      "Gift ideas for a sibling or several siblings",
      "أفكار هدايا للإخوة والأخوات",
    ),
    intro: t(
      "For one sibling, a shared memory gives you a place to start. For several brothers and sisters, decide whether each person will take something home. Matching the thought and the budget still leaves room for different tastes.",
      "إذا كانت الهدية لأخ واحد أو أخت واحدة، ابدأ بذكرى تجمعكما. وإذا كنت تهدي أكثر من أخ وأخت، فكّر هل تريد لكل واحد هدية يأخذها معه، ثم وزّع الميزانية بما يترك مجالاً لاختلاف أذواقهم.",
    ),
    choices: [
      {
        type: "attar",
        title: t(
          "The same format, a scent for each person",
          "نوع هدية واحد ورائحة لكل شخص",
        ),
        body: t(
          "For siblings who wear perfume oils, choose each scent separately. One may have asked about a woody oil and another about a floral blend. Write their names and the reason for your choice on individual cards.",
          "للإخوة الذين يحبّون العطور الزيتية، اختر لكل واحد رائحة بمفردها. قد يسأل أحدهم عن عطر خشبي وتفضّل الأخرى عطراً زهرياً. اكتب اسم كل واحد على بطاقة واذكر ما جعلك تختار له هذه الرائحة.",
        ),
      },
      {
        type: "gift-set",
        title: t(
          "A set siblings can actually divide",
          "طقم يمكن تقسيمه بين الإخوة",
        ),
        body: t(
          "Count the individual pieces and see whether each can be used on its own. Three fragrance bottles can go to three people. A bottle, its cap and a presentation tray do not give everyone a separate gift.",
          "راجع عدد القطع التي يمكن استخدام كل واحدة منها بمفردها. ثلاث زجاجات عطر تصلح لثلاثة أشخاص، أما زجاجة واحدة مع غطائها وصينية تقديم فلا تمنح كل شخص هدية مستقلة.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "How do I split one Eid gift budget between siblings?",
          "كيف أقسّم ميزانية هدايا العيد على إخوتي؟",
        ),
        a: t(
          "Allow for any delivery cost first and divide the remaining amount by the number of recipients. With AED 300 left for three adults, for example, you can compare options around AED 100 each. The personal note can be different every time.",
          "احسب أي رسوم توصيل أولاً، ثم اقسم الباقي على عدد الإخوة. مثلاً إذا بقي ٣٠٠ درهم لثلاثة أشخاص بالغين، ابحث لكل واحد في حدود ١٠٠ درهم. واجعل لكل منهم رسالة تخصّه.",
        ),
      },
      {
        q: t(
          "Should I give siblings who live apart one shared present?",
          "هل تصلح هدية واحدة لإخوتي إذا كان كل واحد يسكن في بيت؟",
        ),
        a: t(
          "Separate pieces are easier when each person goes home after the visit. A shared gift works if it has a clear home and purpose, such as bakhoor everyone enjoys during regular gatherings at a parent’s house.",
          "القطع المنفصلة أسهل إذا كان كل واحد سيعود إلى بيته بعد الزيارة. وتنجح الهدية المشتركة إذا كان لها مكان واستخدام واضحان، مثل بخور يستمتعون به عند اجتماعهم المعتاد في بيت الوالدين.",
        ),
      },
    ],
    related: ["for-sister", "for-brother", "under-250-aed", "eid"],
  },
  {
    slug: "for-family",
    group: "family",
    label: t("The whole family", "العائلة"),
    title: t("Gifts for the whole family", "أفكار هدايا للعائلة كلها"),
    intro: t(
      "A family gift works when everyone knows where it belongs. For a household you visit often, choose something they enjoy together. For relatives gathering from several homes, look for individual items people can take away.",
      "هدية العائلة تكون أجمل عندما يعرف الجميع كيف سيستخدمونها. لأهل بيت تزورهم كثيراً، اختر شيئاً يستمتعون به معاً. ولأقارب يجتمعون من بيوت مختلفة، فكّر في قطع يستطيع كل منهم أخذها معه.",
    ),
    choices: [
      {
        type: "bakhoor",
        title: t(
          "Bakhoor for a home that welcomes it",
          "بخور لبيت يحب أهله التبخير",
        ),
        body: t(
          "If you remember the hosts passing a mabkhara after coffee, ask which bakhoor that was. A familiar scent gives everyone something to enjoy at the next gathering, at a time the hosts choose.",
          "إذا تذكرت أنهم مرّروا المبخرة بعد القهوة، اسأل عن اسم البخور الذي استخدموه. اختر رائحة مألوفة لهم ليستمتعوا بها في جمعة قادمة وفي الوقت الذي يناسب أهل البيت.",
        ),
      },
      {
        type: "gift-set",
        title: t(
          "A selection with something for each household",
          "مجموعة فيها هدية لكل بيت",
        ),
        body: t(
          "Read the contents item by item. If two households are sharing, choose pieces that make sense separately and check quantities. This avoids giving one family an oil and the other only the accessory intended for it.",
          "اقرأ قائمة المحتويات قطعةً قطعة. إذا ستتقاسم عائلتان الهدية، اختر قطعاً تكفيهما وكل منها تستعمل بمفردها. هكذا لا يأخذ أحد البيتين العطر ولا يبقى للثاني إلا الإكسسوار المرفق به.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "What should I bring to a family iftar in Abu Dhabi?",
          "شو آخذ معي لعزيمة فطور عائلية في أبوظبي؟",
        ),
        a: t(
          "If you know the household uses bakhoor, bring a scent they can keep for another gathering. Hand it to the host with your thanks so they can put it aside while serving. For a first visit, ask the relative who invited you what the household enjoys.",
          "إذا تعرف أن أهل البيت يحبون البخور، خذ لهم رائحة يستعملونها في جمعة ثانية. سلّمها لصاحب الدعوة مع كلمة شكر ليضعها جانباً وهو مشغول بالسفرة. وإذا كانت الزيارة الأولى، اسأل قريبك الذي دعاك عمّا يحبّونه.",
        ),
      },
      {
        q: t(
          "What if some family members prefer a home without fragrance?",
          "ما الهدية المناسبة إذا كان بعض أهل البيت ما يحبّون تعطير المكان؟",
        ),
        a: t(
          "Choose a personal item for each adult you are buying for, or ask the hosts what shared item they would use. Leave room fragrance off the list when a shared space is meant to stay scent-free.",
          "اختر هدية شخصية لكل بالغ تريد إهداءه، أو اسأل أهل البيت عن شيء يحتاجونه ويستفيدون منه معاً. وإذا كانوا يفضّلون غرفة الجلوس بلا عطر، احترم رغبتهم عند اختيار الهدية.",
        ),
      },
    ],
    related: ["for-parents", "for-in-laws", "for-hosts", "eid"],
  },
  {
    slug: "for-mother",
    group: "family",
    label: t("Your mother", "الأم"),
    title: t("Gift ideas for your mother", "أفكار هدايا للأم"),
    intro: t(
      "For Mother’s Day, Eid or a quiet thank-you, think about something your mother enjoys for herself. A jalabiya in the cut she reaches for or a piece of jewellery she can wear with an outfit she loves gives you a specific place to start.",
      "لعيد الأم أو العيد أو حتى لشكرها في يوم عادي، فكّر في شيء تستمتع به والدتك لنفسها. قد تكون جلابية بقصّة تحبّها أو قطعة مجوهرات تناسب طقماً تلبسه كثيراً.",
    ),
    choices: [
      {
        type: "jalabiya",
        title: t("A jalabiya in her favourite cut", "جلابية بقصّتها المفضّلة"),
        body: t(
          "Ask which of her jalabiyas feels comfortable when she sits down with the family. Measure that garment’s length and width against the listed measurements, and look at the cuffs if she likes sleeves she can move easily.",
          "اسألها أي جلابية ترتاح فيها وهي جالسة مع العائلة. قارن طولها وعرضها بالقياسات المذكورة، وانظر إلى فتحة الكم خصوصاً إذا كانت تحب الأكمام التي تسهّل عليها الحركة.",
        ),
      },
      {
        type: "jewellery",
        title: t(
          "A piece to go with something she owns",
          "قطعة تكمّل حليّها المفضّلة",
        ),
        body: t(
          "Take a cue from a necklace or bracelet she wears often. A similar finish can tie two pieces together. Check the material description separately, as a gold-coloured surface tells you little about the metal beneath it.",
          "استوحِ اختيارك من عقد أو سوار تلبسه كثيراً. يمكن للون أو التشطيب المتقارب أن يجمع بين القطعتين. وراجع وصف الخامة، فاللون الذهبي وحده لا يبيّن المعدن المصنوعة منه القطعة.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "How can the children give Mum one gift together?",
          "كيف نشترك نحن الأبناء في هدية واحدة لأمنا؟",
        ),
        a: t(
          "Ask one person to confirm her preferred item and another to check the size or material. Put the contributions towards that single choice. Add one line from each child to the card so she can recognise everyone’s voice.",
          "ليتأكد أحدكم من القطعة التي تتمناها، وليتحقق آخر من المقاس أو الخامة. اجمعوا مساهماتكم لشراء هذه القطعة، واكتبوا في البطاقة سطراً من كل واحد بأسلوبه الذي تعرفه.",
        ),
      },
      {
        q: t(
          "What if my mother says she already has everything?",
          "ماذا أهدي أمي إذا قالت إن عندها كل شيء؟",
        ),
        a: t(
          "Ask if there is something she saves for special occasions because it is running low. Replacing a favourite perfume oil and setting aside an evening to give it to her can feel more personal than adding another object to the house.",
          "اسألها إن كان هناك عطر تحبّه وتوفّره للمناسبات لأن ما بقي منه قليل. تجديد دهنها المفضّل وتخصيص أمسية تجلس معها فيها قد يفرحانها أكثر من قطعة جديدة تضاف إلى أغراض البيت.",
        ),
      },
    ],
    related: ["for-parents", "for-grandparents", "thank-you"],
  },
  {
    slug: "for-father",
    group: "family",
    label: t("Your father", "الأب"),
    title: t("Gift ideas for your father", "أفكار هدايا للأب"),
    intro: t(
      "Think of what your father takes time over, whether that is comparing woods for the majlis or choosing a misbaha that feels right in his hand. The way he uses the item helps you decide which details deserve your budget.",
      "لاحظ ما يستمتع والدك باختياره على مهل، سواء كان خشب عود للمجلس أو مسبحة يرتاح لها في يده. طريقة استخدامه للقطعة تدلّك على التفاصيل التي تستحق أن تنفق عليها.",
    ),
    choices: [
      {
        type: "oud",
        title: t(
          "Wood for the mabkhara he uses",
          "خشب عود للمبخرة التي يستخدمها",
        ),
        body: t(
          "If he keeps the name of a favourite wood or lot, take a photo of the label with his permission. Use its weight and description as the starting point for a refill or a different wood he has been curious to try.",
          "إذا احتفظ باسم خشب أعجبه أو ببطاقة دفعة معيّنة، استأذنه في تصويرها. انطلق من الوصف والوزن لاختيار كمية أخرى منه أو صنف قال إنه يرغب في تجربته.",
        ),
      },
      {
        type: "tasbih",
        title: t(
          "A misbaha that feels familiar",
          "مسبحة بالمواصفات التي يرتاح لها",
        ),
        body: t(
          "For someone who uses prayer beads, bead count, bead size and overall length affect the feel in the hand. Look at the one he carries and check which of those details the product description actually gives.",
          "لمن يستخدم المسبحة، يفرق عدد الحبات وحجمها وطولها في ملمسها باليد. ألقِ نظرة على مسبحة يحملها والدك عادة وقارنها بما يورده وصف القطعة عن هذه التفاصيل.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "What can I give my father for Eid if he prefers to choose his own oud?",
          "شو أهدي الوالد للعيد إذا يحب يختار العود بنفسه؟",
        ),
        a: t(
          "Ask him to shortlist two woods and let the gift be the one he chooses when you sit down together. If you want to keep a surprise, add a handwritten note recalling an Eid you spent in his majlis.",
          "اطلب منه تسمية صنفين يفكّر فيهما واجلس معه ليختار أحدهما وتكون الهدية منك. وإذا أحببت عنصر المفاجأة، اكتب له ذكرى عيد قضيته معه في مجلسه.",
        ),
      },
      {
        q: t(
          "Is a large box necessary for a Father’s Day gift?",
          "هل أحتاج إلى طقم كبير لعيد الأب؟",
        ),
        a: t(
          "One item he will use is enough. Compare the grams of wood or the dimensions of the misbaha you have in mind, then decide whether any extra item in a set serves a purpose for him.",
          "تكفي قطعة واحدة يستخدمها فعلاً. قارن وزن خشب العود أو أبعاد المسبحة التي اخترتها، ثم اسأل نفسك إن كان سيستعمل بقية القطع التي يأتي بها الطقم.",
        ),
      },
    ],
    related: ["for-parents", "for-brother", "birthday"],
  },
  {
    slug: "for-parents",
    group: "family",
    label: t("Your parents", "الوالدان"),
    title: t("One gift for both parents", "أفكار لهدية مشتركة للوالدين"),
    intro: t(
      "Choose one gift for your parents when you can picture both of them using it. If their tastes differ, two small personal items given together can mark an anniversary or Eid just as well.",
      "اختر هدية واحدة لوالديك إذا كنت تتخيّلهما يستمتعان بها معاً. وإذا اختلف ذوقاهما، فهديتان صغيرتان تُقدّمان معاً تصلحان للعيد أو لذكرى زواجهما.",
    ),
    choices: [
      {
        type: "bakhoor",
        title: t("A scent for their evenings together", "بخور لسهراتهما معاً"),
        body: t(
          "This works if both parents enjoy the scent when the mabkhara comes out. Ask which bakhoor they use after guests leave, when they choose for themselves. Their answer gives you a more personal reference than the one they reserve for entertaining.",
          "يناسب البخور الهدية المشتركة إذا كان الاثنان يستمتعان به. اسألهما أي بخور يستخدمان بعد أن يغادر الضيوف، حين يختاران ما يعجبهما هما. قد تختلف الإجابة عمّا يحتفظان به للضيافة.",
        ),
      },
      {
        type: "attar",
        title: t(
          "Two perfume oils for different tastes",
          "عطران زيتيان لذوقين مختلفين",
        ),
        body: t(
          "If each wears oil, choose a scent for each parent and label each gift. Equal bottle sizes can make a pair look considered even when one enjoys floral notes and the other likes wood.",
          "إذا كان كلاهما يستعمل الدهن، اختر لكل واحد رائحته واكتب اسمه على الهدية. ويمكنك اختيار حجمين متساويين ليبدو العطران هدية مشتركة، ولو أحبّ أحدهما الورد والآخر الروائح الخشبية.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "What is a joint anniversary gift if only one parent likes perfume?",
          "ما الهدية المناسبة لذكرى زواج والديّ إذا كان أحدهما فقط يحب العطور؟",
        ),
        a: t(
          "Give the fragrance to the parent who will wear it and choose a separate item the other has mentioned. Tie the gifts together with a note about a memory involving both of them, and present them at the same sitting.",
          "قدّم العطر لمن سيستعمله، واختر للآخر شيئاً سبق أن أبدى إعجابه به. اجمع الهديتين بكلمة عن ذكرى تخصّهما معاً وقدّمهما في الجلسة نفسها.",
        ),
      },
      {
        q: t(
          "How can siblings agree on a gift for their parents?",
          "كيف نتفق نحن الإخوة على هدية للوالدين؟",
        ),
        a: t(
          "Ask each sibling for one thing they have seen a parent use recently. Shortlist the ideas both parents would enjoy, confirm the total everyone is comfortable contributing and let one person check the final selection.",
          "ليذكر كل واحد شيئاً رأى أحد الوالدين يستخدمه مؤخراً. اختصروا القائمة إلى ما يستمتع به الاثنان، واتفقوا على المبلغ الذي يناسب الجميع، ثم ليتولَّ أحدكم مراجعة الاختيار الأخير.",
        ),
      },
    ],
    related: ["for-mother", "for-father", "anniversary"],
  },
  {
    slug: "for-grandparents",
    group: "family",
    label: t("Your grandparents", "الجدّ والجدّة"),
    title: t("Gifts for grandparents", "أفكار هدايا للجدّ والجدّة"),
    intro: t(
      "Let a memory from a visit guide your choice. The scent your grandparents used at an Eid gathering or the beads a grandparent enjoys handling are specific clues you can follow up on before buying.",
      "ابدأ بذكرى من زياراتك لهما. ربما تتذكر رائحة بخور استخدماها في العيد، أو مسبحة يحبّ جدّك أو جدّتك تقليب حبّاتها في اليد. اسألهما عن ذلك التفصيل قبل اختيار الهدية.",
    ),
    choices: [
      {
        type: "bakhoor",
        title: t(
          "The bakhoor you remember from their home",
          "البخور الذي تتذكّره من بيتهما",
        ),
        body: t(
          "If the scent is part of a happy memory, ask the family for the exact name or a photo of the container. Tell your grandparents which gathering you remember when you give it to them. They may have their own story about it.",
          "إذا ارتبطت الرائحة بذكرى تحبّها، اسأل الأهل عن الاسم بالضبط أو عن صورة للعبوة. وعندما تقدّم الهدية، حدّثهما عن الجمعة التي تتذكّرها. ربما سمعت منهما حكاية لم تعرفها من قبل.",
        ),
      },
      {
        type: "tasbih",
        title: t("Prayer beads chosen by touch", "مسبحة تناسب اليد"),
        body: t(
          "If a grandparent has asked for a misbaha, ask to hold the one they enjoy using. Note the bead size and texture they prefer. A gift you pick together lets them judge the feel for themselves.",
          "إذا طلب أحدهما مسبحة، استأذنه في إمساك المسبحة التي تعجبه. انتبه لحجم الحبّات وملمسها الذي يفضّله. وقد يكون اختياركما لها معاً أجمل، فيجرّبها بيده قبل أن تحسم الهدية.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "What can grandchildren add to a simple Eid gift?",
          "ماذا يضيف الأحفاد إلى هدية عيد بسيطة؟",
        ),
        a: t(
          "Have each grandchild write or draw one memory from the grandparents’ home. Add names and dates. Even a familiar refill of bakhoor becomes a record of several family visits when it comes with those notes.",
          "ليكتب كل حفيد أو يرسم ذكرى من بيت الجد والجدة، ويضيف اسمه والتاريخ. حتى عبوة البخور المعتادة تحمل معها بهذه الطريقة ذكريات من زيارات العائلة.",
        ),
      },
      {
        q: t(
          "Should I choose one gift for both grandparents or one each?",
          "هل أشتري لجدّي وجدّتي هدية واحدة أو هدية لكل منهما؟",
        ),
        a: t(
          "One is enough when they both enjoy using it, such as a scent they choose together for the sitting room. If the idea is something only one has asked for, give it in that person’s name and ask the other what they would enjoy.",
          "تكفي هدية واحدة عندما تكون شيئاً يحبّان استخدامه معاً، مثل رائحة يختارانها للمجلس. أما إذا طلب أحدهما شيئاً لنفسه، فقدّمه له بالاسم واسأل الآخر عمّا يفرحه.",
        ),
      },
    ],
    related: ["for-parents", "for-family", "eid"],
  },
  {
    slug: "for-daughter",
    group: "family",
    label: t("Your daughter", "الابنة"),
    title: t("Gifts for your grown-up daughter", "أفكار هدايا لابنتك الشابّة"),
    intro: t(
      "For your daughter’s graduation, first job or birthday, pick something that fits how she sees this next chapter. An everyday necklace can carry a memory of the day, while an abaya she chooses with you can be part of the celebration itself.",
      "لتخرّج ابنتك أو وظيفتها الأولى أو عيد ميلادها، اختر شيئاً يناسب ما تتطلّع إليه هي. قد يذكّرها عقد ترتديه كل يوم بهذه المناسبة، وقد يصبح اختيار عباية معها جزءاً من الاحتفال نفسه.",
    ),
    choices: [
      {
        type: "jewellery",
        title: t(
          "Jewellery to wear after graduation",
          "قطعة تلبسها بعد التخرّج",
        ),
        body: t(
          "Ask which piece she could imagine wearing the week after the ceremony. If she picks a necklace, compare the length with the neckline she wears most. A piece that goes with her usual clothes has a life beyond the graduation photos.",
          "اسألها عن قطعة تتخيّل نفسها ترتديها في الأسبوع التالي للحفل. إذا اختارت عقداً، قارن طوله بياقة الملابس التي تلبسها عادة. القطعة التي تناسب ملابسها اليومية تبقى معها بعد صور التخرّج.",
        ),
      },
      {
        type: "abaya",
        title: t(
          "An abaya for her first working wardrobe",
          "عباية لأيام عملها الأولى",
        ),
        body: t(
          "If she wears abayas at work, find out how she commutes and what she wears underneath. Check length and sleeve width against one she already finds comfortable on a full day out.",
          "إذا كانت ترتدي العباية في العمل، اسألها كيف تتنقّل وما الذي تحب لبسه تحتها. قارن طولها وعرض كُمّها بعباية ارتاحَت فيها من قبل وهي تقضي يوماً كاملاً خارج البيت.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "How do I give my daughter jewellery if our styles differ?",
          "كيف أختار مجوهرات لابنتي إذا اختلف ذوقي عن ذوقها؟",
        ),
        a: t(
          "Let her show you two pieces she would actually wear. You can keep your final choice and the message a surprise. Check the finish, dimensions and material of the exact option she pointed to.",
          "اطلب منها أن تريك قطعتين من النوع الذي تلبسه فعلاً، واترك الاختيار النهائي وكلمة الإهداء مفاجأة. راجع اللون والأبعاد والخامة للقطعة التي أشارت إليها بالتحديد.",
        ),
      },
      {
        q: t(
          "Can the gift still be a surprise if she needs to choose her own size?",
          "كيف أفاجئ ابنتي بهدية وهي تحتاج إلى اختيار مقاسها؟",
        ),
        a: t(
          "Give her a handwritten invitation to choose the abaya together. Agree on the occasion and budget first. She can choose the fit, and you can keep the time you spend together as part of the present.",
          "قدّم لها بطاقة تدعوها فيها لاختيار العباية معك. اتفقا أولاً على المناسبة والميزانية ودع لها اختيار المقاس. يبقى الوقت الذي تقضيانه معاً جزءاً من الهدية.",
        ),
      },
    ],
    related: ["for-sister", "for-mother", "graduation"],
  },
  {
    slug: "for-son",
    group: "family",
    label: t("Your son", "الابن"),
    title: t("Gifts for your grown-up son", "أفكار هدايا لابنك الشاب"),
    intro: t(
      "For a son finishing university, starting work or moving into his own place, look for a gift with a place in his new routine. An oil he enjoys wearing and a fragrance for his new home serve quite different purposes.",
      "إذا أنهى ابنك الجامعة أو بدأ العمل أو انتقل إلى بيته، اختر هدية تجد مكاناً في يومه الجديد. قد يستمتع بعطر زيتي يستعمله بنفسه أو ببخور يختاره لبيته، ولكل منهما استخدام مختلف.",
    ),
    choices: [
      {
        type: "attar",
        title: t(
          "A first perfume oil he can choose",
          "أول عطر زيتي يختاره بنفسه",
        ),
        body: t(
          "For someone used to sprays, start with the notes he recognises in a current favourite. Compare the oil’s listed volume and how it is applied. If he is curious about a new format, choosing the scent with him can be part of the gift.",
          "إذا كان معتاداً على البخاخ، ابدأ بالنفحات التي يعرفها من عطره المفضّل. قارن حجم العطر الزيتي وطريقة استخدامه. وإذا رغب في تجربة هذا النوع لأول مرة، يمكنك أن تجعل اختيار الرائحة معه جزءاً من الهدية.",
        ),
      },
      {
        type: "bakhoor",
        title: t("Bakhoor for a place of his own", "بخور لبيته الجديد"),
        body: t(
          "Ask whether he already has a suitable burner and enjoys using it in the new place. A scent he remembers from home can make his first family visit there feel familiar.",
          "اسأله إن كانت لديه مبخرة مناسبة ويستمتع باستخدامها في المكان الجديد. يمكن لرائحة يتذكرها من بيت العائلة أن تضفي ألفة على أول جلسة تجمعكم في بيته.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "Which fragrance gift makes sense for a first job?",
          "أي هدية عطرية تناسب ابني بمناسبة وظيفته الأولى؟",
        ),
        a: t(
          "Ask what he likes to wear on an ordinary day and whether he wants a scent for work or for the celebration afterwards. A familiar fragrance for his free time also works if he prefers to keep workdays fragrance-free.",
          "اسأله عمّا يحب استعماله في يوم عادي، وهل يريد عطراً للعمل أو للخروج بعده. إذا كان يفضّل الذهاب إلى العمل بلا عطر، يمكن إهداؤه رائحة مألوفة يستمتع بها خارج الدوام.",
        ),
      },
      {
        q: t(
          "What can I send my son if he shares a flat?",
          "ماذا أهدي ابني إذا كان يتشارك السكن مع غيره؟",
        ),
        a: t(
          "Choose something he uses personally, such as an attar whose scent he likes. A shared-space fragrance works when the other people in the flat are happy with it and he can use it there.",
          "اختر شيئاً يستخدمه لنفسه مثل عطر زيتي برائحة يحبّها. أما البخور للغرفة المشتركة فيناسب السكن إذا كان من يسكنون معه يحبونه أيضاً ويمكنه استخدامه هناك.",
        ),
      },
    ],
    related: ["for-brother", "for-parents", "graduation"],
  },
  {
    slug: "for-wife",
    group: "family",
    label: t("Your wife", "الزوجة"),
    title: t("Gift ideas for your wife", "أفكار هدايا للزوجة"),
    intro: t(
      "An anniversary gift for your wife can start with a detail only you would remember. Think of a necklace she paused over or the kind of abaya she prefers for evenings together, then check the details that make a piece hers.",
      "قد تبدأ هدية ذكرى الزواج بتفصيل صغير تذكّرته عن زوجتك. ربما توقفت عند عقد أعجبها أو حدّثتك عن عباية تحب ارتداءها في أمسياتكما. انطلق من ذلك التفصيل عند الاختيار.",
    ),
    choices: [
      {
        type: "jewellery",
        title: t(
          "A keepsake linked to a shared occasion",
          "قطعة تذكّرها بمناسبة تجمعكما",
        ),
        body: t(
          "Use a photograph from a dinner or celebration together to see which lengths and shapes she chose. If she wears one pendant often, a piece that sits at a different length may let her wear the two together.",
          "ارجع إلى صورة من عشاء أو مناسبة جمعتكما لتلاحظ الأشكال والأطوال التي اختارتها. إذا كانت تلبس تعليقة معيّنة كثيراً، فقد يُناسبها عقد بطول مختلف تستطيع أن ترتديه معها.",
        ),
      },
      {
        type: "abaya",
        title: t(
          "An abaya for a date you have planned",
          "عباية لموعد خطّطتما له",
        ),
        body: t(
          "Start with an evening she is looking forward to and the colour she likes wearing then. Compare the shoulder, sleeve and length measurements with a similar abaya she owns. Give her time to try the fit before the occasion.",
          "فكّر في أمسية تتطلّع إليها وفي اللون الذي تحب ارتداءه لمثلها. قارن قياس الكتف والكم والطول بعباية مشابهة لديها، وقدّم الهدية قبل المناسبة ليكون عندها وقت لتجربتها.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "What can I get my wife for our anniversary on a modest budget?",
          "شو أهدي زوجتي في ذكرى زواجنا بميزانية بسيطة؟",
        ),
        a: t(
          "Set a limit for the piece and choose a single detail you know she likes. Write what you remember about the day you first noticed it. One small piece with that story makes a complete anniversary gift.",
          "حدّد ميزانية للقطعة، واختر تفصيلاً تعرف أنها تحبّه. اكتب لها ما تتذكره عن أول مرة انتبهت فيها له. قطعة بسيطة مع حكايتكما تصلح هدية كاملة لهذه المناسبة.",
        ),
      },
      {
        q: t(
          "How can I buy jewellery without asking her ring size?",
          "كيف أشتري لها مجوهرات إذا ما أعرف مقاس الخاتم؟",
        ),
        a: t(
          "Consider a necklace and check its length against one she loves. For a bracelet, wrist size and closure still matter. If she has specifically asked for a ring, let her choose the fit and keep the occasion a surprise.",
          "فكّر في عقد وقارن طول سلسلته بعقد تحبّه. أما السوار فيلزم الانتباه لمحيط المعصم والقفل. وإذا كانت تتمنى خاتماً بالتحديد، دعها تختار المقاس واحتفظ بموعد تقديمه مفاجأة.",
        ),
      },
    ],
    related: ["for-husband", "for-in-laws", "anniversary"],
  },
  {
    slug: "for-husband",
    group: "family",
    label: t("Your husband", "الزوج"),
    title: t("Gift ideas for your husband", "أفكار هدايا للزوج"),
    intro: t(
      "A gift for your husband can follow the fragrance you associate with him or the one he puts away for special evenings. Check which bottle or wood he uses when he gets to choose, then decide whether to replenish it or explore something new together.",
      "للهدية الشخصية، تذكّري الرائحة التي تعرفين زوجك بها أو التي يحتفظ بها للأمسيات الخاصة. لاحظي أي دهن أو خشب عود يختار حين يكون الاختيار له، ثم قرّري إن كنت ستجدّدين ما يحبّه أو تجرّبان شيئاً جديداً معاً.",
    ),
    choices: [
      {
        type: "dehn-al-oud",
        title: t(
          "The oud oil he saves for an occasion",
          "دهن العود الذي يدّخره للمناسبات",
        ),
        body: t(
          "Take down the full name from the bottle. Check its volume and whether the new option describes the same oil. The same origin name can appear on different products, so give the individual description a close read.",
          "دوّني الاسم كاملاً كما يظهر على العبوة. تحقّقي من حجمها وأن الخيار الجديد يصف الدهن نفسه. قد تتشابه أسماء المنشأ بين منتجين مختلفين، ولهذا يستحق وصف كل دهن قراءة مستقلة.",
        ),
      },
      {
        type: "oud",
        title: t(
          "A wood to enjoy on an evening together",
          "خشب عود لأمسية تجمعكما",
        ),
        body: t(
          "If choosing wood for the mabkhara is something he enjoys, ask which scent he would pick for a quiet evening. Buy to the stated weight and put aside an evening for the two of you to enjoy it.",
          "إن كان يستمتع باختيار العود للمبخرة، اسأليه أي رائحة يفضّل لأمسية هادئة. اختاري بالوزن المذكور وخصّصي أمسية تستمتعان فيها بالهدية معاً.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "Should I replace his favourite or buy him a new fragrance?",
          "هل أشتري لزوجي عطره المعتاد أو أجرب رائحة جديدة؟",
        ),
        a: t(
          "If he is using the last drops and mentions buying more, replace it. If he describes something missing from his collection, such as a woodier oil, explore that scent together. His reason for wanting the next bottle is the deciding detail.",
          "إذا أوشك عطره على النفاد وذكر أنه سيشتريه مجدداً، اختاري العطر نفسه. وإذا تحدّث عن رائحة تنقص مجموعته، مثل دهن بنفحات خشبية أوضح، استكشفاها معاً. رغبته في العبوة التالية هي أفضل دليل لك.",
        ),
      },
      {
        q: t(
          "How do I turn an everyday gift into an anniversary present?",
          "كيف أجعل هدية يستعملها يومياً مميزة لذكرى زواجنا؟",
        ),
        a: t(
          "Tie the item to a particular memory. For a scent you remember from your wedding or a trip, write the place and one detail only you two would recall. Give the note with the fragrance at your anniversary meal.",
          "اربطي الهدية بذكرى معيّنة. إذا ذكّرك العطر بزفافكما أو بسفرة معاً، اكتبي اسم المكان وتفصيلاً صغيراً تتذكّرانه أنتما الاثنان. قدّمي الكلمة مع العطر أثناء عشاء ذكرى الزواج.",
        ),
      },
    ],
    related: ["for-wife", "for-father", "anniversary"],
  },
  {
    slug: "for-in-laws",
    group: "family",
    label: t("Your in-laws", "أهل الزوج أو الزوجة"),
    title: t("Gift ideas for your in-laws", "أفكار هدايا لأهل الزوج أو الزوجة"),
    intro: t(
      "For a first visit to your in-laws, ask your partner what their family actually uses when everyone gathers. A later visit, a birthday or a thank-you can be the right time for something more personal for a mother-in-law or father-in-law.",
      "قبل أول زيارة لأهل الزوج أو الزوجة، اسأل شريك حياتك عمّا يستعمله أهله في جمعتهم. أما هدية الشكر أو عيد الميلاد فيمكن أن تكون أكثر خصوصية لأحد الوالدين بحسب ما عرفته عن ذوقه.",
    ),
    choices: [
      {
        type: "bakhoor",
        title: t(
          "A fragrance for the hosts of a family visit",
          "بخور لأهل البيت عند الزيارة",
        ),
        body: t(
          "If your partner knows their family’s favourite bakhoor, use its name as your starting point. Give it in the name of everyone visiting. The hosts can save it for a quiet evening once the visit is over.",
          "إذا عرف شريك حياتك البخور الذي يفضّله أهله، فابدأ من اسمه. قدّم الهدية باسم من حضروا معك. ويمكن لأهل البيت أن يحتفظوا بها لليلة هادئة بعد الزيارة.",
        ),
      },
      {
        type: "attar",
        title: t(
          "A personal thank-you for one parent",
          "عطر زيتي لشكر أحد الوالدين",
        ),
        body: t(
          "When a parent has helped you move or hosted you for a stay, an oil they already wear can acknowledge that person directly. Ask your partner to confirm the scent and whether the parent prefers an oil or a spray.",
          "إذا ساعدك أحد والدي شريك حياتك في الانتقال أو استضافك عدة أيام، يمكن لعطر يستخدمه أن يكون شكراً موجّهاً إليه بالاسم. استعن بشريكك لتأكيد الرائحة ومعرفة إن كان يفضّل الدهن أو البخاخ.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "What can I bring to a first Eid visit with my in-laws?",
          "شو آخذ معي في أول زيارة عيد لأهل زوجي أو زوجتي؟",
        ),
        a: t(
          "Ask whether everyone usually brings one gift for the household or small gifts for individuals. Follow the family’s practice and agree a budget with your partner. One familiar household favourite is a good choice when the visit is for everyone.",
          "اسأل هل اعتاد أفراد العائلة تقديم هدية للبيت أو هدايا صغيرة لكل شخص. خذ بعادتهم واتفق مع شريك حياتك على الميزانية. إذا كانت الزيارة للعائلة كلها، فيناسبها شيء تعرف أنهم يحبّونه في البيت.",
        ),
      },
      {
        q: t(
          "Should I get my mother-in-law an abaya if I do not know her size?",
          "هل أهدي حماتي عباية وأنا لا أعرف مقاسها؟",
        ),
        a: t(
          "Ask for the measurements of an abaya she wears comfortably or make the choice together. If she would prefer to keep her measurements private, a fragrance she has mentioned gives you another personal option.",
          "اسأل عن قياسات عباية ترتاح فيها أو اختر الهدية معها. وإذا فضّلت أن تحتفظ بقياساتها لنفسها، فعطر سبق أن أعجبت به يبقى خياراً شخصياً مناسباً.",
        ),
      },
    ],
    related: ["for-family", "for-parents", "for-hosts"],
  },
  {
    slug: "for-aunt",
    group: "family",
    label: t("Your aunt", "الخالة أو العمّة"),
    title: t("Gift ideas for your aunt", "أفكار هدايا للخالة أو العمّة"),
    intro: t(
      "Decide who you want to thank. If your aunt regularly hosts family lunches, she might enjoy something for the table afterwards. If the occasion celebrates her birthday or a personal milestone, choose something that is hers alone.",
      "إذا كانت خالتك أو عمّتك تجمع العائلة على الغداء، فقد تستمتع بهدية تستخدمها في المجلس بعد الطعام. أما في عيد ميلادها أو مناسبة تخصّها، فاختر شيئاً تستمتع به هي لنفسها.",
    ),
    choices: [
      {
        type: "jewellery",
        title: t(
          "Jewellery inspired by a family photograph",
          "قطعة تستوحيها من صورة عائلية",
        ),
        body: t(
          "Find a recent photo she likes and look at the jewellery she chose for it. Notice the length and whether she prefers a simple or detailed design. A similar scale gives you a starting point without buying an exact copy.",
          "ألقِ نظرة على صورة حديثة تحبّها وانتبه إلى المجوهرات التي اختارتها فيها. هل تفضّل التصاميم البسيطة أو كثيرة التفاصيل؟ اختيار قطعة بحجم قريب يعطيك نقطة بداية مع مساحة للتجديد.",
        ),
      },
      {
        type: "bakhoor",
        title: t(
          "A thank-you for the lunches she hosts",
          "بخور شكر على عزايمها",
        ),
        body: t(
          "If she enjoys preparing the mabkhara after lunch, ask her what she has been using lately. A refill of a scent she likes, accompanied by the name of the dish you still talk about, makes the thanks specific to her.",
          "إذا كانت تستمتع بتجهيز المبخرة بعد الغداء، اسألها عن البخور الذي تستخدمه هذه الأيام. قدّم لها رائحة تحبّها واذكر في كلمة الشكر الطبق الذي ما زلتم تتحدثون عنه بعد العزيمة.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "How do I choose a birthday gift for an aunt I see only a few times a year?",
          "كيف أختار هدية عيد ميلاد لعمّتي أو خالتي إذا كانت زياراتنا قليلة؟",
        ),
        a: t(
          "Ask someone close to her for one current detail, such as the necklace she has been wearing or a fragrance she recently praised. A recent observation is more useful than remembering what she liked years ago.",
          "اسأل شخصاً قريباً منها عن تفصيل لاحظه مؤخراً، مثل عقد ترتديه هذه الفترة أو عطر مدحته. ذوقها اليوم يعطيك دليلاً أدق من الاعتماد على ما كان يعجبها قبل سنوات.",
        ),
      },
      {
        q: t(
          "Can nieces and nephews give a gift together?",
          "ماذا نقدّم لخالتنا أو عمّتنا كهدية مشتركة؟",
        ),
        a: t(
          "Choose one piece and invite each person to write a favourite memory of time spent with her. Arrange the notes in the order of the memories or let everyone read theirs out when you give the gift.",
          "اختاروا قطعة واحدة وليكتب كل منكم ذكرى يحبّها معها. رتّبوا الكلمات حسب زمن الذكريات، أو ليقرأ كل واحد كلمته عندما تجتمعون لتقديم الهدية لها.",
        ),
      },
    ],
    related: ["for-cousin", "for-uncle", "thank-you"],
  },
  {
    slug: "for-uncle",
    group: "family",
    label: t("Your uncle", "الخال أو العمّ"),
    title: t("Gift ideas for your uncle", "أفكار هدايا للخال أو العمّ"),
    intro: t(
      "Think of the last conversation you enjoyed with your uncle. If he explained the wood in his mabkhara or showed you a favourite misbaha, you have a detail you can turn into a thank-you, birthday or Eid gift.",
      "تذكّر آخر حديث استمتعت به مع عمّك أو خالك. ربما حدّثك عن خشب العود في مبخرته أو أراك مسبحة يحبّها. مثل هذا التفصيل يعطيك فكرة لهدية شكر أو عيد ميلاد أو عيد.",
    ),
    choices: [
      {
        type: "oud",
        title: t(
          "Oud for an uncle who likes comparing woods",
          "عود لمن يستمتع بالمقارنة بين أنواع الخشب",
        ),
        body: t(
          "Ask what he liked in the last wood he described and whether he wants to try a different batch. Compare descriptions and weights. Include the name of the wood with the gift so he can tell you what he thought of it next time.",
          "اسأله ما الذي أعجبه في آخر خشب حدّثك عنه وإن كان يودّ تجربة دفعة أخرى. قارن الأوصاف والأوزان واحتفظ باسم الخشب مع الهدية لتسمع رأيه فيه عند لقائكما القادم.",
        ),
      },
      {
        type: "tasbih",
        title: t(
          "A misbaha for someone who carries one",
          "مسبحة لمن يحملها معه",
        ),
        body: t(
          "Notice whether he carries a shorter strand or keeps a longer one by his chair. Compare bead count, dimensions and material, and choose the format he has a use for.",
          "لاحظ إن كان يحمل مسبحة قصيرة في جيبه أو يحتفظ بأخرى أطول قرب مقعده. قارن عدد الحبّات وأبعادها وخامتها، واختر ما يناسب طريقته في استعمالها.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "My uncle taught me about oud. What could I give him?",
          "خالي علّمني عن العود، ماذا أهديه؟",
        ),
        a: t(
          "Ask him to name a wood he would enjoy comparing with one you tried together. Give him that wood with a note recalling what he taught you, then make time for him to share the comparison with you.",
          "اسأله عن خشب يودّ مقارنته بصنف جرّبتماه معاً. قدّمه له مع كلمة تذكر فيها ما تعلّمته منه، واترك وقتاً لتجلس معه وتسمع منه الفرق بينهما.",
        ),
      },
      {
        q: t(
          "Should an Eid gift for my uncle be for him or for his majlis?",
          "هل أختار هدية العيد لعمّي نفسه أم لمجلسه؟",
        ),
        a: t(
          "If you are thanking him for hosting, something the household uses at gatherings can fit. If you are giving gifts to relatives individually, choose an item he can keep with his own things and address the note to him.",
          "إن كنت تشكره على الضيافة، فيناسبه شيء يستعمله أهل البيت في جمعتهم. أما إن كنت تقدّم هدية لكل قريب، فاختر له قطعة يحتفظ بها لنفسه واكتب بطاقة باسمه.",
        ),
      },
    ],
    related: ["for-aunt", "for-father", "birthday"],
  },
  {
    slug: "for-cousin",
    group: "family",
    label: t("Your cousin", "أبناء العمومة والخؤولة"),
    title: t("Gift ideas for a cousin", "أفكار هدايا لأبناء العمومة والخؤولة"),
    intro: t(
      "For a cousin you grew up with, a shared reference can do more than an elaborate present. For a cousin you mostly see on Eid, ask about one current interest before picking a fragrance or a piece to wear.",
      "لقريب نشأت معه، قد تُفرحكما هدية صغيرة ترتبط بذكرى بينكما. أما إذا كنت لا ترى ابن عمّك أو بنت خالتك إلا في الأعياد، فاسأل عمّا يعجبهما هذه الأيام قبل اختيار عطر أو قطعة تُلبس.",
    ),
    choices: [
      {
        type: "attar",
        title: t(
          "The scent from a day you shared",
          "عطر يذكّركما بيوم قضيتماه معاً",
        ),
        body: t(
          "If your cousin asked what you were wearing at a wedding or dinner, find the name and format of that fragrance. For an attar, check the note description and volume, especially if you are considering a different blend with a similar name.",
          "إذا سألك قريبك عن عطرك في عرس أو عشاء، فارجع إلى اسمه ونوعه. وللعطر الزيتي، راجع وصف النفحات والحجم، خاصة إن كنت تقارن بين خلطتين تحملان اسمين متشابهين.",
        ),
      },
      {
        type: "jewellery",
        title: t(
          "A keepsake for a cousin’s milestone",
          "قطعة تذكارية لمناسبة من مناسبات العائلة",
        ),
        body: t(
          "For an adult cousin who enjoys jewellery, let them shortlist a piece for graduation or an engagement. A family joke or the date you celebrated together on the card can make the piece feel like it came from you.",
          "إذا تخرّجت ابنة عمّك أو خُطبت وكانت تحبّ المجوهرات، اسألها أي قطعة تتمنّاها. اكتب في البطاقة تاريخ فرحتكم أو طرفة لا يفهمها إلا من حضر.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "What if my cousin is travelling home after the celebration?",
          "ما الهدية المناسبة إذا كان قريبي مسافراً بعد المناسبة؟",
        ),
        a: t(
          "Ask how much space they want to spare before choosing a large set. A single piece with known dimensions is easier to plan around. For fragrance, let them check the carrier’s rules for their particular journey.",
          "اسأله عن المساحة المتاحة في حقيبته قبل اختيار طقم كبير. يسهل عليه التخطيط لقطعة واحدة ذات أبعاد معروفة. وإذا كانت عطراً، فليتحقّق من تعليمات شركة النقل لرحلته.",
        ),
      },
      {
        q: t(
          "How do I keep gifts fair when several cousins graduate together?",
          "كيف أختار هدايا متقاربة لعدة أقارب يتخرّجون معاً؟",
        ),
        a: t(
          "Agree a similar budget for each person and let each choose a different style. Write a sentence about each graduate’s own work. That lets you celebrate everyone equally while giving each gift a reason of its own.",
          "خصّص مبلغاً متقارباً لكل شخص واترك لكل منهم اختياراً يناسب ذوقه. اكتب جملة عن إنجاز كل خرّيج بالتحديد. هكذا تفرح بهم بالتساوي وتبقى لكل هدية حكايتها.",
        ),
      },
    ],
    related: ["for-aunt", "for-siblings", "engagement"],
  },
];
