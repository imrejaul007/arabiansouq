import type { GiftGuide } from "./gift-guide-types";

const words = (en: string, ar: string) => ({ en, ar });

export const socialGiftGuides: GiftGuide[] = [
  {
    slug: "for-friend",
    group: "people",
    label: words("A friend", "صديق أو صديقة"),
    title: words(
      "Gift ideas for a friend or best friend",
      "أفكار هدايا للصديق والصديقة المقرّبة",
    ),
    intro: words(
      "A friend's offhand compliment can be a better gift list than anything they write down. If they always ask about your rose attar, look for that scent family. If they borrow the same necklace every time you go out, start with its length and finish.",
      "أحياناً تكفي ملاحظة عابرة من صديقك لتعرف ماذا تهديه. إذا كان يسألك دائماً عن عطرك الزيتي برائحة الورد، فابدأ من هذه الرائحة. وإذا كانت صديقتك تستعير منك القلادة نفسها كلما خرجتما، فتذكّر طولها ولونها.",
    ),
    summary: {
      en: "Pick a gift for a friend from the scent they borrowed, a favourite piece of jewellery or a shared memory, with ideas for close and long-distance friends.",
      ar: "اختر هدية لصديق من عطر جرّبه معك أو قطعة حلي لفتت نظره أو ذكرى تجمعكما، مع أفكار لصداقة قريبة أو صديق يعيش بعيداً.",
    },
    scenarios: [
      {
        title: {
          en: "A friend is moving away",
          ar: "صديق ينتقل إلى مدينة أخرى",
        },
        body: {
          en: "Think about what will travel with your friend on moving day. Someone who always takes off their jewellery before a flight may prefer a pendant to wear at the farewell dinner. Give it while you are together, with a photo from a favourite place in your city and a line about your next visit.",
          ar: "فكّر في الهدية التي يسهل على صديقك أخذها حين ينتقل. إذا كانت صديقتك تخلع حليّها قبل السفر، قدّم لها قلادة في عشاء الوداع لتلبسها وتستمتع بها معكم. أرفق بالهدية صورة من مكان تحبّانه في مدينتكما وكلمة عن أول زيارة تخطّطان لها بعد الانتقال.",
        },
      },
      {
        title: {
          en: "You remember the perfume counter, but not the bottle",
          ar: "تذكّرت محل العطور ونسيت اسم الزجاجة",
        },
        body: {
          en: "A friend may have liked the opening of one attar and the dry-down of another. Send them a picture from that outing and ask which scent they kept smelling on the way home. If the answer is a note rather than a bottle name, look for that note in the description and pick a modest volume.",
          ar: "قد تعجب صديقتك ببداية عطر وبالرائحة التي تبقى من عطر آخر. أرسل لها صورة من مشواركما واسألها أي رائحة ظلّت تعود إليها في طريق الرجوع. وإذا تذكّرت الورد أو المسك دون اسم الزجاجة، فابحث عن تلك النفحة في الوصف واختر كمية صغيرة للتجربة.",
        },
      },
    ],
    choices: [
      {
        type: "attar",
        title: words("A scent from a shared memory", "عطر يذكّر بموقف بينكما"),
        body: words(
          "Think of a perfume shop you visited together or a scent they stopped to ask about. Match the note they liked and check that the oil is described as a finished personal fragrance.",
          "تذكّر زيارة لكما إلى محل عطور أو رائحة توقف عندها صديقك ليسأل عنها. ابحث عن النغمة التي أعجبته وتأكد من أن الزيت عطر جاهز للاستعمال الشخصي.",
        ),
      },
      {
        type: "jewellery",
        title: words(
          "A piece that works with what they own",
          "قطعة تنسجم مع حليّها اليومية",
        ),
        body: words(
          "For a friend who layers jewellery, look at their usual chain lengths before adding another. If they wear just one piece every day, a similar silhouette in their favourite metal colour is a closer fit.",
          "إذا كانت صديقتك تجمع بين عدة سلاسل، فانتبه إلى أطوالها عند اختيار سلسلة أخرى. أما إذا اعتادت ارتداء قطعة واحدة، فابحث عن شكل قريب منها باللون المعدني الذي تحبه.",
        ),
      },
    ],
    questions: [
      {
        q: words(
          "How can I make a small gift feel personal?",
          "كيف أعطي هدية بسيطة معنى خاصاً؟",
        ),
        a: words(
          "Write down the moment that led you to it. A line about the rose oil you tried on your last outing tells your friend why this particular bottle belongs to them.",
          "اكتب السطر الذي يربط الهدية بذكرى بينكما. عبارة عن عطر الورد الذي جرّبتماه في آخر مشوار تبيّن لصديقك لماذا اخترت له هذه الزجاجة بالذات.",
        ),
      },
      {
        q: words(
          "What can I give a best friend who buys their own perfume?",
          "ماذا أهدي صديقتي المقرّبة إذا كانت تحب اختيار عطرها بنفسها؟",
        ),
        a: words(
          "Invite them to shortlist two scents, then choose one as the surprise. If the fragrance itself has to stay their decision, choose a piece of jewellery you know they admired.",
          "اطلب منها ترشيح رائحتين تحبهما ودع الاختيار الأخير مفاجأة. وإذا كانت تفضّل اختيار العطر بنفسها تماماً، فاختر لها قطعة حليّ سبق أن لفتت نظرها.",
        ),
      },
      {
        q: {
          en: "What can I give a friend whose ears aren’t pierced?",
          ar: "ماذا أهدي صديقتي إذا كانت لا ترتدي أقراطاً مثقوبة؟",
        },
        a: {
          en: "Check what else they actually wear. A pendant in a familiar chain length or a bracelet with a fastening they can use easily gives you specific details to shop by.",
          ar: "لاحظ ما ترتديه من حلي أخرى. يمكنك اختيار قلادة بطول سلسلة تحبه أو سوار بقفل يسهل عليها فتحه وإغلاقه.",
        },
      },
    ],
    related: ["moving-away", "birthday", "thank-you"],
  },
  {
    slug: "for-colleague",
    group: "people",
    label: words("A colleague", "الزملاء"),
    title: words(
      "Gifts for a colleague or a team farewell",
      "هدايا للزملاء وتوديع زميل العمل",
    ),
    intro: words(
      "For an office farewell, a team card with one memory from each person gives a simple gift its meaning. Agree on a comfortable contribution first, then choose something your colleague has mentioned enjoying outside work.",
      "في وداع زميل، اجمعوا في بطاقة واحدة ذكرى من كل فرد في الفريق. اتفقوا على مساهمة مريحة للجميع ثم اختاروا شيئاً سبق أن ذكر الزميل أنه يستمتع به خارج العمل.",
    ),
    summary: {
      en: "Choose a UAE office farewell or team gift around workplace rules, voluntary contributions and your colleague’s interests, with ideas for remote teams.",
      ar: "أفكار لهدية وداع زميل من المكتب أو من فريق يعمل عن بُعد، تراعي سياسة جهة العمل ومساهمة الفريق واهتمامات الزميل خارج الدوام.",
    },
    scenarios: [
      {
        title: {
          en: "Your colleague is taking a job in another city",
          ar: "زميل سينتقل إلى وظيفة في مدينة أخرى",
        },
        body: {
          en: "Ask whether their bags are already packed before ordering a large farewell box. If colleagues remember a favourite attar, have one person check the bottle name and size. Pass a card around at lunch so the recipient can carry everyone's words home even if they'd rather collect the gift after the move.",
          ar: "اسألوا إن كان الزميل قد أغلق حقائبه قبل اختيار صندوق وداع كبير. إذا تذكّر أحدكم عطراً زيتياً يفضّله، فليتحقّق من الاسم والحجم. ومرّروا بطاقة بينكم وقت الغداء ليأخذ كلمات الجميع معه، حتى لو فضّل استلام الهدية بعد انتقاله.",
        },
      },
      {
        title: {
          en: "The team usually meets on a screen",
          ar: "فريق تلتقي أفراده عبر الشاشة",
        },
        body: {
          en: "When an entire team works remotely, first ask whether the recipient would like a gift sent to an address of their choice. Keep that address with the one person arranging the handover. A short message from each time zone, gathered into one card, lets distant colleagues take part without coordinating a parcel from every office.",
          ar: "إذا كان الفريق يعمل عن بُعد، اسألوا الزميل إن كان يرغب في استلام هدية على عنوان يختاره. يكتفي الشخص الذي يرتّب الاستلام بالاحتفاظ بالعنوان. ويمكن جمع رسالة قصيرة من الزملاء في المدن المختلفة في بطاقة واحدة، ليشارك الجميع من دون ترتيب شحنات منفصلة.",
        },
      },
    ],
    choices: [
      {
        type: "bakhoor",
        title: words(
          "Bakhoor for someone who enjoys it at home",
          "بخور لمن يحب تبخير بيته",
        ),
        body: words(
          "If your colleague has talked about using a mabkhara at home, a bakhoor blend in a familiar style can make a considerate farewell gift. Give it unopened so they can try it in their own space.",
          "إذا حدّثكم الزميل عن مبخرته في البيت، فاختاروا بخوراً قريباً من الرائحة التي وصفها لكم. قدّموه مغلقاً ليجرّبه في بيته وفي الوقت الذي يناسبه.",
        ),
      },
      {
        type: "gift-set",
        title: words(
          "One group gift everyone can explain",
          "هدية مشتركة من الفريق",
        ),
        body: words(
          "Choose a set when the team knows the recipient will use its contents. Read the item list together and let the person who knows the colleague best make the final choice.",
          "اختاروا طقماً إذا كنتم تعرفون أن زميلكم سيستخدم محتوياته. راجعوا مكوّناته معاً واتركوا الاختيار الأخير لمن يعرف ذوقه أكثر.",
        ),
      },
    ],
    questions: [
      {
        q: words(
          "What is an appropriate budget for a colleague's gift?",
          "كم نخصص لهدية زميل في العمل؟",
        ),
        a: words(
          "Start with any workplace gift limit and the amount people are comfortable giving voluntarily. Set one total before shopping so nobody has to increase their contribution to cover a last-minute upgrade.",
          "ابدؤوا بسقف الهدايا المعتمد إن وُجد، ثم اجمعوا المساهمات الاختيارية التي تناسب أصحابها. حدّدوا المبلغ النهائي قبل التسوق حتى لا يضطر أحد إلى زيادة مساهمته في آخر لحظة.",
        ),
      },
      {
        q: words(
          "Is perfume a good gift for a manager?",
          "هل يصلح العطر هدية للمدير؟",
        ),
        a: words(
          "It makes sense if you know the scent they wear and the workplace allows gifts. If either detail is unclear, a signed team note about something they helped you achieve can stand on its own.",
          "يناسب العطر من تعرفون رائحته المفضلة، بعد التأكد من أن جهة العمل تسمح بتقديم الهدية. وإن كان الأمر غير واضح، فتكفي رسالة موقّعة من الفريق تذكر إنجازاً ساعدكم المدير على تحقيقه.",
        ),
      },
      {
        q: {
          en: "What can our team give a colleague who has asked for no gifts?",
          ar: "كيف نودّع زميلاً طلب ألّا نقدّم له هدايا؟",
        },
        a: {
          en: "Respect the request. If they'd like a farewell message, invite each teammate to contribute one memory or a useful lesson they learned from the colleague. Give them a copy to keep.",
          ar: "احترموا رغبته. إذا رحّب بكلمة وداع، فليكتب كل زميل ذكرى أو درساً تعلّمه منه، ثم أعطوه نسخة يحتفظ بها.",
        },
      },
    ],
    related: [
      "for-a-manager",
      "retirement",
      "thank-you",
      "for-friend",
      "secret-santa",
    ],
  },
  {
    slug: "for-teacher",
    group: "people",
    label: words("A teacher", "المعلّم أو المعلّمة"),
    title: words(
      "Thank-you gifts for a teacher",
      "أفكار هدايا شكر للمعلّم والمعلّمة",
    ),
    intro: words(
      "Start a teacher's thank-you gift with a sentence from the student about what they learned. If the school welcomes gifts, one small item or a single class gift can accompany that note at the end of term.",
      "ابدأ هدية شكر المعلّم بكلمات من الطالب يذكر فيها شيئاً تعلّمه منه. وإذا كانت المدرسة تسمح بالهدايا، فيمكن إرفاق الرسالة بهدية بسيطة أو بهدية واحدة من الصف في نهاية الفصل.",
    ),
    summary: {
      en: "Plan an end-of-term teacher gift from one pupil or a whole class, with school-policy checks, voluntary contributions and words a child can write.",
      ar: "اختاروا هدية نهاية الفصل للمعلّم أو المعلّمة من طالب أو من الصف، مع أفكار للمساهمات الاختيارية وكلمات يستطيع الطفل كتابتها بنفسه.",
    },
    scenarios: [
      {
        title: {
          en: "The class wants to thank two teachers",
          ar: "الصف يريد شكر معلّمين معاً",
        },
        body: {
          en: "List who actually taught the class before choosing a gift. A classroom teacher and a teaching assistant may both have helped a child in different ways. Use the same agreed budget if buying for each, then have the students write different notes about what they remember learning with each adult.",
          ar: "حدّدوا من شارك فعلاً في تعليم الصف قبل شراء الهدية. قد يكون للمعلّمة ولمساعدتها أثر مختلف في تجربة الطفل. إذا قررتم تقديم هديتين، فاتفقوا على مبلغ متقارب لكل واحدة واتركوا للطلاب كتابة كلمات مختلفة عمّا يتذكّرونه مع كل منهما.",
        },
      },
      {
        title: {
          en: "A young child wants to choose the gift",
          ar: "طفل صغير يريد اختيار الهدية بنفسه",
        },
        body: {
          en: "Let the child choose between two options that already fit the school's rules and your budget. Ask what makes one of them feel right for this teacher. Put the child's explanation in the card in their own words, even if it is only that the colour reminds them of the classroom reading corner.",
          ar: "اعرض على طفلك خيارين يناسبان تعليمات المدرسة وميزانيتك واترك القرار له. اسأله ما الذي ذكّره بالمعلّمة حين رأى الهدية. دوّن تفسيره في البطاقة بكلماته، ولو كان بسيطاً مثل أن اللون يشبه ركن القراءة في الصف.",
        },
      },
    ],
    choices: [
      {
        type: "gift-set",
        title: words(
          "A class gift with every student's name",
          "هدية من الصف تحمل أسماء الطلاب",
        ),
        body: words(
          "Ask one parent to confirm the school's policy and coordinate a modest set that suits a known interest. Leave room on the card for every student to sign, including those who didn't contribute money.",
          "ليتولَّ أحد أولياء الأمور مراجعة سياسة المدرسة واختيار طقم بسيط يناسب اهتماماً معروفاً لدى المعلّم. اتركوا مكاناً في البطاقة لتوقيع كل طالب، سواء ساهم بمبلغ أم شارك بكلماته.",
        ),
      },
      {
        type: "attar",
        title: words(
          "A familiar attar from one family",
          "عطر زيتي مألوف من الأسرة",
        ),
        body: words(
          "A small personal fragrance can work when the teacher has already told you which attar they like. Check the exact scent name before choosing a bottle, and give the student the pleasure of writing the note.",
          "يمكن اختيار زجاجة عطر زيتي صغيرة إذا سبق أن ذكر المعلّم اسم العطر الذي يحبه. تحقّق من الاسم ودع الطالب يكتب بطاقة الشكر بكلماته.",
        ),
      },
    ],
    questions: [
      {
        q: words(
          "Can we give the teacher a gift before exams?",
          "هل نهدي المعلّم قبل الامتحانات؟",
        ),
        a: words(
          "Ask the school when it welcomes expressions of thanks. If you are unsure, save the gift for after assessments and let the student share a simple thank-you in the meantime.",
          "اسألوا المدرسة عن الوقت المناسب لتقديم الشكر. وإذا لم يتضح الأمر، فأجّلوا الهدية إلى ما بعد التقييمات، وليعبّر الطالب عن شكره بكلمة طيبة في هذه الأثناء.",
        ),
      },
      {
        q: words(
          "What should my child write on the card?",
          "ماذا يكتب طفلي في بطاقة شكر المعلّمة؟",
        ),
        a: words(
          "Ask for one example of something that used to feel difficult. A line such as ‘You helped me read my first whole story by myself’ gives the teacher a memory to keep.",
          "اسأل طفلك عن شيء كان يصعب عليه ثم أتقنه بمساعدتها. عبارة مثل «بفضلك قرأت أول قصة كاملة وحدي» تمنح المعلّمة ذكرى تستحق الاحتفاظ بها.",
        ),
      },
      {
        q: {
          en: "Should every family contribute to a teacher’s class gift?",
          ar: "هل يجب أن تساهم كل أسرة بمبلغ في هدية المعلّم؟",
        },
        a: {
          en: "Keep contributions voluntary. Invite every child to sign or draw something and let one parent manage purchases privately. A class card can include everyone regardless of the amount collected.",
          ar: "اجعلوا المساهمات اختيارية. يوقّع كل طفل أو يرسم شيئاً للمعلّم، ويتولى أحد أولياء الأمور ترتيب الشراء بشكل خاص. تبقى بطاقة الصف باسم الجميع مهما كان المبلغ الذي جُمع.",
        },
      },
    ],
    related: ["for-a-mentor", "thank-you", "graduation"],
  },
  {
    slug: "for-hosts",
    group: "people",
    label: words("A host", "أهل الضيافة"),
    title: words(
      "Gifts to bring when someone hosts you",
      "هدايا لأهل البيت عند تلبية الدعوة",
    ),
    intro: words(
      "When you're invited for dinner or coffee, bring something the hosts can put aside while they welcome guests. If you know they scent the majlis, a favourite bakhoor blend or a small selection of oud wood can be enjoyed on another evening.",
      "عندما تُدعى إلى عشاء أو قهوة، اختر هدية يسهل على أهل البيت وضعها جانباً وهم يستقبلون الضيوف. وإذا كنت تعرف أنهم يحبون تبخير المجلس، فيمكنهم الاستمتاع ببخورهم المفضّل أو بكمية صغيرة من خشب العود في سهرة أخرى.",
    ),
    summary: {
      en: "Find a gift for a dinner or majlis host, from familiar bakhoor to oud wood. Plan what to bring on a first visit or when several guests arrive together.",
      ar: "اختر هدية لمضيف العشاء أو المجلس من البخور وخشب العود، مع أفكار لأول زيارة ولتقديم هدية مشتركة عندما يصل عدة ضيوف معاً.",
    },
    scenarios: [
      {
        title: {
          en: "Several guests are arriving together",
          ar: "عدّة ضيوف يلبّون الدعوة معاً",
        },
        body: {
          en: "If three friends are arriving at the same dinner, ask whether anyone has already chosen a gift. One person can bring the host's usual bakhoor and the others can write a joint note. A single handover gives the host time to greet everyone and avoids leaving them with several opened parcels at the door.",
          ar: "إذا كنت وثلاثة من أصدقائك تلبّون الدعوة نفسها، اسأل إن كان أحدكم قد اختار هدية. يمكن لأحدكم إحضار بخور يعرفه أهل البيت ويكتب الباقون بطاقة باسم الجميع. تقديم الهدية مرة واحدة يتيح للمضيف أن يرحّب بكم بهدوء وألّا ينشغل بفتح عدة صناديق عند الباب.",
        },
      },
      {
        title: {
          en: "You stayed for the weekend",
          ar: "أمضيت عطلة نهاية الأسبوع ضيفاً",
        },
        body: {
          en: "Over a longer stay you may notice which room the family scents and which spaces they like to keep unscented. A gift for their usual majlis routine can work after you return home. Mention something specific, perhaps the slow coffee after breakfast, and agree a time to hand over the gift on your next visit.",
          ar: "خلال الإقامة قد تلاحظ أن الأسرة تحب تبخير المجلس وتفضّل بقاء غرف أخرى من دون عطر. بعد عودتك اختر ما يناسب عادتهم في المجلس. وفي بطاقتك اذكر جلسة قهوة الصباح مثلاً، واتفق معهم على وقت تقدّم فيه الهدية في زيارتك المقبلة.",
        },
      },
    ],
    choices: [
      {
        type: "bakhoor",
        title: words(
          "Bakhoor for the host who introduced you to it",
          "رائحة بخور تذكّرك ببيتهم",
        ),
        body: words(
          "If you admired a blend on a previous visit, ask for its name. Choosing a similar blend shows you remember the welcome and gives the host something they already know how to use.",
          "إذا أعجبتك رائحة بخور في زيارة سابقة، فاسأل عن اسمه. اختيار خلطة قريبة منه يذكّر أهل البيت بأنك قدّرت ضيافتهم ويهديهم شيئاً يعرفون كيف يستمتعون به.",
        ),
      },
      {
        type: "oud",
        title: words(
          "Wood chips for a host with a burner",
          "قطع عود لمن لديه مبخرة",
        ),
        body: words(
          "Choose oud wood when the host likes selecting pieces for their own burner. Compare the net weight and aroma description, especially if you're deciding between a familiar wood and something new to try.",
          "اختر خشب العود إن كان المضيف يستمتع بانتقاء القطع لمبخرته. قارن الوزن الصافي ووصف الرائحة، خاصة إذا كنت تختار بين نوع مألوف وآخر يجربه للمرة الأولى.",
        ),
      },
    ],
    questions: [
      {
        q: words(
          "Is the host expected to use my gift during dinner?",
          "هل يُفترض أن يستخدم المضيف هديتي أثناء العشاء؟",
        ),
        a: words(
          "You can take that pressure away with a short line when you hand it over, such as ‘This is for a quiet evening after all the guests go home.’ Let the host decide when to open it.",
          "يمكنك أن تقول عند تقديمها «هذه لكم، تستمتعون بها على راحتكم بعد الزيارة». واترك لأهل البيت اختيار وقت فتحها.",
        ),
      },
      {
        q: words(
          "What should I take on a first visit if I don't know whether they burn incense?",
          "ماذا آخذ في أول زيارة إذا كنت لا أعرف إن كانوا يستخدمون البخور؟",
        ),
        a: words(
          "Ask the person who invited you what the household enjoys. If you can't ask beforehand, a handwritten thank-you for the invitation is a warm gesture and leaves fragrance for a visit when you know them better.",
          "اسأل من وجّه لك الدعوة عمّا يحبّه أهل البيت. وإذا تعذّر السؤال، فبطاقة بخط يدك تشكرهم فيها على الدعوة لفتة جميلة، ويمكنك اختيار العطر في زيارة لاحقة بعد أن تتعرّف إلى أذواقهم.",
        ),
      },
      {
        q: {
          en: "Does the gift need to be for the person who invited me?",
          ar: "هل أكتب اسم صاحب الدعوة وحده على الهدية؟",
        },
        a: {
          en: "If the whole family received you, address a shared gift to the household. You can still thank the person who invited you individually by recalling something they did during the visit.",
          ar: "إذا شارك أهل البيت في ضيافتك، فاكتب اسم العائلة على الهدية المشتركة. ويمكنك شكر صاحب الدعوة باسمه على موقف خاص تتذكّره من الزيارة.",
        },
      },
    ],
    related: [
      "under-100-aed",
      "last-minute",
      "housewarming",
      "for-family",
      "diwali",
    ],
  },
  {
    slug: "for-couples",
    group: "people",
    label: words("A couple", "الزوجان"),
    title: words(
      "Gift ideas for a couple with different tastes",
      "أفكار هدايا لزوجين تختلف أذواقهما",
    ),
    intro: words(
      "For a joint gift, think of an activity both people enjoy or choose two small items that acknowledge their different tastes. A shared scent works especially well when you have heard both of them say they like it.",
      "عند اختيار هدية للزوجين، فكّر في عادة يستمتعان بها معاً، أو اختر قطعتين صغيرتين تراعيان اختلاف ذوقيهما. وتنجح فكرة الرائحة المشتركة حين تكون قد سمعت كليهما يعبّر عن إعجابه بها.",
    ),
    summary: {
      en: "Choose a shared gift for a couple who host together, live apart or have different scent preferences, with ways to divide a set or give two keepsakes.",
      ar: "اختر هدية مشتركة لزوجين يحبّان الضيافة أو يسكنان مؤقتاً في مكانين أو يختلف ذوقهما في العطر، مع أفكار لطقم مشترك أو تذكارين.",
    },
    scenarios: [
      {
        title: {
          en: "Their evenings together revolve around hosting",
          ar: "أمسياتهما معاً تدور حول استقبال الضيوف",
        },
        body: {
          en: "Ask about one of their gatherings. If one partner prepares the coffee and the other sets out the mabkhara, a familiar home fragrance can recall both roles. Include both names and a memory of sitting with them. Confirm what they burn before choosing wood chips, since an oil they wear is a different kind of gift.",
          ar: "اسأل عن إحدى جمعاتهما. إذا كان أحدهما يُعدّ القهوة والآخر يجهّز المبخرة، فقد يذكّرهما بخور البيت بدور كل منهما في الضيافة. اكتب اسميهما وذكرى جلسة جمعتكم. وتحقّق من النوع الذي يبخّران به قبل اختيار الخشب، فدهن العود الذي يتعطّران به له استعمال آخر.",
        },
      },
      {
        title: {
          en: "They divide their time between two homes",
          ar: "يقضيان وقتهما بين بيتين",
        },
        body: {
          en: "A large box with pieces meant to stay together may be awkward for a couple who travel between cities. Ask where each person would actually use the gift. Two individually named items can travel separately. If one partner will receive both, include a short note for the other to open in their own time.",
          ar: "لزوجين يتنقّلان بين مدينتين، قد يصعب حمل صندوق كبير ينبغي أن تبقى قطعه معاً. اسأل أين سيستخدم كل منهما الهدية. يمكن لقطعتين تحمل كل منهما اسماً أن تنتقلا بشكل مستقل. وإذا استلمهما أحد الزوجين، أرفق بطاقة خاصة يفتحها الآخر عندما تصله.",
        },
      },
    ],
    choices: [
      {
        type: "gift-set",
        title: words(
          "Two favourites in one gift",
          "اختياران مختلفان في هدية واحدة",
        ),
        body: words(
          "Look through the contents of a set as if you were buying for each person separately. A pairing earns its place when you can name who would use each item and why.",
          "تأمّل مكوّنات الطقم كما لو كنت تختار لكل واحد منهما هدية مستقلة. يكون الطقم مناسباً عندما تعرف من سيستخدم كل قطعة وما الذي سيعجبه فيها.",
        ),
      },
      {
        type: "bakhoor",
        title: words("A scent for an evening together", "بخور لجلساتهما معاً"),
        body: words(
          "If both enjoy using incense when guests leave or friends come round, choose one blend they agree on. Their usual choice is a better guide than a fragrance described simply as a ‘couple's’ scent.",
          "إذا كانا يستمتعان بتبخير البيت في جلساتهما أو عند استقبال الأصدقاء، فاختر خلطة يحبّانها معاً. ما يستخدمانه عادة أدق دليلاً على ذوقهما من وصف العطر بأنه «للزوجين».",
        ),
      },
    ],
    questions: [
      {
        q: words(
          "Do two gifts for a couple need to match?",
          "هل يجب أن تتطابق الهديتان للزوجين؟",
        ),
        a: words(
          "They can share a theme and still be different. If each wears perfume, choose each person's preferred scent and connect the two with a note addressed to both of them.",
          "يمكنك اختيار هديتين تجمعهما فكرة واحدة وتختلفان في التفاصيل. فإذا كان كلاهما يتعطّر، فاختر لكل منهما رائحته المفضّلة وأرفق بهما رسالة موجّهة للاثنين.",
        ),
      },
      {
        q: words(
          "What if I know one partner much better?",
          "ماذا لو كنت أعرف ذوق أحد الزوجين أكثر من الآخر؟",
        ),
        a: words(
          "Ask that partner about a habit they enjoy together. If the answer singles out one person, keep asking until you find something they actually share, such as scenting the guest room before friends arrive.",
          "اسأل من تعرفه عن عادة يستمتعان بها معاً. وإذا كانت الإجابة تخص أحدهما، فابحث عن شيء يتشاركانه فعلاً، مثل تحضير رائحة المجلس قبل وصول الأصدقاء.",
        ),
      },
      {
        q: {
          en: "How do I avoid choosing a fragrance only one of them likes?",
          ar: "كيف أتأكد من أن الرائحة تناسب الزوجين معاً؟",
        },
        a: {
          en: "Ask each what they would choose for a shared room. If their answers differ, choose two individual pieces from their own preferences or move away from fragrance for this gift.",
          ar: "اسأل كلاً منهما عن الرائحة التي يختارها لغرفة مشتركة. إذا اختلفت الإجابتان، فاختر قطعتين على ذوقيهما أو اتجه إلى هدية بعيدة عن العطر.",
        },
      },
    ],
    related: ["anniversary", "for-newlyweds", "valentines-day"],
  },
  {
    slug: "for-newlyweds",
    group: "people",
    label: words("Newlyweds", "العروسان"),
    title: words(
      "Wedding gift ideas for newlyweds",
      "أفكار هدايا زواج للعروسين",
    ),
    intro: words(
      "For newlyweds, start with their wedding list or ask what the couple has already received. If they are moving or travelling just after the wedding, a gift they can enjoy once they settle in may suit them better on their return.",
      "ابدأ بقائمة هدايا العروسين إن وُجدت، أو اسأل عمّا وصلهما بالفعل. وإذا كانا سيسافران أو سينتقلان بعيد الزواج، فقد يفضّلان تسلّم هدية البيت بعد عودتهما واستقرارهما.",
    ),
    summary: {
      en: "Choose a wedding gift for newlyweds setting up their home or leaving on honeymoon, with advice on shared oud, duplicate gifts and delivery handover.",
      ar: "أفكار لهدية زواج تناسب عروسين يجهّزان منزلهما أو يستعدان للسفر، مع نصائح لاختيار العود المشترك وتجنّب تكرار الهدايا وترتيب الاستلام.",
    },
    scenarios: [
      {
        title: {
          en: "Their first home will be ready after the wedding",
          ar: "البيت لن يجهز إلا بعد الزواج",
        },
        body: {
          en: "If the couple will stay with relatives for a while, ask where a household gift could be kept. They may prefer to choose a home fragrance once they have arranged the majlis. Mark the wedding day with a card and make the later shopping visit part of your gift, with the couple choosing the scent together.",
          ar: "إذا كان العروسان سيقيمان عند الأهل فترة، اسأل أين يمكنهما الاحتفاظ بهدية البيت. قد يفضّلان اختيار بخور المجلس بعد فرشه وترتيبه. هنّئهما ببطاقة يوم الزواج، واجعل زيارة لاحقة لاختيار الرائحة برفقتهما جزءاً من الهدية نفسها.",
        },
      },
      {
        title: {
          en: "Relatives are already buying oud",
          ar: "الأهل سبقوك إلى هدايا العود",
        },
        body: {
          en: "When several family members plan to give oud, ask one relative to compare formats discreetly. If the couple will already receive wood, find out whether they would enjoy wearable oil or prefer another kind of gift. Record the intended items before anyone places an order so the group can spot duplication in time.",
          ar: "عندما يخطّط أكثر من قريب لتقديم العود، اطلب من أحدهم مراجعة الأنواع بهدوء. فإذا تأكدتم أن العروسين سيحصلان على خشب العود، اسألوا إن كان دهن العود يستهويهما أو يفضّلان هدية مختلفة. تبادلوا أسماء الاختيارات قبل الشراء لتنتبهوا إلى التكرار في وقته.",
        },
      },
    ],
    choices: [
      {
        type: "oud",
        title: words(
          "Oud for their first gatherings at home",
          "عود لأول جمعة في بيتهما",
        ),
        body: words(
          "For a couple who already use a burner and enjoy hosting, choose a wood profile they have liked before. Check whether they have their burner at the new home before making oud the wedding gift.",
          "إذا كان العروسان يحبّان الضيافة ويستخدمان المبخرة، فاختر خشب عود قريباً من روائح أحبّاها من قبل. واسأل إن كانت المبخرة قد وصلت إلى بيتهما الجديد.",
        ),
      },
      {
        type: "gift-set",
        title: words(
          "A wedding gift addressed to both names",
          "طقم زواج باسم العروسين",
        ),
        body: words(
          "Read the contents with their new routines in mind. For a joint present, a set with something both will enjoy makes more sense than several pieces chosen entirely for one partner.",
          "راجع محتويات الطقم وفكّر في حياتهما بعد الزواج. إذا كانت الهدية باسميهما، فاختر ما سيستمتع به الاثنان ولا تكتفِ بعدة قطع تناسب أحدهما وحده.",
        ),
      },
    ],
    questions: [
      {
        q: words(
          "Should I bring a boxed gift to the wedding venue?",
          "هل آخذ صندوق الهدية معي إلى قاعة الزواج؟",
        ),
        a: words(
          "Ask the couple or the person coordinating gifts about the easiest handover. If the couple is leaving for a trip, agree on a time and address after they return before arranging delivery.",
          "اسأل العروسين أو من يتولى استلام الهدايا عن المكان الأنسب. وإذا كانا على سفر، فاتفق معهما على موعد وعنوان بعد العودة قبل ترتيب التوصيل.",
        ),
      },
      {
        q: words(
          "Is a gift just for the bride appropriate at a wedding?",
          "هل أستطيع تقديم هدية خاصة للعروس؟",
        ),
        a: words(
          "If it celebrates your personal friendship with the bride, address it to her and explain the connection in the note. Address a shared wedding gift to both partners so the intention is clear.",
          "إذا كانت الهدية تعبّر عن صداقتك بالعروس، فاكتب اسمها عليها واذكر في البطاقة ما تعنيه لك. أما هدية الزواج المشتركة فاكتب عليها اسمي العروسين.",
        ),
      },
      {
        q: {
          en: "How do I divide a wedding gift among several friends?",
          ar: "كيف نرتّب هدية زواج مشتركة بين الأصدقاء؟",
        },
        a: {
          en: "Agree a total and name one buyer. Keep everyone's contribution private, include all names on the card and check who will arrange collection or receive the parcel before the wedding.",
          ar: "اتفقوا على المبلغ الإجمالي واختاروا شخصاً واحداً للشراء. احتفظوا بقيمة كل مساهمة بشكل خاص، واكتبوا أسماء الجميع في البطاقة وحدّدوا من سيستلم الهدية قبل الزفاف.",
        },
      },
    ],
    related: ["for-the-bride", "for-couples", "housewarming"],
  },
  {
    slug: "for-neighbours",
    group: "people",
    label: words("Neighbours", "الجيران"),
    title: words(
      "Gift ideas for neighbours, new and familiar",
      "أفكار هدايا للجيران الجدد وأهل الحي",
    ),
    intro: words(
      "A first welcome to the neighbourhood is a chance to introduce yourself. A gift for the neighbour who has been collecting your parcels is more personal. Let the length of that relationship guide the size and style of the gesture.",
      "تختلف هدية الترحيب بجار جديد عن هدية شكر لجار اعتاد استلام طرودك في غيابك. في الزيارة الأولى تكفي لفتة تعارف بسيطة، أما مع جار قديم فيمكنك اختيار شيء يعكس ما تعرفه عن ذوقه.",
    ),
    summary: {
      en: "Welcome a new neighbour or thank the family next door with a considerate gift, from a familiar bakhoor blend to a shared note from the building.",
      ar: "أفكار لترحيب بسيط بالجار الجديد أو شكر الأسرة المجاورة، من بخور تعرف أنهم يحبّونه إلى بطاقة يوقّعها الجيران ويعرّفون فيها بأنفسهم.",
    },
    scenarios: [
      {
        title: {
          en: "A family has just moved onto your floor",
          ar: "انتقلت عائلة جديدة إلى طابقك",
        },
        body: {
          en: "The door may be open all afternoon while boxes are carried in. Choose a moment when the family is free, introduce yourself and give them a note with your name and flat number. If several neighbours want to buy a gift, wait until someone has met the family and learned what they have room for.",
          ar: "قد يبقى الباب مفتوحاً طوال النهار مع دخول الصناديق. اختر لحظة يرتاح فيها أهل البيت وعرّفهم بنفسك وقدّم بطاقة عليها اسمك ورقم شقتك. وإذا أراد الجيران شراء هدية مشتركة، فانتظروا حتى يتعرّف إليهم أحدكم ويعرف ما قد يناسب مساحة منزلهم.",
        },
      },
      {
        title: {
          en: "A neighbour often shares home-cooked food",
          ar: "جار اعتاد إرسال طبق من مطبخه",
        },
        body: {
          en: "Return the dish at a convenient moment and mention what your family enjoyed about it. If you have visited before and noticed a particular bakhoor, a little of its familiar scent can accompany the thanks. Wrap the gift separately from the dish so the two are easy to receive and put away.",
          ar: "أعد الطبق في وقت يناسب الجار واذكر ما أحبّته أسرتك في الطعام. وإذا سبق أن زرته وانتبهت إلى بخور معيّن يستخدمه، فأرفق بالشكر قليلاً من الرائحة المألوفة. ضع الهدية منفصلة عن طبق الطعام ليسهل استلام كل منهما ووضعه في مكانه.",
        },
      },
    ],
    choices: [
      {
        type: "bakhoor",
        title: words(
          "A familiar blend for a long-time neighbour",
          "بخور مألوف لجار تعرفه منذ زمن",
        ),
        body: words(
          "If you have shared many coffees at their home and know the bakhoor they reach for, that familiar scent can accompany a note of thanks. It also avoids guessing their taste in personal perfume.",
          "إذا جمعتكما جلسات قهوة كثيرة وعرفت البخور الذي يفضّله أهل البيت، فاختر رائحة مألوفة وأرفق بها بطاقة شكر. بهذه الطريقة تستند إلى ذوق تعرفه في بخور البيت.",
        ),
      },
      {
        type: "gift-set",
        title: words(
          "A welcome from several households",
          "ترحيب مشترك من الجيران",
        ),
        body: words(
          "For a group welcome, let one neighbour ask about preferences before choosing a set. Sign with your names and flat or house numbers so the new neighbours know who they have met.",
          "عند تقديم هدية من عدة بيوت، كلّفوا أحد الجيران بالسؤال عن تفضيلات الأسرة الجديدة قبل اختيار الطقم. اكتبوا أسماءكم وأرقام الشقق أو المنازل ليسهل عليهم التعرّف إليكم لاحقاً.",
        ),
      },
    ],
    questions: [
      {
        q: words(
          "What should I give a neighbour I have never met?",
          "ماذا أهدي جاراً لم أقابله من قبل؟",
        ),
        a: words(
          "Begin with a note introducing yourself and offering a local tip, such as the nearest grocery. You can choose a small gift later once you know what the new neighbour likes.",
          "ابدأ ببطاقة تعرّف فيها بنفسك وتشارك معلومة تنفع الجار الجديد، مثل موقع أقرب بقالة. ويمكنك اختيار هدية صغيرة لاحقاً عندما تعرف ما يحبه.",
        ),
      },
      {
        q: words(
          "How can I thank the neighbour who looked after my home?",
          "كيف أشكر جاري الذي اهتم ببيتي أثناء سفري؟",
        ),
        a: words(
          "Mention the actual favour, whether they watered the plants or took in deliveries. If you know their household fragrance, add a little of that scent as a reminder of your appreciation.",
          "اذكر المعروف نفسه، سواء سقى النباتات أو استلم الطرود. وإذا كنت تعرف العطر المنزلي الذي يحبّه، فأرفق بالبطاقة شيئاً من تلك الرائحة تعبيراً عن امتنانك.",
        ),
      },
      {
        q: {
          en: "Should I buy a gift for each person in a new neighbour’s family?",
          ar: "هل أشتري هدية لكل فرد في أسرة الجار الجديد؟",
        },
        a: {
          en: "A welcome addressed to the household is enough for a first meeting. You can remember individual tastes later, once you know the family and have met the people who live there.",
          ar: "تكفي لفتة ترحيب باسم الأسرة في اللقاء الأول. وعندما تتعرّف إلى أفرادها لاحقاً، ستعرف ما يلائم كل واحد منهم في المناسبات التالية.",
        },
      },
    ],
    related: ["housewarming", "thank-you", "uae-national-day"],
  },
  {
    slug: "for-oud-lovers",
    group: "people",
    label: words("An oud lover", "محبّو العود"),
    title: words(
      "Gifts for someone who loves oud",
      "أفكار هدايا لمحبي العود ودهن العود",
    ),
    intro: words(
      "Ask an oud lover one question before buying: do they wear oud oil, or choose wood for a mabkhara? A bottle measured in millilitres and a selection of chips weighed in grams offer quite different gifts, even when both carry the same origin name.",
      "اسأل محبّ العود أولاً إن كان يفضّل التعطّر بالدهن أو تبخير المجلس بالخشب. فزجاجة الدهن التي تُقاس بالملليلتر وقطع العود التي تُوزن بالغرام هديتان مختلفتان، حتى عندما تحملان اسم المنشأ نفسه.",
    ),
    summary: {
      en: "Choose between oud wood and dehn al oud for someone who wears, burns or collects oud. Compare net weight, oil volume, batch details and familiar scents.",
      ar: "كيف تختار بين خشب العود ودهن العود لمن يتعطّر به أو يبخّر به أو يجمع أنواعه، مع ما يستحق المقارنة من الوزن والحجم ووصف الرائحة والدفعة.",
    },
    scenarios: [
      {
        title: {
          en: "They say they love Hindi oud",
          ar: "يقولون إنهم يحبّون العود الهندي",
        },
        body: {
          en: "Ask to see the wood or bottle they are referring to. Two products sold under a broad origin name can appeal for different reasons. Write down whether they mention the scent when the wood warms, the way an oil changes as they wear it, or a particular batch they would like to revisit.",
          ar: "اطلب أن ترى الخشب أو الزجاجة التي يقصدونها. فقد يُحبّون منتجين يحملان اسم المنشأ نفسه لأسباب مختلفة. لاحظ هل يتحدّثون عن الرائحة عندما تسخن قطعة الخشب، أو عن تغيّر رائحة الدهن مع الوقت، أو عن دفعة بعينها يودّون العودة إليها.",
        },
      },
      {
        title: {
          en: "You want to introduce a collector to something new",
          ar: "تريد أن تفاجئ هاوي العود بنوع جديد",
        },
        body: {
          en: "Look at the last two things the collector enjoyed and change one feature at a time. For someone comparing two woods, a smaller amount with clear batch and weight information is easier to evaluate than an unnamed assortment. Keep the seller's description with the gift so the recipient can revisit those details after trying it.",
          ar: "تعرّف إلى آخر نوعين أعجبا هاوي العود وغيّر تفصيلاً واحداً في اختيارك الجديد. لمن يحب مقارنة الأخشاب، تسهل تجربة كمية صغيرة موضّحة الوزن والدفعة أكثر من مجموعة غير معرّفة. احتفظ بوصف البائع مع الهدية حتى يستطيع الرجوع إليه بعد تجربتها.",
        },
      },
    ],
    choices: [
      {
        type: "dehn-al-oud",
        title: words("Dehn al oud for a wearer", "دهن عود لمن يتعطّر به"),
        body: words(
          "Find out what they enjoy in their current bottle, such as a woody opening or a softer finish. Compare the seller's aroma description and volume. Look for an explicit description of composition if pure oud oil matters to them.",
          "اسأل عمّا يعجبهم في الدهن الذي يستخدمونه، مثل البداية الخشبية أو هدوء الرائحة بعد فترة. قارن وصف الرائحة وحجم الزجاجة، وراجع بيان التركيب إذا كان نقاء الدهن مهماً لهم.",
        ),
      },
      {
        type: "oud",
        title: words(
          "A small wood selection for a curious collector",
          "كمية صغيرة من الخشب لهاوي المقارنة",
        ),
        body: words(
          "Someone who enjoys comparing woods may appreciate a different batch in a smaller weight. Look for the seller's information on origin, net weight and the particular batch before buying a large quantity.",
          "من يحب مقارنة أنواع الخشب قد يستمتع بتجربة دفعة مختلفة بوزن صغير. راجع ما يورده البائع عن المنشأ والوزن الصافي والدفعة المعروضة قبل التفكير في كمية أكبر.",
        ),
      },
    ],
    questions: [
      {
        q: words(
          "What can I give an oud collector who has several oils already?",
          "ماذا أهدي هاوي عود لديه أكثر من دهن؟",
        ),
        a: words(
          "Ask for the name of one favourite and one style they haven't tried. A modest amount with a clear description lets them explore that gap. An origin name alone tells you little about how two batches will compare.",
          "اسأل عن دهن مفضّل وعن رائحة يودّ تجربتها. يمكنه استكشاف الفرق بكمية صغيرة لها وصف واضح، فاسم المنشأ وحده لا يكفي لتوقّع التشابه بين دفعتين.",
        ),
      },
      {
        q: words(
          "Can I give oud wood to someone who has no burner?",
          "هل يصلح خشب العود لمن لا يملك مبخرة؟",
        ),
        a: words(
          "Wood sold for incense needs a suitable burner. If they prefer a wearable fragrance, look for an oud oil identified for personal use. If they want to try wood, ask about the equipment they plan to use.",
          "يحتاج خشب العود المعدّ للتبخير إلى مبخرة ملائمة. لمن يفضّل التعطّر اختر دهناً مخصّصاً للاستعمال الشخصي. وإذا أراد تجربة الخشب، فاسأله عن المبخرة التي ينوي استخدامها.",
        ),
      },
      {
        q: {
          en: "How much oud wood should I give someone trying a new style?",
          ar: "ما كمية خشب العود المناسبة لتجربة نوع جديد؟",
        },
        a: {
          en: "Use the smallest listed net weight that fits your budget and their usual use. Ask about how often they burn oud before committing to a larger pack of an unfamiliar wood.",
          ar: "ابدأ بأصغر وزن صافٍ معروض يناسب ميزانيتك وطريقة استخدام صاحب الهدية. اسأل عن عدد مرات تبخيره بالعود قبل اختيار عبوة كبيرة من خشب لم يجرّبه.",
        },
      },
    ],
    related: [
      "choosing-dehn-al-oud-as-a-gift",
      "choosing-bakhoor-as-a-gift",
      "for-perfume-lovers",
      "for-hosts",
      "eid",
    ],
  },
  {
    slug: "birthday",
    group: "occasion",
    label: words("Birthday", "عيد الميلاد"),
    title: words(
      "Birthday gifts that feel chosen for one person",
      "أفكار هدايا عيد ميلاد على ذوق صاحب المناسبة",
    ),
    intro: words(
      "A favourite scent, a necklace they wore all last year or the abaya they keep saving on their phone gives you a starting point for a birthday gift. Pick one clue and follow it through to the details they would choose for themselves.",
      "لعلها رائحة يطلبها صاحب عيد الميلاد كل مرة، أو قلادة يكثر من ارتدائها، أو عباية احتفظ بصورتها. ابدأ من تفصيل لاحظته خلال السنة واختر هدية تحمل شيئاً من ذوقه الخاص.",
    ),
    summary: {
      en: "Find a birthday gift from the details someone has saved or worn, with ideas for an attar, a well-fitting abaya or a surprise from several relatives.",
      ar: "أفكار لهدية عيد ميلاد من عطر زيتي أو عباية مناسبة أو مفاجأة من العائلة، مستوحاة من القطع التي احتفظ صاحب المناسبة بصورها أو اعتاد ارتداءها.",
    },
    scenarios: [
      {
        title: {
          en: "The invitation says it is a surprise birthday",
          ar: "الدعوة إلى عيد ميلاد مفاجئ",
        },
        body: {
          en: "Ask the organiser whether gifts will be opened at the gathering or taken home afterwards. If an abaya is the idea, leave size discussions for a private conversation with someone the recipient trusts. A small card describing the saved style lets you invite them to choose the exact fit once the surprise is over.",
          ar: "اسأل من يرتّب الحفل إن كانت الهدايا ستُفتح أمام الحضور أم سيأخذها صاحب المناسبة إلى البيت. إذا كنت تفكّر في عباية، فناقش مسألة المقاس على انفراد مع شخص تثق به صاحبة الهدية. ويمكن لبطاقة تصف الموديل الذي حفظته أن تدعوها لاختيار المقاس معك بعد المفاجأة.",
        },
      },
      {
        title: {
          en: "You are choosing for a friend in another emirate",
          ar: "تشتري لصديق في إمارة أخرى",
        },
        body: {
          en: "Agree a handover with a person who will actually be there on the birthday. A workplace can have different visitor or parcel rules from a home address. If you cannot confirm the timing, send your birthday greeting on the day and arrange for the gift to reach them at an agreed address afterwards.",
          ar: "رتّب الاستلام مع شخص سيكون موجوداً فعلاً يوم عيد الميلاد. قد تختلف ضوابط استقبال الطرود في مكان العمل عنها في البيت. وإذا لم تتأكد من الموعد، فأرسل التهنئة يوم المناسبة واتفق على أن تصل الهدية بعد ذلك إلى عنوان مناسب.",
        },
      },
    ],
    choices: [
      {
        type: "attar",
        title: words(
          "Their signature scent, remembered",
          "العطر الذي يعودون إليه دائماً",
        ),
        body: words(
          "If the birthday person is close to finishing a bottle, take down the full name and version. If they'd like to try something different, stay near one note they already love and choose a smaller volume for a first wear.",
          "إذا أوشكت زجاجة العطر المفضّل على النفاد، فدوّن الاسم والإصدار كاملين. ولمن يحب التجديد، اختر نغمة يعرفها ويحبها بكمية أصغر يجرّبها أولاً.",
        ),
      },
      {
        type: "abaya",
        title: words(
          "The abaya they've already picked out",
          "العباية التي لفتت نظرها",
        ),
        body: words(
          "A saved image gives you the sleeve shape, colour and cut to look for. Check length and bust measurements against an abaya that fits well. Surprise them with the occasion or the note if confirming the fit means asking first.",
          "تدلّك الصورة المحفوظة على شكل الكمّ واللون والقصّة. قارن الطول ومحيط الصدر بعباية ترتاح صاحبتها لمقاسها. وحتى إذا احتجت إلى سؤالها عن المقاس، تظل طريقة تقديم الهدية ورسالتك مفاجأة.",
        ),
      },
    ],
    questions: [
      {
        q: words(
          "What birthday gift works if I only know their favourite colour?",
          "ماذا أهدي في عيد الميلاد إذا كنت أعرف اللون المفضّل فقط؟",
        ),
        a: words(
          "Use the colour as the start of a conversation. Ask whether they wear it in clothing or jewellery. If they only like it in small accents, put it in your birthday card and choose the gift using another clue.",
          "اسأل إن كانوا يحبون ارتداء هذا اللون في الملابس أو الحليّ. وإذا كانوا يفضّلونه في التفاصيل الصغيرة فقط، فاستخدمه في بطاقة عيد الميلاد وابحث عن إشارة أخرى لاختيار الهدية.",
        ),
      },
      {
        q: words(
          "How do I choose a milestone birthday gift on a modest budget?",
          "كيف أختار هدية لعيد ميلاد مميز بميزانية محدودة؟",
        ),
        a: words(
          "Choose one thing they'll use and pair it with a memory from the year or decade you're marking. For a group gift, collect the memories into one card and agree the total contribution before picking the item.",
          "اختر شيئاً واحداً سيستفيد منه صاحب المناسبة، واكتب معه ذكرى من السنة أو السنوات التي تحتفلون بها. وإذا كانت الهدية جماعية، فاجمعوا الذكريات في بطاقة واحدة واتفقوا على الميزانية قبل الشراء.",
        ),
      },
      {
        q: {
          en: "Can several relatives give a single birthday present?",
          ar: "هل تصلح هدية عيد ميلاد واحدة من عدة أقارب؟",
        },
        a: {
          en: "Yes. Pick something the recipient has mentioned, appoint one person to check details and have each relative add a short message. It keeps the choice coordinated and the greetings individual.",
          ar: "نعم. اختاروا شيئاً سبق أن ذكره صاحب المناسبة، وكلّفوا شخصاً بمراجعة التفاصيل. وليكتب كل قريب سطراً خاصاً، فتأتي الهدية من الجميع وتبقى لكل شخص تهنئته.",
        },
      },
    ],
    related: ["for-a-child", "for-a-teenager", "for-friend", "for-sister"],
  },
  {
    slug: "graduation",
    group: "occasion",
    label: words("Graduation", "التخرّج"),
    title: words(
      "Graduation gift ideas for the ceremony and beyond",
      "أفكار هدايا تخرّج للحفل وما بعده",
    ),
    intro: words(
      "A graduation keepsake can recall the day of the ceremony or suit the graduate's next step. Choose jewellery that works with the outfit they have planned, or a familiar fragrance they can return to once the celebrations are over.",
      "قد تكون هدية التخرّج قطعة ترافق الخريج يوم الحفل، أو عطراً يحمله معه إلى مرحلته المقبلة. اربط الاختيار بملابس الحفل أو بتفصيل يعرفه عن سنوات الدراسة ويحب أن يتذكّره.",
    ),
    summary: {
      en: "Choose a graduation keepsake around the ceremony outfit, a move for work or the graduate’s next course, with practical ideas for family and class gifts.",
      ar: "هدايا تخرّج تراعي ملابس الحفل وخطط الخريج للدراسة أو العمل والانتقال، مع أفكار لتذكار من الأسرة أو هدية مشتركة من زملاء الدفعة.",
    },
    scenarios: [
      {
        title: {
          en: "The graduate wants to wear the gift on stage",
          ar: "يرغب الخريج في ارتداء الهدية على المنصّة",
        },
        body: {
          en: "Ask them to try the gown over the outfit they plan to wear and show you where a necklace or bracelet would sit. Check chain length against that neckline and whether the fastening is easy to manage while getting ready. Hand the piece over before they leave for the venue so they can choose calmly.",
          ar: "اطلب من الخرّيجة تجربة الروب فوق ملابس الحفل لترى أين يظهر العقد أو السوار. قارن طول السلسلة بفتحة الياقة، وتأكد من سهولة استخدام القفل وقت الاستعداد. قدّم القطعة قبل مغادرتها إلى القاعة حتى تستطيع تجربتها واختيار ما ترتاح له.",
        },
      },
      {
        title: {
          en: "The next step is a move for further study",
          ar: "سيسافر الخريج لمواصلة الدراسة",
        },
        body: {
          en: "A graduate collecting gifts just before moving may have little space in their luggage. Ask what they plan to take and whether they prefer to choose an item after they settle in. A familiar attar for someone who already wears it can carry a memory of home, especially with a message from the people at the ceremony.",
          ar: "قد تضيق حقيبة الخريج بالهدايا إذا كان سيسافر بعد الحفل مباشرة. اسأل عمّا ينوي حمله وما إذا كان يفضّل اختيار هديته بعد الاستقرار. وإذا كان يستخدم عطراً زيتياً مألوفاً، فيمكن للهدية أن تذكّره بالبيت عندما يرافقها كلام من الأشخاص الذين حضروا تخرّجه.",
        },
      },
    ],
    choices: [
      {
        type: "jewellery",
        title: words(
          "A keepsake for graduation photos",
          "قطعة تذكارية لصور التخرّج",
        ),
        body: words(
          "Ask what will be visible under the graduation gown. A pendant may sit under a high neckline, while a bracelet depends on the gown's sleeves. If the piece is for the ceremony itself, check these details with the graduate.",
          "اسأل عمّا سيظهر مع روب التخرّج. فقد تخفي الياقة العالية القلادة، وقد يغطي الكمّ السوار. وإذا كانت القطعة مخصّصة ليوم الحفل، فتحقّق من هذه التفاصيل مع الخريج أو الخرّيجة.",
        ),
      },
      {
        type: "attar",
        title: words(
          "A fragrance for their next chapter",
          "عطر يرافق الخطوة المقبلة",
        ),
        body: words(
          "For someone who already wears fragrance, a well-loved attar can travel with them from graduation to their first job or another course. Choose a bottle size that fits the way they normally use perfume.",
          "لمن اعتاد التعطّر، يمكن أن يرافقه عطْره الزيتي المفضّل من يوم التخرّج إلى أول وظيفة أو برنامج دراسي جديد. اختر حجم الزجاجة بناءً على عادته في استخدام العطر.",
        ),
      },
    ],
    questions: [
      {
        q: words(
          "Our friends are pooling money for a graduate. What should we choose?",
          "نريد هدية تخرّج مشتركة من الأصدقاء. ماذا نختار؟",
        ),
        a: words(
          "Ask one friend to find out what the graduate wishes they had for the ceremony or the months after it. Put everyone's names in a note about a moment you shared during the course.",
          "اطلبوا من أحد الأصدقاء معرفة ما يتمناه الخريج للحفل أو للأشهر التي تليه. واكتبوا أسماءكم في بطاقة تذكر موقفاً جمعكم أيام الدراسة.",
        ),
      },
      {
        q: words(
          "What should I write with a graduation gift?",
          "ماذا أكتب مع هدية التخرّج؟",
        ),
        a: words(
          "Name a piece of work you witnessed, such as practising a presentation or finishing a final project. ‘I remember your first sketch for that project. I can't wait to see what you design next’ makes the congratulations their own.",
          "اذكر جهداً رأيته بنفسك، مثل التدريب على عرض أو إكمال مشروع التخرّج. يمكنك القول «أتذكّر أول رسم لمشروعك، ومتحمّس أشوف تصميمك القادم». هكذا ترتبط التهنئة بإنجازه هو.",
        ),
      },
      {
        q: {
          en: "Is one shared gift suitable for twins graduating together?",
          ar: "هل نقدّم هدية تخرّج واحدة لتوأمين يحتفلان معاً؟",
        },
        a: {
          en: "Give them the choice. A shared celebration can still include two different keepsakes or two personal notes, especially if their next plans and interests are different.",
          ar: "اسألهما عن رغبتهما. يمكن للحفل المشترك أن يجمع تذكارين مختلفين أو بطاقتين خاصتين، خاصة إذا اختلفت اهتماماتهما وخططهما بعد التخرّج.",
        },
      },
    ],
    related: [
      "under-500-aed",
      "new-job-or-promotion",
      "for-siblings",
      "for-friend",
    ],
  },
  {
    slug: "anniversary",
    group: "occasion",
    label: words("Anniversary", "ذكرى الزواج"),
    title: words(
      "Wedding anniversary gifts with a shared memory",
      "هدايا لذكرى الزواج مستوحاة من ذكرياتكما",
    ),
    intro: words(
      "For a wedding anniversary, start with something only the two of you would recognise. It might be the perfume your partner wore on your wedding day or the chain they bought on your first trip together.",
      "في ذكرى الزواج، ابدأ بشيء لا يعرف معناه سواكما. قد يكون عطر يوم الزفاف، أو سلسلة اختارها شريكك خلال أول رحلة لكما معاً.",
    ),
    summary: {
      en: "Choose a wedding anniversary gift around a shared place, a scent or a favourite piece of jewellery, with ways to celebrate at home or from afar.",
      ar: "هدايا لذكرى الزواج تبدأ من مكان جمعكما أو رائحة تعرفانها أو قطعة حلي محبوبة، مع أفكار للاحتفال في البيت أو حين تكونان في مدينتين مختلفتين.",
    },
    scenarios: [
      {
        title: {
          en: "The scent from your wedding is hard to identify",
          ar: "تعرف رائحة الزفاف ولا تعرف اسمها",
        },
        body: {
          en: "Look back at photos of the dressing table or ask the person who helped you get ready. They may remember whether the fragrance came from a bottle, a mabkhara or both. If the original scent is no longer identifiable, choose one note you both recall and tell that story in the anniversary card.",
          ar: "راجع صور طاولة التجهيز أو اسأل من ساعدكما في الاستعداد. قد يتذكّر إن كانت الرائحة من زجاجة عطر أو من مبخرة أو منهما معاً. وإذا لم تعرف الاسم، فاختر نفحة تتذكّرانها واكتب في بطاقة الذكرى قصة الرائحة كما عشتماها.",
        },
      },
      {
        title: {
          en: "You are in different cities on the day",
          ar: "تكونان في مدينتين مختلفتين يوم الذكرى",
        },
        body: {
          en: "Choose something your partner can open during a call if they like sharing the moment. A pendant from a style they already wear needs fewer decisions than a piece requiring a fitting. Agree who can receive the parcel, then keep the story behind the choice for the conversation you have together that evening.",
          ar: "اختر شيئاً يستطيع شريكك فتحه أثناء المكالمة إن كان يحب مشاركتك هذه اللحظة. قلادة من طراز يرتديه عادة قد تكون أسهل من قطعة تحتاج إلى تجربة مقاس. اتفق على من يستلم الطرد واحتفظ بقصة اختيار الهدية لحديثكما في تلك الأمسية.",
        },
      },
    ],
    choices: [
      {
        type: "dehn-al-oud",
        title: words(
          "Oud oil that brings back an occasion",
          "دهن عود يستحضر مناسبة بينكما",
        ),
        body: words(
          "If oud was part of a particular memory, find out whether it was oil worn on the skin or wood used in the room. For an oil, check the exact bottle name or ask which part of its scent your partner remembers.",
          "إذا ارتبط العود بذكرى بينكما، فحاول تذكّر إن كان دهناً تعطّر به أحدكما أو خشباً استُخدم في المكان. ولشراء الدهن، ابحث عن اسم الزجاجة أو اسأل شريكك عن الرائحة التي علقت بذاكرته.",
        ),
      },
      {
        type: "jewellery",
        title: words(
          "A piece to wear alongside an old favourite",
          "قطعة تكمّل حليّاً لها ذكرى",
        ),
        body: words(
          "Start with something your partner already treasures. A pendant can pick up the colour of a wedding band, while a second chain needs enough difference in length to sit beside the first.",
          "ابدأ من قطعة حليّ يحتفظ بها شريكك ويحبّها. يمكن لاختيار القلادة أن ينسجم مع لون خاتم الزواج، أما السلسلة الثانية فتحتاج إلى طول مختلف حتى تظهر إلى جانب الأولى.",
        ),
      },
    ],
    questions: [
      {
        q: words(
          "What is a thoughtful first wedding anniversary gift?",
          "ما الهدية المناسبة لأول ذكرى زواج؟",
        ),
        a: words(
          "Choose a memory from the first year itself. If a particular fragrance reminds you of getting ready for your first celebration at home, give it with a note describing that evening.",
          "اختر ذكرى من السنة الأولى نفسها. فإذا كان هناك عطر يذكّركما بالاستعداد لأول احتفال في بيتكما، فقدّمه مع كلمات تصف تلك الأمسية.",
        ),
      },
      {
        q: words(
          "I'm buying an anniversary gift for my parents. Should I choose the same thing?",
          "أختار هدية لذكرى زواج والديّ. كيف أجعلها مناسبة لكليهما؟",
        ),
        a: words(
          "Think of a memory you share with both parents. If they enjoy hosting together, a scent they use for gatherings may suit them both. Ask which one they reach for before choosing it.",
          "فكّر في ذكرى تجمعك بوالديك معاً. فإذا كانا يستمتعان باستضافة العائلة، فقد يناسبهما بخور يستخدمانه في الجمعات. اسأل عن الرائحة التي يفضّلانها قبل اختيارها.",
        ),
      },
      {
        q: {
          en: "Could we choose our anniversary gift together?",
          ar: "هل يمكننا اختيار هدية ذكرى الزواج معاً؟",
        },
        a: {
          en: "Yes. Pick a place or a scent family connected to a shared memory, then let each person choose the detail they will use. You can still surprise one another with the notes.",
          ar: "نعم. ابدآ من مكان يجمعكما أو عائلة عطرية تذكّركما بموقف خاص، ثم ليختر كل واحد التفصيل الذي سيستخدمه. ويمكن أن تبقى البطاقتان مفاجأة بينكما.",
        },
      },
    ],
    related: ["for-a-partner", "for-couples", "for-parents"],
  },
  {
    slug: "housewarming",
    group: "occasion",
    label: words("Housewarming", "البيت الجديد"),
    title: words(
      "Housewarming gifts for a new home",
      "هدايا البيت الجديد وأفكار لهدية المنزل",
    ),
    intro: words(
      "For a new home, ask what has actually been unpacked. Once the hosts have their mabkhara out, oud or bakhoor can mark their first gathering. If they are still surrounded by boxes, offer to bring the gift on your next visit.",
      "عند اختيار هدية بيت جديد، اسأل أهل المنزل عمّا جهّزوه بالفعل. إذا أخذت المبخرة مكانها في المجلس، يمكن للعود أو البخور أن يرافق أول جمعة فيه. أما إذا كانت الصناديق ما زالت مغلقة، فاعرض إحضار الهدية في زيارتك المقبلة.",
    ),
    summary: {
      en: "Choose a UAE housewarming gift around the new home's space, the family's incense routine and their moving date, with ideas for apartments and majlis visits.",
      ar: "اختيار هدية للبيت الجديد بحسب المساحة وعادة الأسرة في التبخير وموعد الانتقال، مع أفكار للشقق الصغيرة وأول جمعة في المجلس.",
    },
    scenarios: [
      {
        title: {
          en: "They have moved from a villa into an apartment",
          ar: "انتقلوا من فيلا إلى شقة",
        },
        body: {
          en: "A family may have taken its favourite mabkhara along while leaving some serving pieces in storage. Before choosing another set, ask which items have found a place in the apartment. If the household still uses oud, a small refill of a familiar wood can be put away with what they already own.",
          ar: "ربما اصطحبت الأسرة مبخرتها المفضّلة وتركت بعض أطقم الضيافة في التخزين. قبل اختيار طقم جديد اسأل عن القطع التي وجدت لها مكاناً في الشقة. وإذا كان أهل البيت لا يزالون يستخدمون العود، يسهل حفظ كمية صغيرة من خشبهم المألوف مع ما لديهم.",
        },
      },
      {
        title: {
          en: "You have been invited to the first coffee in the new majlis",
          ar: "دُعيت إلى أول قهوة في المجلس الجديد",
        },
        body: {
          en: "Let the invitation tell you whether this is a quick look around or a full gathering. At a busy welcome, give the gift in a way that does not require the host to assemble, arrange or light anything. Include the name of the wood or bakhoor in your card so they can look at it later.",
          ar: "لاحظ إن كانت الدعوة لزيارة قصيرة أم لجلسة مطوّلة. عند استقبال عدد من الضيوف، اختر طريقة تقديم لا تُلزم المضيف بتركيب شيء أو ترتيبه أو إشعاله. اكتب اسم الخشب أو البخور في البطاقة حتى يرجع إليه حين يهدأ البيت.",
        },
      },
    ],
    choices: [
      {
        type: "bakhoor",
        title: words(
          "A familiar fragrance in a new setting",
          "رائحة مألوفة في البيت الجديد",
        ),
        body: words(
          "A blend the family used in their old home can make a new sitting room feel familiar. Ask about their favourite bakhoor and whether they plan to use it in the new space before choosing it.",
          "قد تمنح خلطة اعتادت الأسرة استخدامها في بيتها السابق المجلس الجديد شيئاً من الألفة. اسأل عن بخورهم المفضّل وما إذا كانوا ينوون استخدامه في المكان الجديد.",
        ),
      },
      {
        type: "oud",
        title: words("Oud wood for a new majlis", "خشب عود للمجلس الجديد"),
        body: words(
          "For a host setting up a majlis, a small weight of oud they enjoy gives them something for their first guests. Check the wood description and whether they already have a suitable burner at the new address.",
          "لمن يجهّز مجلسه ويستقبل ضيوفه بالعود، يمكن اختيار كمية صغيرة من الخشب الذي يحبّه. راجع وصف الخشب وتحقّق من وجود مبخرة مناسبة في المنزل الجديد.",
        ),
      },
    ],
    questions: [
      {
        q: words(
          "What if the new apartment doesn't suit incense?",
          "ماذا أختار إذا كانت الشقة الجديدة لا تناسب التبخير؟",
        ),
        a: words(
          "Ask what the household has on its new-home list. If you'd still like to give a fragrance, choose a wearable scent only for a person whose taste you know, and address the gift to them.",
          "اسأل أهل المنزل عمّا يحتاجونه من قائمة تجهيز البيت. وإذا أردت إهداء عطر، فاختر عطراً شخصياً لمن تعرف ذوقه واكتب اسمه على الهدية.",
        ),
      },
      {
        q: words(
          "Can I send a housewarming gift before the move?",
          "هل أرسل هدية المنزل قبل الانتقال؟",
        ),
        a: words(
          "Agree on which address someone can receive it at and on what day. A move can split a family between two addresses, so confirming the handover is more helpful than making the delivery a surprise.",
          "اتفق أولاً على العنوان الذي يوجد فيه شخص للاستلام وعلى اليوم المناسب. فقد يكون أفراد الأسرة موزّعين بين العنوانين أيام الانتقال، وتأكيد مكان الاستلام أسهل عليهم.",
        ),
      },
      {
        q: {
          en: "Is a shared housewarming gift suitable for flatmates?",
          ar: "هل تصلح هدية بيت جديدة مشتركة لزملاء السكن؟",
        },
        a: {
          en: "Ask what they use in a shared room and whether everyone likes it. If the answers differ, write a welcome note to the household and choose any personal item for the person whose preferences you know.",
          ar: "اسأل عمّا يستخدمونه في المساحة المشتركة وما إذا كان الجميع يحبونه. وعند اختلاف الأذواق وجّه بطاقة الترحيب للجميع، وخصّ بالهدية الشخصية من تعرف تفضيلاته.",
        },
      },
    ],
    related: ["for-hosts", "for-neighbours"],
  },
  {
    slug: "thank-you",
    group: "occasion",
    label: words("Thank you", "الشكر والتقدير"),
    title: words(
      "Thank-you gift ideas for a favour, a visit or a kindness",
      "أفكار هدايا شكر على معروف أو ضيافة",
    ),
    intro: words(
      "Write the thank-you note first. Once you've named what the person did for you, it's easier to tell whether a small personal fragrance, a gift for their home or simply the note itself feels right.",
      "اكتب رسالة الشكر أولاً. عندما تذكر المعروف الذي أسداه لك الشخص، يسهل عليك اختيار ما يليق به، سواء كان عطراً شخصياً بسيطاً أو هدية للبيت أو كلماتك وحدها.",
    ),
    summary: {
      en: "Thank a neighbour, host or friend with a gift that recalls what they did for you. Compare personal attar, household bakhoor and a handwritten note.",
      ar: "اختر هدية شكر تذكّر جاراً أو مضيفاً أو صديقاً بالمعروف الذي قدّمه لك، بين عطر زيتي شخصي وبخور للبيت وبطاقة تكتبها بخط يدك.",
    },
    scenarios: [
      {
        title: {
          en: "A friend helped you move on a hot afternoon",
          ar: "صديق ساعدك في نقل أغراض البيت",
        },
        body: {
          en: "Think back to the bit they made easier. Perhaps they stayed behind to direct the furniture while you collected the keys. Mention that moment in your note and offer to bring their preferred attar next time you meet. Give them the option to meet another day if the week after the move is hectic.",
          ar: "استرجع التفصيل الذي خفّف عنك صاحبه. ربما بقي يوجّه عمّال الأثاث بينما ذهبت لاستلام المفاتيح. اذكر تلك اللحظة في بطاقتك وقدّم له عطراً زيتياً تعرف أنه يحبّه عندما تلتقيان. ودع له اختيار يوم آخر إذا ازدحمت الأيام التي تلي الانتقال.",
        },
      },
      {
        title: {
          en: "Several households took turns helping your family",
          ar: "تعاونت عدة أسر على مساعدتكم",
        },
        body: {
          en: "Write down what each household contributed before shopping. A family that collected children from school and a neighbour who brought dinner may appreciate different gestures. Keep the overall budget manageable and make each note specific. Handing over the gifts individually gives each person time to hear what their help meant to you.",
          ar: "اكتب ما قدّمته كل أسرة قبل اختيار الهدايا. الأسرة التي عادت بالأطفال من المدرسة والجار الذي أحضر العشاء قد تسعدهما لفتتان مختلفتان. حدّد ميزانية تناسبك وخصّ كل بطاقة بموقفها. وعند التقديم على انفراد يجد كل شخص فرصة لسماع ما عنته مساعدته لك.",
        },
      },
    ],
    choices: [
      {
        type: "bakhoor",
        title: words("A thank-you for hospitality", "بخور تقديراً للضيافة"),
        body: words(
          "If a family made you welcome for several evenings, a bakhoor they use at home can recall that time together. Address the note to everyone who hosted you and mention one moment from your stay.",
          "إذا استضافتك أسرة لعدة أمسيات، فاختر من البخور الذي اعتادت استخدامه في البيت. وجّه البطاقة إلى كل من شارك في ضيافتك واذكر موقفاً جميلاً من الزيارة.",
        ),
      },
      {
        type: "attar",
        title: words("A thank-you for one person", "عطر لشخص وقف إلى جانبك"),
        body: words(
          "A little of a favourite attar can suit a friend who went out of their way for you. Keep the choice within your own budget. The specific detail in your note does much of the work.",
          "قليل من عطر زيتي مفضّل قد يناسب صديقاً بذل من أجلك وقتاً أو جهداً. اختر ما يلائم ميزانيتك ودع كلماتك تبيّن له أثر ما فعله.",
        ),
      },
    ],
    questions: [
      {
        q: words(
          "How much should I spend to thank someone for a big favour?",
          "كم أنفق لأشكر شخصاً على معروف كبير؟",
        ),
        a: words(
          "You don't need to assign a cash value to their help. Set a budget you can comfortably afford and choose something they will use. Tell them exactly what their help allowed you to do.",
          "لا تحتاج إلى تقدير قيمة المعروف بالمال. حدّد مبلغاً يناسبك واختر شيئاً سيستفيد منه الشخص، وأخبره تحديداً بما استطعت إنجازه بفضل مساعدته.",
        ),
      },
      {
        q: words(
          "Can I still send a thank-you gift a few weeks later?",
          "هل فات وقت هدية الشكر إذا مرّت أسابيع؟",
        ),
        a: words(
          "A later note can be especially meaningful when you can share the outcome. Tell the person how the interview, move or family event went and where their help made a difference.",
          "قد تحمل الرسالة المتأخرة معنى أجمل حين تخبر الشخص بالنتيجة. حدّثه عمّا جرى في المقابلة أو الانتقال أو المناسبة العائلية، واذكر أين أحدثت مساعدته فرقاً.",
        ),
      },
      {
        q: {
          en: "What should I give if someone declines an expensive thank-you gift?",
          ar: "كيف أشكر شخصاً اعتذر عن قبول هدية ثمينة؟",
        },
        a: {
          en: "Accept their answer. A short note or a future offer of help can express your gratitude without putting them in the position of declining another purchase.",
          ar: "تقبّل رغبته. قد تعبّر رسالة قصيرة أو عرض صادق للمساعدة في وقت لاحق عن امتنانك وتجنّبه حرج الاعتذار عن هدية أخرى.",
        },
      },
    ],
    related: ["under-50-aed", "first-salary", "for-teacher", "for-colleague"],
  },
  {
    slug: "eid",
    group: "occasion",
    label: words("Eid", "العيد"),
    title: words(
      "Eid gifts for family visits and Eid morning",
      "أفكار هدايا العيد للزيارات وصباح العيد",
    ),
    intro: words(
      "For an Eid visit, choose between a gift addressed to the whole household and a personal gift for one relative. Oud for a family that scents its majlis can be shared, while a favourite attar can become part of someone's own Eid morning.",
      "في زيارة العيد، قدّم هدية باسم البيت كله أو خصّ أحد أفراد العائلة بهدية على ذوقه. فالعود يصلح لأسرة تحب تبخير مجلسها، أما العطر الزيتي المفضّل فيمكن أن يرافق صاحبه وهو يستعد صباح العيد.",
    ),
    summary: {
      en: "Plan Eid gifts for relatives, shared family visits and a personal Eid morning, with ways to choose oud or attar and keep several handovers organised.",
      ar: "رتّب هدايا العيد للأقارب والزيارات العائلية وصباح العيد، مع أفكار لاختيار العود أو العطر الزيتي وتنظيم تسليم عدة هدايا خلال اليوم.",
    },
    scenarios: [
      {
        title: {
          en: "One Eid day, visits to several homes",
          ar: "يوم عيد واحد وعدة بيوت للزيارة",
        },
        body: {
          en: "Sort the gifts by household before you leave, then add the intended person's name to anything personal. If one box contains wood for the hosts and another an attar for a cousin, keep their cards with the right parcels. You can enjoy the greetings without having to explain which unlabelled box belongs to whom.",
          ar: "رتّب الهدايا بحسب البيوت قبل خروجك، ثم اكتب اسم الشخص على كل هدية تخصّه. إذا كان صندوق فيه عود لأهل البيت وآخر فيه عطر زيتي لأحد الأقارب، ثبّت البطاقة المناسبة مع كل منهما. بذلك تتفرّغ للمعايدة من دون البحث وسط الأكياس عن هدية كل شخص.",
        },
      },
      {
        title: {
          en: "An older relative already has a favourite Eid scent",
          ar: "قريب كبير في السن له عطر عيد مفضّل",
        },
        body: {
          en: "Ask if they would like another bottle of the same fragrance or if they have enough for now. When an old favourite is nearly full, a card describing the first Eid you remember spending with them may mean more. A different scent becomes a good gift when the relative has shown an interest in trying it.",
          ar: "اسأل إن كان يرغب في زجاجة أخرى من عطره المعتاد أو إن كان ما عنده يكفي. وإذا كانت زجاجته شبه ممتلئة، فقد تسعده بطاقة تصف أول عيد تتذكّر أنك قضيته معه. ويمكنك اختيار عطر مختلف إذا كان قد عبّر فعلاً عن رغبته في تجربة رائحة جديدة.",
        },
      },
    ],
    choices: [
      {
        type: "oud",
        title: words("Oud for Eid gatherings", "عود لجمعات العيد"),
        body: words(
          "If your hosts already choose oud for their majlis, ask what wood they enjoy using when family visits. Pick a weight that fits your budget and write the family name on the card so they know it is for the household.",
          "إذا كان مضيفوك يبخّرون المجلس بالعود، فاسأل عن الخشب الذي يفضّلونه وقت الجمعات. اختر وزناً يناسب ميزانيتك واكتب اسم العائلة على البطاقة ليعرفوا أن الهدية لهم جميعاً.",
        ),
      },
      {
        type: "attar",
        title: words(
          "A personal scent for Eid morning",
          "عطر شخصي لصباح العيد",
        ),
        body: words(
          "Choose an attar that suits the relative who will wear it, whether they prefer rose, musk or a woody profile. If you give gifts to several people, add a name and a short greeting to each one before the visits begin.",
          "اختر العطر الزيتي بحسب ذوق القريب الذي سيتعطّر به، سواء أحب الورد أو المسك أو الروائح الخشبية. وعند تحضير عدة هدايا، اكتب على كل واحدة اسماً وتهنئة قصيرة قبل بدء الزيارات.",
        ),
      },
    ],
    questions: [
      {
        q: words(
          "Can we give one Eid gift to the whole family?",
          "هل تصلح هدية عيد واحدة للعائلة كلها؟",
        ),
        a: words(
          "Yes. Choose something the adults in the household already enjoy together, such as the oud they use when gathering at home. If one person alone would wear or use the item, address it to that person instead.",
          "نعم، اختر شيئاً يستمتع به أهل البيت معاً، مثل العود الذي يفضّلونه في جمعاتهم. وإذا كان شخص واحد فقط سيلبس الهدية أو يستخدمها، فاكتب اسمه عليها.",
        ),
      },
      {
        q: words(
          "How do I plan several Eid gifts with one budget?",
          "كيف أوزّع ميزانية واحدة على هدايا العيد؟",
        ),
        a: words(
          "List homes you will visit separately from individuals you want to surprise. Set aside an amount for each home or person and allow for any delivery costs before choosing sizes and sets.",
          "اكتب قائمة بالبيوت التي ستزورها وأخرى بالأشخاص الذين تودّ مفاجأتهم. خصّص مبلغاً لكل بيت أو شخص واحسب أي تكلفة للتوصيل قبل اختيار الأحجام والأطقم.",
        ),
      },
      {
        q: {
          en: "Can I give an Eid gift after the family visit?",
          ar: "هل يمكنني تقديم هدية العيد بعد الزيارة العائلية؟",
        },
        a: {
          en: "Yes. Share your greeting during the visit and agree a later handover if the parcel is bulky or the person is away. An agreed time is especially helpful for relatives making visits themselves.",
          ar: "نعم. قدّم تهنئتك خلال الزيارة واتفق على وقت لاحق إذا كان الصندوق كبيراً أو صاحب الهدية غائباً. تحديد الموعد يسهّل الأمر على من يقضي يومه أيضاً في زيارات العيد.",
        },
      },
    ],
    related: ["for-family", "for-hosts"],
  },
  {
    slug: "engagement",
    group: "occasion",
    label: words("Engagement", "الخطوبة"),
    title: words(
      "Engagement gifts for the couple or a close friend",
      "أفكار هدايا خطوبة للخطيبين أو لصديقة مقرّبة",
    ),
    intro: words(
      "Decide whether your engagement gift is a congratulations to the couple or a keepsake for a close friend. A gift addressed to both can mark the announcement, while a private note can tell your friend's side of the story.",
      "قبل اختيار هدية الخطوبة، فكّر إن كنت تهنّئ الخطيبين معاً أم تحتفل بصديقة مقرّبة. الهدية المشتركة تحمل تهنئتك لهما، أما الهدية الخاصة فيمكن أن تحكي في بطاقتها شيئاً من صداقتكما.",
    ),
    summary: {
      en: "Choose an engagement gift for both partners or a personal gift for the bride, with ideas for a family gathering, small celebration or later wedding gift.",
      ar: "أفكار لهدية خطوبة للخطيبين معاً أو لهدية شخصية للعروس، تراعي الجلسة العائلية والاحتفال البسيط وما ترغب في تقديمه لاحقاً في الزواج.",
    },
    scenarios: [
      {
        title: {
          en: "You are meeting one partner's family for the first time",
          ar: "ستلتقي عائلة أحد الخطيبين لأول مرة",
        },
        body: {
          en: "Ask the relative who invited you how the evening will run and whether there is a place to leave gifts. A shared card with both names warmly introduces your relationship to the couple. If your present is a personal piece of jewellery, give it privately to the intended recipient when there is time to talk.",
          ar: "اسأل القريب الذي دعاك عن ترتيب الأمسية ومكان وضع الهدايا إن وُجد. بطاقة تحمل اسمي الخطيبين وتذكر صلتك بهما تساعد الأهل على التعرّف إليك. وأما قطعة الحلي الشخصية فيمكنك تقديمها لصاحبتها على انفراد عندما يتاح لكما وقت للحديث.",
        },
      },
      {
        title: {
          en: "The couple is keeping the engagement quiet",
          ar: "اختار الخطيبان احتفالاً عائلياً صغيراً",
        },
        body: {
          en: "Find out whether both families already know before arranging a surprise delivery or putting a message on the outside of a parcel. A small gift at an agreed handover can celebrate the news quietly. Let the couple decide when to show the piece or share a photo of the occasion.",
          ar: "تحقّق أولاً ممن يعرف خبر الخطوبة قبل ترتيب توصيل مفاجئ أو كتابة تهنئة واضحة على ظاهر الطرد. اختر هدية بسيطة وقدّمها في موعد متفق عليه بما ينسجم مع رغبة الخطيبين. واترك لهما اختيار وقت عرض الهدية أو مشاركة صورة من المناسبة.",
        },
      },
    ],
    choices: [
      {
        type: "jewellery",
        title: words(
          "A keepsake that works with the engagement ring",
          "قطعة تنسجم مع خاتم الخطوبة",
        ),
        body: words(
          "If you know the recipient wears jewellery, choose a pendant or bracelet that fits their usual style. Ask about metal colour and measurements so the gift feels easy to wear alongside a new ring.",
          "إذا كنت تعرف أن صديقتك تحب الحليّ، فاختر قلادة أو سواراً يشبه ما ترتديه عادة. واسأل عن اللون المعدني والمقاس ليكون من السهل تنسيق الهدية مع خاتم الخطوبة.",
        ),
      },
      {
        type: "gift-set",
        title: words(
          "A shared gift for the announcement",
          "طقم للتهنئة بإعلان الخطوبة",
        ),
        body: words(
          "For a couple living at separate addresses, choose contents each can use now. A set intended for a future home is a better choice once they've said what they'd like for that home.",
          "إذا كان الخطيبان يسكنان في بيتين مختلفين، فاختر طقماً يضم ما يستطيع كل منهما استخدامه الآن. أما هدية بيتهما المستقبلي فيسهل اختيارها عندما يحدّدان ما يرغبان فيه للبيت.",
        ),
      },
    ],
    questions: [
      {
        q: words(
          "Do I need to buy an engagement gift and a wedding gift?",
          "هل أحتاج إلى تقديم هدية للخطوبة وأخرى للزواج؟",
        ),
        a: words(
          "Choose a gesture that suits your relationship and budget. A personal note or small keepsake at the engagement leaves room for a shared present when the couple celebrates the wedding.",
          "اختر ما يناسب علاقتك بالخطيبين وميزانيتك. يمكن لرسالة خاصة أو تذكار بسيط في الخطوبة أن يترك مجالاً لهدية مشتركة يوم الزواج.",
        ),
      },
      {
        q: words(
          "How can I keep a surprise if I don't know the jewellery size?",
          "كيف أحافظ على المفاجأة إذا كنت لا أعرف مقاس الحليّ؟",
        ),
        a: words(
          "Ask someone close to the recipient to compare lengths with a piece they wear. If you can't confirm a ring or bangle size, leave that purchase for a time when the recipient can participate.",
          "اطلب من شخص قريب مقارنة الطول بقطعة ترتديها صاحبة الهدية. وإذا تعذّر التأكّد من مقاس خاتم أو سوار صلب، فأجّل اختيار تلك القطعة إلى وقت تستطيع فيه المشاركة بنفسها.",
        ),
      },
      {
        q: {
          en: "What can friends give a couple who have no wedding date yet?",
          ar: "ماذا نهدي خطيبين لم يحدّدا موعد الزواج بعد؟",
        },
        a: {
          en: "Choose something they can enjoy during the engagement, or give a personal card now and leave household purchases until they know their plans. Avoid putting a guessed date on the gift.",
          ar: "اختاروا ما يستمتعان به في فترة الخطوبة، أو قدّموا بطاقة خاصة الآن وأجّلوا هدايا البيت حتى تتضح خططهما. اكتبوا تهنئة لا تعتمد على تاريخ زفاف متوقّع.",
        },
      },
    ],
    related: ["for-the-groom", "for-couples", "for-newlyweds"],
  },
  {
    slug: "for-new-mother",
    group: "people",
    label: words("A new mother", "الأم الجديدة"),
    title: words(
      "A gift for the new mother herself",
      "أفكار هدايا للأم بعد الولادة",
    ),
    intro: words(
      "At a new-baby visit, a gift addressed to the mother can recognise her as a person as well as a parent. A piece she has admired or a comfortable style she has asked for lets you celebrate her own taste.",
      "في زيارة المولود، خصّ الأم بهدية تحمل اسمها وتراعي ما تحبه هي. قد تكون قطعة حليّ سبق أن أعجبتها، أو جلابية مريحة اختارت قصّتها بنفسها.",
    ),
    summary: {
      en: "Choose a gift for the new mother in her own style, from a keepsake to a jalabiya she selects, with considerate ways to arrange a home visit.",
      ar: "هدية للأم بعد الولادة تراعي ذوقها ووقت زيارتها، من قطعة حلي تحتفظ بها إلى جلابية تختار قصّتها، مع طريقة مريحة لتنسيق الاستلام.",
    },
    scenarios: [
      {
        title: {
          en: "She would like something for receiving close family",
          ar: "تودّ قطعة تلبسها عند استقبال المقرّبين",
        },
        body: {
          en: "Ask which garment she already reaches for when relatives come by. A photo of that piece can guide the sleeve opening, neckline and the way the fabric falls. Give her room to choose the measurements herself. If she prefers to shop later, mark the visit with her card and save the decision for a quieter day.",
          ar: "اسألها عمّا تحب ارتداءه عندما يزورها المقرّبون. صورة لقطعة ترتاح فيها تدلّك على فتحة الكمّ والياقة وانسدال القماش. دعها تحدّد القياسات بنفسها. وإذا فضّلت التسوّق لاحقاً، فاكتفِ ببطاقة باسمها يوم الزيارة وأجّل اختيار القطعة إلى يوم أهدأ.",
        },
      },
      {
        title: {
          en: "The family has received plenty of things for the baby",
          ar: "وصلت للعائلة هدايا كثيرة للمولود",
        },
        body: {
          en: "Choose something the mother can call her own. If friends are giving one keepsake, ask about a jewellery style she liked before the birth and choose someone close to confirm the detail. Put her name on the box and let her open it on her own time, even if several friends arranged the gift.",
          ar: "اختر شيئاً يكون للأم وحدها. وإذا كانت الهدية من مجموعة صديقات، فتذكّرن قطعة حلي أعجبتها قبل الولادة ولتتحقّق إحداكن من تفاصيلها. اكتبن اسمها على العلبة واتركن لها حرية فتحها حين يناسبها، حتى لو اجتمعتن على تقديم التذكار معاً.",
        },
      },
    ],
    choices: [
      {
        type: "jewellery",
        title: words(
          "A keepsake for her to enjoy in her own time",
          "قطعة تذكارية تختار وقت ارتدائها",
        ),
        body: words(
          "If she is fond of jewellery, choose something in the finish she wears most. Let her decide when to wear it. A note with the baby's birth month or a memory of your friendship can tie the piece to the occasion.",
          "إن كانت تحب الحليّ، فاختر قطعة باللون الذي تفضّله واترك لها اختيار وقت ارتدائها. واكتب في البطاقة ذكرى من صداقتكما أو الشهر الذي وُلد فيه طفلها ليبقى للقطعة ارتباط بالمناسبة.",
        ),
      },
      {
        type: "jalabiya",
        title: words("A jalabiya she has chosen", "جلابية بالقصّة التي تختارها"),
        body: words(
          "Ask whether she'd enjoy something to wear at home or when receiving visitors. Let her choose the cut and current measurements. A saved style or a quick message gives a much better starting point than an old dress size.",
          "اسألها إن كانت ترغب في جلابية للبيت أو لاستقبال الزائرات. دعها تحدّد القصّة والقياسات التي ترتاح لها الآن. صورة لموديل تحبّه أو رسالة قصيرة أدق من الاعتماد على مقاس قديم.",
        ),
      },
    ],
    questions: [
      {
        q: words(
          "Should I bring a scented gift on my first visit to a newborn?",
          "هل آخذ هدية معطّرة في أول زيارة للمولود؟",
        ),
        a: words(
          "Ask the parents whether they would welcome fragrance in their home. If you don't know their preference, a card for the mother or a keepsake in her usual style is easy to give without opening or trying any scent.",
          "اسأل الوالدين إن كانا يرغبان في هدية معطّرة للمنزل. وإذا لم تعرف تفضيلهما، فبطاقة باسم الأم أو تذكار يناسب ذوقها هدية يسهل تقديمها من دون فتح أي عطر أو تجربته.",
        ),
      },
      {
        q: words(
          "How do I give her the gift if she's keeping visits short?",
          "كيف أقدّم الهدية إذا كانت الأم تفضّل الزيارات القصيرة؟",
        ),
        a: words(
          "Send a message asking when and where she would like to receive it. A note she can read later lets you share your congratulations without expecting the gift to be opened while you are there.",
          "أرسل رسالة قصيرة تسألها عن الوقت والمكان المناسبين للاستلام. أرفق تهنئتك في بطاقة تستطيع قراءتها لاحقاً، واترك لها حرية فتح الهدية متى شاءت.",
        ),
      },
      {
        q: {
          en: "What if she would prefer practical help to another gift?",
          ar: "ماذا لو كانت الأم تفضّل مساعدة عملية على هدية أخرى؟",
        },
        a: {
          en: "Ask what would make one ordinary day easier and agree a specific task she welcomes. You can still write her a personal congratulations card and leave shopping for another occasion.",
          ar: "اسألها عمّا يخفّف عنها في يومها واتفق معها على مهمة محدّدة ترحّب بها. وما زلت تستطيع تهنئتها ببطاقة شخصية وترك التسوّق لمناسبة أخرى.",
        },
      },
    ],
    related: ["for-friend", "for-family", "for-a-newborn", "for-new-parents"],
  },
];
