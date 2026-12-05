import type { GiftGuide } from "./gift-guide-types";

const t = (en: string, ar: string) => ({ en, ar });

export const recipientNextGiftGuides: GiftGuide[] = [
  {
    slug: "for-a-manager",
    group: "people",
    label: t("A manager or boss", "المدير أو المديرة"),
    title: t(
      "Thank-you and farewell gifts for a manager",
      "هدايا شكر ووداع للمدير أو المديرة",
    ),
    summary: t(
      "Choose a gift for your boss from one employee or the whole team. Compare a personal thank-you with a small team gift and check the workplace policy.",
      "اختر هدية لمديرك باسمك أو باسم الفريق. أفكار لرسالة شكر شخصية أو هدية مشتركة عند الوداع، وكيف تراعي سياسة جهة العمل وراحة الزملاء.",
    ),
    intro: t(
      "What did your manager do that you still remember? Perhaps they backed your first proposal or made time to teach a new team. Start the card with that moment. Before collecting money, check whether the workplace permits staff to give their manager a present and whether your manager would enjoy receiving it in front of the team.",
      "ما الموقف الذي تذكره لمديرك؟ ربما ساند أول اقتراح قدّمته أو خصّص وقتاً لتدريب فريق جديد. ابدأ البطاقة بتلك الذكرى. وقبل جمع أي مبلغ، تأكّد من سياسة الجهة بشأن هدايا الموظفين لمديرهم، وهل يفضّل مديرك استلام الهدية أمام الفريق أم على انفراد.",
    ),
    choices: [
      {
        title: t("A card with the team's own words", "بطاقة بكلمات الفريق"),
        body: t(
          "Give each colleague room for one example of something the manager helped them do. A new starter can sign a simple good wish. Include remote colleagues by collecting their messages before the card is printed.",
          "اترك لكل زميل سطراً يذكر فيه موقفاً ساعده فيه المدير. ويستطيع الموظف الجديد الاكتفاء بتمنٍّ طيّب. اطلب كلمات الزملاء الذين يعملون عن بُعد قبل طباعة البطاقة لتصل تهنئتهم أيضاً.",
        ),
      },
      {
        type: "gift-set",
        title: t("One modest gift from the group", "هدية بسيطة باسم المجموعة"),
        body: t(
          "If gifts are permitted and your manager has mentioned a favourite tea, coffee or scent, let one organiser check the exact contents of a small set. Agree the total privately and invite everyone to sign the card whether or not they contribute money.",
          "إذا كانت الهدايا مسموحة وكان مديركم قد ذكر نوعاً يحبّه من الشاي أو القهوة أو العطر، فليتولَّ أحدكم مراجعة محتويات طقم صغير. اتفقوا على المبلغ من دون إحراج أحد، ودعوا الجميع يوقّع البطاقة مهما كانت مساهمتهم.",
        ),
      },
    ],
    scenarios: [
      {
        title: t("Your review is next week", "موعد تقييمك الأسبوع المقبل"),
        body: t(
          "If your manager helped you through a difficult project, thank them for that work in a short message now. Keep a pending review, promotion or request out of the message. You can join the team's usual farewell or appreciation occasion when it comes around.",
          "إذا ساندك مديرك في مشروع صعب، اشكره الآن برسالة قصيرة تذكر ما فعله في ذلك المشروع تحديداً. اترك الحديث عن التقييم أو الترقية أو أي طلب لموعده، وشارك لاحقاً في مناسبة التكريم أو الوداع التي ينظّمها الفريق.",
        ),
      },
      {
        title: t(
          "The manager is leaving two offices",
          "مديرة تودّع فريقين في مدينتين",
        ),
        body: t(
          "Ask one person in each office for a memory and combine the messages into a single booklet. Check which farewell your manager will attend before arranging the handover. A digital copy lets the other office take part even when the travel dates change.",
          "اطلب من أحد الزملاء في كل مكتب جمع ذكريات الفريق، واجمعوها في كتيّب واحد. تحقّقوا أي حفل وداع ستحضره المديرة قبل ترتيب تسليم الهدية. وتتيح نسخة رقمية للمكتب الآخر المشاركة حتى لو تغيّر موعد السفر.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "What can I give my boss on my own?",
          "ماذا أقدّم لمديري إذا كانت الهدية منّي وحدي؟",
        ),
        a: t(
          "A handwritten thank-you with a specific example works well from one employee. If you also want to give an item, first ask the person responsible for your workplace gift policy what is permitted between employees and their supervisors.",
          "رسالة شكر بخطّك تذكر فيها موقفاً محدّداً تصلح تماماً لهدية فردية. وإذا أردت إرفاق قطعة بها، فاسأل المسؤول عن سياسة الهدايا في جهتك عمّا تسمح به بين الموظف ومديره المباشر.",
        ),
      },
      {
        q: t(
          "Does a team gift have to cost the same amount per person?",
          "هل يجب أن يدفع جميع الزملاء المبلغ نفسه؟",
        ),
        a: t(
          "Let colleagues decide privately whether and how much to contribute. Choose the gift after the organiser knows the total. The card can carry everyone's good wishes, including someone who is on leave or has just joined.",
          "اترك لكل زميل حرية المشاركة وتحديد مبلغ يناسبه من دون إعلان المبالغ. اختاروا الهدية بعد أن يعرف المنظّم الحصيلة. ويمكن أن تحمل البطاقة تهنئة الجميع، حتى الزميل الذي في إجازة أو انضمّ حديثاً.",
        ),
      },
      {
        q: t(
          "Can a Dubai government manager accept a farewell present?",
          "هل يمكن تقديم هدية وداع لمدير في جهة حكومية بدبي؟",
        ),
        a: t(
          "Dubai Government's employee code restricts gifts of material value. Ask the relevant entity about its procedure before collecting money. If the office permits a farewell message, colleagues can each contribute a signed memory.",
          "يتضمّن ميثاق السلوك الوظيفي لموظفي حكومة دبي ضوابط على قبول الهدايا ذات القيمة الماديّة. اسأل الجهة المعنيّة عن الإجراء المتّبع قبل جمع أي مساهمات. وإذا سمح المكتب برسالة وداع، فليكتب كل زميل ذكرى ويوقّعها.",
        ),
      },
    ],
    related: ["for-colleague", "group-gift", "retirement", "for-a-mentor"],
    sources: [
      {
        label: t(
          "Dubai Legislation Portal · Dubai Government employee code",
          "بوابة دبي التشريعية · ميثاق السلوك الوظيفي لموظفي حكومة دبي (بالإنجليزية)",
        ),
        url: {
          en: "https://dlp.dubai.gov.ae/Legislation%20Reference/2020/Executive%20Council%20Resolution%20No.%20%2812%29%20of%202020%20Approving%20Professional%20Conduct.html",
        },
      },
    ],
  },
  {
    slug: "for-a-mentor",
    group: "people",
    label: t("A mentor", "المرشد أو المرشدة"),
    title: t("Thank-you gifts for a mentor", "هدايا شكر لمن أرشدك في مسيرتك"),
    summary: t(
      "Thank a career, academic or business mentor with an update that shows what their advice changed. Find gift ideas for a final meeting or a first milestone.",
      "اشكر مرشدك في الدراسة أو العمل أو مشروعك برسالة تروي أثر نصيحته. أفكار لهدية في اللقاء الأخير أو عند تحقيق أول إنجاز بعد انتهاء الإرشاد.",
    ),
    intro: t(
      "The most personal part of a mentor's gift is often news only you can give them. Tell them what happened after the introduction they made, where you tried the advice they gave, or which page of your finished project carries their influence. That gives you something worth putting in the envelope.",
      "أجمل ما قد تهديه لمرشدك خبر لا يعرفه إلا منك. أخبره إلى أين أوصلك التعارف الذي رتّبه، وأين جرّبت نصيحته، أو أي صفحة من مشروعك النهائي تحمل أثر ملاحظاته. عندها يصبح لديك ما يستحق أن تضعه في الظرف.",
    ),
    choices: [
      {
        title: t(
          "A finished piece of work and a short dedication",
          "ثمرة العمل مع إهداء قصير",
        ),
        body: t(
          "Pick one page, photograph or public link that shows the result. In a short note, name one suggestion you used and what improved. A page your mentor can understand at a glance is easier to enjoy than an entire slide deck.",
          "اختر صفحة أو صورة أو رابطاً منشوراً يُظهر النتيجة. اذكر في سطرين الاقتراح الذي أخذت به وما الذي تحسّن. يسهل على المرشد أن يستمتع بصفحة واضحة المعنى حتى لو لم يتّسع وقته لقراءة العرض كاملاً.",
        ),
      },
      {
        title: t(
          "A book connected to a conversation you shared",
          "كتاب يعيدكما إلى حديث جمعكما",
        ),
        body: t(
          "If your mentor talked about a particular writer or topic, check whether they already own the title. Add a removable bookmark recalling the conversation. A borrowed book they lent you can serve the same purpose when you return it with your note.",
          "إذا حدّثك مرشدك عن كاتب أو موضوع بعينه، فتحقّق هل يملك الكتاب قبل شرائه. ضع فاصلاً ورقياً تذكّر فيه حديثكما. وإذا كان قد أعارك كتاباً، فأعده إليه مع رسالة تذكر فيها الفكرة التي بقيت معك بعد القراءة.",
        ),
      },
    ],
    scenarios: [
      {
        title: t(
          "Your last mentoring session is this week",
          "هذا الأسبوع آخر جلسة إرشاد",
        ),
        body: t(
          "Bring a short list of what you tried since your first meeting. Read out one thing that changed the way you work. If a project is still in progress, ask whether they would like a brief update when it reaches its next milestone.",
          "احضر ومعك قائمة قصيرة بما جرّبته منذ اللقاء الأول. احكِ عن شيء واحد غيّر طريقة عملك. وإذا كان المشروع مستمراً، فاسأل المرشد إن كان يرغب في رسالة مختصرة حين تبلغ المرحلة المقبلة.",
        ),
      },
      {
        title: t(
          "You received your first offer months later",
          "وصلك أول عرض عمل بعد أشهر",
        ),
        body: t(
          "Write while the news is fresh. Recall the question you practised together and tell them where it helped in the interview. A mentor in another country can receive this by email on the day itself. Ask before sending a parcel to their office or home.",
          "اكتب فيما فرحة الخبر حاضرة. ذكّر مرشدك بسؤال تدرّبتما عليه واشرح كيف أفادك في المقابلة. لو كان في بلد آخر، فستصله الرسالة الإلكترونية في اليوم نفسه. واستأذنه قبل إرسال أي طرد إلى منزله أو مكتبه.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "What should I write in a mentor thank-you card?",
          "ماذا أكتب في بطاقة شكر للمرشد؟",
        ),
        a: t(
          "Name the advice, then describe one result. For example, ‘You told me to show the sketch before the numbers. At my next presentation the client understood the idea straight away. I still use that sequence.’ Finish with your own good wish.",
          "اذكر النصيحة ثم نتيجتها. مثلاً «أشرت عليّ أن أبدأ بالرسم قبل الأرقام. في العرض التالي فهم العميل الفكرة من البداية، ومن يومها أعرضها بهذه الطريقة». اختم بتمنٍّ تعبّر عنه بكلماتك أنت.",
        ),
      },
      {
        q: t(
          "Can several mentees thank the same mentor together?",
          "كيف نشكر مرشدة ساعدتنا جميعاً؟",
        ),
        a: t(
          "Ask each person for one lesson in their own words and collect them on separate cards. Include names so she can connect each story to the person. Someone who has left the programme can send a line to print with the others.",
          "اطلب من كل شخص أن يكتب بأسلوبه درساً واحداً تعلّمه منها، واجمعوا الكلمات على بطاقات تحمل أسماء أصحابها حتى تربط المرشدة كل حكاية بصاحبها. ومن غادر البرنامج يستطيع إرسال كلمته لتُطبع مع البقية.",
        ),
      },
      {
        q: t(
          "What if my mentor is still grading or assessing my work?",
          "ماذا لو كان مرشدي لا يزال يقيّم عملي؟",
        ),
        a: t(
          "Thank them in words and check the programme's policy before offering a purchased gift. For a supervised project, share only material you have permission to show. An update about your progress can be complete in two or three sentences.",
          "اشكره بالكلام وراجع سياسة البرنامج قبل تقديم هدية مشتراة. وإذا كان مشروعك تحت الإشراف، فلا تشارك منه إلا ما لديك إذن بعرضه. تكفي جملتان أو ثلاث تشرح فيها أين وصلت بفضل توجيهه.",
        ),
      },
    ],
    related: ["thank-you", "for-teacher", "graduation", "for-a-manager"],
    sources: [
      {
        label: t(
          "University of California, San Francisco · Following up with a mentor",
          "جامعة كاليفورنيا في سان فرانسيسكو · التواصل مع المرشد بعد النصيحة (بالإنجليزية)",
        ),
        url: {
          en: "https://career.ucsf.edu/news/how-do-i-build-a-relationship-with-my-mentor",
        },
      },
    ],
  },
  {
    slug: "for-a-partner",
    group: "people",
    label: t("A partner or fiancé", "شريك الحياة أو الخطيب"),
    title: t(
      "Gifts for a boyfriend, girlfriend or fiancé",
      "أفكار هدايا للحبيب والحبيبة والخطيب والخطيبة",
    ),
    summary: t(
      "Choose a personal gift for a boyfriend, girlfriend, fiancé or fiancée. Use a familiar scent or a piece they wear to plan a first birthday or engagement gift.",
      "اختر هدية للحبيب أو الحبيبة أو الخطيب أو الخطيبة من عطر تعرفه أو قطعة يلبسها الطرف الآخر. أفكار لأول عيد ميلاد معاً وللفترة التي تسبق الزواج.",
    ),
    intro: t(
      "Think of something your partner has chosen twice. The scent they went back to, the chain they put on for dinner, or the café they wanted to visit again gives you a starting point. For a first gift, a small choice with a story you both recognise can feel surprisingly personal.",
      "تذكّر شيئاً عاد شريكك واختاره مرّة ثانية؛ عطراً رجع لتجربته، أو سلسلة يلبسها عند الخروج للعشاء، أو مقهى اقترح أن تزوراه مجدداً. حتى الهدية الأولى يمكن أن تكون بسيطة وشخصية إذا ارتبطت بتفصيل تتذكّرانه معاً.",
    ),
    choices: [
      {
        type: "jewellery",
        title: t(
          "A piece that goes with their everyday jewellery",
          "قطعة تنسجم مع الحليّ التي يلبسها شريكك",
        ),
        body: t(
          "Look at whether they wear a short chain or a longer pendant, and which metal colour they reach for. For earrings, check whether they wear pierced styles or clips. Save a ring for a time when its meaning and the correct size are clear to you both.",
          "لاحظ هل يفضّل شريكك سلسلة قصيرة أم تعليقة طويلة، وأي لون معدني يكثر من لبسه. وللأقراط تحقّق هل يلبس الطرف الآخر أقراطاً للثقب أم بالمشبك. أمّا الخاتم فاختر له وقتاً يكون فيه المقاس والمعنى الذي يحمله واضحَين لكليكما.",
        ),
      },
      {
        type: "attar",
        title: t(
          "A fragrance from a moment you remember together",
          "عطر من موقف تتذكّرانه معاً",
        ),
        body: t(
          "A bottle your partner finished is a good clue. Check the edition and whether it was a spray or a wearable oil before matching it. If the memory is of trying scents together, repeat the outing and let them choose which one comes home.",
          "الزجاجة التي استعملها شريكك حتى آخر قطرة دليل جيّد. تأكّد من الإصدار ومن شكل العطر، بخّاخاً كان أم دهناً مخصّصاً للتعطّر. وإذا كانت الذكرى في تجربة العطور معاً، فكرّرا المشوار وليختر بنفسه الرائحة التي سترافقه إلى البيت.",
        ),
      },
    ],
    scenarios: [
      {
        title: t(
          "The first birthday you are celebrating together",
          "أول عيد ميلاد تحتفلان به معاً",
        ),
        body: t(
          "If you've only recently started seeing each other, revisit something from your first few outings. Reserve time for the walk you never finished or bring a postcard from the place you met. Add a short message about why you remember that day.",
          "إذا كان التعارف حديثاً، فاستعد تفصيلاً من مشاويركما الأولى. خصّص وقتاً لتكملا نزهة انقطعت، أو أحضر بطاقة من المكان الذي جمعتكما فيه الصدفة. وأضف كلمات قصيرة عن سبب بقاء ذلك اليوم في بالك.",
        ),
      },
      {
        title: t(
          "You want a gift for your fiancée before the wedding",
          "تريد هدية لخطيبتك قبل الزفاف",
        ),
        body: t(
          "Ask which occasion she pictures wearing it for. A pendant for an ordinary workday may suit her better than another piece for the ceremony. If the family is already planning jewellery, check what has been chosen before adding a matching piece.",
          "اسألها متى تتخيّل أنها ستلبس القطعة. قد تفرح بتعليقة ترافقها في يوم العمل أكثر من قطعة أخرى للحفل. وإذا كانت العائلة ترتّب حليّ الزفاف، فاستفسر عمّا اختير بالفعل قبل أن تبحث عن قطعة تكمّله.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "What can I give my boyfriend if he says he needs nothing?",
          "ماذا أهدي خطيبي أو حبيبي إذا قال إنه لا يحتاج شيئاً؟",
        ),
        a: t(
          "Ask whether he would enjoy choosing an experience together. You could plan breakfast at a place he saved or print one picture from a trip you shared. If he specifically asked to skip presents, agree how you will mark the day together.",
          "اسأله إن كان يُسعده أن تختارا تجربة معاً. يمكنك ترتيب فطور في مكان حفظ اسمه أو طباعة صورة واحدة من رحلة جمعتكما. وإذا طلب صراحةً أن تمر المناسبة من دون هدايا، فاتفقا على طريقة تحتفلان بها معاً.",
        ),
      },
      {
        q: t(
          "How do I choose a surprise for my girlfriend without her ring size?",
          "كيف أختار هدية مفاجئة لحبيبتي من دون معرفة مقاس الخاتم؟",
        ),
        a: t(
          "Consider a necklace if you can compare it with a length she likes. If she wears earrings, a familiar style of fastening makes a practical starting point. A day spent choosing a piece together also keeps part of the surprise in your hands.",
          "فكّر في قلادة يمكنك مقارنة طولها بقلادة تحبّها. وإذا كانت تضع الأقراط، فابدأ بنوع الإغلاق الذي ترتاح له. ويمكنك أن تجعل المفاجأة في تنظيم مشوار تختاران فيه القطعة معاً.",
        ),
      },
      {
        q: t(
          "What works for a partner living in another emirate?",
          "ما الهدية المناسبة لشريك يعيش في إمارة أخرى؟",
        ),
        a: t(
          "Check which address and day suit them, especially if receiving a parcel at work would spoil the surprise. A card in your handwriting can travel with the gift. Confirm the handover window with the seller before setting a time to open it together.",
          "اسأل أي عنوان ويوم يناسبانه، خصوصاً إذا كان وصول الطرد إلى المكتب يُفسد المفاجأة. أرفق بطاقة بخطّك، وتحقّق من موعد الاستلام مع البائع قبل أن تتفقا على ساعة تفتحان فيها الهدية معاً.",
        ),
      },
    ],
    related: [
      "anniversary",
      "valentines-day",
      "engagement",
      "without-knowing-their-size",
    ],
    sources: [
      {
        label: t(
          "GIA · Choosing surprise jewellery for someone else",
          "معهد الأحجار الكريمة الأميركي · اختيار المجوهرات هدية مفاجئة (بالإنجليزية)",
        ),
        url: {
          en: "https://4cs.gia.edu/en-us/blog/buying-her-jewelry-diamond-holiday-guide/",
        },
      },
    ],
  },
  {
    slug: "for-a-child",
    group: "people",
    label: t("A child", "طفل أو طفلة"),
    title: t(
      "Gift ideas for a child in the UAE",
      "أفكار هدايا للأطفال في الإمارات",
    ),
    summary: t(
      "Choose a children's birthday or Eid gift by age, interests and what the family already has. Compare a story to share, a planned outing and individual sibling gifts.",
      "اختر هدية عيد أو عيد ميلاد لطفل بحسب عمره واهتماماته وما لديه في البيت. أفكار لقصة تقرآنها معاً أو مشوار عائلي أو هدية لكل أخ وأخت.",
    ),
    intro: t(
      "Ask the grown-up who knows the child best two questions. What are they interested in this week, and what do they already own? A child fascinated by the sea might like a book about turtles, while their sibling would rather draw the boats they saw at the waterfront. Their answers are more useful than a list organised by gender.",
      "اسأل أحد الوالدين عمّا يشغل بال الطفل هذه الأيام وعمّا يملكه في البيت. قد يحبّ طفل مولع بالبحر كتاباً عن السلاحف، فيما تفضّل أخته رسم القوارب التي رأتها على الكورنيش. ومن هذه التفاصيل تستطيع أن تختار لكلٍّ منهما هدية تخصّه.",
    ),
    choices: [
      {
        title: t(
          "A story for the way they read now",
          "قصة تناسب طريقتهم في القراءة اليوم",
        ),
        body: t(
          "Ask whether the child likes to read alone, listen to someone read, or tell the story from the pictures. Find out which language they enjoy for stories. For a child who looks forward to your visits, write the date of your next reading afternoon on a bookmark.",
          "اسأل هل يفضّل الطفل القراءة وحده، أم سماع القصة، أم أن يحكيها بطريقته من الصور. وتعرّف إلى اللغة التي يحبّ سماع الحكايات بها. وإذا كان ينتظر زيارتك، فاكتب على فاصل الكتاب موعد الجلسة التي ستقرآن فيها معاً.",
        ),
      },
      {
        title: t(
          "An outing the family can put in the calendar",
          "مشوار تستطيع العائلة تحديد موعده",
        ),
        body: t(
          "Agree a day and a place with the parent before making a little invitation for the child. For a young reader, Abu Dhabi Children's Library at the Cultural Foundation is one possible destination. Check the venue's current visitor information and any arrangements for the activity you have in mind.",
          "اتفق مع أحد الوالدين على المكان واليوم، ثم اصنع دعوة صغيرة باسم الطفل. ولطفل يحبّ القراءة يمكن اختيار مكتبة أبوظبي للأطفال في المجمّع الثقافي. تحقّق من معلومات الزيارة الحالية وأي ترتيبات تخص النشاط الذي تخطّطون له.",
        ),
      },
    ],
    scenarios: [
      {
        title: t(
          "Two children will open their Eid gifts together",
          "طفلان سيفتحان هديتي العيد معاً",
        ),
        body: t(
          "Make up a separate, named parcel for each child. One sibling could get a picture story to read aloud and the other the next book in a series. Ask which volumes the family already owns. Similar wrapping and a personal note make both gifts feel equally considered.",
          "جهّز لكل طفل هدية باسمه. قدّم للأصغر قصة مصوّرة تقرآنها بصوت مرتفع، ولأخيه الجزء التالي من سلسلة يتابعها. اسأل الأهل عن الأجزاء الموجودة لديهم. واختر تغليفاً متقارباً وبطاقة خاصة لكل واحد ليشعر كلاهما بأنك فكّرت فيه.",
        ),
      },
      {
        title: t(
          "The birthday invitation came through the school",
          "دعوة عيد ميلاد من زميل في المدرسة",
        ),
        body: t(
          "If you barely know the family, ask the inviting parent for one current interest and whether the invitation includes a gift preference. When considering a toy, check the manufacturer's age guidance and the child's abilities. A gift receipt is useful if classmates have chosen the same thing.",
          "إذا لم تكن تعرف العائلة جيداً، فاسأل أحد الوالدين عن اهتمام واحد يحبه الطفل الآن، وراجع الدعوة فقد تذكر رغبة بشأن الهدايا. وعند اختيار لعبة، راجع الفئة العمرية التي يحدّدها المصنّع وفكّر في قدرات الطفل. وقد يفيد إيصال الاستبدال إذا تكررت الهدية من زميل آخر.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "How do I choose if I know the child's age but not their interests?",
          "كيف أختار إن كنت أعرف عمر الطفل فقط؟",
        ),
        a: t(
          "Ask for a favourite character, activity or story language. For a toy, use the age guidance on the packaging and check with the parent that it suits the child. For a book, ask whether they enjoy pictures, short chapters or being read to.",
          "اسأل عن شخصية محبّبة أو نشاط يطلبه الطفل باستمرار أو لغة يحبّ أن يسمع بها القصص. وللّعبة راجع العمر على العبوة وتأكد مع الأهل أنها تناسبه. أمّا للكتاب، فاسأل هل يفضّل الصور أو الفصول القصيرة أو أن يقرأ له أحد.",
        ),
      },
      {
        q: t(
          "What can I give a child who already has lots of toys?",
          "ماذا أهدي طفلاً لديه ألعاب كثيرة؟",
        ),
        a: t(
          "Offer a specific afternoon together. Choose a library visit, a drawing session or a favourite family outing with the parent's agreement. Give the child a card showing where you will go and when, so they have something to look forward to.",
          "قدّم موعداً محدّداً تقضيانه معاً، مثل زيارة للمكتبة أو جلسة رسم أو مشوار يحبّه الطفل وتوافق عليه العائلة. أعطِه بطاقة فيها المكان واليوم ليصبح لديه موعد ينتظره بفرح.",
        ),
      },
      {
        q: t(
          "Should I choose a shared gift or one gift per child?",
          "هل أختار هدية مشتركة أم هدية لكل طفل؟",
        ),
        a: t(
          "A shared outing works if everyone can join comfortably on the same day. Individual presents make sense for different ages or interests, or when cousins are returning to different homes after the celebration. Put each child's name on their card.",
          "يناسب المشوار المشترك الأطفال حين يستطيع الجميع المشاركة براحة في اليوم نفسه. أمّا إذا اختلفت أعمارهم أو هواياتهم، أو كان أبناء العمومة سيعودون إلى بيوت مختلفة بعد المناسبة، فاختر لكل طفل هدية وبطاقة تحمل اسمه.",
        ),
      },
    ],
    related: [
      "birthday",
      "eid",
      "for-siblings",
      "for-a-teenager",
      "becoming-an-older-sibling",
    ],
    sources: [
      {
        label: t(
          "Cultural Foundation · Abu Dhabi Children's Library",
          "المجمّع الثقافي · مكتبة أبوظبي للأطفال",
        ),
        url: {
          en: "https://culturalfoundation.ae/en/library",
          ar: "https://culturalfoundation.ae/ar/library",
        },
      },
      {
        label: t(
          "US Consumer Product Safety Commission · Choosing toys",
          "هيئة سلامة المنتجات الاستهلاكية الأميركية · اختيار الألعاب (بالإنجليزية)",
        ),
        url: {
          en: "https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Toys",
        },
      },
    ],
  },
];
