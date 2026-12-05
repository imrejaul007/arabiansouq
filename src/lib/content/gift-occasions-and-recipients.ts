import type { GiftGuide } from "./gift-guide-types";

const t = (en: string, ar: string) => ({ en, ar });

export const occasionAndRecipientGuides: GiftGuide[] = [
  {
    slug: "for-her",
    group: "people",
    label: t("Gifts for her", "هدايا لها"),
    title: t("Arabian gift ideas for her", "أفكار هدايا عربية لها"),
    summary: t(
      "Choose between attar, jewellery and an abaya using details she already knows she likes. Compare a surprise gift with a piece you choose together.",
      "عطر زيتي أم قطعة مجوهرات أم عباية؟ اختاري هدية من التفاصيل التي تعرفين أنها تحبّها، واعرفي متى تتركين لها اختيار القطعة بنفسها.",
    ),
    intro: t(
      "If the brief is simply “a gift for her”, think of the last time she pointed something out to you. A jasmine scent she wanted to try, a pendant she saved or the cut of an abaya she admired gives you a place to begin. How certain you are about that detail helps decide how much of the gift to keep a surprise.",
      "إذا كان كل ما تعرفه أنك تريد هدية لها، فتذكّر آخر شيء لفت نظرها وأخبرتك عنه. لعلّها حفظت صورة قلادة، أو سألت عن عطر ياسمين، أو أعجبتها قصّة عباية. من هنا يبدأ الاختيار، وبحسب ما تعرفه عن ذوقها تقرّر أيّ التفاصيل تتركها مفاجأة.",
    ),
    choices: [
      {
        type: "attar",
        title: t(
          "When she remembers a scent by name",
          "إذا كانت تذكر العطر بالاسم",
        ),
        body: t(
          "Find out whether she meant a particular perfume or a note she enjoys in several perfumes. For an exact favourite, match the name, concentration or format, and bottle size. For a new attar, use the note as a starting point and let her read the rest of the scent description.",
          "اسأل إن كانت تقصد عطراً بعينه أو نفحة تحبّها في أكثر من عطر. للهدية المألوفة طابق اسم العطر ونوعه وحجم العبوة. أما إذا كانت تودّ تجربة عطر زيتي جديد، فابدأ بالنفحة التي تحبها واقرأ معها بقية وصفه.",
        ),
      },
      {
        type: "jewellery",
        title: t(
          "When her saved pieces have something in common",
          "إذا لاحظت تفصيلاً يتكرّر في القطع التي تعجبها",
        ),
        body: t(
          "Look at two or three pieces she has picked herself. A small round pendant on a plain chain tells you more than the word “gold”. Check the material, finish and length against the piece you have in mind, particularly if she has said which metals she wears.",
          "انظر إلى قطعتين أو ثلاث اختارتهما بنفسها. تعليقة مستديرة صغيرة على سلسلة ناعمة تخبرك عن ذوقها أكثر من كلمة «ذهبي». قارن الخامة والتشطيب وطول السلسلة، خصوصاً إذا سبق أن حدّدت لك المعادن التي تلبسها.",
        ),
      },
      {
        type: "abaya",
        title: t(
          "When she has already chosen the cut",
          "إذا كانت قد اختارت القصّة",
        ),
        body: t(
          "If she sent you a particular abaya, save the exact link, colour and size before the conversation moves on. An open abaya and a closed one can look similar in a photograph and serve quite different purposes in her wardrobe.",
          "إذا أرسلت لك عباية معيّنة، احتفظ برابطها واللون والمقاس الذي أعجبها. قد تتشابه صورتا العباية المفتوحة والمغلقة، وكل واحدة منهما تناسب طريقة مختلفة في اللبس.",
        ),
      },
    ],
    scenarios: [
      {
        title: t(
          "Her birthday is next week and you have one screenshot",
          "بقي أسبوع على عيد ميلادها وعندك صورة واحدة",
        ),
        body: t(
          "Open the screenshot and ask what caught her eye. If she says it was the green stone, another green piece might work. If it was the way the chain sat above a neckline, the measurement matters more. A brief conversation can give you enough room to choose a surprise she will recognise.",
          "اعرض عليها الصورة واسألها ما الذي شدّها. إن قالت الحجر الأخضر، فقد تعجبها قطعة أخرى بنفس اللون. وإن أشارت إلى مكان السلسلة عند ياقة الفستان، فالأهم طولها. جواب صغير قد يترك لك مساحة تختار فيها مفاجأة وتشعر هي أنك فهمت ذوقها.",
        ),
      },
      {
        title: t(
          "Giving an outing as part of the present",
          "إذا كانت الطلعة جزءاً من الهدية",
        ),
        body: t(
          "Choose a day to look at two pieces together and tell her the amount you would like to spend before you go. She can try the sleeve or see the pendant against the clothes she wears. You can still surprise her with a card about why you wanted that afternoon together.",
          "اتفقا على يوم لمشاهدة قطعتين معاً، واذكر لها الميزانية التي تناسبك قبل الطلعة. هكذا تجرّب الكمّ أو ترى كيف تبدو القلادة مع ملابسها. واترك لها في البطاقة سبب رغبتك في قضاء هذا الوقت معها.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "What if I only know her favourite colour?",
          "ماذا أختار إذا كنت أعرف لونها المفضّل فقط؟",
        ),
        a: t(
          "Show her two pieces in that colour with different shapes. Which one she points to tells you whether a small detail or a bold shape is the part she would actually wear.",
          "أرها قطعتين باللون نفسه وبشكلين مختلفين. من اختيارها ستعرف إن كانت تميل إلى تفصيل بسيط أو إلى قطعة بارزة تلبسها فعلاً.",
        ),
      },
      {
        q: t(
          "Can I give jewellery without knowing her ring size?",
          "هل أقدر أهديها مجوهرات وأنا ما أعرف مقاس الخاتم؟",
        ),
        a: t(
          "A necklace can work if you know the length she likes. Check whether the listing includes the chain or only the pendant, and compare the full chain length with one she wears.",
          "تصلح القلادة إذا كنت تعرف الطول الذي تحبه. تأكّد هل يشمل الوصف السلسلة أم التعليقة وحدها، وقارن طول السلسلة كاملة بواحدة تلبسها.",
        ),
      },
      {
        q: t(
          "How do I choose for someone who rarely wears fragrance?",
          "ماذا أهدي من نادراً ما تتعطّر؟",
        ),
        a: t(
          "Follow what she uses on an ordinary day. A piece of jewellery she has picked out or an abaya she wants to try gives you a clearer lead than a fragrance chosen for the occasion.",
          "انتبه لما تستخدمه في يوم عادي. قطعة مجوهرات اختارتها أو عباية ترغب في تجربتها تدلّك على شيء تحبّه أكثر من شراء عطر لمجرد وجود مناسبة.",
        ),
      },
    ],
    related: [
      "for-sister",
      "for-wife",
      "for-mother",
      "for-someone-who-doesnt-wear-perfume",
    ],
  },
  {
    slug: "for-him",
    group: "people",
    label: t("Gifts for him", "هدايا له"),
    title: t("Arabian gift ideas for him", "أفكار هدايا عربية له"),
    summary: t(
      "Find a gift for him by how he uses fragrance. Compare wearable oud oil, wood for his mabkhara and a personal tasbih, with questions for first-time buyers.",
      "اختر هدية له على حسب ما يستعمله فعلاً. قارن بين دهن العود للتعطّر وخشب العود لمبخرته والمسبحة الشخصية، واعرف ما تسأل عنه قبل الشراء.",
    ),
    intro: t(
      "Does he put on a drop of oud before he goes out, light his mabkhara when guests arrive, or leave fragrance to someone else? Each answer leads to a different gift. Start with the part of his day you know first-hand, even if it is simply the tasbih he likes to carry.",
      "هل يضع نقطة دهن عود قبل أن يخرج، أم يجهّز المبخرة عند وصول الضيوف، أم يفضّل الهدايا البعيدة عن العطور؟ لكلّ جواب هدية مختلفة. ابدأ بتفصيل تعرفه من يومه، ولو كان المسبحة التي يحب حملها.",
    ),
    choices: [
      {
        type: "dehn-al-oud",
        title: t("For the man who wears oud oil", "لمن يتعطّر بدهن العود"),
        body: t(
          "Ask him to show you a bottle he has nearly finished. Note the name and volume and ask which part of the scent he looks forward to. Those details help you choose between replacing the bottle and giving him a different oil to explore.",
          "اطلب منه أن يريك عبوة أوشكت على النفاد. دوّن الاسم والحجم واسأله عمّا يعجبه في رائحتها. بذلك تعرف إن كان يترقّب عبوة ثانية من الدهن نفسه أو يودّ تجربة رائحة مختلفة.",
        ),
      },
      {
        type: "oud",
        title: t(
          "For the host who chooses his own wood",
          "لمن يختار خشب العود لمجلسه",
        ),
        body: t(
          "Find the name on a pack he has used and compare the weight in grams. A new selection with a different description can be interesting if he likes comparing woods. For a favourite he burns often, the exact pack may be the more welcome choice.",
          "تعرّف إلى اسم العبوة التي استخدمها وقارن الوزن بالجرام. من يستمتع بمقارنة الأخشاب قد يحب صنفاً مختلفاً بصفات واضحة. أما إذا كان يعود إلى صنف بعينه كل مرة، فقد يفرحه أن يحصل على عبوة منه.",
        ),
      },
      {
        type: "tasbih",
        title: t(
          "For someone who already carries a tasbih",
          "لمن يحمل مسبحة بالفعل",
        ),
        body: t(
          "Look at the scale of the beads in his hand and whether he carries the strand in a pocket or keeps it beside his chair. Compare the stated bead size, strand length and material with the one he enjoys using.",
          "لاحظ حجم الحبّات في يده وأين يضع المسبحة، في الجيب أم إلى جوار مقعده. قارن مقاس الحبّة وطول المسبحة وخامتها بمسبحة يرتاح لها.",
        ),
      },
    ],
    scenarios: [
      {
        title: t(
          "He says he likes oud, but you have never seen him use it",
          "يقول إنه يحب العود ولم ترَه يستخدمه",
        ),
        body: t(
          "Ask where he last enjoyed it. If the answer is the fragrance someone was wearing, show him a wearable oil and a spray and ask which he uses. If he remembers a scent from a gathering, ask who handled the burner. Liking a room's scent can be enough reason to enjoy a visit without wanting a burner at home.",
          "اسأله أين شمّ العود الذي أعجبه. إذا كان عطر شخص قابله، فاسأله إن كان يستخدم الدهن أو البخاخ. وإن ذكر مجلساً زاره، فاسأل من كان يبخّر فيه. ربما أحبّ رائحة المجلس ويستمتع بها في الزيارة، من دون أن يرغب في اقتناء مبخرة لنفسه.",
        ),
      },
      {
        title: t(
          "Two relatives want to give him the same thing",
          "إذا أراد شخصان من العائلة إهداءه الشيء نفسه",
        ),
        body: t(
          "Agree which person will check the bottle name with him and who will write the card. If he has a regular favourite and enjoys trying new scents, one giver can replace the favourite while the other invites him to choose the next scent together. He gets two different experiences even with one interest.",
          "اتفقا على من يتأكّد من اسم العبوة ومن يكتب البطاقة. إذا كان له عطر ثابت ويحب تجربة الجديد، يستطيع أحدكما إهداءه عبوة من مفضّله، ويصحبه الآخر لاختيار عطر يجربه. هكذا تتنوّع الهديتان مع أن اهتمامه واحد.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "Which details should I ask for if he sends a bottle photo?",
          "ما التفاصيل التي أطلبها إذا أرسل صورة العبوة؟",
        ),
        a: t(
          "Ask for a clear photo of the name and size, including any words that distinguish the oil from a spray or a different version. The colour of the box alone is easy to misremember.",
          "اطلب صورة واضحة للاسم والحجم وأي عبارة تميّز الدهن عن البخاخ أو عن إصدار آخر. من السهل أن يلتبس لون العلبة بغيرها.",
        ),
      },
      {
        q: t(
          "Is there a gift he can use without a mabkhara?",
          "هل توجد هدية يستخدمها من دون مبخرة؟",
        ),
        a: t(
          "If he likes personal fragrance, choose a finished wearable attar or oud oil he recognises. If fragrance is incidental to him, ask whether a tasbih in the bead size he likes would be more useful.",
          "إن كان يحب العطور الشخصية، فاختر عطراً زيتياً جاهزاً للتعطّر أو دهن عود يعرفه. وإن كانت العطور لا تشغله، فاسأله عن مسبحة بحجم الحبّات الذي يفضّله.",
        ),
      },
      {
        q: t(
          "He already has several bottles. Should I buy a larger one?",
          "عنده عدة عبوات، هل أختار حجماً أكبر؟",
        ),
        a: t(
          "Check which bottle he is actually finishing. A larger size makes sense for a scent he uses repeatedly. For one he wears only occasionally, ask if he would prefer a smaller bottle or another kind of gift.",
          "لاحظ أي عبوة قاربت على النفاد. الحجم الأكبر يناسب رائحة يكثر من استخدامها. أما العطر الذي يضعه أحياناً، فاسأله إن كان يفضّل منه عبوة صغيرة أو هدية من نوع آخر.",
        ),
      },
    ],
    related: ["for-father", "for-brother", "for-husband", "for-oud-lovers"],
  },
  {
    slug: "for-the-bride",
    group: "occasion",
    label: t("For the bride", "للعروس"),
    title: t("Personal wedding gifts for the bride", "هدايا زواج شخصية للعروس"),
    summary: t(
      "Choose a wedding gift the bride can wear or enjoy after the celebrations. Check outfit details, jewellery length and the right moment to give it.",
      "اختاري هدية زواج للعروس تلبسها في مناسبة تحبّها أو تستمتع بها بعد الاحتفالات. راجعي تفاصيل الإطلالة ومقاس القطعة ووقت تقديمها.",
    ),
    intro: t(
      "A gift for the bride can be just for her, even when the couple receives a shared wedding present. Ask one question first. Does she hope to wear the piece during the wedding celebrations, or would she enjoy opening it once the guests have gone? The timing changes what she needs from you.",
      "يمكن أن تكون للعروس هدية تخصّها وحدها إلى جانب هدية الزواج المشتركة. ابدئي بسؤال واحد. هل تودّ ارتداء القطعة في إحدى المناسبات، أم يسرّها فتحها بهدوء بعد انصراف الضيوف؟ جوابها يساعدك على اختيار الهدية وموعد تقديمها.",
    ),
    choices: [
      {
        type: "jewellery",
        title: t("A piece for a specific outfit", "قطعة لإطلالة محدّدة"),
        body: t(
          "Ask the bride which neckline and earrings she has planned before choosing a necklace. If the outfit is already complete, pick a piece for a dinner or visit after the wedding. Check the actual pendant dimensions so she can picture it against a simpler outfit.",
          "اسألي العروس عن فتحة الفستان والأقراط التي جهّزتها قبل اختيار عقد. إذا كانت الإطلالة مكتملة، فاختاري قطعة لعشاء أو زيارة بعد العرس. اقرئي أبعاد التعليقة لتتخيّلي كيف ستبدو مع ملابس أبسط.",
        ),
      },
      {
        type: "attar",
        title: t("An oil for the memory of the day", "دهن يذكّرها بيوم مميّز"),
        body: t(
          "If she has already chosen her wedding fragrance, leave that choice with her. A wearable oil linked to a memory you share can belong to another moment, such as the first quiet breakfast you have together after the celebrations.",
          "إن كانت قد اختارت عطر العرس، فدعي ذلك الاختيار لها. يمكنك إهداؤها عطراً زيتياً يذكّرها بلحظة تجمعكما، كأول فطور هادئ تتشاركانه بعد الاحتفالات.",
        ),
      },
    ],
    scenarios: [
      {
        title: t(
          "Her jewellery for the ceremony is a family piece",
          "إذا كانت سترتدي قطعة عائلية يوم الحفل",
        ),
        body: t(
          "Ask if she would like to try the new piece with the family jewellery in advance. If she wants to keep the heirloom as the only piece she wears that day, give yours later and suggest an occasion of its own. A card about the woman who passed the heirloom down can make the connection personal.",
          "اسأليها إن كانت تودّ تجربة الهدية مع قطعة العائلة قبل الحفل. وإن أرادت أن تظهر القطعة الموروثة وحدها يومها، فقدّمي هديتك لاحقاً واقترحي مناسبة أخرى تلبسها فيها. وقد تسعدها بطاقة فيها ذكرى عن صاحبة القطعة التي ورثتها.",
        ),
      },
      {
        title: t(
          "You will see her for only a minute at the wedding",
          "إذا كان وقت السلام على العروس قصيراً",
        ),
        body: t(
          "Arrange a handover with someone the bride has named or choose a quieter day to visit. Write her name and yours on the card and keep the two together. A small unlabelled box is easy to separate from its giver during a long receiving line.",
          "اتّفقي معها على شخص يستلم الهدية أو اختاري يوماً أهدأ لزيارتها. اكتبي اسمك واسمها على البطاقة وثبّتيها بالعلبة. مع كثرة المهنّئات قد يصعب على العروس لاحقاً معرفة صاحبة علبة صغيرة بلا اسم.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "Is a gift for the bride different from a wedding gift for both partners?",
          "كيف تختلف هدية العروس عن هدية للزوجين؟",
        ),
        a: t(
          "A piece chosen around her own taste can be addressed to her by name. For a gift for both partners, choose something they have each said they want and include both names on the card.",
          "اهدِيها باسمها قطعة اخترتها على ذوقها هي. أمّا هدية الزوجين فالأجمل أن يريداها معاً، وأن تكتبي اسميهما على البطاقة.",
        ),
      },
      {
        q: t(
          "Should the wedding date be engraved on a surprise gift?",
          "هل أنقش تاريخ العرس على هدية مفاجئة؟",
        ),
        a: t(
          "Check the exact date and how she writes her name with the bride first. If you want to keep the piece a surprise, put the date in a handwritten message. Ask the seller separately whether engraving is offered.",
          "راجعي معها التاريخ وطريقة كتابة الاسم أولاً. وإذا رغبت في إبقاء الهدية مفاجأة، فاكتبي التاريخ بخطك في البطاقة. واستفسري من البائع عن إمكان النقش.",
        ),
      },
      {
        q: t(
          "What can a bridesmaid give after the wedding?",
          "شو ممكن تهدي صديقة العروس بعد العرس؟",
        ),
        a: t(
          "Send a memory she may have missed while greeting guests and pair it with something she can use in everyday life. A pendant she previously admired gives that memory a specific object to come back to.",
          "اكتبي لها عن لحظة جميلة فاتتها وهي ترحّب بالضيوف، وأرفقيها بشيء تستخدمه بعد العرس. قلادة سبق أن أعجبتها تربط بين ذكرى اليوم وقطعة تلبسها لاحقاً.",
        ),
      },
    ],
    related: [
      "for-newlyweds",
      "engagement",
      "without-knowing-their-size",
      "for-the-groom",
    ],
  },
  {
    slug: "for-the-groom",
    group: "occasion",
    label: t("For the groom", "للعريس"),
    title: t("Wedding gift ideas for the groom", "أفكار هدايا زواج للعريس"),
    summary: t(
      "Choose a personal gift for the groom, from a familiar oud oil to a tasbih he can carry. Plan the handover around the wedding and his own preferences.",
      "اختر هدية زواج تخصّ العريس، من دهن عود مألوف إلى مسبحة يحملها معه. قارن الخيارات بحسب ذوقه وحدّد وقتاً مناسباً لتقديمها.",
    ),
    intro: t(
      "If the wedding list is mostly for the new home, you may want to give the groom something that goes home with him personally. Think about who will give it, when he will open it and whether he has picked his own fragrance for the day. Those details narrow a long shortlist quickly.",
      "إذا كانت أغلب هدايا الزواج للبيت الجديد، فقد ترغب في شيء للعريس نفسه. فكّر بمن سيقدّمه، ومتى سيتمكّن العريس من فتحه، وهل جهّز عطره ليوم العرس. بهذه التفاصيل يسهل عليك الاختيار.",
    ),
    choices: [
      {
        type: "dehn-al-oud",
        title: t(
          "The oud oil he asks for by name",
          "دهن العود الذي يطلبه بالاسم",
        ),
        body: t(
          "For a groom who has chosen an oil for the ceremony, an exact replacement can become a keepsake he uses afterwards. Match the name and the volume with him. A bottle described simply as “wedding oud” gives you too little information to reproduce his choice.",
          "إذا اختار العريس دهناً للحفل، فقد يحب أن يحتفظ بعبوة من الدهن نفسه يستعملها لاحقاً. طابق الاسم والحجم معه. عبارة «عود أعراس» وحدها لا تكفي لمعرفة الدهن الذي اختاره.",
        ),
      },
      {
        type: "tasbih",
        title: t(
          "A tasbih from a parent or a close friend",
          "مسبحة من الوالد أو من صديق مقرّب",
        ),
        body: t(
          "If he likes carrying a tasbih, check bead size and how the strand feels in the hand. A short note about where you used to sit together can give a familiar object a wedding memory without adding his name to the piece.",
          "إذا كان يحب حمل المسبحة، فاسأل عن مقاس الحبّات وما يريحه في اليد. اكتب له عن جلسة اعتدتماها معاً، فتصير للمسبحة ذكرى من أيام الزواج حتى من دون نقش اسمه عليها.",
        ),
      },
    ],
    scenarios: [
      {
        title: t(
          "His friends are buying one wedding gift together",
          "إذا اشترك أصدقاؤه في هدية الزواج",
        ),
        body: t(
          "Have the friend who knows his fragrance shelf ask the one question that settles the choice. Then let everyone contribute a sentence to a single card. If one person is covering the cost upfront, agree on the total before choosing the bottle and reserve a moment to hand it to him away from the crowd.",
          "دعوا الصديق الأعرف بعطوره يتأكّد من اسم ما يريده، وليكتب كل واحد منكم سطراً في بطاقة واحدة. وإذا كان أحدكم سيدفع أولاً، فاتفقوا على الإجمالي قبل اختيار العبوة. وحدّدوا لحظة هادئة تسلّمونه فيها هدية الأصدقاء.",
        ),
      },
      {
        title: t(
          "He is leaving for the honeymoon the next morning",
          "إذا كان سيسافر صباح اليوم التالي",
        ),
        body: t(
          "Ask where he would prefer to open the gift. He may want a relative to take it home so he can enjoy it when he returns. Put his name and a way to identify the giver on the card, and tell the person taking it home that he knows where it will be.",
          "اسأله أين يحب أن يفتح الهدية. قد يفضّل تسليمها لأحد أهله ليجدها في البيت بعد العودة. اكتب على البطاقة اسمه واسم المُهدي، واتفقوا معاً على مكان حفظها حتى يستلمها.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "Should I give the groom a fragrance at the ceremony?",
          "هل أقدّم عطراً للعريس وقت الحفل؟",
        ),
        a: t(
          "If you want him to choose whether to wear it, offer it before the day with enough time to try it. A gift handed over at the ceremony can stay closed until he has a quiet moment.",
          "إذا كنت تريده أن يختار إن كان سيتعطّر به، فأهدِه له قبل الحفل بوقت يسمح بالتجربة. ويمكنه إبقاء هدية يوم الحفل مغلقة إلى أن يتفرّغ لها.",
        ),
      },
      {
        q: t(
          "What if he and his partner both like oud?",
          "ماذا لو كان العريس وشريكة حياته يحبّان العود؟",
        ),
        a: t(
          "Ask if they use it the same way. A pack of chips for a burner they share can be a gift for the home. If he enjoys wearing oud oil and she prefers home fragrance, a bottle for him has a clearer purpose.",
          "اسأل إن كانا يستخدمانه بالطريقة نفسها. خشب لمبخرة يشتركان في استخدامها يصلح هدية للبيت. وإذا كان هو يتعطّر بالدهن وهي تفضّل تبخير المكان، فعبوة الدهن هدية واضحة له شخصياً.",
        ),
      },
      {
        q: t(
          "What makes a small wedding present personal?",
          "كيف أجعل هدية العريس البسيطة شخصية؟",
        ),
        a: t(
          "Give him something that recalls the relationship you already have. For example, write a line about the evening he first taught you the name of an oud he liked and keep the card with the bottle.",
          "اختر شيئاً فيه ذكرى بينكما. مثلاً، اكتب عن الجلسة التي عرّفك فيها أول مرة على اسم دهن يحبه، وضع البطاقة بجانب العبوة.",
        ),
      },
    ],
    related: ["for-the-bride", "for-newlyweds", "group-gift", "for-him"],
  },
  {
    slug: "for-a-teenager",
    group: "people",
    label: t("A teenager", "للمراهقين"),
    title: t(
      "Gifts for a teenager finding their own style",
      "هدايا للمراهقين تناسب أذواقهم",
    ),
    summary: t(
      "Choose a teen's birthday, Eid or school-leaving gift with room for their own taste. Compare saved jewellery, a first fragrance and choosing together.",
      "أفكار لهدية العيد أو عيد الميلاد أو نهاية الدراسة للمراهقين. اعتمد على اختياراتهم في المجوهرات والعطور واترك لهم مساحة لتجربة ما يحبّونه.",
    ),
    intro: t(
      "Give a teenager an easy way to tell you what they would wear now. A birthday wishlist from two years ago may belong to a different version of them. Ask for two ideas they like today and one thing they would rather skip. Choosing between the two can still be your surprise.",
      "تتغيّر الأذواق في سنّ المراهقة. قد تعود قائمة الأمنيات التي عندك إلى ما قبل عامين، بينما لصاحب الهدية اختيارات جديدة اليوم. اسأله عن فكرتين تعجبانه الآن وشيء يفضّل تجنّبه، واترك اختيار إحدى الفكرتين مفاجأة.",
    ),
    choices: [
      {
        type: "jewellery",
        title: t(
          "The piece they picked out themselves",
          "قطعة اختاروها بأنفسهم",
        ),
        body: t(
          "Ask them to point out what they like in a saved image. It may be a tiny charm or the way a chain layers with another piece. Check chain length or bracelet fit together, and let them choose the finish if they wear the same metal colour most days.",
          "اسأل ما الذي أعجبهم في الصورة المحفوظة. قد تكون تعليقة صغيرة أو طريقة تدرّج سلسلتين. تحقّقوا معاً من طول السلسلة أو مقاس السوار، ودعهم يختارون لون التشطيب إذا كانوا يلبسون لوناً بعينه أغلب الأيام.",
        ),
      },
      {
        type: "attar",
        title: t(
          "A first fragrance they can try before choosing",
          "أول عطر يختارونه بعد التجربة",
        ),
        body: t(
          "If they have asked for a personal fragrance, start by finding out which one they have tried. A shopping outing with a clear budget gives them a chance to choose the format and scent. For a younger teen, involve a parent or carer in the choice.",
          "إذا طلب المراهق عطراً، فاسأله عمّا جرّبه وأعجبه من قبل. ويمكنكما الخروج بميزانية معلومة ليختار نوع العطر ورائحته. وللأصغر سناً، اتفق مع وليّ الأمر على ما يناسبه.",
        ),
      },
    ],
    scenarios: [
      {
        title: t(
          "They saved a photograph of an entire outfit",
          "إذا حفظوا صورة إطلالة كاملة",
        ),
        body: t(
          "Ask which detail they would change in the outfit and which one they would keep. The answer is often more revealing than asking if they like the picture. If they point to the necklace, ask them to hold a piece they own where they want the new one to sit before you compare lengths.",
          "اعرض الصورة واسأل أيّ تفصيل سيغيّره وأيّ تفصيل يُبقيه. ستعرف من الجواب أكثر مما تعرفه من سؤال «عجبتك الصورة؟». إذا أشار إلى القلادة، فليضع سلسلة من عنده في المكان الذي يريد أن تصل إليه الجديدة لتقارنا الطولين.",
        ),
      },
      {
        title: t(
          "A school-leaving gift that they can use later",
          "هدية تبقى معهم بعد نهاية المدرسة",
        ),
        body: t(
          "Ask whether they want something for the celebration itself or for the first term that follows. For the first, let them check it with the outfit. For the second, let them picture an ordinary day and pick something they actually carry or wear. Write the year in the card if they want to remember it.",
          "اسأل إن كانت الهدية للحفل نفسه أو لبداية المرحلة التالية. للحفل يمكن تجربتها مع الملابس، وللفصل الجديد تخيّلوا يوماً عادياً واختاروا شيئاً يلبسه أو يحمله صاحبه باستمرار. وإذا أحب الاحتفاظ بالذكرى فاكتب السنة في البطاقة.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "How do I surprise a teenager who has strong opinions about style?",
          "كيف أفاجئ مراهقاً عنده ذوق واضح؟",
        ),
        a: t(
          "Ask for a short list within your budget and choose one item from it. Keep the exact selection and the message a surprise. This works particularly well when they care about the specific colour or shape.",
          "اطلب قائمة قصيرة ضمن ميزانيتك واختر منها قطعة. تبقى القطعة المحدّدة والرسالة مفاجأة، ويضمن هو أن اللون أو الشكل من ضمن اختياراته.",
        ),
      },
      {
        q: t(
          "What if I do not know their jewellery size?",
          "ماذا أفعل إذا ما أعرف مقاس المجوهرات؟",
        ),
        a: t(
          "Give them a chance to try on a piece or measure one they already wear. A bracelet marked adjustable still has a minimum and maximum length, so ask for the actual range.",
          "اترك لهم فرصة تجربة القطعة أو قياس واحدة يلبسونها. حتى السوار القابل للتعديل له حد أدنى وأقصى، فاسأل عن مجال الطول الفعلي.",
        ),
      },
      {
        q: t(
          "Can two teenage siblings get equally thoughtful gifts on one budget?",
          "هل أقدر أهدي مراهقين من الإخوة ضمن ميزانية واحدة؟",
        ),
        a: t(
          "Tell each how much they can choose within, then let them make separate shortlists. One might prefer a single pendant while the other wants to put their share towards a larger purchase with you.",
          "حدّد لكل واحد المبلغ المتاح ودعه يختار قائمته بنفسه. قد يفضّل أحدهما تعليقة واحدة، ويحب الآخر أن يُساهم بنصيبه في شراء قطعة أغلى يختارها معك.",
        ),
      },
    ],
    related: [
      "for-a-child",
      "for-siblings",
      "graduation",
      "for-niece",
      "for-nephew",
    ],
  },
  {
    slug: "last-minute",
    group: "preferences",
    label: t("A last-minute gift", "هدية في آخر لحظة"),
    title: t(
      "Last-minute gift ideas for a visit or celebration in the UAE",
      "أفكار لهدية في آخر لحظة قبل زيارة أو مناسبة في الإمارات",
    ),
    summary: t(
      "Need a gift for a visit today? Work out when it must be in hand, what to confirm before paying, and how to give a thoughtful surprise if time runs out.",
      "عندك زيارة اليوم؟ حدّد آخر وقت لاستلام الهدية وما يجب تأكيده قبل الدفع. وإن ضاق الوقت، قدّم رسالة شخصية واترك اختيار القطعة لموعد تتفقان عليه.",
    ),
    intro: t(
      "Start with the time you need the gift in your hand. For a dinner in Abu Dhabi tonight, that might be the moment you leave home, hours before dinner starts. Work backwards from there and choose one familiar item you can check quickly. Ask the seller to confirm the exact variant and handover for your location.",
      "حدّد الساعة التي تحتاج فيها أن تكون الهدية معك. إذا كنت مدعوّاً إلى عشاء الليلة في أبوظبي فقد تحتاجها قبل مغادرتك البيت، أي قبل العشاء بساعات. اختر قطعة مألوفة يسهل التأكّد منها، واسأل البائع عن توافر الخيار المحدّد وموعد استلامه في منطقتك.",
    ),
    choices: [
      {
        type: "attar",
        title: t(
          "An exact favourite you can identify quickly",
          "عطر مفضّل تعرف اسمه بدقة",
        ),
        body: t(
          "A photo of the bottle label and volume makes it easier to ask about one exact option. Ask for the total and the handover time in the same message. If a different version is suggested, check with the recipient or choose a different kind of gift.",
          "تسهّل صورة اسم العطر وحجم العبوة السؤال عن خيار بعينه. اطلب الإجمالي وموعد الاستلام في الرسالة نفسها. وإذا عرض البائع إصداراً مختلفاً، فتحقّق من رغبة صاحب الهدية فيه أو اختر فكرة أخرى.",
        ),
      },
      {
        type: "gift-set",
        title: t(
          "One box you can give as it comes",
          "علبة يمكنك تقديمها كما هي",
        ),
        body: t(
          "Ask for the item list and which parts of the presentation are included. If another stop for wrapping would make you late, a simple card in your own handwriting may be all you need. Only choose the box if the recipient will use what is inside.",
          "اسأل عن قائمة القطع وما يشمله التغليف. إذا كان التوقّف عند محل تغليف سيؤخّرك، فقد تكفي بطاقة بسيطة بخطك. اختر العلبة عندما ترى أن صاحب الهدية سيستفيد من محتوياتها.",
        ),
      },
    ],
    scenarios: [
      {
        title: t(
          "The invitation arrived on the same afternoon",
          "إذا وصلتك الدعوة بعد الظهر والزيارة مساءً",
        ),
        body: t(
          "Write down the area and the latest time you can collect or receive a gift. Ask one specific question, such as whether the named bottle can be handed over by that time. An unanswered enquiry gives you no collection slot. Bring a personal note to the visit if you cannot confirm the item in time.",
          "حدّد المنطقة وآخر ساعة تناسبك للاستلام. اسأل سؤالاً واضحاً، مثلاً هل يمكنني استلام هذه العبوة بالاسم قبل الموعد؟ إرسال استفسار وحده لا يحجز موعداً. وإن لم يصلك تأكيد في الوقت المناسب، خذ معك بطاقة كتبتها للمضيف.",
        ),
      },
      {
        title: t(
          "You promised a present but their size is still unknown",
          "إذا وعدتهم بهدية ولا تعرف المقاس بعد",
        ),
        body: t(
          "Keep the occasion by giving them a card with two times you could choose the gift together. Someone who wants a particular abaya can try its length in their usual shoes. You still mark the day and the recipient has a say in the part that would have been hardest to guess.",
          "قدّم بطاقة في يوم المناسبة واقترح فيها موعدين تختاران في أحدهما الهدية معاً. من تنتظر عباية مثلاً تقدر أن تجرّب طولها مع الحذاء الذي تلبسه عادة. هكذا تحتفل في وقتها وتدع لها القرار في التفصيل الأصعب.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "Does a gift guide confirm same-day delivery in Dubai or Abu Dhabi?",
          "هل يضمن دليل الهدايا التوصيل اليوم في دبي أو أبوظبي؟",
        ),
        a: t(
          "Delivery depends on the item, address and time. Ask for confirmation for that specific order. Include your area and the time you need the gift, especially if you are leaving for an event.",
          "يعتمد التوصيل على القطعة والعنوان والوقت. اطلب تأكيداً لطلبك بالتحديد، واذكر المنطقة وآخر وقت تحتاج فيه الهدية، خصوصاً إذا كنت ستغادر لحضور المناسبة.",
        ),
      },
      {
        q: t(
          "What can I write if the gift will come after the occasion?",
          "ماذا أكتب إذا كانت الهدية ستصل بعد المناسبة؟",
        ),
        a: t(
          "Mention something you are celebrating about the person today, then give a concrete plan you can keep. For example, say you would like to take them to choose a piece on Saturday and agree on the time together.",
          "اكتب ما الذي تفرح به لهذا الشخص اليوم، ثم اقترح موعداً يمكنك الالتزام به. مثلاً، ادعه إلى اختيار الهدية يوم السبت واتفقا على الساعة.",
        ),
      },
      {
        q: t(
          "Which details make an availability enquiry easier to answer?",
          "ما التفاصيل التي تساعد البائع على الردّ بسرعة؟",
        ),
        a: t(
          "Include the item or box name, variant or size, quantity, neighbourhood and deadline. If you can collect, mention the area you could reach. Wait for confirmation before arranging your trip around it.",
          "اذكر اسم القطعة أو العلبة، الخيار أو المقاس، الكمية، المنطقة وآخر وقت يناسبك. وإذا أمكنك الاستلام بنفسك، فاذكر المنطقة التي يسهل عليك الوصول إليها وانتظر التأكيد قبل ترتيب المشوار.",
        ),
      },
    ],
    related: [
      "for-hosts",
      "birthday",
      "without-knowing-their-size",
      "sending-a-gift-from-abroad",
    ],
  },
];
