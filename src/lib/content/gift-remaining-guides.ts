import type { GiftGuide } from "./gift-guide-types";

const t = (en: string, ar: string) => ({ en, ar });

export const remainingGiftGuides: GiftGuide[] = [
  {
    slug: "for-a-stepparent",
    group: "family",
    label: t("A stepmother or stepfather", "زوجة الأب أو زوج الأم"),
    title: t(
      "Gifts for a stepmother or stepfather in the UAE",
      "أفكار هدايا لزوجة الأب أو زوج الأم في الإمارات",
    ),
    summary: t(
      "Choose a gift for your stepmum or stepdad, from a first family visit to a birthday after years together. Find words for the card that sound like you.",
      "اختر هدية لزوجة أبيك أو زوج أمك تناسب علاقتكما، من أول زيارة عائلية إلى عيد ميلاد بعد سنوات معاً، واكتب بطاقة بالكلمات التي تستخدمها فعلاً.",
    ),
    intro: t(
      "Think of an ordinary moment the two of you have shared. Perhaps your stepdad takes the long route home so you can stop at the bookshop, or your stepmum always puts aside a newspaper puzzle for you. A book to discuss or an invitation to do the next puzzle over coffee gives the gift a story of its own. If you have only just met, pick something you can enjoy together on the next visit.",
      "تذكّر موقفاً صغيراً يجمعكما. ربما يغيّر زوج أمك طريق العودة لتمرّا بالمكتبة، أو تحتفظ لك زوجة أبيك بصفحة الكلمات المتقاطعة من الجريدة. كتاب تتحدّثان عنه أو دعوة إلى القهوة لحلّ اللغز التالي تصلح هدية لها حكاية تخصّكما. وإذا كان التعارف حديثاً، فاختر شيئاً تستمتعان به معاً في الزيارة المقبلة.",
    ),
    choices: [
      {
        title: t(
          "A short outing built around a shared interest",
          "مشوار قصير يجمعكما فيه اهتمام مشترك",
        ),
        body: t(
          "Offer a choice of two dates for something they have already mentioned. If you both enjoy fragrance stories, Dubai’s Al Shindagha Museum includes a Perfume House about Emirati scents. You could invite them to that part of the museum and leave time for coffee. Put the idea in the card and book once you know which day suits.",
          "اقترح موعدين لشيء سبق أن تحدّثتما عنه. إذا كنتما تحبّان حكايات العطور، يضمّ متحف الشندغة في دبي «بيت العطور» الذي يعرّف بالروائح الإماراتية. ادعه إلى زيارة هذا الجزء من المتحف واترك وقتاً لفنجان قهوة بعده. اكتب الفكرة في البطاقة واحجز عندما تتّفقان على اليوم.",
        ),
      },
      {
        type: "attar",
        title: t(
          "The attar they have actually asked for",
          "العطر الزيتي الذي طلبه صاحب الهدية",
        ),
        body: t(
          "If they have asked for another bottle, get the maker’s name, the exact blend and the size from the label. A photograph they send you is enough to start. If what they loved was trying different scents with you, invite them to choose one together. That keeps the part of the gift they enjoyed.",
          "إذا طلبت زوجة أبيك أو طلب زوج أمك عبوة أخرى من عطر زيتي مفضّل، فخذ اسم الدار والخلطة والحجم من الملصق. تكفي في البداية صورة يرسلها لك صاحب العطر. أمّا إذا كانت المتعة في تجربة الروائح معك، فاجعل الهدية مشواراً تختاران فيه العطر معاً.",
        ),
      },
    ],
    scenarios: [
      {
        title: t(
          "It is your first invitation since the wedding",
          "هذه أول دعوة بعد الزواج",
        ),
        body: t(
          "Ask your parent what the host enjoys doing on a weekend. If they mention drawing, a small sketchbook and a note about the next family outing can acknowledge that interest. Take one card addressed by the name you use when you speak. You can give a separate household gift if several people are hosting.",
          "اسأل أباك أو أمك عمّا يحبّه صاحب الدعوة خلال العطلة. إذا كان من هواة الرسم، فقد يعجبه دفتر رسم صغير ومعه سطر عن النزهة العائلية المقبلة. اكتب على البطاقة الاسم الذي تناديه به عادةً. وإذا اشترك أكثر من شخص في الضيافة وأردت شكر الجميع، فيمكنك أخذ هدية أخرى للبيت.",
        ),
      },
      {
        title: t(
          "You and your siblings use different names for the same person",
          "تختلف أنت وإخوتك في طريقة مناداة الشخص نفسه",
        ),
        body: t(
          "One sibling calls her Mum and another calls her by her first name. For a group present, put her own name on the parcel and leave a separate line for each message. One person can write about the first driving lesson, another about the Friday lunches. Everyone can sign a card they helped write.",
          "أحد إخوتك ينادي زوجة أبيك «أمي» والآخر يناديها باسمها. في الهدية المشتركة، اكتبوا اسمها على الغلاف واتركوا لكل شخص سطراً. يتذكّر أحدكم أول درس قيادة معها، ويتحدّث الآخر عن غداء الجمعة. بهذه الطريقة يوقّع كل واحد على كلمات تشبه علاقته بها.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "What can I write in a card for my stepdad?",
          "ماذا أكتب في بطاقة لزوج أمي؟",
        ),
        a: t(
          "Use his usual name and mention one thing you remember. “Thanks for cheering from the touchline even when we were losing. Next Friday’s coffee is on me” works if football is your thing. A short message in the language you speak together is enough.",
          "نادِه باسمه المعتاد واذكر موقفاً تتذكّره. إذا كان يرافقك إلى مبارياتك، يمكنك أن تكتب «شكراً لأنك ظلّيت تشجّعني حتى يوم كنّا خسرانين. قهوة الجمعة الجاية عليّ». يكفي سطر قصير باللغة التي تتحدّثان بها.",
        ),
      },
      {
        q: t(
          "Should I engrave “bonus mum” or “bonus dad” on the gift?",
          "هل أنقش «أمي الثانية» أو «أبي الثاني» على الهدية؟",
        ),
        a: t(
          "Use that wording if it is a name the two of you already enjoy. Otherwise try it on a handwritten card first, or choose their name, initials or a date that matters to you both. Ask for the spelling in each language and approve the lettering before the engraver starts.",
          "يناسب النقش إذا كانت العبارة مألوفة ومحبّبة عندكما. وإن لم تستعملاها من قبل، فاكتبها أولاً في بطاقة أو اختر الاسم أو الأحرف الأولى أو تاريخاً له معنى لكما. تأكّد من التهجئة بكل لغة تريدها وراجع شكل النقش قبل تنفيذه.",
        ),
      },
      {
        q: t(
          "Do both households need to give the same present?",
          "هل نحتاج إلى تنسيق هدايا البيتين لتكون متطابقة؟",
        ),
        a: t(
          "Agree a shared plan only if you want one. You might give your stepmother a book from you and send flowers with the household for a different occasion. If a child is contributing, let them choose their own drawing or message and agree the spending separately with the adults.",
          "اتفقوا على ترتيب مشترك إذا رغبتم فيه. قد تهدي زوجة أبيك كتاباً باسمك، وتشارك أهل البيت في باقة في مناسبة أخرى. وإذا شارك طفل، فدعه يختار الرسم أو الكلمات التي يودّ تقديمها، واترك ترتيب المبلغ بين الكبار.",
        ),
      },
    ],
    related: ["for-parents", "for-mother", "for-father", "group-gift"],
    sources: [
      {
        label: t(
          "Visit Dubai, the Perfume House at Al Shindagha Museum",
          "زوروا دبي، بيت العطور في متحف الشندغة",
        ),
        url: {
          en: "https://www.visitdubai.com/en/places-to-visit/al-shindagha-museum",
          ar: "https://www.visitdubai.com/ar/places-to-visit/al-shindagha-museum",
        },
      },
    ],
  },
  {
    slug: "for-a-caregiver",
    group: "people",
    label: t("A caregiver", "مَن يعتني بأحد أفراد العائلة"),
    title: t(
      "How to thank a caregiver in the UAE",
      "كيف تشكر من يرعى أحد أفراد عائلتك في الإمارات؟",
    ),
    summary: t(
      "Thank a family caregiver with a specific errand or time for something they enjoy. Find a way to recognise a professional nurse through their workplace.",
      "اشكر من يرعى أحد أفراد أسرتك بمشوار تتولّاه أو وقت لهواية يحبّها، وتعرّف إلى طريقة لتقدير جهد الممرّض أو الممرّضة عبر جهة العمل.",
    ),
    intro: t(
      "Before choosing a thank-you, ask who is doing the caring. Your sister who looks after Dad might love someone to handle the weekly grocery run. A nurse who supported Dad on the ward can be thanked through the hospital. Even when you want to thank both people for the same week, give each a gesture that fits their role and recognises what they did.",
      "فكّر أولاً في الشخص الذي تودّ شكره. أختك التي تعتني بأبيك ربما يسرّها أن تتولّى عنها مشوار المقاضي الأسبوعي. أمّا الممرّضة التي اهتمّت به في الجناح، فيمكن إيصال الشكر لها عبر المستشفى. حتى لو رغبت في شكرهما عن الأسبوع نفسه، فلكلّ منهما طريقة تناسب دورها وتُظهر أنك لاحظت جهدها.",
    ),
    choices: [
      {
        title: t(
          "One errand taken off a family carer’s list",
          "مشوار واحد تتولّاه عن القريب الذي يقدّم الرعاية",
        ),
        body: t(
          "Offer to collect a grocery order, return library books or pick up the family’s dry cleaning. Offer a time and ask which of those jobs would help. Once agreed, handle the details yourself. A short message when the errand is complete lets them cross it off their list.",
          "اعرض استلام طلب من السوبرماركت، أو إعادة كتب للمكتبة، أو إحضار الملابس من المصبغة. حدّد وقتاً واسأل أيّ مشوار يريحه فعلاً. عندما تتّفقان، تولَّ التفاصيل وأرسل كلمة عند الانتهاء حتى يتمكّن من شطبه من قائمته.",
        ),
      },
      {
        title: t(
          "A written commendation for a healthcare professional",
          "رسالة تقدير لمزاول المهنة الصحية",
        ),
        body: t(
          "Tell the facility which member of staff helped and how. Mediclinic City Hospital, for example, invites patients and visitors to nominate a nurse or midwife for its DAISY Award. At another provider, ask the patient relations team how they pass on compliments. Use the staff member’s name or the team and shift if you do not know it.",
          "اذكر للمنشأة مَن ساعدكم وما الذي فعله. في مستشفى ميديكلينيك سيتي مثلاً، يمكن للمريض أو الزائر ترشيح ممرّض أو قابلة لجائزة «ديزي». وفي منشأة أخرى، اسأل قسم علاقات المرضى كيف يوصل رسائل التقدير. اذكر اسم الشخص إذا عرفته، أو الفريق ووقت المناوبة ليسهل إيصال الشكر.",
        ),
      },
    ],
    scenarios: [
      {
        title: t(
          "The family carer misses a regular coffee with a friend",
          "افتقدت أختك موعد القهوة المعتاد مع صديقتها",
        ),
        body: t(
          "Ask if she would like that time back. She can choose the date and arrange any care cover she wants with the person she looks after. You can book the table once she confirms, take care of the journey if she wants, or offer the grocery collection if going out is difficult this week.",
          "اسألها إذا كانت تحب أن تجد وقتاً لهذا اللقاء. دعها تختار اليوم وتنسّق مع الشخص الذي ترعاه مَن سيكون معه إذا احتاج إلى ذلك. بعد تأكيدها، يمكنك حجز الطاولة أو توصيلها إن رغبت، أو استلام المقاضي عنها إذا صعب عليها الخروج هذا الأسبوع.",
        ),
      },
      {
        title: t(
          "A family wants to thank the nurse after discharge",
          "تودّ العائلة شكر الممرّض بعد الخروج من المستشفى",
        ),
        body: t(
          "Write about a moment the patient is comfortable sharing. “You took time to answer Mum’s questions in her own words” gives the nurse and their manager something specific to remember. Send it through the facility. Ask the patient before putting their name in a nomination or sharing the story outside the care team.",
          "اكتبوا عن موقف يرتاح المريض إلى ذكره. مثلاً «شكراً لأنك أعطيت والدتنا وقتاً لتسأل وأجبتها بالكلمات التي تفهمها». هذه عبارة توضّح للممرّض ولمسؤوله أثر ما فعله. أرسلوا الرسالة عبر المنشأة واستأذنوا المريض قبل كتابة اسمه في ترشيح أو مشاركة القصة خارج فريق الرعاية.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "Can I give a nurse money or a gift card as a thank-you?",
          "هل أستطيع تقديم مبلغ أو بطاقة هدايا للممرّضة تقديراً لجهدها؟",
        ),
        a: t(
          "Choose a written thank-you through the healthcare facility. The UAE Ministry of Health and Prevention’s professional code, section 1.7.3, prohibits health professionals from receiving gifts or benefits from patients or their families. A personal note to patient relations can explain what the team did well.",
          "أرسل شكرك كتابةً عبر المنشأة الصحية. تنصّ الفقرة ١.٧.٣ من مدوّنة السلوك المهني الصادرة عن وزارة الصحة ووقاية المجتمع على منع مزاولي المهن الصحية من تلقّي الهدايا أو المنافع من متلقّي الخدمة أو ذويهم. يمكنك أن تشرح لقسم علاقات المرضى في رسالة ما الذي قدّره المريض في تعامل الفريق.",
        ),
      },
      {
        q: t(
          "How do I make a family caregiver’s birthday about them?",
          "كيف أختار هدية عيد ميلاد لقريب يعتني بأحد أفراد العائلة؟",
        ),
        a: t(
          "Start with a detail from another part of their life. If your brother sketches buildings, ask which pencil or sketchbook he likes. If he used to spend Saturday mornings drawing, invite him to choose a morning to go together. Let the birthday message say what you enjoy about him as a person.",
          "ابدأ بتفصيل من حياته خارج وقت الرعاية. إذا كان أخوك يحب رسم المباني، اسأله أيّ قلم أو دفتر يفضّل. وإن كان يخرج صباح السبت للرسم، فادعه لاختيار صباح تذهبان فيه معاً. اكتب في بطاقة الميلاد ما تحبّه فيه وفي الوقت الذي تقضيانه سوياً.",
        ),
      },
      {
        q: t(
          "Three of us want to help. How do we avoid giving the carer more work?",
          "نحن ثلاثة ونرغب في المساعدة، كيف نخفّف عنه عبء التنسيق؟",
        ),
        a: t(
          "Have one person ask which two or three everyday jobs the family wants help with. Agree dates together, then divide the work among yourselves and share one short schedule. Leave care arrangements and personal appointments to the people involved unless they explicitly ask you to help organise them.",
          "ليتواصل شخص واحد مع الأسرة ويسأل عن مشوارين أو ثلاثة ترغب في المساعدة فيها. اتّفقوا معها على الأيام، ثم وزّعوا المهام بينكم وأرسلوا جدولاً مختصراً واحداً. واتركوا ترتيبات الرعاية والمواعيد الشخصية لأصحابها إلا إذا طلبوا منكم المساعدة فيها صراحةً.",
        ),
      },
    ],
    related: ["hospital-visit", "thank-you", "for-family", "group-gift"],
    sources: [
      {
        label: t(
          "UAE Ministry of Health and Prevention, professional code, section 1.7.3",
          "وزارة الصحة ووقاية المجتمع، مدوّنة السلوك المهني، الفقرة ١.٧.٣",
        ),
        url: {
          en: "https://mohap.gov.ae/documents/20117/1212145/Ministerial%2BResolution%2BNo-761.pdf/ac6b415e-f127-328b-97ca-892784d6acb6?t=1739153590819#page=11",
          ar: "https://mohap.gov.ae/documents/20117/1212145/%D8%A7%D9%84%D9%82%D8%B1%D8%A7%D8%B1%2B%D8%A7%D9%84%D9%88%D8%B2%D8%A7%D8%B1%D9%8A%2B%D8%B1%D9%82%D9%85%2B1448%2B%D9%84%D8%B3%D9%86%D8%A9%2B2017%2B%D8%A8%D8%B4%D8%A3%D9%86%2B%D8%A7%D8%B9%D8%AA%D9%85%D8%A7%D8%AF%2B%D9%85%D8%AF%D9%88%D9%86%D8%A9%2B%D8%A7%D9%84%D8%B3%D9%84%D9%88%D9%83%2B%D8%A7%D9%84%D8%A3%D8%AE%D9%84%D8%A7%D9%82%D9%8A%2B%D9%88%D8%A7%D9%84%D9%85%D9%87%D9%86%D9%8A%2B%D9%84%D9%85%D8%B2%D8%A7%D9%88%D9%84%D9%8A%2B%D8%A7%D9%84%D9%85%D9%87%D9%86%2B%D8%A7%D9%84%D8%B5%D8%AD%D9%8A%D8%A9.pdf/9a1fae92-2926-e3b3-8ab4-fe4d9cec3bac?t=1739167245780#page=13",
        },
      },
      {
        label: t(
          "Mediclinic City Hospital, recognising a nurse or midwife",
          "مستشفى ميديكلينيك سيتي، ترشيح ممرّض أو قابلة للتكريم (بالإنجليزية)",
        ),
        url: { en: "https://www.mediclinic.ae/en/news/daisy-award" },
      },
    ],
  },
  {
    slug: "baptism",
    group: "occasion",
    label: t("A baptism or christening", "المعمودية"),
    title: t(
      "What to give for a child’s baptism or christening in the UAE",
      "ماذا تهدي طفلاً بمناسبة المعمودية في الإمارات؟",
    ),
    summary: t(
      "Choose a baptism gift as a godparent, relative or guest. Plan a keepsake, check the name and ceremony date, and write a message the family can keep.",
      "اختر هدية معمودية من العرّاب أو العرّابة أو أحد الضيوف، وتأكد من اسم الطفل وتاريخ العماد قبل تخصيص التذكار، واكتب له رسالة يحتفظ بها الأهل.",
    ),
    intro: t(
      "Start with the invitation. Are you the godparent, a relative at the service, or a friend joining the family afterwards? A godparent may want to write a letter the child can read in years to come. A guest might prefer a book with a dedication inside. If you are thinking of buying something for use during the ceremony itself, ask the parents what their own church has arranged.",
      "ابدأ من الدعوة. هل أنت العرّاب أو العرّابة، أم قريب يحضر المراسم، أم صديق يلتقي العائلة بعدها؟ قد يرغب العرّاب في كتابة رسالة يقرؤها الطفل حين يكبر، بينما يختار الضيف كتاباً يكتب إهداءً في صفحته الأولى. وإذا أردت إحضار شيء يُستخدم في المراسم نفسها، فاسأل الأهل عمّا رتّبوه مع كنيستهم.",
    ),
    choices: [
      {
        title: t(
          "A godparent’s letter to be opened later",
          "رسالة من العرّاب أو العرّابة يقرؤها الطفل حين يكبر",
        ),
        body: t(
          "Write about how you first met the child and one thing you look forward to doing together. Add your signature in the name the family uses for you. Give it to the parents in an envelope marked with the child’s name. They can tuck it into an album or keep it with the cards from the day.",
          "اكتب كيف تعرّفت إلى الطفل أول مرة، وشيئاً تتطلّع إلى فعله معه عندما يكبر. وقّع بالاسم الذي تعرفك به الأسرة. سلّم الرسالة للأهل في ظرف عليه اسم الطفل، فيحتفظون بها في ألبوم أو مع بطاقات التهنئة التي وصلتهم في ذلك اليوم.",
        ),
      },
      {
        title: t(
          "An album with room for the family’s own record",
          "ألبوم ترتّب الأسرة فيه ذكرياتها بطريقتها",
        ),
        body: t(
          "Choose an album the family can fill at its own pace. Slip your note inside and leave the photograph spaces blank. If the parents want a pocket for a baptism certificate, ask which document and dimensions they expect to keep before ordering a fitted holder. St. Joseph’s Cathedral in Abu Dhabi lists baptism certificates among those its parish office issues.",
          "اختر ألبوماً يملؤه الأهل على مهل. ضع تهنئتك في الصفحة الأولى واترك أماكن الصور فارغة. إذا أرادوا جيباً لشهادة المعمودية، فاسأل عن الوثيقة وأبعادها قبل طلب حافظة بمقاس معيّن. وتدرج كاتدرائية القديس يوسف في أبوظبي شهادة المعمودية ضمن الشهادات التي يصدرها مكتب الرعية.",
        ),
      },
    ],
    scenarios: [
      {
        title: t(
          "You want to put the date on a keepsake",
          "تريد كتابة تاريخ العماد على التذكار",
        ),
        body: t(
          "Ask the parents to confirm the ceremony date after arranging it with the parish. St. Paul’s Church in Musaffah explains that families book through its parish office and agree a date as part of the process. Send the parents a proof showing the child’s name and the month written out, especially if you are ordering from abroad.",
          "اطلب من الأهل تأكيد تاريخ المراسم بعد ترتيبه مع الرعية. توضح كنيسة القديس بولس في مصفّح أن الحجز يجري عبر مكتب الرعية ويُحدَّد التاريخ ضمن هذا الترتيب. أرسل للأهل نموذجاً يظهر فيه اسم الطفل واسم الشهر مكتوباً بالحروف، خصوصاً إذا كنت تطلب التذكار من خارج البلاد.",
        ),
      },
      {
        title: t(
          "A family friend is attending a baptism for the first time",
          "هذه أول مرة تحضر فيها معمودية مع أصدقائك",
        ),
        body: t(
          "A signed storybook in a language the parents read at home makes a thoughtful guest gift. Ask whether they prefer you to bring it to the gathering afterwards or drop it off another day. If you would like to photograph the occasion for them, ask the family and the church first.",
          "كتاب قصص بلغة يقرأ بها الأهل في البيت، مع توقيعك وإهداء صغير، يناسب هدية من صديق. اسألهم إن كانوا يفضّلون تسلّمه في اللقاء العائلي بعد المراسم أو في يوم آخر. وإذا أحببت تصوير المناسبة لهم، فاستأذن الأسرة والكنيسة أولاً.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "Do godparents need to buy something for the ceremony?",
          "هل على العرّاب أو العرّابة شراء شيء للمراسم؟",
        ),
        a: t(
          "Start by asking what the parents and their parish have agreed for this baptism. If they ask you to bring a particular item, confirm its description and who will receive it. A personal keepsake or letter is a separate choice and can be given after the service.",
          "اسأل الأهل أولاً عمّا اتفقوا عليه مع رعيتهم لهذه المعمودية. إذا طلبوا منك إحضار غرض معيّن، فتأكّد من مواصفاته ولمن ستسلّمه. أمّا التذكار الشخصي أو الرسالة التي تكتبها للطفل، فيمكن تقديمهما بعد المراسم.",
        ),
      },
      {
        q: t(
          "Which name should I put on a baptism gift?",
          "أيّ اسم أكتب على هدية المعمودية؟",
        ),
        a: t(
          "Ask the parents to type the exact name they would like to see, including accents, spaces or the Arabic spelling. Let them choose whether to use a first name or a longer form. If the ceremony card and the family chat use different spellings, wait for their confirmation before printing.",
          "اطلب من الأهل كتابة الاسم كما يودّون رؤيته، بما في ذلك المسافات وطريقة كتابته بالعربية أو أي علامة خاصة في لغة أخرى. دعهم يختارون الاسم الأول وحده أو الاسم كاملاً. إذا اختلفت التهجئة بين بطاقة الدعوة ورسائل الأسرة، فانتظر تأكيدهم قبل الطباعة.",
        ),
      },
      {
        q: t(
          "What can I write in a christening card if I am a guest?",
          "ماذا أكتب في بطاقة تهنئة بالعماد وأنا ضيف؟",
        ),
        a: t(
          "Use a greeting you would say to the parents in person. “Thank you for asking me to share Lina’s baptism day. I hope she enjoys reading these stories with you” fits a book. In Arabic you might write «مبارك عماد لينا، فرحت أن أشارككم هذا اليوم». Sign your name so the child will know who wrote it.",
          "اكتب تهنئة تشبه ما تقوله للأهل وجهاً لوجه. يمكنك أن تكتب «مبارك عماد لينا، فرحت أن أشارككم هذا اليوم». وإذا أحضرت كتاباً، أضف مثلاً «أتمنّى أن تستمتع لينا بسماع هذه القصص منكم». اختم باسمك حتى تعرف صاحبة الهدية عندما تكبر مَن كتب لها التهنئة.",
        ),
      },
    ],
    related: [
      "for-a-newborn",
      "for-a-child",
      "for-new-parents",
      "sending-a-gift-from-abroad",
    ],
    sources: [
      {
        label: t(
          "St. Paul’s Church, Musaffah, arranging a child’s baptism",
          "كنيسة القديس بولس في مصفّح، ترتيب معمودية الطفل (بالإنجليزية)",
        ),
        url: { en: "https://www.stpaulsabudhabi.org/baptism" },
      },
      {
        label: t(
          "St. Joseph’s Cathedral, Abu Dhabi, parish certificates",
          "كاتدرائية القديس يوسف في أبوظبي، الشهادات الصادرة عن الرعية (بالإنجليزية)",
        ),
        url: { en: "https://stjosephsabudhabi.org/requests" },
      },
    ],
  },
  {
    slug: "hospital-visit",
    group: "occasion",
    label: t("A hospital visit", "زيارة مريض"),
    title: t(
      "What to give someone in hospital in the UAE",
      "ماذا تهدي عند زيارة مريض في المستشفى في الإمارات؟",
    ),
    summary: t(
      "Choose a get-well gift for a hospital visit. Check flowers and deliveries with the ward, plan a small handover, or save the gift for when they are home.",
      "اختر هدية سلامات لزيارة مريض في المستشفى. اسأل الجناح عن الورد والتوصيل، ورتّب زيارة تناسبه أو احتفظ بالهدية إلى أن يعود إلى البيت.",
    ),
    intro: t(
      "Send one message to the patient or the relative arranging visits. Would they like company today, a small thing to read, or a note they can open later? Their answer tells you whether to take anything to the ward at all. Before ordering a bouquet or booking a delivery, check with the ward that will actually receive it.",
      "أرسل رسالة قصيرة للمريض أو للقريب الذي ينسّق الزيارات. هل يودّ رفقة اليوم، أو شيئاً خفيفاً يقرؤه، أو رسالة يفتحها لاحقاً؟ من الردّ تعرف إن كان يناسبه أن تأخذ شيئاً إلى المستشفى أصلاً. وقبل طلب باقة أو ترتيب توصيل، اسأل الجناح الذي سيستقبل الهدية عمّا يسمح بدخوله.",
    ),
    choices: [
      {
        title: t(
          "A card to enjoy without having to reply",
          "بطاقة تُفرحه ويقرؤها وقت ما يحب",
        ),
        body: t(
          "Write about something ordinary that connects you. A grandparent might love a child’s drawing of the garden. A colleague might enjoy a line from everyone on the team. Use a simple envelope that can go home with the patient. A sentence saying they can reply whenever they feel like it leaves the timing to them.",
          "اكتب شيئاً من يومياتكما. قد يسعد الجدّ برسمة من حفيدته للحديقة، وقد يحبّ زميلك سطراً من كل شخص في الفريق. ضع البطاقة في ظرف عادي يسهل أخذه إلى البيت. ويمكنك أن تضيف «ردّ وقت ما تحب» ليقرأها على راحته.",
        ),
      },
      {
        title: t(
          "Something they asked for, delivered where they want it",
          "غرض طلبه المريض يصل إلى المكان الذي يناسبه",
        ),
        body: t(
          "If they ask for a magazine, check the language and issue they want. If they would love a bouquet at home, offer a delivery after they confirm they are back. Ask who can receive it and whether a call is welcome. An address for a hospital visit and an address for a home delivery are two different arrangements.",
          "إذا طلب مجلة، فتأكّد من اللغة والعدد المقصودين. وإن كان يحب استقبال باقة في البيت، فاقترح توصيلها بعد أن يخبرك بعودته. اسأل مَن يمكنه تسلّمها وهل يناسبه اتصال المندوب. عنوان الزيارة في المستشفى وترتيب التوصيل إلى المنزل يحتاج كلٌّ منهما إلى تأكيد منفصل.",
        ),
      },
    ],
    scenarios: [
      {
        title: t(
          "A sibling suggests flowers for a relative in intensive care",
          "يقترح أخوك باقة لقريب في العناية المركّزة",
        ),
        body: t(
          "Check the hospital’s own rules before placing the order. Sheikh Shakhbout Medical City in Abu Dhabi lists flowers among the items prohibited in critical-care rooms. If you hear that the ward cannot accept the bouquet, send a short message now and ask whether the family would like the flowers at home another day.",
          "راجع تعليمات المستشفى نفسه قبل الطلب. في أبوظبي، تذكر مدينة الشيخ شخبوط الطبية أن الزهور ممنوعة في غرف العناية المركّزة. إذا أكّد الجناح تعذّر استقبال الباقة، فأرسل رسالة سلامات الآن واسأل إن كانت الأسرة تفضّل وصول الورد إلى البيت في يوم آخر.",
        ),
      },
      {
        title: t(
          "A whole team would like to visit a colleague",
          "يرغب فريق العمل كلّه في زيارة زميل",
        ),
        body: t(
          "Ask one colleague to coordinate with the patient and the ward. Mediclinic’s UAE visitor guide asks visitors to check specialist units directly because arrangements can vary. If your colleague wants a quiet day, one person can collect the team’s messages and give them at a time the family chooses. Keep updates about their stay private.",
          "ليتولَّ زميل واحد التنسيق مع المريض والجناح. يدعو دليل الزوّار لدى ميديكلينيك في الإمارات إلى الاستفسار من الأقسام المتخصّصة مباشرةً لأن ترتيباتها قد تختلف. إذا فضّل زميلكم يوماً هادئاً، فاجمعوا الرسائل عند شخص واحد يقدّمها في الوقت الذي تختاره الأسرة. واحتفظوا بأخبار إقامته ضمن النطاق الذي يريده.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "Can I send a fruit basket or sweets to the hospital?",
          "هل أرسل سلّة فواكه أو حلويات إلى المستشفى؟",
        ),
        a: t(
          "Check two things before ordering. Does the patient actually want the food, and does their ward accept it? Sheikh Shakhbout Medical City, for example, restricts large quantities of outside food and drinks. If either answer is uncertain, a card or an offer to pick something up later lets the patient decide.",
          "تحقّق من أمرين قبل أن تطلب. هل يرغب المريض في هذه الأطعمة فعلاً؟ وهل يقبل الجناح إدخالها؟ تمنع مدينة الشيخ شخبوط الطبية مثلاً إحضار كميات كبيرة من الطعام والشراب. وإذا لم تتأكّد من رغبة المريض أو تعليمات الجناح، فيمكنك إرسال بطاقة أو عرض إحضار شيء يختاره لاحقاً.",
        ),
      },
      {
        q: t(
          "What if I only know the hospital name and want a surprise delivery?",
          "أعرف اسم المستشفى فقط وأريد إرسال الهدية كمفاجأة، ماذا أفعل؟",
        ),
        a: t(
          "Ask the patient or a family contact whether a delivery is welcome and how they would like it handed over. A relative can agree to meet you or a courier if the hospital permits it. If nobody has confirmed the arrangement, hold the parcel. You can send your get-well wishes directly in the meantime.",
          "اسأل المريض أو شخصاً من أسرته إن كان التوصيل مناسباً وكيف يفضّلون الاستلام. قد يتفق أحد الأقارب على لقائك أو لقاء المندوب إذا سمح المستشفى. وإن لم يؤكّد أحد الترتيب، فاحتفظ بالهدية وأرسل تمنّياتك بالسلامة في رسالة خاصة.",
        ),
      },
      {
        q: t(
          "What should I write in an Arabic get-well card?",
          "ماذا أكتب على بطاقة سلامات؟",
        ),
        a: t(
          "«سلامات يا خالي، اشتقنا لجلساتك. نمرّ عليك يوم تحب» means you miss your uncle’s company and will visit when he would like. For a colleague, «الحمد لله على السلامة، كلنا في الفريق نتمنّى لك العافية» carries the group’s good wishes. Choose the form you would naturally use with that person.",
          "لخالك مثلاً اكتب «سلامات يا خالي، اشتقنا لجلساتك. نمرّ عليك يوم تحب». ولزميل يمكن أن تكتب «الحمد لله على السلامة، كلنا في الفريق نتمنّى لك العافية». اختر من العبارات ما تقوله له عادةً، واكتب اسمك أو أسماء المشاركين في البطاقة.",
        ),
      },
    ],
    related: ["for-a-caregiver", "for-friend", "for-colleague", "for-family"],
    sources: [
      {
        label: t(
          "Sheikh Shakhbout Medical City, inpatient visitor guidelines in English and Arabic",
          "مدينة الشيخ شخبوط الطبية، إرشادات زوّار المرضى بالعربية والإنجليزية",
        ),
        url: {
          en: "https://ssmc.ae/assets/uploads/2025/07/Inpatient-Visitor-Guidelines.pdf#page=3",
          ar: "https://ssmc.ae/assets/uploads/2025/07/Inpatient-Visitor-Guidelines.pdf#page=3",
        },
      },
      {
        label: t(
          "Mediclinic Middle East, UAE visitor guide",
          "ميديكلينيك الشرق الأوسط، دليل زوّار المستشفيات في الإمارات",
        ),
        url: {
          en: "https://www.mediclinic.ae/en/patient-information/patient-guide/visitors-guide",
          ar: "https://www.mediclinic.ae/ar/patient-information/patient-guide/visitors-guide",
        },
      },
    ],
  },
];
