import type { GiftGuide } from "./gift-guide-types";

const t = (en: string, ar: string) => ({ en, ar });

export const newFamilyGiftGuides: GiftGuide[] = [
  {
    slug: "for-a-newborn",
    group: "family",
    label: t("A newborn baby", "المولود الجديد"),
    title: t(
      "Gifts for a newborn baby in the UAE",
      "هدايا للمولود الجديد في الإمارات",
    ),
    summary: t(
      "Choose a welcome gift for a new baby, from an outfit in the size the family needs to a keepsake with the right Arabic or English name.",
      "اختر هدية للمولود أو المولودة، من قطعة ملابس بالمقاس الذي يحتاجه الأهل إلى تذكار يحمل الاسم بالكتابة العربية أو الإنجليزية التي اختاروها.",
    ),
    intro: t(
      "Before visiting a newborn, ask the parents, “Would you enjoy choosing the baby's first keepsake, or is there a clothing size you're short of?” It gives them a chance to mention the drawer that is already full. If the name has just been announced, copy the family's own spelling onto the card.",
      "قبل زيارة المولود، اسأل أهله «تحبّون تذكاراً باسمه، أو في مقاس ملابس بعدكم تحتاجونه؟». قد تكتشف أن درج ملابس الشهر الأول ممتلئ بالفعل. وإذا أعلن الأهل الاسم حديثاً، فاكتبه على بطاقة التهنئة بالطريقة التي اختاروها.",
    ),
    choices: [
      {
        title: t(
          "One outfit in a size the parents requested",
          "طقم واحد بالمقاس الذي طلبه الأهل",
        ),
        body: t(
          "Ask for the size printed on a garment they already use and the next size they want. A UAE newborn outfit listing from Mamas & Papas, for example, distinguishes newborn, up to one month and 0–3 months. Use the chosen maker's chart, keep the tags, and enclose the gift receipt if the shop provides one.",
          "اسأل عن المقاس المكتوب على قطعة يستعملها الأهل، ثم عن المقاس التالي الذي يحتاجونه. مثلاً، يفرّق أحد أطقم المواليد في ماماز وباباز الإمارات بين مقاس حديثي الولادة ومقاس حتى شهر ومقاس صفر إلى ثلاثة أشهر. راجع جدول الماركة نفسها، واترك الملصقات وأرفق إيصال الهدية إذا وفّره المتجر.",
        ),
      },
      {
        title: t(
          "A keepsake the family can finish in their own time",
          "تذكار يضيف إليه الأهل التفاصيل على مهل",
        ),
        body: t(
          "Start a first-year album by writing your welcome note on a loose card tucked inside. Leave room for the family to choose the photographs and dates. If you are commissioning a name on the cover, send the parents the actual proof, including the English spelling if they want both languages.",
          "ضع رسالة ترحيب منك على بطاقة منفصلة داخل ألبوم السنة الأولى، واترك للأهل اختيار الصور والتواريخ التي يودّون إضافتها. وإذا طلبت طباعة الاسم على الغلاف، فأرسل لهم نموذج الكتابة نفسه ليراجعوه، بما فيه التهجئة الإنجليزية إذا أرادوا الاسم باللغتين.",
        ),
      },
    ],
    scenarios: [
      {
        title: t(
          "You are buying before the name is announced",
          "ستشتري الهدية قبل إعلان الاسم",
        ),
        body: t(
          "Choose the album or the requested outfit now. On the card, write a wish to the baby in your own words and leave space to add the name later. A separate name card gives you some flexibility if the family chooses a different spelling or announces the name after your visit.",
          "اختر الألبوم أو قطعة الملابس المطلوبة الآن. اكتب أمنية للمولود على البطاقة واترك مكاناً لاسمه. وتمنحك بطاقة الاسم المنفصلة مرونة إذا اختار الأهل تهجئة مختلفة أو فضّلوا إعلان الاسم بعد زيارتك.",
        ),
      },
      {
        title: t(
          "Twins have arrived and people are buying matching sets",
          "وُلد توأم وانهالت الأطقم المتطابقة",
        ),
        body: t(
          "Ask whether the parents would enjoy matching outfits or whether each baby could use something different. If they choose keepsakes, write a separate card for each child. For one shared album, leave a page at the front for a personal note to each baby and space for pictures of them together.",
          "اسأل الأهل إن كانوا يحبّون الأطقم المتطابقة أو إذا كان كل مولود يحتاج قطعة مختلفة. وإذا اخترتم تذكاراً، فاكتب لكل طفل بطاقة باسمه. ولألبوم واحد يجمع التوأم، خصّص في بدايته صفحة لكل واحد منهما، ثم اترك مساحة لصورهما معاً.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "Should I buy newborn or 0–3 months as a gift?",
          "هل أشتري مقاس حديثي الولادة أم صفر إلى ثلاثة أشهر؟",
        ),
        a: t(
          "Ask which size the parents would use and how much they already have. Compare their answer with the size guide for that particular outfit. If they are unsure, choose something they can exchange or give a keepsake that does not depend on fit.",
          "اسأل الأهل أيّ مقاس يحتاجون وكم قطعة لديهم منه، وقارن جوابهم بجدول مقاسات الطقم الذي ستشتريه. وإن لم يحدّدوا مقاساً، فاختر قطعة يمكنهم استبدالها أو تذكاراً لا يتطلّب معرفة المقاس.",
        ),
      },
      {
        q: t(
          "What can I write in a newborn gift card in Arabic?",
          "ماذا أكتب على بطاقة هدية المولود بالعربية؟",
        ),
        a: t(
          "For a boy you can write “مبروك المولود، يتربّى بعزّكم”, and for a girl “مبروك المولودة، تتربّى بعزّكم”. A personal message could read, “Welcome to the family, [name]. I can't wait to read you the stories your mum and I grew up with.”",
          "من العبارات المألوفة في الخليج «مبروك المولود، يتربّى بعزّكم» وللمولودة «مبروك المولودة، تتربّى بعزّكم». ويمكنك إضافة جملة تخصّ الطفل، مثل «يا مرحبا فيك يا مريم، أتطلّع لليوم اللي أحكي لك فيه القصص اللي كبرنا عليها أنا وأمّك».",
        ),
      },
      {
        q: t(
          "What should I take to the family's first home visit?",
          "ماذا أحمل في أول زيارة للمولود في البيت؟",
        ),
        a: t(
          "Agree the day with the parents, then take the one thing they asked for with a card naming the giver. If several relatives are visiting, ask one of them to check the family list. That makes it easier to buy a missing item and to match any exchange receipt to the right package.",
          "اتفق مع الأهل على يوم الزيارة ثم خذ ما طلبوه مع بطاقة تحمل اسمك. وإذا كان أكثر من قريب يجهّز هدية، فليتولَّ أحدكم سؤال العائلة عمّا ينقصها. عندها يسهل تجنّب التكرار ومعرفة إيصال الاستبدال الذي يخصّ كل هدية.",
        ),
      },
    ],
    related: [
      "for-new-parents",
      "for-new-mother",
      "becoming-an-older-sibling",
      "for-a-child",
    ],
    sources: [
      {
        label: t(
          "Mamas & Papas UAE · Example of newborn outfit size options",
          "ماماز وباباز الإمارات · مثال على خيارات مقاسات طقم للمواليد (بالإنجليزية)",
        ),
        url: {
          en: "https://mamasandpapas.ae/welcome-to-the-world-newborn-gift-set-217448753.html",
        },
      },
    ],
  },
  {
    slug: "for-new-parents",
    group: "family",
    label: t("New parents", "الوالدان بعد ولادة طفل"),
    title: t(
      "A gift for both new parents in the UAE",
      "هدية مشتركة للوالدين بعد ولادة طفل في الإمارات",
    ),
    summary: t(
      "Plan one gift for both new parents. Compare a grocery voucher they can use, a practical errand you can take on, and a family contribution from another city.",
      "رتّب هدية يستفيد منها الوالدان معاً بعد قدوم المولود. قارن بين قسيمة لمتجر يستخدمانه، ومشوار تنجزه عنهما، ومساهمة مشتركة حتى لو كنت في إمارة أخرى.",
    ),
    intro: t(
      "Picture an ordinary day for the two parents. Would they like to pick their own groceries, have someone run the errand they've been putting off, or keep the first week free of deliveries? Offer two specific choices in one message, address the card to both of them, and let them choose the timing.",
      "فكّر في يوم عادي يعيشه الوالدان بعد قدوم المولود. هل يفضّلان اختيار مشتريات البيت بنفسيهما، أم يريحهما أن يتولّى أحد مشواراً مؤجّلاً، أم يودّان تأجيل أي توصيلات هذا الأسبوع؟ اعرض خيارين واضحين برسالة واحدة، واكتب البطاقة باسميهما واترك لهما تحديد الموعد.",
    ),
    choices: [
      {
        title: t(
          "A voucher for a shop they already use",
          "قسيمة لمتجر يتسوّقان منه فعلاً",
        ),
        body: t(
          "Check the branch or app they usually use before choosing the card. Carrefour UAE, for example, describes a new-baby gift card for purchases in its stores. If the parents mainly order through an app, verify that the exact voucher works there. Put the redemption instructions and expiry date beside your message.",
          "اسأل عن الفرع أو التطبيق الذي يتسوّقان منه عادة قبل اختيار القسيمة. يذكر كارفور الإمارات مثلاً أن بطاقة المولود لديه تُستخدم للشراء من متاجره. وإذا كان الوالدان يطلبان أغراضهما من التطبيق، فتحقّق من صلاحية البطاقة نفسها للشراء عبره. أرفق طريقة الاستخدام وتاريخ الانتهاء مع التهنئة.",
        ),
      },
      {
        title: t(
          "An errand with a day and a handover already agreed",
          "مشوار تتّفقون مسبقاً على يومه وطريقة التسليم",
        ),
        body: t(
          "Offer to collect a prepaid order, take an exchange to the shop, or bring the family groceries from a list they send. Say when you can do it and ask which task suits them. Check who can collect the order and what reference the shop requires before setting off.",
          "اعرض استلام طلب مدفوع، أو تبديل قطعة في المتجر، أو إحضار مشتريات البيت من قائمة يرسلانها. حدّد متى تستطيع الذهاب ودعهما يختاران المشوار الأنسب. ثم تحقّق ممن يحقّ له استلام الطلب والرقم المرجعي الذي يطلبه المتجر قبل خروجك.",
        ),
      },
    ],
    scenarios: [
      {
        title: t(
          "You live in Dubai and the parents are in Al Ain",
          "أنت في دبي والوالدان في العين",
        ),
        body: t(
          "Ask where they shop near home. If they prefer something sent digitally, confirm the best phone number or email with them directly. If a parcel is better, check their district and a convenient handover time. A digital card they can actually redeem locally beats a special trip to collect something.",
          "اسأل أين يتسوّقان بالقرب من البيت. وإذا فضّلا قسيمة إلكترونية، فأكّد معهما مباشرة رقم الهاتف أو البريد الأنسب لاستلامها. أمّا للطرد فاسأل عن الحي والوقت المريح للتسليم. القسيمة التي يستخدمانها قريباً من المنزل توفّر عليهما مشواراً إضافياً.",
        ),
      },
      {
        title: t(
          "The whole family wants to contribute",
          "العائلة كلّها تودّ المشاركة",
        ),
        body: t(
          "Let one relative check one wish with the parents, then send the family a single plan. If the parents have chosen groceries, a shared voucher can work. If they chose help, divide up specific errands on different days. Add everyone's names to the card so the parents know whom to thank.",
          "ليتولَّ قريب واحد معرفة رغبة الوالدين، ثم يبلّغ العائلة بخطة واحدة. إن اختارا مشتريات البيت فاجمعوا المساهمات في قسيمة مشتركة. وإن فضّلا المساعدة، فتقاسموا مشاوير محدّدة في أيام مختلفة. واكتبوا أسماء المشاركين في البطاقة ليعرف الوالدان ممّن وصلتهما التهنئة.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "What is a useful gift when the parents have all the baby equipment?",
          "ما الهدية المناسبة إذا كان الوالدان يملكان كل أغراض الطفل؟",
        ),
        a: t(
          "Ask about one household job they would happily hand over this week. A completed shopping trip, a parcel you collect for them or a voucher for their usual shop gives the parents a choice without adding another bulky item to the house.",
          "اسأل عن مهمة في البيت يسرّهما أن يتولاها أحد هذا الأسبوع. إنجاز مشوار مشتريات أو استلام طرد عنهما أو قسيمة لمتجرهما المعتاد يقدّم مساعدة ملموسة من دون أن يضطرا لإيجاد مساحة لغرض كبير آخر.",
        ),
      },
      {
        q: t(
          "Can the same present suit the mum and the dad?",
          "هل تصلح هدية واحدة للأم والأب معاً؟",
        ),
        a: t(
          "Yes, when they will both use it or have agreed on something they want done. Use both names on the card. For a personal thank-you to the mother, write her a separate note so the thought behind each gesture is clear.",
          "نعم، إذا كانا سيستفيدان منها أو اتفقا على أمر يريدان إنجازه. اكتب اسميهما على البطاقة. وإن أردت أن تشكر الأم بكلمة خاصة، فأرفق لها رسالة صغيرة منفصلة لتصل كل لفتة إلى صاحبها.",
        ),
      },
      {
        q: t(
          "Should we arrange a surprise visit when we give the gift?",
          "هل نفاجئ الوالدين بزيارة لتقديم الهدية؟",
        ),
        a: t(
          "Ask which day they want company and whether they would prefer a doorstep handover. If they choose a later visit, you can send the congratulations now and keep the parcel for the agreed day. One person can coordinate on behalf of a group.",
          "اسأل متى يحبّان استقبال الزوّار، وهل يناسبهما تسليم سريع عند الباب. إذا فضّلا الزيارة لاحقاً، فأرسل التهنئة الآن واحتفظ بالهدية إلى الموعد المتفق عليه. ويكفي أن ينسّق شخص واحد بالنيابة عن المجموعة.",
        ),
      },
    ],
    related: [
      "for-a-newborn",
      "for-new-mother",
      "for-new-father",
      "group-gift",
      "sending-a-gift-from-abroad",
    ],
    sources: [
      {
        label: t(
          "Carrefour UAE · Example of a new-baby gift voucher and its terms",
          "كارفور الإمارات · مثال على قسيمة بمناسبة المولود وشروط استخدامها",
        ),
        url: {
          en: "https://www.carrefouruae.com/mafuae/en/new-baby/hello-baby-gift-card-150/p/1945028",
          ar: "https://www.carrefouruae.com/mafuae/ar/new-baby/hello-baby-gift-card-150/p/1945028",
        },
      },
    ],
  },
  {
    slug: "becoming-an-older-sibling",
    group: "family",
    label: t(
      "A new big brother or sister",
      "الأخ الكبير أو الأخت الكبيرة بعد قدوم المولود",
    ),
    title: t(
      "Gifts for a child becoming a big brother or sister",
      "هدايا لطفل أصبح أخاً كبيراً أو أختاً كبيرة",
    ),
    summary: t(
      "Choose a present for the older child when a new baby arrives. Find a personal gift, a one-to-one activity and wording for a big brother or big sister card.",
      "اختر هدية للطفل الأكبر عند قدوم أخ أو أخت جديدة. أفكار لشيء يخصّه، أو وقت تقضيانه معاً، وعبارات تهنئة للأخ الكبير أو الأخت الكبيرة.",
    ),
    intro: t(
      "When you call to congratulate the family, ask what the older child has been enjoying lately. A present with their own name on it gives them something to open and show you. They might like to make something for the baby as well, or prefer to tell you about the football match or drawing they were already excited about.",
      "حين تتصل مهنّئاً بقدوم المولود، اسأل عمّا يحبّه الطفل الأكبر هذه الأيام. جميل أن يجد هدية باسمه يفتحها ويريك إيّاها. قد يتحمّس لصنع شيء للمولود أيضاً، وربما يودّ فقط أن يحكي لك عن مباراته أو يريك رسمة كان فخوراً بها قبل الزيارة.",
    ),
    choices: [
      {
        title: t(
          "A small present chosen for their own hobby",
          "هدية صغيرة لهواية تخصّ الطفل الأكبر",
        ),
        body: t(
          "If they collect stories about trains or draw football kits, ask the parent what they already have and what would suit them now. Wrap the item separately from the baby's gift and write the child's name where they can see it. Let them open it when they want.",
          "إذا كان يجمع قصص القطارات أو يرسم قمصان فرق الكرة، فاسأل الأهل عمّا يملكه وما يناسبه الآن. غلّف هديته وحدها واكتب اسمه في مكان واضح، ثم دعه يختار متى يفتحها. هكذا يعرف فوراً أيّ طرد جئت به خصيصاً له.",
        ),
      },
      {
        title: t(
          "A date for something you already do together",
          "موعد لشيء اعتدتما الاستمتاع به معاً",
        ),
        body: t(
          "Make a simple invitation for your usual walk, drawing afternoon or bookshop visit. Agree a day with the parent and give the child a choice between two activities. If they would like to make a welcome card for the baby during your time together, leave space for their own words or drawing.",
          "حضّر دعوة بسيطة للمشوار الذي تحبّانه أو لجلسة رسم أو زيارة مكتبة. اتّفق أولاً مع الأهل على اليوم ثم اعرض على الطفل نشاطين ليختار. وإذا أحبّ أن يصنع خلال جلستكما بطاقة للمولود، فاترك له مساحة لكلماته أو رسمته الخاصة.",
        ),
      },
    ],
    scenarios: [
      {
        title: t(
          "You have one parcel for the baby and one for their sister",
          "معك طرد للمولود وآخر لأخته الكبيرة",
        ),
        body: t(
          "Write the names on both before you arrive. Greet the older child by name, hand her parcel to her, and ask whether she would like to open it with you. She can bring the other gift to the family if she wants to. There is no task she has to finish to receive her own.",
          "اكتب الاسم على كل طرد قبل وصولك. سلّم على الأخت الكبيرة باسمها وأعطها هديتها، واسألها إن كانت تحبّ فتحها معك. وإذا أرادت أن تحمل هدية المولود للأهل، فدعها تشارك بطريقتها. هديتها لها منذ البداية.",
        ),
      },
      {
        title: t(
          "Grandparents are congratulating the family from abroad",
          "الجدّان يهنّئان العائلة من بلد آخر",
        ),
        body: t(
          "Plan one short call at a time the older child usually enjoys. Ask them to bring something they want to show you. You can send a favourite story with a note promising to read the first pages together on the call. Check with the parents before promising a particular day.",
          "رتّبا مكالمة قصيرة في وقت يحبّه الطفل الأكبر عادة، واطلبا منه إحضار شيء يريد أن يريكما إيّاه. ويمكنكما إرسال قصة يحبّها مع بطاقة تعدانه فيها بقراءة صفحاتها الأولى معاً عبر الاتصال. اتّفقا مع الوالدين على اليوم قبل أن تعطياه موعداً.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "Should the big-sibling present be ‘from the baby’?",
          "هل أكتب على الهدية أنها من المولود؟",
        ),
        a: t(
          "Ask the parents which family tradition they like. It is also perfectly natural to sign your own name and say why you chose it. A card from an aunt might say, ‘I remembered the boats you drew. Shall we draw the next one together on Saturday?’",
          "اسأل الوالدين إن كانت لديهما عادة يحبّان اتّباعها. ويمكنك بكل بساطة أن توقّع باسمك وتذكر سبب اختيارك. قد تكتب الخالة مثلاً «تذكّرت القوارب اللي رسمتها. شو رأيك نرسم القارب الياي مع بعض يوم السبت؟».",
        ),
      },
      {
        q: t(
          "What can a big brother or sister do to welcome the baby?",
          "كيف يشارك الأخ الكبير أو الأخت الكبيرة في استقبال المولود؟",
        ),
        a: t(
          "Offer the option of drawing a welcome card, choosing a page for a family album or telling you what to write in a note. Abu Dhabi's Early Childhood Authority suggests including an older child in preparing to welcome the newborn. Choose a small part the child genuinely wants to take.",
          "اعرض على الطفل أن يرسم بطاقة ترحيب أو يختار صفحة في ألبوم العائلة أو يملي عليك كلاماً تكتبه للمولود. وتقترح هيئة أبوظبي للطفولة المبكرة إشراك الطفل الأكبر في التحضير لاستقبال المولود. دعه يختار مشاركة بسيطة يحبّها.",
        ),
      },
      {
        q: t(
          "Does every older sibling need the same present?",
          "هل أشتري الهدية نفسها لكل إخوة المولود؟",
        ),
        a: t(
          "Each child can have something different. A picture story for one and time to practise a drawing with another can both be thoughtful. Give each their own named card, and be specific about when any promised activity will happen.",
          "يمكن أن يفرح كل واحد بشيء مختلف. فقد تختار قصة مصوّرة لأحدهما وموعداً للرسم مع الآخر. اكتب لكل طفل بطاقة باسمه، وإذا كانت الهدية نشاطاً تقضيانه معاً، فحدّد له متى يحين دوره.",
        ),
      },
    ],
    related: [
      "for-siblings",
      "for-a-child",
      "for-a-newborn",
      "for-new-parents",
    ],
    sources: [
      {
        label: t(
          "Abu Dhabi Early Childhood Authority · Welcoming a newborn with an older child",
          "هيئة أبوظبي للطفولة المبكرة · إشراك الطفل الأكبر في استقبال المولود (بالإنجليزية)",
        ),
        url: {
          en: "https://www.eca.gov.ae/-/media/ECA/child-protection/Watching-my-baby-grow-and-learn-EN-Final-15102025.pdf?rev=3ee9fb13d65548dca35d8923e1d79863#page=4",
        },
      },
    ],
  },
  {
    slug: "for-new-father",
    group: "family",
    label: t("A new father", "الأب الجديد"),
    title: t(
      "Gifts for a new dad and his first Father’s Day",
      "أفكار هدايا للأب الجديد وفي أول عيد أب له",
    ),
    summary: t(
      "Choose a first-time dad gift that belongs to him. Compare a book to read together, a first-year keepsake and a card from the baby for his first Father’s Day.",
      "اختر هدية تخصّ الأب في بداية أبوّته، من كتاب يقرؤه مع طفله إلى تذكار للسنة الأولى أو بطاقة باسم المولود في أول عيد أب له.",
    ),
    intro: t(
      "A new dad may already have a drawer full of tiny clothes for the baby. Think of something he gets to do or keep himself. A copy of a story his own dad read to him can start a family ritual. A photograph with a few words on the back works just as well if he would rather keep one small memento.",
      "قد يكون درج المولود مليئاً بالملابس الصغيرة. إذا كانت الهدية للأب نفسه، ففكّر في شيء يفعله مع طفله أو يحتفظ به لسنوات. ربما يذكر قصة كان والده يقرؤها له، فيسعد بنسخة يقرؤها بدوره. وإن كان يحب التذكارات البسيطة، فصورة واحدة وراءها كلمات بخطّك تكفي.",
    ),
    choices: [
      {
        title: t("A story he gets to read aloud", "قصة بصوت الأب"),
        body: t(
          "Ask which book, rhyme or family story he remembers by heart, and which language he wants to share with his child. Write the giver’s name and a short dedication on the inside cover. An uncle or grandfather who told the original story could add a line of his own.",
          "اسأله أي قصة أو أهزوجة لا يزال يحفظها، وبأي لغة يحبّ أن يرويها لطفله. اكتب إهداءً قصيراً داخل الغلاف ووقّع باسمك. وإذا كان الجدّ هو الذي حكى له القصة أول مرة، فدعه يضيف كلمة بخطّه.",
        ),
      },
      {
        title: t(
          "A keepsake he can finish in his own time",
          "تذكار يُكمله على مهل",
        ),
        body: t(
          "Give him an empty photo frame with a handwritten note, or a small album with space for a caption beside each picture. He can choose the first photograph. If you already have a picture in mind, get his agreement before sending a family image to a printer.",
          "أهدِه إطاراً فارغاً ومعه رسالة بخطّك، أو ألبوماً صغيراً إلى جانب كل صورة فيه مساحة لتعليق. اترك له اختيار الصورة الأولى. وإذا أعجبتك صورة عائلية بعينها، فاستأذنه قبل إرسالها إلى محل الطباعة.",
        ),
      },
    ],
    scenarios: [
      {
        title: t(
          "His first Father’s Day falls before the family visit",
          "أول عيد أب له يسبق موعد زيارتكم",
        ),
        body: t(
          "Send the card on the day. Write one detail his child may enjoy hearing later, such as the tune he always sings. Keep the book or frame for the visit you have already agreed. The occasion can still feel personal without asking the parents to receive a parcel that morning.",
          "أرسل البطاقة يوم المناسبة. اذكر فيها تفصيلاً قد يحبّ الطفل سماعه حين يكبر، مثل اللحن الذي يدندن به أبوه. وخذ الكتاب أو الإطار معك في موعد الزيارة المتّفق عليه؛ هكذا تصله تهنئتك في يومها من دون ترتيب لتسلّم طرد في الصباح.",
        ),
      },
      {
        title: t(
          "The team is welcoming a colleague back",
          "زميل يعود إلى الدوام بعد قدوم مولوده",
        ),
        body: t(
          "Address the card to your colleague by the name he uses at work. Invite each person to sign one line. If the team wants to include a gift, ask privately whether he would enjoy a desk frame or would prefer to keep family photographs at home.",
          "اكتبوا البطاقة باسم زميلكم الذي ينادونه به في الدوام، واتركوا لكل شخص سطراً يوقّعه. وإذا رغب الفريق في إرفاق هدية، اسألوه على انفراد إن كان يحبّ وضع إطار على مكتبه أو يفضّل الاحتفاظ بصور العائلة في البيت.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "What can I give a first-time dad when the baby already has plenty of gifts?",
          "ما الهدية المناسبة للأب إذا كثرت هدايا المولود؟",
        ),
        a: t(
          "Choose one thing connected to him. A story from his childhood, a letter from a relative who remembers him as a baby, or a print of a photograph he chose can mark his own first year as a father.",
          "اختر شيئاً له صلة بالأب نفسه: قصة من طفولته، أو رسالة من قريب يتذكّره صغيراً، أو نسخة مطبوعة من صورة اختارها. بهذه الطريقة يكون له تذكار من سنته الأولى أباً.",
        ),
      },
      {
        q: t(
          "What can I write in a first Father’s Day card from the baby?",
          "ماذا أكتب في بطاقة أول عيد أب باسم الطفل؟",
        ),
        a: t(
          "Pick an ordinary moment you have actually seen. For example, “One day I’ll know all the words to the song you sing while we wait for breakfast.” Add the date so he can place the memory when he reads it again.",
          "اكتب عن لحظة عادية شهدتها بنفسك. مثلاً: «بيجي يوم وأحفظ كل كلمات الأغنية اللي تغنّيها لي ونحن ننتظر الفطور». أضف التاريخ حتى يتذكّر متى كُتبت البطاقة حين يقرؤها بعد سنوات.",
        ),
      },
      {
        q: t(
          "Should I personalise the gift with the baby’s name?",
          "هل أكتب اسم المولود على الهدية؟",
        ),
        a: t(
          "Ask for the exact spelling and the language he wants on the finished piece. If the family is still deciding on the spelling, write the message on a separate card and let him choose the inscription later.",
          "اطلب الاسم مكتوباً كما يحبّ أن يظهر على القطعة، واسأله أيّ لغة يفضّل. وإذا لم تستقرّ العائلة بعد على طريقة كتابة الاسم، فاكتب تهنئتك في بطاقة منفصلة ودع اختيار النقش إلى وقت لاحق.",
        ),
      },
    ],
    related: [
      "for-new-parents",
      "for-a-newborn",
      "for-father",
      "fathers-day",
      "for-colleague",
    ],
    sources: [
      {
        label: t(
          "Gulf News Parenting · personalised books and keepsakes for fathers in the UAE",
          "غلف نيوز · كتب وتذكارات شخصية للآباء في الإمارات",
        ),
        url: {
          en: "https://gulfnews.com/parenting/mums-dads/fathers-day-uae-11-unique-personalised-gifts-for-children-to-give-dads-this-fathers-day-1.1623771218050",
        },
      },
    ],
  },
];
