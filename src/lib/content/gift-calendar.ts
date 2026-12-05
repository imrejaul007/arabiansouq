import type { GiftGuide } from "./gift-guide-types";
const t = (en: string, ar: string) => ({ en, ar });
export const calendarGiftGuides: GiftGuide[] = [
  {
    slug: "mothers-day",
    group: "occasion",
    label: t("Mother’s Day", "عيد الأم"),
    title: t(
      "Mother’s Day gifts in the UAE, from one child or the whole family",
      "هدايا عيد الأم في الإمارات من أحد الأبناء أو منهم جميعاً",
    ),
    summary: t(
      "Choose one Mother’s Day gift that reflects what your mum enjoys. Plan a present from siblings, a first Mother’s Day or a celebration from abroad.",
      "اختر هدية عيد الأم على ذوق والدتك. أفكار لهدية مشتركة من الأبناء، ولأم تحتفل للمرة الأولى، ولمن يشارك العائلة المناسبة من خارج الإمارات.",
    ),
    intro: t(
      "For Mother’s Day, ask what your mum would do with an hour to herself. If she’d dress up for lunch, a piece she can wear that day could mean more than a large hamper. If she’d spend it catching up with you, plan the visit first. A card with one memory from each child makes even a small gift feel like hers.",
      "لو كان لوالدتك ساعة تقضيها كما تشاء، ماذا ستختار؟ إن كانت تحب أن تتأنّق للغداء، فقد تسعد بقطعة تلبسها يومها أكثر من سلة كبيرة. وإن كانت تشتاق إلى جلسة معك، فابدأ بترتيب الزيارة. أضيفوا إلى الهدية بطاقة يكتب فيها كل واحد من الأبناء ذكرى تخصّه معها.",
    ),
    choices: [
      {
        type: "jewellery",
        title: t(
          "A piece she can wear to the family lunch",
          "قطعة تلبسها في الغداء العائلي",
        ),
        body: t(
          "Think of the necklace or earrings she puts on when everyone comes over. A pendant can work with her favourite chain if its loop fits over the end. For earrings, ask which fastening she finds comfortable. Write why that particular piece reminded you of her.",
          "تذكّر العقد أو الأقراط التي تختارها حين تجتمعون عندها. إن كنت تريد تعليقة لسلسلتها المفضّلة، فتأكّد أن حلقتها تتّسع لطرف السلسلة. وللأقراط، اسأل عن القفل الذي ترتاح له. اكتب لها ما الذي ذكّرك بها حين رأيت القطعة.",
        ),
      },
      {
        type: "attar",
        title: t(
          "A familiar attar with a memory attached",
          "عطر زيتي له حكاية بينكما",
        ),
        body: t(
          "Perhaps she wore a rose oil on the morning of your graduation. Ask which one it was and whether she still enjoys wearing it. The name on her old bottle is a better lead than buying the first rose scent you find. Tell her which morning you remember.",
          "لعلّها تعطّرت بدهن ورد صباح تخرّجك. اسألها عن اسمه وهل ما زالت تحبّه. اسم المنتج على زجاجتها القديمة يساعدك أكثر من اختيار أول عطر برائحة الورد. اذكر لها صباح التخرّج في بطاقتك.",
        ),
      },
    ],
    scenarios: [
      {
        title: t(
          "Your siblings live in three different places",
          "إخوتك يقيمون في ثلاثة أماكن مختلفة",
        ),
        body: t(
          "Let one person arrange the gift locally. The others can send a favourite photograph and a line in their own words. Agree who will be there to give it to her and who will call. This also saves Mum from waiting for several separate parcels on the day.",
          "يتولّى شخص واحد ترتيب الهدية محلياً، ويرسل الباقون صورة يحبّونها وسطرين بكلماتهم. اتفقوا مَن سيعطيها الهدية ومَن سيتصل بها. بهذه الطريقة تقضي الوالدة يومها معكم عوضاً عن انتظار طرود متفرّقة.",
        ),
      },
      {
        title: t(
          "It is your partner’s first Mother’s Day",
          "شريكتك تحتفل بعيد الأم للمرة الأولى",
        ),
        body: t(
          "A photo of a moment the two of them share can mark the first year. Pair it with something she personally enjoys, or take over a task so she can go out for a coffee. Ask which part of the day she would most like to have to herself.",
          "اختَر صورة للحظة جمعت بينها وبين صغيرها في عامهما الأول. أرفقها بشيء تحبّه لنفسها، أو تولَّ عنها مهمة حتى تخرج لقهوة تحبّها. اسألها أي جزء من يومها تودّ أن تخصّصه لنفسها.",
        ),
      },
    ],
    questions: [
      {
        q: t("When is Mother’s Day in the UAE?", "متى عيد الأم في الإمارات؟"),
        a: t(
          "The UAE celebrates Mother’s Day on 21 March. If your family follows another country’s date, check which day your mother would like everyone to call or visit.",
          "تحتفل الإمارات بعيد الأم في ٢١ مارس. إذا اعتادت عائلتكم الاحتفال في تاريخ آخر، اتفقوا مع الوالدة على اليوم الذي يناسبها للزيارة أو الاتصال.",
        ),
      },
      {
        q: t(
          "What if she says she already has everything?",
          "ماذا نهديها إذا قالت إن لديها كل شيء؟",
        ),
        a: t(
          "Ask her to choose between a favourite meal together and an afternoon doing something she has mentioned. Make one definite plan. If you add a present, choose a small item connected to that afternoon.",
          "خيّروها بين وجبة تحبّها معكم ونزهة سبق أن تحدّثت عنها. حدّدوا موعداً فعلياً، وإذا أردتم إضافة هدية فاختاروا شيئاً صغيراً يذكّرها بذلك اليوم.",
        ),
      },
      {
        q: t(
          "Can a young child help with a shared present?",
          "كيف يشارك الطفل الصغير في هدية العائلة؟",
        ),
        a: t(
          "Let them draw the card or dictate a sentence about something Mum does that they love. Write down their actual words and give the child a chance to hand her the gift.",
          "اتركوا له رسم البطاقة أو إملاء جملة عن شيء يحبّه في أمّه. دوّنوا كلماته كما قالها، وليكن هو من يقدّم لها الهدية.",
        ),
      },
    ],
    related: ["for-mother", "for-siblings", "for-jewellery-lovers"],
    sources: [
      {
        label: t(
          "Emirates News Agency on Mother’s Day in the UAE",
          "وكالة أنباء الإمارات عن عيد الأم في الدولة",
        ),
        url: {
          en: "https://www.wam.ae/en/article/bzary0z-mothers-day-minister-family-highlights-mothers",
          ar: "https://www.wam.ae/ar/article/bzarqbc-وزيرة-الأسرة-عيد-الأم-مناسبة-وطنية-وإنسانية",
        },
      },
    ],
  },
  {
    slug: "fathers-day",
    group: "occasion",
    label: t("Father’s Day", "عيد الأب"),
    title: t(
      "Father’s Day gifts in the UAE for the time you spend with Dad",
      "هدايا عيد الأب في الإمارات من وحي الأوقات التي تقضونها معه",
    ),
    summary: t(
      "Plan a Father’s Day visit, choose between oud wood and wearable fragrance, or build a present around a conversation with Dad or Grandad.",
      "رتّب زيارة لعيد الأب واختر بين خشب العود والعطر الذي يتعطّر به الوالد، أو اجعل من حديث تحبّه معه أو مع الجدّ فكرة للهدية.",
    ),
    intro: t(
      "Start with the last thing your father taught you. If it was how he picks a piece of oud for his mabkhara, another afternoon comparing wood together could be the gift. If he has no interest in oud, follow his lead elsewhere. A route he likes to walk with you can give the day as much character as a wrapped present.",
      "تذكّر آخر شيء علّمك إيّاه والدك. إذا كان كيف يختار قطعة العود لمبخرته، فقد يسعده أن تخصّص عصراً تجرّبان فيه خشباً آخر معاً. وإن لم يكن العود من هواياته، فاتبع ما يحبّه هو. حتى مشوار مشي اعتدتَ أن ترافقه فيه يمكن أن يكون هديتك له.",
    ),
    choices: [
      {
        type: "oud",
        title: t(
          "Oud for a session you can enjoy together",
          "خشب عود لجلسة تجمعكما",
        ),
        body: t(
          "If Dad uses a burner, find out which wood he already burns and what he likes about it. Ask for the name and weight of the wood you’re considering. A small, clearly identified selection gives the two of you something to compare the next time you sit down.",
          "إذا كان الوالد يستخدم المبخرة، فاعرف نوع الخشب المعتاد وما الذي يعجبه فيه. اسأل عن اسم الخشب المقترح ووزنه. حصة صغيرة واضحة الوصف تتيح لكما المقارنة والحديث في الجلسة المقبلة.",
        ),
      },
      {
        type: "attar",
        title: t(
          "A personal oil for a father who wears fragrance",
          "دهن شخصي لأب يحب التعطّر",
        ),
        body: t(
          "Watch which bottle he packs for a weekend away. If you recognise the label, confirm the edition and volume. If he only ever uses a spray, keep that format in mind. A father who likes the smell of burnt wood may still have very different tastes in personal perfume.",
          "لاحظ أي زجاجة يضعها في حقيبته إن سافر في نهاية الأسبوع. إذا عرفت اسمها، فتحقّق من الإصدار والحجم. وإن كان معتاداً على البخاخ، فخذ ذلك في الحسبان. حبه لرائحة خشب العود في المجلس لا يخبرك بالضرورة أي عطر يحب على ملابسه.",
        ),
      },
    ],
    scenarios: [
      {
        title: t(
          "Father and grandfather will both be at lunch",
          "الأب والجدّ سيجتمعان على الغداء",
        ),
        body: t(
          "Address a separate note to each. Ask Grandad about a family outing he still remembers, and invite Dad to add his version. If you bring one item for them to share, choose something they already use together and say so on the card.",
          "اكتب بطاقة لكل واحد منهما. اطلب من الجد أن يحكي عن رحلة عائلية يذكرها، واترك للأب أن يرويها من وجهة نظره. وإذا أحضرت هدية مشتركة، فلتكن شيئاً اعتادا الاستمتاع به معاً واذكر السبب في البطاقة.",
        ),
      },
      {
        title: t(
          "He has asked you to save your money",
          "قال لك الوالد أن تحتفظ بمالك",
        ),
        body: t(
          "Offer to take care of a familiar job you usually do together, scan an old family photo for him, or make time for breakfast. Agree a day he can count on. A child’s drawing of the two of you can become that morning’s present.",
          "اعرض عليه القيام بمهمة اعتدتما أداءها معاً، أو احفظ له نسخة رقمية من صورة عائلية قديمة، أو خصّص صباحاً للفطور معه. حدّد موعداً يعتمد عليه. وقد تصبح رسمة طفل تجمعه بوالده هدية ذلك الصباح.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "Which date does the UAE use for Father’s Day?",
          "ما تاريخ عيد الأب في الإمارات؟",
        ),
        a: t(
          "Father’s Day in the UAE is observed on 21 June. Some families also mark a date from another country, so ask before promising to bring everyone together.",
          "يصادف عيد الأب في الإمارات ٢١ يونيو. بعض العائلات تحتفل أيضاً بحسب تقويم بلد آخر، لذا اتفقوا على الموعد قبل ترتيب جمعة يحضرها الجميع.",
        ),
      },
      {
        q: t(
          "What can I give a new dad from his baby?",
          "ماذا أقدّم للأب في أول عيد أب له باسم طفله؟",
        ),
        a: t(
          "Choose a photograph of an ordinary moment he might otherwise forget. Write the month and what was happening on the back. It can stand on its own or accompany something for his next day out with the baby.",
          "اختر صورة للحظة يومية قد ينساها مع مرور الوقت، واكتب الشهر وما كان يحدث على ظهرها. تصلح هدية بمفردها أو مع شيء يفيده في خروجه المقبل مع طفله.",
        ),
      },
      {
        q: t(
          "How do I choose between oud wood and dehn al oud?",
          "كيف أختار بين خشب العود ودهن العود؟",
        ),
        a: t(
          "Find out whether he is talking about scent for a room or oil he wears. For wood, establish that he has a burner and compare the weight. For wearable dehn al oud, ask for his preferred scent and bottle volume.",
          "اسأل إن كان يقصد رائحة للمجلس أو دهناً يتعطّر به. للخشب، اعرف هل لديه مبخرة وقارن الأوزان. ولدهن العود، تحقّق من الرائحة التي يفضّلها وحجم الزجاجة.",
        ),
      },
    ],
    related: [
      "for-father",
      "for-new-father",
      "for-grandparents",
      "for-oud-lovers",
    ],
    sources: [
      {
        label: t(
          "The National on Father’s Day dates",
          "ذا ناشيونال عن موعد عيد الأب (بالإنجليزية)",
        ),
        url: {
          en: "https://www.thenationalnews.com/lifestyle/family/when-is-father-s-day-everything-you-need-to-know-from-date-to-history-1.1243186",
        },
      },
    ],
  },
  {
    slug: "valentines-day",
    group: "occasion",
    label: t("Valentine’s Day", "عيد الحب"),
    title: t(
      "Valentine’s Day gifts for a partner in the UAE",
      "هدايا عيد الحب لشريك الحياة في الإمارات",
    ),
    summary: t(
      "Find a Valentine’s present that fits your relationship, from a first exchange to a familiar perfume or a piece of jewellery with a shared story.",
      "اختر هدية عيد الحب التي تناسب علاقتكما، من أول هدية بينكما إلى عطر مألوف أو قطعة حلي لها صلة بذكرى مشتركة.",
    ),
    intro: t(
      "The easiest way to decide how much to do for 14 February is to ask how your partner enjoys celebrating it. If this is your first exchange, agreeing on a small gift each can make it more enjoyable. If you’ve spent years together, a detail from the first place you met can suggest a present they could never have picked from a generic list.",
      "اسأل شريكك كيف يحب أن يقضي يوم ١٤ فبراير. إن كانت هذه أول مرة تتبادلان فيها الهدايا، فقد يريحكما الاتفاق على هدية بسيطة لكل منكما. وبعد سنوات معاً، قد تتذكّر تفصيلاً من أول لقاء بينكما يلهمك هدية تخصّ حكايتكما وحدكما.",
    ),
    choices: [
      {
        type: "jewellery",
        title: t(
          "Jewellery connected to something you remember",
          "قطعة حلي مرتبطة بذكرى",
        ),
        body: t(
          "A pendant in the colour they wore on a favourite evening can carry a story without an inscription. Check the length against a chain they like. If you plan to add initials, review the actual lettering, order and space before anyone starts making it.",
          "قد تستعيد تعليقة بلون لبسه الشريك في أمسية تحبّانها الذكرى كلها من دون نقش. قارن طول السلسلة بما يرتاح إليه. وإذا رغبت في إضافة أحرف الاسمين، فراجع شكلها وترتيبها والمساحة المتاحة قبل البدء بأي عمل.",
        ),
      },
      {
        type: "attar",
        title: t(
          "A fragrance they associate with a place",
          "عطر يذكّركما بمكان",
        ),
        body: t(
          "If your partner remembers a particular hotel lobby or garden, ask which part of the scent they liked. Use the answer to choose two things to smell together. If they specifically want to replace a perfume from that trip, match the label and format.",
          "إن ذكر الشريك رائحة حديقة أو بهو فندق أقمتما فيه، فاسأل أي نفحة أحبّها. اختر بناءً على جوابه عيّنتين تجرّبانهما معاً. أمّا إذا كان يودّ استعادة عطر اشتراه في الرحلة، فطابق الاسم والنوع على الزجاجة.",
        ),
      },
    ],
    scenarios: [
      {
        title: t(
          "It is your first Valentine’s Day together",
          "أول عيد حب لكما معاً",
        ),
        body: t(
          "A small present and a definite plan for the evening give both of you room to relax. Try a handwritten invitation to return to the café where you first met. Save jewellery with a strong personal meaning until you know how your partner would read the gesture.",
          "تمنحكما هدية بسيطة وموعد واضح للمساء فرصة للاستمتاع باليوم. جرّب دعوة مكتوبة بخطّك إلى المقهى الذي التقيتما فيه أول مرة. واترك القطع ذات الدلالة الكبيرة إلى أن تعرف كيف سيفهم الشريك معناها.",
        ),
      },
      {
        title: t(
          "You will be in different cities",
          "ستقضيان اليوم في مدينتين مختلفتين",
        ),
        body: t(
          "Choose a time to open your cards together. If a parcel is involved, ask when your partner can receive it privately and whether they are happy to receive a gift at work. Keep the evening plan possible even if the parcel comes another day.",
          "اتفقا على وقت تفتحان فيه البطاقتين معاً. وإذا كان هناك طرد، فاعرف متى يمكن للشريك استلامه بخصوصية وهل يسعده وصول هدية إلى العمل. رتّب أمسية تستمتعان بها حتى لو وصل الطرد في يوم آخر.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "What if my partner doesn’t wear jewellery or perfume?",
          "ماذا أهدي شريكي إن لم يلبس الحلي أو يتعطّر؟",
        ),
        a: t(
          "Choose something to do together that they have already mentioned. Put an actual date in the invitation and take care of the arrangements. A printed photo or a letter can give them something to keep from the day.",
          "اختر نشاطاً سبق أن أبدى اهتمامه به. اكتب موعداً محدداً في الدعوة وتولَّ الترتيب. وصورة مطبوعة أو رسالة بخطّك تعطيه ما يحتفظ به من ذلك اليوم.",
        ),
      },
      {
        q: t(
          "Can we set a budget and still surprise each other?",
          "هل يمكن تحديد الميزانية مع إبقاء الهدية مفاجأة؟",
        ),
        a: t(
          "Agree the maximum spend together and keep the choice inside that amount a surprise. You might each choose one small thing that recalls the same trip, then explain your choices over dinner.",
          "اتفقا على سقف للمبلغ واتركا اختيار الهدية ضمنه سراً. يمكن لكل واحد أن يختار شيئاً صغيراً من وحي رحلة واحدة، ثم يحكي للآخر سبب اختياره على العشاء.",
        ),
      },
      {
        q: t(
          "How personal should the message be?",
          "ماذا أكتب في بطاقة عيد الحب؟",
        ),
        a: t(
          "Write one moment only the two of you would recognise and one thing you look forward to doing again. If your partner dislikes public attention, put the message inside the card and hand it over privately.",
          "اكتب عن لحظة يفهمها كلاكما وشيء تتطلّعان إلى تكراره. وإذا كان الشريك لا يحب لفت الأنظار، فضع كلماتك داخل البطاقة وسلّمها له حين تكونان على انفراد.",
        ),
      },
    ],
    related: ["anniversary", "for-couples", "for-perfume-lovers"],
    sources: [
      {
        label: t(
          "Gulf News on celebrating Valentine’s Day in Dubai",
          "غلف نيوز عن احتفالات عيد الحب في دبي (بالإنجليزية)",
        ),
        url: {
          en: "https://gulfnews.com/lifestyle/how-to-celebrate-valentines-day-in-dubai-1.500421044",
        },
      },
    ],
  },
  {
    slug: "emirati-womens-day",
    group: "occasion",
    label: t("Emirati Women’s Day", "يوم المرأة الإماراتية"),
    title: t(
      "Emirati Women’s Day gifts for a mentor, colleague or relative",
      "هدايا يوم المرأة الإماراتية للمرشدة والزميلة والقريبة",
    ),
    summary: t(
      "Mark 28 August with a gift that recognises a particular contribution. Choose a personal keepsake, a note from a team or a thoughtful family gesture.",
      "احتفِ بيوم ٢٨ أغسطس بهدية تعبّر عن تقديرك لإنجاز بعينه. اختر تذكاراً شخصياً أو رسالة من الفريق أو بادرة عائلية لها معنى.",
    ),
    intro: t(
      "Think of a sentence you could only write about her. Perhaps she taught you how to handle your first client meeting, or stayed late to help you finish a project. Use that memory to decide whether she would value a private letter, a keepsake or thanks in front of the team. Let her choose how publicly she is recognised.",
      "فكّر في جملة لا تصلح إلا لها. لعلّها درّبتك على إدارة أول اجتماع مع عميل، أو بقيت بعد الدوام لتساعدك على إنهاء مشروع. منها ستعرف إن كانت رسالة خاصة أو تذكار أو كلمة أمام الفريق أصدق تعبير عن تقديرك. اترك لها اختيار الطريقة التي ترتاح إليها.",
    ),
    choices: [
      {
        type: "jewellery",
        title: t(
          "A keepsake from someone who knows her well",
          "تذكار ممّن يعرف ذوقها",
        ),
        body: t(
          "If your sister has just completed a qualification and wears pendants, a small piece could mark that achievement. Check the material and chain length she normally wears. Your note can say what you saw her work through to reach this point.",
          "إذا أنهت أختك مؤهّلاً مهنياً وتحب القلائد، فقد ترتبط تعليقة صغيرة بهذا الإنجاز. راجع المعدن وطول السلسلة اللذين تفضّلهما. وفي البطاقة اكتب عن جهد رأيته بعينيك وهي تسعى إليه.",
        ),
      },
      {
        type: "attar",
        title: t(
          "An attar she once recommended to you",
          "عطر زيتي أوصتك به يوماً",
        ),
        body: t(
          "A familiar fragrance makes a personal thank-you when the two of you have talked about it before. Ask which edition she meant. For a professional relationship where you know little about her tastes, a signed letter describing her contribution is easier for her to keep at work.",
          "يصبح العطر هدية شكر شخصية حين تكون بينكما حكاية عنه. اسأل عن الإصدار الذي أوصتك به. أما إذا كانت العلاقة مهنية ولا تعرف ذوقها، فقد تحب الاحتفاظ في مكتبها برسالة من الفريق يذكر فيها أثر عملها.",
        ),
      },
    ],
    scenarios: [
      {
        title: t(
          "Several colleagues want to recognise a mentor",
          "يرغب عدد من الزملاء في تكريم مرشدة",
        ),
        body: t(
          "Ask each person for one thing they have learned from her, then collect the answers into a short booklet. Use examples you can share with her permission. Check the team’s normal gift arrangements before collecting money or organising a presentation.",
          "اطلب من كل زميل أن يكتب شيئاً تعلّمه منها واجمع الكلمات في كتيّب صغير. اختر أمثلة توافق على مشاركتها. واستفسر عن ترتيبات الهدايا المعتادة لدى الفريق قبل جمع المبالغ أو تنظيم تكريم.",
        ),
      },
      {
        title: t(
          "You want to mark your grandmother’s work",
          "تريد الاحتفاء بعمل جدّتك",
        ),
        body: t(
          "Ask her about one thing she made, organised or taught. With her agreement, put a photograph and her own account beside each other. A printed copy she can show the family may have more meaning to her than another item chosen by someone else.",
          "اسألها عن شيء صنعته أو نظّمته أو علّمته للآخرين. وبموافقتها، ضع صورتها إلى جوار الحكاية بكلماتها. قد تعتزّ بنسخة مطبوعة تريها للعائلة أكثر من هدية اختارها لها شخص آخر.",
        ),
      },
    ],
    questions: [
      {
        q: t("When is Emirati Women’s Day?", "متى يوم المرأة الإماراتية؟"),
        a: t(
          "It is observed on 28 August and recognises the contributions of Emirati women. For a workplace celebration, ask the organiser when the team is gathering and whether your recipient would like to be included.",
          "يصادف يوم المرأة الإماراتية ٢٨ أغسطس، ويحتفي بإسهامات المرأة الإماراتية. إذا كانت المناسبة في العمل، اسأل عن موعد اجتماع الفريق وعن رغبة صاحبة التكريم في المشاركة.",
        ),
      },
      {
        q: t(
          "What should I write to a mentor on this occasion?",
          "ماذا أكتب لمرشدتي في هذه المناسبة؟",
        ),
        a: t(
          "Name a skill she helped you develop and a moment when you used it independently. Two specific sentences in your own words make a message she can actually recognise as yours.",
          "اذكر مهارة ساعدتك على اكتسابها وموقفاً استطعت فيه استخدامها بنفسك. جملتان صادقتان عن تجربة محدّدة تكفيان لتعرف أن الرسالة منك.",
        ),
      },
      {
        q: t(
          "Does a team gift need to be personalised?",
          "هل يلزم تخصيص هدية الفريق باسمها؟",
        ),
        a: t(
          "A separate card with team signatures leaves her free to use the item as she likes. If she would enjoy an inscription, confirm her preferred Arabic or English name and show her the spelling before it is applied.",
          "بطاقة منفصلة بتوقيعات الزملاء تتيح لها استعمال القطعة كما تحب. وإن كانت ترغب في نقش، فراجع معها الاسم بالعربية أو الإنجليزية واعرض عليها كتابته قبل التنفيذ.",
        ),
      },
    ],
    related: ["for-colleague", "thank-you", "group-gift"],
    sources: [
      {
        label: t(
          "UAE Ministry of Health and Prevention on Emirati Women’s Day",
          "وزارة الصحة ووقاية المجتمع عن يوم المرأة الإماراتية",
        ),
        url: {
          en: "https://www.mohap.gov.ae/en/w/emirati-women-s-day",
          ar: "https://mohap.gov.ae/ar/w/emirati-women-s-day",
        },
      },
    ],
  },
  {
    slug: "uae-national-day",
    group: "occasion",
    label: t("UAE National Day", "عيد الاتحاد الإماراتي"),
    title: t(
      "UAE National Day gift ideas for a host or visiting family",
      "أفكار هدايا عيد الاتحاد لمضيف أو عائلة زائرة",
    ),
    summary: t(
      "Choose a gift for an Eid Al Etihad gathering, compare oud and bakhoor for a host, and help visiting relatives take home a memory they understand.",
      "اختر هدية لجمعة عيد الاتحاد، وقارن بين العود والبخور للمضيف. أفكار تساعد ضيوف العائلة على العودة بتذكار يفهمون حكايته.",
    ),
    intro: t(
      "For a UAE National Day gathering, begin with the invitation. A family coming round for lunch might enjoy learning about the wood their host puts in the mabkhara. A visitor heading to a public celebration might prefer a photo from the day and a small keepsake they can pack. The same occasion calls for different gifts depending on who will take them home.",
      "ابدأ من الدعوة نفسها. في غداء عائلي قد يستمتع الضيوف بالتعرّف إلى الخشب الذي يضعه المضيف في مبخرته. أما الزائر القادم لحضور احتفال عام فقد يفضّل صورة من اليوم وتذكاراً صغيراً يتّسع له السفر. ما يختاره المضيف ليستعمله في بيته يختلف عمّا يأخذه الضيف معه.",
    ),
    choices: [
      {
        type: "oud",
        title: t(
          "Oud wood for a host who already burns it",
          "خشب العود لمضيف يعرفه ويستخدمه",
        ),
        body: t(
          "Ask which wood the host enjoys sharing and whether they would like to compare it with a different selection. Check the declared name and weight. If you want a locally made gift, ask what part was made or assembled locally. The place of purchase alone does not establish the wood’s origin.",
          "اسأل المضيف أي خشب يحب تبخيره في جمعاته، وهل تستهويه مقارنة نوع آخر به. راجع اسم الخشب ووزنه. وإن كنت تريد هدية مصنوعة محلياً، فاسأل أي مرحلة من صنعها أو تجميعها جرت في الدولة، لأن مكان البيع وحده لا يحدّد منشأ الخشب.",
        ),
      },
      {
        type: "bakhoor",
        title: t(
          "Bakhoor to enjoy after the gathering",
          "بخور يستمتع به أهل البيت بعد الجمْعة",
        ),
        body: t(
          "Choose a blend the household already likes, or ask the host to describe a favourite. Give it closed so the family can decide when to try it. If you are attending an outdoor event or bringing a gift to an office, a keepsake or photograph may be easier to share.",
          "اختر خلطة يحبها أهل البيت أو اسأل المضيف عن وصف بخوره المفضّل. قدّمه مغلقاً ليحدّدوا وقت تجربته. أما في فعالية خارجية أو لقاء في المكتب، فقد يكون من الأسهل تقديم تذكار أو صورة تحتفظ بها المجموعة.",
        ),
      },
    ],
    scenarios: [
      {
        title: t(
          "Your relatives are visiting the Emirates for the first time",
          "أقاربك يزورون الإمارات لأول مرة",
        ),
        body: t(
          "Ask them to choose one moment from the day. A photo with the place, date and family names on the back will still make sense years later. If they ask for oud to take home, find out whether they have the equipment to use it and check the destination’s travel rules first.",
          "اطلب منهم اختيار لحظة واحدة من اليوم. صورة تكتب على ظهرها المكان والتاريخ وأسماء الحاضرين ستظل مفهومة بعد سنوات. وإن طلبوا عوداً يأخذونه معهم، فاعرف إن كانت لديهم مبخرة وراجعوا قواعد إدخال الهدية إلى بلد الوصول أولاً.",
        ),
      },
      {
        title: t(
          "You have been invited to a neighbourhood gathering",
          "دُعيت إلى جمعة بين الجيران",
        ),
        body: t(
          "Ask the organiser if a shared contribution would be welcome. Help with a family photo, bring something the host has requested or volunteer to set up the table. If you want to thank one neighbour personally, give their present quietly afterwards.",
          "اسأل المنظّم إن كان هناك ما يمكنك المساهمة به للجميع. ربما يحتاج إلى من يلتقط صورة العائلات أو يساعد في تجهيز الطاولة أو يحضر شيئاً بعينه. وإذا كانت الهدية لجار بذاته، فخذ وقتاً لتقديمها له بعد اللقاء.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "When do people celebrate Eid Al Etihad?",
          "متى يُحتفل بعيد الاتحاد؟",
        ),
        a: t(
          "UAE National Day falls on 2 December and marks the formation of the federation in 1971. A particular family lunch, school gathering or public event may take place on a different day, so check the invitation.",
          "يصادف عيد الاتحاد يوم ٢ ديسمبر، ذكرى قيام الاتحاد عام ١٩٧١. وقد تُقام جمعة العائلة أو الفعالية المدرسية أو العامة في يوم مختلف، فارجع إلى الدعوة لموعدها.",
        ),
      },
      {
        q: t(
          "Does a gift need to use national colours?",
          "هل يشترط أن تكون الهدية بألوان العلم؟",
        ),
        a: t(
          "A photograph, a keepsake with a family story or a gift chosen for the host’s taste can all mark the occasion. If the host has planned a display in particular colours, ask what would fit before adding something to it.",
          "يمكن أن تحيي المناسبة صورة أو تذكار له حكاية في العائلة أو هدية على ذوق المضيف. وإذا جهّز المضيف ركناً بألوان معيّنة، فاسأله عمّا ينسجم معه قبل إضافة أي قطعة.",
        ),
      },
      {
        q: t(
          "What can I give a visiting family that wants one shared memory?",
          "ما الهدية التي تجمع الزوّار حول ذكرى واحدة؟",
        ),
        a: t(
          "Choose something they experienced together. Print the group photograph or invite them to pick a small object during the outing, then write down what made everyone laugh that day.",
          "اختر شيئاً عاشوه معاً. اطبع الصورة الجماعية، أو دعهم يختارون تذكاراً صغيراً خلال النزهة، ودوّن ما أضحك الجميع في ذلك اليوم.",
        ),
      },
    ],
    related: ["for-hosts", "for-a-visitor-to-the-uae", "for-family"],
    sources: [
      {
        label: t(
          "UAE Government on the national holiday and the Union",
          "حكومة الإمارات عن اليوم الوطني وقيام الاتحاد",
        ),
        url: {
          en: "https://u.ae/en/information-and-services/public-holidays-and-religious-affairs/public-holidays",
          ar: "https://u.ae/ar/information-and-services/public-holidays-and-religious-affairs/public-holidays",
        },
      },
    ],
  },
  {
    slug: "diwali",
    group: "occasion",
    label: t("Diwali", "ديوالي"),
    title: t(
      "Diwali gifts for a family visit in the UAE",
      "هدايا ديوالي لزيارة عائلية في الإمارات",
    ),
    summary: t(
      "Work out what to bring to a Diwali invitation, from a shareable thank-you to jewellery for a relative. Ask about the host’s plans and how to present your gift.",
      "ماذا تأخذ معك إلى دعوة ديوالي؟ اختر بين هدية شكر يشترك فيها أهل البيت وقطعة حلي لقريبة، واعرف متى تسأل المضيف عما يناسب خططه.",
    ),
    intro: t(
      "If a family has invited you to celebrate Diwali with them, ask what you can bring. They may already have sweets arranged for a large gathering or have chosen every diya for the evening. A small thank-you for the household takes a different direction from a personal gift for the sibling you see once a year.",
      "إذا دعتك عائلة لتحتفل معها بديوالي، فاسأل عمّا يمكنك إحضاره. قد تكون رتّبت الحلويات لضيوف كثيرين أو اختارت مصابيح الديا التي ستضيئها تلك الليلة. هدية شكر بسيطة لأهل البيت لها طابع مختلف عن هدية لأخت أو أخ لا تلتقي به إلا مرة في السنة.",
    ),
    choices: [
      {
        type: "jewellery",
        title: t(
          "Jewellery to go with a relative’s festive outfit",
          "حلي تنسجم مع لباس المناسبة",
        ),
        body: t(
          "If your sister has shown you her outfit, ask what detail she wants the jewellery to pick up. Studs might suit an embroidered neckline, while a pendant could work with a plain one. Check dimensions and finish in the product description. A gold colour alone tells you little about the metal.",
          "إن أرتك أختك لباسها، فاسألها أي تفصيل تحب إبرازَه بالحلي. قد تُفضّل أقراطاً صغيرة مع ياقة مطرّزة أو تعليقة مع ياقة سادة. تحقّق من الأبعاد والتشطيب في الوصف. لون القطعة الذهبي وحده لا يكشف معدنها.",
        ),
      },
      {
        type: "attar",
        title: t(
          "An attar chosen for the person who will wear it",
          "عطر زيتي لمن سيتعطّر به",
        ),
        body: t(
          "A small personal oil can suit a relative who has mentioned a favourite rose, jasmine or woody scent. Ask whether they use an oil or spray and what they already own. Keep it in its closed bottle and let the recipient decide when to try it during the celebrations.",
          "قد يسعد قريبك بعطر زيتي صغير إذا سبق أن أخبرك عن حبّه للورد أو الياسمين أو نفحة خشبية. اسأله إن كان يستعمل الزيت أو البخّاخ وما الذي يقتنيه. اترك الزجاجة مغلقة ليختار هو متى يريد تجربتها أثناء الاحتفال.",
        ),
      },
    ],
    scenarios: [
      {
        title: t(
          "This is your first Diwali invitation",
          "هذه أول دعوة ديوالي تحضرها",
        ),
        body: t(
          "Let the host guide you on timing and whether to bring food. If sweets sound welcome, ask how many people will share them and about dietary preferences. A clearly labelled box lets the family decide what to serve and what to save, without needing to open it as soon as you arrive.",
          "استفسر من المضيف عن الموعد وما إذا كان يرغب في أن تحضر طعاماً. إن رحّب بالحلويات، فاسأل عن عدد المشاركين وتفضيلاتهم الغذائية. علبة ظاهرة المكوّنات تريح العائلة عند اختيار ما تقدّمه وما تحتفظ به، من دون الحاجة إلى فتحها فور وصولك.",
        ),
      },
      {
        title: t(
          "You want to thank the neighbours who included you",
          "تريد شكر الجيران الذين دعوك",
        ),
        body: t(
          "Write a short card mentioning the part of the evening you enjoyed together. If you give something for their home, ask whether they would enjoy a decoration for this year or something to put away for the next celebration. This is especially useful in a home with limited storage.",
          "اكتب بطاقة تذكر فيها ما استمتعت به معهم في تلك الليلة. وإذا اخترت شيئاً للبيت، فاسأل إن كانوا يحبّون قطعة يضيفونها هذا العام أو يحتفظون بها للمناسبة المقبلة، خصوصاً إذا كان التخزين في بيتهم محدوداً.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "Should I bring a diya or something for the host personally?",
          "هل آخذ مصباح ديا أم هدية تخصّ المضيف؟",
        ),
        a: t(
          "A diya can suit someone who enjoys adding to their display. Ask whether there is a colour, size or space they have in mind. When their display is already complete, a card or a gift chosen for their personal interests may be easier to enjoy.",
          "يناسب مصباح الديا من يحب إضافة قطعة إلى تنسيقه. اسأل عن اللون والحجم والمساحة المتاحة. وإذا اكتمل التنسيق، فقد تكون البطاقة أو هدية على ذوق المضيف الشخصي أسهل استعمالاً.",
        ),
      },
      {
        q: t(
          "How do I choose one Diwali gift for a whole family?",
          "كيف أختار هدية ديوالي واحدة لعائلة كاملة؟",
        ),
        a: t(
          "Check who will be at the gathering and what they enjoy sharing. A box they can divide or a printed photograph from a previous celebration works even when people prefer different perfumes or jewellery.",
          "اعرف من سيحضر وما الذي يحبّ أهل البيت مشاركته. علبة يمكنهم تقسيمها أو صورة مطبوعة من احتفال سابق تناسبهم حتى إن اختلفت أذواقهم في العطور والحلي.",
        ),
      },
      {
        q: t(
          "Can I give the gift after the celebration?",
          "هل أستطيع تقديم الهدية بعد الاحتفال؟",
        ),
        a: t(
          "Ask the host if a quieter visit suits them. Bring a photograph or a thank-you note that mentions the celebration. That makes the later visit part of the same occasion.",
          "اسأل المضيف إن كانت زيارة في وقت أهدأ تناسبه. أحضر صورة من الاحتفال أو بطاقة شكر تحكي شيئاً منه، لتبقى الزيارة اللاحقة جزءاً من المناسبة.",
        ),
      },
    ],
    related: ["for-hosts", "for-neighbours", "for-family"],
    sources: [
      {
        label: t(
          "Visit Dubai on the Festival of Lights",
          "زيارة دبي عن مهرجان الأضواء (بالإنجليزية)",
        ),
        url: {
          en: "https://www.visitdubai.com/en/articles/cultural-and-traditional-festivals-in-dubai",
        },
      },
    ],
  },
  {
    slug: "christmas",
    group: "occasion",
    label: t("Christmas", "عيد الميلاد المجيد"),
    title: t(
      "Christmas gifts for families spending the holidays in the UAE",
      "هدايا الكريسماس للعائلات التي تقضي الأعياد في الإمارات",
    ),
    summary: t(
      "Choose between a shared Christmas box, a small individual present and a keepsake for visiting relatives. Plan around luggage space and the way your family exchanges gifts.",
      "اختر بين صندوق كريسماس تشترك فيه العائلة وهدية صغيرة لكل شخص وتذكار للضيوف. راعِ مساحة الحقائب وطريقة تبادل الهدايا التي تحبها عائلتك.",
    ),
    intro: t(
      "Before buying Christmas presents for a family gathering, find out how the hosts are organising it. Some families buy for every child and draw names for the adults. Others bring one present for the household. A quick message about who is taking part saves the visiting aunt with one suitcase from going home with five fragile boxes.",
      "قبل شراء هدايا الكريسماس للجمعة العائلية، اعرف الترتيب الذي اختاره المضيفون. بعض العائلات تخصّ كل طفل بهدية وتسحب أسماء الكبار بالقرعة. وبعضها يختار هدية واحدة للبيت. رسالة قصيرة عن المشاركين قد توفّر على قريبتك التي تسافر بحقيبة واحدة عناء حمل خمس علب قابلة للكسر.",
    ),
    choices: [
      {
        type: "gift-set",
        title: t(
          "A shared box with an obvious share for each person",
          "صندوق لكل فرد فيه نصيب واضح",
        ),
        body: t(
          "Count the people who will actually open it together. Check the number of separate pieces and what each person could use. A single garment in a mixed box still needs a wearer and a size. If one couple will host again next year, a single keepsake for their home might be a better joint present.",
          "احسب من سيفتح العلبة معاً، وراجع عدد القطع المنفصلة وما الذي سيفيد كل شخص. إذا ضمّ الصندوق لباساً واحداً، فما زلت بحاجة إلى معرفة صاحبه ومقاسه. وإن كانت الهدية للزوجين اللذين يستضيفانكم كل سنة، فقد يكون الأنسب تذكاراً واحداً يحتفظان به في البيت.",
        ),
      },
      {
        type: "attar",
        title: t(
          "A small perfume for a stocking or place setting",
          "عطر صغير ضمن جورب الهدايا أو عند مقعد الضيف",
        ),
        body: t(
          "For an adult who likes wearable oils, a small bottle of their favourite scent can make a personal stocking gift. Keep the label with the bottle so they can find it again. At the dinner table, leave it wrapped for them to open later.",
          "إذا كان أحد الكبار يحب العطر الزيتي، تصلح زجاجة صغيرة من رائحته المفضّلة هدية شخصية ضمن جورب الميلاد. اترك الملصق على العبوة حتى يعرفها مرة أخرى. وإذا وضعتها على مائدة العشاء، فلتبقَ مغلّفة حتى يفتحها في الوقت الذي يحبّه.",
        ),
      },
    ],
    scenarios: [
      {
        title: t(
          "Guests are flying home the following morning",
          "الضيوف يسافرون في صباح اليوم التالي",
        ),
        body: t(
          "Ask what space they have left and whether they are checking a bag. A flat photo from the visit or a card for an activity you will do together next time may suit them better than glassware. Check the airline and destination requirements before choosing any liquid for the trip.",
          "اسألهم عن المساحة المتبقية في الحقائب وهل سيسلّمون حقيبة للشحن. صورة من الزيارة أو بطاقة بنشاط ستقومون به معاً في المرة المقبلة قد تفرحهم أكثر من قطعة زجاجية. وللعبوات السائلة، تحقّقوا من متطلبات شركة الطيران والوجهة قبل الاختيار.",
        ),
      },
      {
        title: t(
          "Two branches of the family are buying for the same person",
          "عائلتان تشتريان هدية للشخص نفسه",
        ),
        body: t(
          "Let one relative keep a private list of what has been chosen. If both had the same present in mind, one could buy it and the other organise time to enjoy it with the recipient. Both can write their own note.",
          "ليتولَّ أحد الأقارب حفظ قائمة خاصة بما اختاره الجميع. إذا فكّر اثنان في الهدية نفسها، فيمكن لأحدهما تقديمها وللآخر ترتيب وقت يستمتعان بها فيه مع صاحبها. ولكل منهما أن يكتب كلماته.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "What do I take if the hosts say there is no gift exchange?",
          "ماذا آخذ إذا قال المضيفون إنهم لا يتبادلون الهدايا؟",
        ),
        a: t(
          "A thank-you card or a contribution they have asked for can acknowledge the invitation. Respect their arrangement, especially if they have tried to limit the number of presents.",
          "تصلح بطاقة شكر أو مساهمة طلبوها منك للتعبير عن تقدير الدعوة. راعِ ترتيبهم، خصوصاً إذا أرادوا تخفيف عدد الهدايا على ضيوفهم.",
        ),
      },
      {
        q: t(
          "What is a good Christmas present for adult siblings to share?",
          "ما هدية كريسماس مناسبة يشترك فيها الإخوة البالغون؟",
        ),
        a: t(
          "A family outing they can attend together needs no division later. For a physical present, choose pieces they can take home separately and ask whether everyone wants the kind of item in the box.",
          "نزهة عائلية يستطيعون حضورها معاً لا تحتاج إلى تقسيم. أما للهدية الملموسة، فاختر قطعاً يمكن توزيعها واسأل إن كان كل واحد يستفيد ممّا تحتويه العلبة.",
        ),
      },
      {
        q: t(
          "How do I choose a gift for someone who is only visiting Dubai?",
          "كيف أختار هدية لشخص يأتي إلى دبي زائراً؟",
        ),
        a: t(
          "Let an experience from their stay guide you. A photograph from a winter market you visited together, printed and dated, gives the gift a link to their visit. Ask before buying anything heavy or difficult to pack.",
          "استلهم الهدية من تجربة عاشها هنا. صورة مطبوعة ومؤرّخة من سوق شتوي زرتموه معاً تربط التذكار بالرحلة. واستفسر قبل شراء شيء ثقيل أو يصعب وضعه في الحقيبة.",
        ),
      },
    ],
    related: ["for-family", "for-siblings", "secret-santa"],
    sources: [
      {
        label: t(
          "Gulf News on Christmas gift exchanges in the UAE",
          "غلف نيوز عن تبادل هدايا الكريسماس في الإمارات (بالإنجليزية)",
        ),
        url: {
          en: "https://gulfnews.com/lifestyle/fun-under-the-tree-1.952164",
        },
      },
    ],
  },
  {
    slug: "secret-santa",
    group: "occasion",
    label: t(
      "Secret Santa and office gift exchanges",
      "سيكرت سانتا وتبادل الهدايا في العمل",
    ),
    title: t(
      "Secret Santa gifts for a UAE office exchange",
      "هدايا سيكرت سانتا لتبادل الهدايا في مكاتب الإمارات",
    ),
    summary: t(
      "Choose for a named colleague or a random office draw. Work within the agreed AED limit, use wish-list clues and keep the surprise on the day.",
      "اختر هدية لزميل تعرف اسمه أو لقرعة عشوائية. التزم بالسقف المتفق عليه بالدرهم واستفد من قائمة الأمنيات وحافظ على المفاجأة يوم التبادل.",
    ),
    intro: t(
      "Find out whether you have drawn a particular colleague’s name or are buying a wrapped gift that anyone can pick. A named recipient lets you follow one real interest. A random draw calls for something easy to use at work or take home. Get the budget and exchange day from the organiser before you start shopping.",
      "اعرف أولاً هل سحبت اسم زميل معيّن أم ستضع هدية مغلّفة يختارها أي مشارك. الاسم يتيح لك تتبّع اهتمام تعرفه عنه، أما القرعة المفتوحة فتناسبها هدية يسهل استعمالها في المكتب أو أخذها إلى البيت. اسأل المنظّم عن سقف الميزانية ويوم التبادل قبل الشراء.",
    ),
    choices: [
      {
        type: "attar",
        title: t(
          "A small attar when the wish list asks for fragrance",
          "عطر زيتي صغير إذا ورد العطر في قائمة الأمنيات",
        ),
        body: t(
          "If your colleague actually lists a scent or an oil they like, compare the name, bottle size and total cost with the spending limit. A small sample they want to try is more useful than a larger bottle they would never wear. Keep it sealed for the exchange.",
          "حين يذكر الزميل رائحة أو دهناً يحبّه، قارن الاسم وحجم العبوة والتكلفة الكاملة بسقف الميزانية. عيّنة يتمنّى تجربتها أجدى من زجاجة كبيرة لن يستخدمها. اتركها مغلقة حتى يتسلّمها.",
        ),
      },
      {
        type: "gift-set",
        title: t(
          "A small set that travels back to a desk",
          "طقم صغير يعود به الزميل إلى مكتبه",
        ),
        body: t(
          "For a blind draw, look for something with a purpose almost anyone can explain, such as a notebook with a pen. Check the actual contents of a set and how much desk space it takes. For a food gift, keep the ingredient label intact so the recipient can choose what to eat.",
          "في القرعة المفتوحة، فكّر في غرض واضح الاستخدام مثل دفتر مع قلم. في الأطقم تأكّد من المحتويات الفعلية والمساحة التي ستشغلها على المكتب. وللهدايا المأكولة أبقِ بطاقة المكوّنات كاملة ليختار صاحبها ما يناسبه.",
        ),
      },
    ],
    scenarios: [
      {
        title: t(
          "The limit is AED 50, including wrapping",
          "الحد ٥٠ درهماً شاملاً التغليف",
        ),
        body: t(
          "If wrapping costs AED 8 in your example, the item can cost at most AED 42 before any other charges that count. Ask whether shared delivery is included. Present simple wrapping neatly and skip an extra item if it would take you above the group’s limit.",
          "إذا كلّف التغليف مثلاً ٨ دراهم، يتبقّى للقطعة ٤٢ درهماً كحد أقصى قبل أي رسوم أخرى تدخل في الميزانية. اسأل عن حساب التوصيل المشترك. غلاف بسيط ومرتب يفي بالغرض، واستغنِ عن الإضافة التي تتجاوز السقف.",
        ),
      },
      {
        title: t(
          "You drew a colleague you have barely met",
          "سحبت اسم زميل لا تعرفه جيداً",
        ),
        body: t(
          "Ask the organiser to collect one preference from everyone, such as “stationery”, “something for my break” or “no fragrance”. That gives you a clue without revealing the draw. A friendly card with no inside jokes is easy for the recipient to open in front of the team.",
          "يمكن للمنظّم جمع تفضيل واحد من كل مشارك مثل «قرطاسية» أو «شيء للاستراحة» أو «من دون عطر». هكذا تحصل على معلومة من غير كشف الأسماء. بطاقة ودّية بلا نكت شخصية يسهل على الزميل قراءتها أمام الفريق.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "What is a reasonable budget for an office Secret Santa?",
          "كم أخصّص لهدية سيكرت سانتا في العمل؟",
        ),
        a: t(
          "Use the amount agreed for this particular exchange. If there is a range, stay comfortably inside it and ask whether wrapping and delivery count. A considerate gift within the limit keeps the exchange comfortable for everyone.",
          "اتبع المبلغ الذي اتفقت عليه مجموعتك. إذا كان هناك نطاق، فابقَ ضمنه واسأل هل يشمل التغليف والتوصيل. مراعاة المبلغ تجعل المشاركة مريحة للجميع.",
        ),
      },
      {
        q: t("Should I sign my name on the card?", "هل أكتب اسمي على البطاقة؟"),
        a: t(
          "Follow the organiser’s plan. For an anonymous draw, write the recipient’s name on the outside and keep your own name off the card until the reveal. For a blind swap, check how the gifts will be numbered or selected.",
          "اتبع ترتيب المنظّم. إذا كانت الأسماء سرّية فاكتب اسم المتلقّي على الغلاف واترك اسمك إلى وقت الكشف. وإذا كانت القرعة على الهدايا نفسها، فاسأل عن الترقيم أو طريقة الاختيار.",
        ),
      },
      {
        q: t(
          "How can I buy for a remote teammate?",
          "كيف أهدي زميلاً يشارك من مكان آخر؟",
        ),
        a: t(
          "Let the organiser arrange a handover the colleague is comfortable with. Confirm the deadline for the shared call and how to label the parcel. Keep the recipient’s address within the agreed arrangements.",
          "دع المنظّم يرتّب طريقة استلام يرتاح إليها الزميل. ثبّت موعد المكالمة الجماعية وطريقة كتابة الاسم على الطرد، واقصر تداول عنوان الاستلام على الأشخاص المعنيين بالترتيب.",
        ),
      },
    ],
    related: ["for-colleague", "under-250-aed", "christmas"],
    sources: [
      {
        label: t(
          "Gulf News on a Dubai office’s Secret Santa tradition",
          "غلف نيوز عن تبادل هدايا سيكرت سانتا في مكتب بدبي (بالإنجليزية)",
        ),
        url: {
          en: "https://gulfnews.com/uae/little-acts-of-kindness-1.1949928",
        },
      },
    ],
    sizeUnknown: true,
  },
];
