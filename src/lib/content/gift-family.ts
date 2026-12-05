import type { GiftGuide } from "./gift-guide-types";

const t = (en: string, ar: string) => ({ en, ar });

export const familyGiftGuides: GiftGuide[] = [
  {
    slug: "for-sister",
    group: "family",
    label: t("Your sister", "الأخت"),
    title: t("Gifts for your sister", "أفكار هدايا للأخت"),
    summary: t(
      "Find a birthday, Eid or graduation gift for your sister. Compare jewellery, attar and abayas, with ideas for sisters who borrow your style or live far away.",
      "أفكار لهدية عيد ميلاد أختك أو تخرّجها أو للعيد، من العطر الزيتي إلى الحلي والعباية، مع اختيارات تناسب ذوقها حتى لو كانت تسكن بعيداً.",
    ),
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
    scenarios: [
      {
        title: t(
          "The sister who always borrows your jewellery",
          "إذا كانت تستعير حليّك باستمرار",
        ),
        body: t(
          "Which detail sends her to your jewellery box? If she asks for the same chain whatever she is wearing, look for that length and weight. If she borrows different pendants for different outfits, pick a shape that goes with a colour she wears often. Give her the new piece on a card telling her which of your things she is still welcome to borrow.",
          "ما الذي يعيدها كل مرة إلى علبة مجوهراتك؟ إذا كانت تطلب السلسلة نفسها مع أكثر من طقم، انتبهي إلى طولها ووزنها. وإذا تغيّر اختيارها بحسب اللبس، فكّري في تعليقة تناسب لوناً تحبّه. وقدّميها ببطاقة لطيفة تذكّرينها فيها أن باب الاستعارة منك ما زال مفتوحاً.",
        ),
      },
      {
        title: t(
          "Choosing for a sister who lives abroad",
          "هدية لأخت بعيدة عنكم",
        ),
        body: t(
          "For a birthday apart, arrange a short call and let her show you the corner where she gets ready. You might notice a necklace she wears to work or recognise a nearly finished scent. Ask about the one piece that caught your eye. If you will see her soon, agree whether she would rather open it on the day or save it for your reunion.",
          "إذا كان عيد ميلادها وأنتما في بلدين مختلفين، اطلبي منها في مكالمة قصيرة أن تريك ما تلبسه هذه الأيام. قد تلمحين عقداً للعمل أو عطراً قارب على النفاد. اسأليها عن القطعة التي لفتت نظرك. وإذا كان لقاؤكما قريباً، اعرفي منها إن كانت تحب فتح الهدية يوم عيدها أو تفضّل انتظار جلستكما معاً.",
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
      {
        q: t(
          "My sister recently changed her style. What should I look for?",
          "تغيّر ذوق أختي مؤخراً، كيف أختار لها؟",
        ),
        a: t(
          "Ask her to show you a recent outfit she enjoyed wearing and tell you which detail made it work. Use that detail as your reference. An old wish list may belong to a stage she has already moved past.",
          "اطلب منها أن تريك إطلالة حديثة أحبّتها وأن تذكر لك أجمل تفصيل فيها. ابدأ من ذلك التفصيل، فربما تعبّر قائمة أمنياتها القديمة عن ذوق تجاوزته اليوم.",
        ),
      },
    ],
    related: [
      "choosing-an-abaya-as-a-gift",
      "for-siblings",
      "for-her",
      "graduation",
      "without-knowing-their-size",
      "emirati-womens-day",
    ],
  },
  {
    slug: "for-brother",
    group: "family",
    label: t("Your brother", "الأخ"),
    title: t("Gifts for your brother", "أفكار هدايا للأخ"),
    summary: t(
      "Choose oud, perfume oil or a practical Eid gift for your brother. Compare wood and oil, read bottle labels and plan a first fragrance gift he will use.",
      "كيف تختار هدية عود أو عطر زيتي لأخيك؟ أفكار تراعي طريقة استخدامه للعود، سواء كان يجمع الأدهان أو يجرّب العطر الزيتي للمرة الأولى.",
    ),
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
    scenarios: [
      {
        title: t(
          "When the photo only shows the front of the bottle",
          "عندما تصلك صورة للعبوة من الأمام فقط",
        ),
        body: t(
          "A brother may send a photo and say he would love another one like it. Ask for a second photo showing the label and volume. Two bottles with similar decoration can contain different oils. If the name is hard to read, ask where he found it and what he liked when he wore it. That leaves you with a useful description even if the exact oil is unavailable.",
          "قد يرسل لك أخوك صورة عبوة ويقول إنه يتمنى مثلها. اطلب صورة أخرى يظهر فيها الاسم والحجم، فقد تتشابه الزخرفة وتختلف الأدهان. إذا تعذّرت قراءة الاسم، اسأله أين وجد الدهن وماذا أعجبه فيه عند التعطّر. حتى لو لم تجد العبوة نفسها، ستعرف ما الذي تبحث عنه.",
        ),
      },
      {
        title: t(
          "A first oil for a brother who usually wears a spray",
          "أول دهن لأخ تعوّد على البخاخ",
        ),
        body: t(
          "If he has mentioned trying an oil, ask when he would use it. For evenings out, get him to name a scent he looks forward to wearing then. For everyday wear, ask which bottle he reaches for without thinking. A single oil gives him room to explore the format before either of you commits to a collection.",
          "إذا ذكر أنه يرغب في تجربة الدهن، اسأله متى يتخيّل استخدامه. إن كان للسهرات، اعرف أي عطر يتحمّس له قبل الخروج. وللاستعمال اليومي، اسأله أي زجاجة تمتد يده إليها تلقائياً. يكفي دهن واحد حتى يتعرّف إلى النوع ويقرّر لاحقاً إن كان يرغب في مجموعة.",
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
      {
        q: t(
          "What if the box lists four oud woods but my brother only uses one kind?",
          "هل أهدي أخي أربعة أنواع من خشب العود وهو يستعمل نوعاً واحداً؟",
        ),
        a: t(
          "Choose the four-wood idea if he enjoys comparing the differences and wants to try the others. If he uses the same wood each week and asks for it by name, spend the gift budget on the wood he already enjoys.",
          "اسأله إن كان يستمتع بالمقارنة ويرغب في تجربة بقية الأنواع. أما إذا كان يطلب خشباً باسمه ويستعمله كل أسبوع، فاجعل الميزانية للصنف الذي تعرف أنه سيفرح به.",
        ),
      },
    ],
    related: ["for-siblings", "for-him", "birthday", "for-oud-lovers"],
  },
  {
    slug: "for-siblings",
    group: "family",
    label: t("Your siblings", "الإخوة والأخوات"),
    title: t(
      "Gift ideas for a sibling or several siblings",
      "أفكار هدايا للإخوة والأخوات",
    ),
    summary: t(
      "Choose gifts for brothers and sisters with different tastes. Plan an Eid gift exchange, split a family budget and decide which pieces can be shared.",
      "أفكار هدايا للإخوة والأخوات على اختلاف أذواقهم، مع ترتيب تبادل الهدايا، وتقسيم الميزانية، واختيار القطع التي يستطيع كل واحد أخذها معه.",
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
    scenarios: [
      {
        title: t(
          "When everyone draws a sibling’s name",
          "إذا اختار كل واحد اسم أخ أو أخت بالقرعة",
        ),
        body: t(
          "For a sibling gift exchange, ask each person to share two things they enjoy and one thing they already have plenty of. Someone might mention silver-tone jewellery, rose scents and a drawer full of bracelets. Those three clues lead to a clearer shortlist than a broad request for something nice. Agree the spending limit before drawing names, so everyone can take part comfortably.",
          "إذا رتّبتم تبادل الهدايا بالقرعة، ليذكر كل واحد شيئين يحبّهما وشيئاً لديه منه ما يكفي. قد تقول أختك إنها تحب الحلي فضية اللون وروائح الورد، وإن درجها مليء بالأساور. بهذه التفاصيل تصبح الخيارات أوضح. واتفقوا على سقف المبلغ قبل سحب الأسماء ليشارك الجميع بارتياح.",
        ),
      },
      {
        title: t(
          "Twins celebrating on the same day",
          "هديتان لتوأم في يوم واحد",
        ),
        body: t(
          "Twins can open presents together and each discover something personal. Keep the presentation similar if that is part of your family tradition, then choose the contents separately. One might enjoy picking an attar, while the other would rather choose jewellery. Put a name and a personal memory on each card so both can enjoy opening something that is just theirs.",
          "إذا اجتمع عيد ميلاد التوأم في يوم واحد، يمكن أن يكون شكل التغليف متقارباً إن كانت هذه عادتكم، وتختلف الهديتان في الداخل. قد يحب أحدهما اختيار دهن والآخر قطعة حلي. اكتب اسم كل واحد على بطاقته وأضف ذكرى تجمعك به وحده، حتى تكون لحظة فتح الهدية خاصة به.",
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
      {
        q: t(
          "One sibling says they don’t want a gift this year. Should I include them?",
          "أحد إخوتي لا يرغب في هدية هذه السنة، كيف أشركه معنا؟",
        ),
        a: t(
          "Ask privately whether they would enjoy a card, a meal together or simply joining the exchange as a guest. Honour the answer. You can still include their name in the family greeting without assigning them a present or an expense.",
          "اسأله على انفراد إن كان يحب بطاقة أو وجبة تجمعكم أو مجرد الحضور معكم. احترم اختياره، ويمكنك كتابة اسمه في معايدة الأسرة من دون إلزامه بهدية أو بمساهمة مالية.",
        ),
      },
    ],
    related: [
      "for-sister",
      "for-brother",
      "group-gift",
      "eid",
      "becoming-an-older-sibling",
    ],
  },
  {
    slug: "for-family",
    group: "family",
    label: t("The whole family", "العائلة"),
    title: t("Gifts for the whole family", "أفكار هدايا للعائلة كلها"),
    summary: t(
      "Find a gift the whole family can enjoy on an Abu Dhabi visit, at Eid or in a new home. Compare shared bakhoor with gifts for separate households.",
      "ماذا تهدي العائلة كلها في زيارة لأبوظبي أو بالعيد أو عند الانتقال إلى بيت جديد؟ أفكار للبخور المشترك وهدايا تناسب العائلات التي تسكن في بيوت مختلفة.",
    ),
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
    scenarios: [
      {
        title: t(
          "A family reunion hosted away from home",
          "إذا كانت جمعة العائلة في قاعة أو استراحة",
        ),
        body: t(
          "At a reunion in a hired hall or a relative’s holiday home, a gift for the venue can be awkward to divide afterwards. Ask who organised the gathering and where the gift should go at the end of the evening. If you intend it for everyone, choose separate pieces and label them in advance. If it is for the organisers, give it to them directly.",
          "حين تكون الجمعة في قاعة أو استراحة، قد يحتار الضيوف لمن تذهب هدية المكان بعد السهرة. اعرف من رتّب اللقاء وفي أي بيت ستبقى الهدية. إن كانت للجميع، جهّز قطعاً مستقلة وضع الأسماء عليها مسبقاً. أما إذا كانت شكراً لمن نظّموا المناسبة، فسلّمها لهم شخصياً.",
        ),
      },
      {
        title: t(
          "Marking a family’s move to a new home",
          "هدية لعائلة انتقلت لتوّها إلى بيت جديد",
        ),
        body: t(
          "A family can love collecting objects and still wish for fewer boxes in the week they move. At the first visit, ask where they plan to sit together and whether they have unpacked the things they enjoy there. If their favourite burner is still in storage, save the oud for a later visit. Give them a card now with the date of your first coffee in their new home.",
          "حتى العائلة التي تحب اقتناء الأشياء قد تفضّل تقليل الصناديق في أسبوع الانتقال. عند زيارتك الأولى، اسأل أين ستجتمع الأسرة وهل رتّبت محتويات المجلس. إذا كانت المبخرة المفضّلة ما زالت بين الأغراض، فأجّل العود لزيارة مقبلة، وقدّم الآن بطاقة فيها تاريخ أول قهوة شربتموها في البيت الجديد.",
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
      {
        q: t(
          "How can a household gift include relatives who join the celebration online?",
          "كيف نُشرك الأقارب الذين يحضرون المعايدة عن بُعد؟",
        ),
        a: t(
          "Arrange a short call when the household opens the gift. Invite relatives abroad to add one greeting or a memory to the accompanying card. They can take part in the occasion even when the gift itself stays in one home.",
          "رتّبوا مكالمة قصيرة عند فتح الهدية، واجمعوا من كل قريب بعيد كلمة معايدة أو ذكرى في البطاقة. هكذا يشاركون في المناسبة ولو بقيت الهدية نفسها في بيت واحد.",
        ),
      },
    ],
    related: [
      "choosing-bakhoor-as-a-gift",
      "for-parents",
      "for-a-visitor-to-the-uae",
      "for-hosts",
      "eid",
      "christmas",
    ],
  },
  {
    slug: "for-mother",
    group: "family",
    label: t("Your mother", "الأم"),
    title: t("Gift ideas for your mother", "أفكار هدايا للأم"),
    summary: t(
      "Find a Mother’s Day or Eid gift your mother can enjoy for herself. Compare jalabiyas, jewellery and personal gifts for family occasions and everyday wear.",
      "أفكار لعيد الأم والعيد تفرح بها والدتك لنفسها، من جلابية لجلسات العائلة إلى حلي تناسب لبسها اليومي، مع نصائح للمقاس والاختيار.",
    ),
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
    scenarios: [
      {
        title: t(
          "A jalabiya for a long family lunch",
          "جلابية ترتاح فيها في غداء عائلي طويل",
        ),
        body: t(
          "If your mother moves between the kitchen and the table or spends the afternoon sitting with guests, pay attention to how she likes her sleeves to fall. Ask her to show you a comfortable garment and compare like with like. A width measured across a garment laid flat and a measurement taken all the way around it describe different things. Check which one the seller lists.",
          "إذا كانت والدتك تتنقّل بين المطبخ والسفرة أو تطيل الجلوس مع الضيوف، فانتبه إلى الأكمام التي ترتاح فيها. اطلب منها أن تريك قطعة مريحة وقارن قياساتها بالطريقة الواردة في الوصف. عرض الجلابية وهي مفرودة مختلف عن قياس محيطها كاملاً، فاعرف أي القياسين تستخدمه عند المقارنة.",
        ),
      },
      {
        title: t(
          "Celebrating Mum’s own achievement",
          "هدية بمناسبة إنجاز يخصّها هي",
        ),
        body: t(
          "For a mother finishing a course, opening a studio or retiring, start the gift with a question about what comes next. A bracelet she wants to wear at her opening or a fragrance she has chosen for a trip gives the occasion a future as well as a memory. Mention the achievement on the card in her own words, particularly if the rest of the family usually celebrates her as Mum.",
          "إذا أنهت والدتك دورة أو افتتحت مشروعاً أو تقاعدت، فاسألها عمّا تتطلّع إليه بعدها. ربما تتمّنى سواراً تلبسه في الافتتاح أو عطراً اختارته لسفرة قادمة. واكتب على البطاقة اسم إنجازها بالكلمات التي تستخدمها هي، خصوصاً إن كانت معظم هدايا العائلة تصلها عادة بصفتها أمّاً.",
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
      {
        q: t(
          "Would Mum prefer one piece of jewellery or a matching set?",
          "هل أختار لأمي قطعة حلي واحدة أم طقماً متكاملاً؟",
        ),
        a: t(
          "Look at how she dresses for occasions. If she mixes a favourite chain with other pieces, one new item can join what she owns. A matching set makes sense if she has mentioned enjoying coordinated pieces and would wear each part.",
          "لاحظ كيف تنسّق حليّها في المناسبات. إذا كانت تخلط عقداً مفضّلاً مع قطع أخرى، يمكن لقطعة واحدة أن تكمل ما لديها. أما الطقم فيناسبها إذا كانت تحب القطع المتناسقة وستلبس كل جزء منه.",
        ),
      },
    ],
    related: [
      "choosing-a-jalabiya-as-a-gift",
      "for-parents",
      "for-grandparents",
      "thank-you",
      "mothers-day",
    ],
  },
  {
    slug: "for-father",
    group: "family",
    label: t("Your father", "الأب"),
    title: t("Gift ideas for your father", "أفكار هدايا للأب"),
    summary: t(
      "Choose a Father’s Day, retirement or Eid gift around your father’s habits. Compare oud wood and misbahas and find the details he enjoys using.",
      "أفكار هدايا للأب في العيد أو التقاعد أو عيد الأب، من خشب العود إلى المسبحة، مع تفاصيل تساعدك على اختيار ما يناسب عاداته في البيت وخارجه.",
    ),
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
    scenarios: [
      {
        title: t(
          "A retirement gift after the speeches are over",
          "هدية تقاعد تبقى بعد انتهاء الاحتفال",
        ),
        body: t(
          "Before collecting contributions for a retirement gift, ask what your father is looking forward to doing on an ordinary Tuesday. A man who plans to host friends for coffee might welcome a wood he can share with them. Someone looking forward to unhurried mornings may have something else in mind. Let his plans shape the gift, and give colleagues a separate card for their memories.",
          "قبل أن تجمعوا المساهمات لهدية التقاعد، اسألوا الوالد كيف يحب أن يقضي يوماً عادياً بعد التقاعد. إن كان يتطلّع إلى استقبال أصحابه على القهوة، فقد يفرح بخشب عود يستمتع به معهم. وإن كان ينتظر صباحات هادئة لنفسه، فقد يتمنى شيئاً آخر. اجعلوا خططه أساس الهدية واتركوا للزملاء بطاقة منفصلة لذكرياتهم.",
        ),
      },
      {
        title: t(
          "When he can describe a wood but cannot remember its name",
          "إذا وصف العود ولم يتذكّر اسمه",
        ),
        body: t(
          "Let him describe the last occasion he used it. Did he keep it for the majlis, give some to a guest or ask where to find it again? Write down what he liked and, if he wants to compare another wood, keep its name with the gift. Later, you can add his own impressions beside the label and use those notes the next time you choose together.",
          "دعه يحدّثك عن آخر مرة استخدم فيها الخشب. هل احتفظ به للمجلس أو أهدى قطعة لضيف أو سأل أين يجده مجدداً؟ دوّن ما أعجبه. وإذا أراد تجربة خشب آخر، احتفظ باسمه مع الهدية. يمكنكما لاحقاً كتابة انطباعه بجانب الاسم لتعودا إليه في المرة المقبلة.",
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
      {
        q: t(
          "My father collects misbahas. How can I avoid buying a duplicate?",
          "والدي يجمع السبح، كيف أتجنّب شراء قطعة مكررة؟",
        ),
        a: t(
          "Ask him which strand he carries and which ones he keeps on display. A gap he points out in the collection is a clearer lead than a different colour alone. If the listing omits the bead material or dimensions, ask for those details before deciding.",
          "اسأله أي مسبحة يحملها وأي السبح يحتفظ بها للعرض. إذا ذكر بنفسه ما ينقص مجموعته، أصبح اختيارك أدق من الاكتفاء بلون مختلف. وإن خلا الوصف من خامة الحبّات أو أبعادها، اسأل عن التفاصيل قبل أن تقرّر.",
        ),
      },
    ],
    related: [
      "for-parents",
      "for-brother",
      "birthday",
      "fathers-day",
      "for-new-father",
    ],
  },
  {
    slug: "for-parents",
    group: "family",
    label: t("Your parents", "الوالدان"),
    title: t("One gift for both parents", "أفكار لهدية مشتركة للوالدين"),
    summary: t(
      "Find a shared gift for your parents on Eid, an anniversary or a family visit. Compare gifts they can enjoy together with personal pieces for different tastes.",
      "هدية مشتركة للوالدين في العيد أو ذكرى الزواج أو في زيارة عائلية، مع أفكار يستمتعان بها معاً وخيارات شخصية إذا اختلفت أذواقهما.",
    ),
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
    scenarios: [
      {
        title: t(
          "When your parents have begun downsizing",
          "إذا كان الوالدان ينتقلان إلى منزل أصغر",
        ),
        body: t(
          "The first celebration after a move to a smaller home is a good time to ask what they chose to bring. Did the mabkhara make the move, or did they give it to someone else? A refill for a thing they kept can fit their new routine. If they are still deciding what belongs where, arrange a visit and let them choose the gift after they settle.",
          "في أول مناسبة بعد الانتقال إلى بيت أصغر، اسألهما أي الأغراض اختارا الاحتفاظ بها. هل انتقلت المبخرة معهما أم أهدياها لأحد؟ تجديد ما يستخدمانه يناسب ترتيب البيت الجديد. وإذا كانا ما زالا يقرّران ما يحتاجانه، فرتّب زيارة ودعهما يختاران الهدية بعد أن يستقرّا.",
        ),
      },
      {
        title: t(
          "When your parents live in different places",
          "إذا كان كل واحد من الوالدين يقيم في مكان مختلف",
        ),
        body: t(
          "A single gift can be awkward if one parent spends much of the year in another city. Give each person something they can use where they are. Link the presents through a common idea, such as two personal scents chosen around the same family celebration. Ask each parent when they would like to receive theirs, especially if one prefers a visit to a delivery.",
          "إذا كان أحد الوالدين يقضي قسماً كبيراً من السنة في مدينة أخرى، فاختَر لكل واحد شيئاً يستخدمه حيث يقيم. ويمكن ربط الهديتين بفكرة واحدة، مثل عطرين شخصيين يذكّران بمناسبة عائلية. واتفق مع كل واحد على وقت التقديم، خصوصاً إذا كان يحب أن يستلم الهدية منك عند الزيارة.",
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
      {
        q: t(
          "Is one card enough when I give my parents different gifts?",
          "هل أكتب بطاقة واحدة عندما أختار هديتين مختلفتين للوالدين؟",
        ),
        a: t(
          "A card addressed to both works for the occasion. Add a small label to each item explaining why it belongs to that parent. It makes the handover easier and gives each of them a personal line to keep.",
          "بطاقة باسميهما تناسب المناسبة المشتركة. أضف لكل قطعة كلمة قصيرة تشرح سبب اختيارها لصاحبها. يسهل عليهما معرفة هدية كل واحد وتبقى لكل منهما كلمة تخصّه.",
        ),
      },
    ],
    related: [
      "for-mother",
      "for-father",
      "anniversary",
      "first-salary",
      "for-new-parents",
    ],
  },
  {
    slug: "for-grandparents",
    group: "family",
    label: t("Your grandparents", "الجدّ والجدّة"),
    title: t("Gifts for grandparents", "أفكار هدايا للجدّ والجدّة"),
    summary: t(
      "Choose a gift for your grandmother, grandfather or both. Plan a family photo with its story, a day out together or one Eid gift from several grandchildren.",
      "أفكار لهدية لجدّتك أو لجدّك أو لكليهما، من صورة عائلية تروي حكايتها إلى نزهة تختاران موعدها معاً وهدية عيد يشترك فيها الأحفاد.",
    ),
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
    scenarios: [
      {
        title: t(
          "A photograph your grandmother can tell you about",
          "صورة تحكي لك جدّتك ما وراءها",
        ),
        body: t(
          "If your grandmother likes looking through photographs with you, ask which one she would like a copy of. It might show her with a friend or outside her first workplace. Let her name the people and tell you what happened just before the picture was taken. Print a copy with her words on the back and return the original to its album.",
          "إذا كانت جدّتك تحب تصفّح الصور معك، فاسألها أيّ صورة تودّ أن تحتفظ بنسخة منها. قد تختار صورة مع صديقة أو أمام أول مكان عملت فيه. دعها تسمّي من فيها وتحكي لك ما جرى قبل التقاطها بلحظات. اطبع لها نسخة واكتب روايتها على ظهرها، ثم أعد الأصل إلى الألبوم.",
        ),
      },
      {
        title: t(
          "A day out with your grandfather",
          "مشوار مع جدّك يختاره بنفسه",
        ),
        body: t(
          "Think of somewhere your grandfather has said he would like to go back to. Offer him two dates for breakfast at that café or a visit to that neighbourhood. Ask whom he would like to invite. Once he picks a day, arrange the meeting place and the ride so he can look forward to an actual visit.",
          "تذكّر مكاناً حدّثك جدّك عن رغبته في زيارته مجدداً. اقترح عليه موعدين للفطور في المقهى الذي ذكره أو للتجوّل في الحيّ الذي اشتاق إليه. اسأله مع من يحبّ أن يذهب. وحين يختار اليوم، اتفق معه على مكان اللقاء ورتّب المواصلات ليصبح للمشوار موعد ينتظره.",
        ),
      },
      {
        title: t(
          "Let a grandparent’s story choose the present",
          "حين تقودك حكاية من الجدّ أو الجدّة إلى الهدية",
        ),
        body: t(
          "Over coffee, ask which object from an old family celebration they still remember. They might describe the shape of a pendant, a scent someone brought home or a strand of beads with an unusual colour. Follow up on one detail before shopping. Sometimes they would like something similar to use today. Sometimes they just want the story written down and shared with the grandchildren.",
          "اسألهما على القهوة عن قطعة ما زالا يتذكّرانها من مناسبة عائلية قديمة. قد يصفان تعليقة أو رائحة جاء بها مسافر أو لوناً غريباً لحبّات مسبحة. استفسر عن التفصيل قبل التسوّق. ربما يتمنّيان شيئاً يشبهها للاستعمال اليوم، وربما يكفيهما أن تكتب الحكاية وتحكيها لبقية الأحفاد.",
        ),
      },
      {
        title: t(
          "A gift from grandchildren in several countries",
          "هدية من أحفاد يعيشون في بلدان مختلفة",
        ),
        body: t(
          "Ask the grandchild who sees them regularly to find out what would be welcome in the house this month. Let relatives abroad contribute a personal line in the language they usually speak with their grandparents. Arrange for one person to bring the present. The grandparents can then open one gift and hear each grandchild’s words at their own pace, without having to coordinate several deliveries.",
          "ليتولَّ الحفيد الذي يزورهما باستمرار معرفة ما يفرحهما هذه الفترة. ويرسل كل حفيد بعيد كلمة باللغة التي تعوّد أن يحدّثهما بها. إذا تولّى شخص واحد تقديم الهدية، يستطيع الجدّ والجدّة فتحها وسماع كلمات الأحفاد على مهل، من دون الانشغال بمواعيد وصول هدايا متعددة.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "What can I give my grandmother while she is visiting the UAE with just hand luggage?",
          "ماذا أهدي جدّتي أثناء زيارتها للإمارات إذا كانت تسافر بحقيبة يد فقط؟",
        ),
        a: t(
          "Invite her to choose something you can enjoy before she leaves, such as lunch with a friend she came to see. If she wants a keepsake, offer a print that fits inside a card. She can pick a frame at home in the size and colour she likes.",
          "اعرض عليها أن تختار ما تستمتع به قبل السفر، كأن تدعوها إلى غداء مع صديقة جاءت لزيارتها. وإن رغبت في تذكار، فأهدها صورة مطبوعة بحجم بطاقة. تستطيع بعد عودتها اختيار إطار بالحجم واللون اللذين يعجبانها.",
        ),
      },
      {
        q: t(
          "How can we give our grandfather a joint gift when each grandchild has a different budget?",
          "كيف نشترك نحن الأحفاد في هدية لجدّنا وميزانياتنا مختلفة؟",
        ),
        a: t(
          "Let each grandchild tell the organiser privately what they can contribute. Agree on the gift once you know the total. Someone can arrange the visit or make the card, too. Put everyone’s name on it and give your grandfather one person to contact if he wants to change a booking.",
          "ليخبر كلّ حفيد من يتولّى الترتيب على انفراد بالمبلغ الذي يناسبه، ثم اختاروا الهدية حين تعرفون المجموع. ومنكم من يستطيع ترتيب الزيارة أو إعداد البطاقة. وقّعوا بأسمائكم جميعاً، وإذا كانت الهدية حجزاً فليعرف جدّكم بمن يتّصل لتغيير الموعد.",
        ),
      },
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
      {
        q: t(
          "What should I choose for a grandparent who dislikes fiddly clasps or small bottles?",
          "ماذا أهدي جدّي أو جدّتي إذا كان فتح الأقفال الصغيرة أو العبوات الدقيقة مزعجاً؟",
        ),
        a: t(
          "Ask them to show you a clasp, cap or set of beads they find comfortable. Check the equivalent detail on the item you have in mind. If the photographs do not show it clearly, choose it together so they can handle it first.",
          "اطلب منهما أن يرياك قفلاً أو غطاءً أو مسبحة يرتاحان لاستخدامها. قارن هذه الجزئية في الهدية التي تفكّر فيها. وإذا لم توضّحها الصور، فاختارا القطعة معاً ليجرّباها باليد.",
        ),
      },
    ],
    related: ["for-parents", "for-family", "eid"],
    sources: [
      {
        label: t(
          "Lest We Forget exhibition of Emirati family photographs and their stories",
          "معرض «لئلا ننسى» لصور العائلات الإماراتية وحكاياتها",
        ),
        url: {
          en: "https://lestweforgetuae.ae/en/exhibitions/emirati-family-photographs-1950-1999/",
          ar: "https://lestweforgetuae.ae/exhibitions/emirati-family-photographs-1950-1999/",
        },
      },
    ],
  },
  {
    slug: "for-daughter",
    group: "family",
    label: t("Your daughter", "الابنة"),
    title: t("Gifts for your grown-up daughter", "أفكار هدايا لابنتك الشابّة"),
    summary: t(
      "Choose a gift for your grown-up daughter’s graduation, first job or first Eid away from home. Explore jewellery and abayas she can wear beyond the occasion.",
      "أفكار هدايا لابنتك الشابّة عند التخرّج أو في أول وظيفة أو أول عيد بعيداً عن البيت، مع حلي وعبايات تناسب ما تود ارتداءه بعد المناسبة.",
    ),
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
    scenarios: [
      {
        title: t(
          "Jewellery for a graduation gown and the dinner afterwards",
          "حلي تناسب روب التخرّج والعشاء بعد الحفل",
        ),
        body: t(
          "If your daughter will wear a gown over her outfit, ask what will actually be visible in the pictures she wants. A long pendant may disappear under the gown, while a piece she already plans to wear may be part of the family photographs. Ask whether she would enjoy choosing something for dinner that evening instead. That leaves the ceremony outfit exactly as she imagined it.",
          "إذا كانت ابنتك ستلبس روب التخرّج فوق ملابسها، فاسألها أي حلي تتخيّلها في الصور. قد تختفي التعليقة الطويلة تحت الروب، أو قد تكون اختارت قطعة لها معنى في صور الأسرة. اسألها إن كانت تود قطعة للعشاء بعد الحفل، فتحتفظ بالإطلالة التي خطّطت لها لحظة التخرّج.",
        ),
      },
      {
        title: t("Her first Eid in another city", "أول عيد لها في مدينة أخرى"),
        body: t(
          "A daughter who has moved for work may be creating her own Eid traditions. Ask what her morning will look like. If she plans a video call with the family and a visit with friends, a piece she would wear to both can connect the two parts of her day. Let her decide whether she wants familiar colours from home or something that feels new to her.",
          "إذا انتقلت ابنتك للعمل، فقد تبدأ عاداتها الخاصة للعيد. اسألها كيف ستقضي صباحها. إن كانت تخطّط لمعايدة الأهل بالفيديو ثم زيارة صديقاتها، فقد تناسبها قطعة تلبسها في اللقاءين. دَع لها اختيار الألوان، سواء أرادت لوناً يذكّرها بالبيت أو شيئاً جديداً لهذه المرحلة.",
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
      {
        q: t(
          "My daughter wants a family keepsake to wear. How can I involve her?",
          "ابنتي تتمنى قطعة تذكّرها بالعائلة، كيف أشركها في اختيارها؟",
        ),
        a: t(
          "Show her a family photograph and ask which shape, colour or small detail she would enjoy wearing today. You can look for a new piece that echoes it and write down the memory behind the choice. Reproducing the original is optional.",
          "تأمّلا صورة عائلية واسألها أي شكل أو لون أو تفصيل تحب أن تلبسه اليوم. ابحثا عن قطعة جديدة تستعيد ما اختارته، واكتبا معها الذكرى التي ألهمتكما. لا حاجة إلى مطابقة القطعة القديمة بالكامل.",
        ),
      },
    ],
    related: ["for-sister", "for-a-teenager", "graduation"],
  },
  {
    slug: "for-son",
    group: "family",
    label: t("Your son", "الابن"),
    title: t("Gifts for your grown-up son", "أفكار هدايا لابنك الشاب"),
    summary: t(
      "Gift ideas for an adult son graduating, moving out or hosting his first Eid. Choose a wearable attar or bakhoor around his plans and the space he shares.",
      "أفكار هدايا لابنك الشاب عند التخرّج أو الانتقال أو استقبال أول ضيوف العيد. اختر بين عطر زيتي لنفسه وبخور يناسب البيت الذي يعيش فيه.",
    ),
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
    scenarios: [
      {
        title: t(
          "Your son is hosting Eid for the first time",
          "أول عيد يستقبل فيه الضيوف في بيته",
        ),
        body: t(
          "Ask what he already has ready before choosing something for the occasion. If coffee, cups and a mabkhara are in place and he enjoys bakhoor, a scent for a later sitting can round out his plans. If he is still arranging everything, offer to choose a personal gift together afterwards. That gives him one less decision to make on the day he is welcoming everyone.",
          "اسأله عمّا جهّزه قبل التفكير في هدية للضيافة. إذا رتّب القهوة والفناجين والمبخرة وكان يحب البخور، فقد يفرحه بخور يحتفظ به لجلسة مقبلة. وإذا كان ما زال يرتّب الأمور، فاقترح أن تختارا هدية له بعد العيد، حتى يتفرّغ في يوم الزيارة للترحيب بالجميع.",
        ),
      },
      {
        title: t(
          "Celebrating with him before he moves abroad",
          "إذا احتفلتم معه قبل سفره للإقامة في الخارج",
        ),
        body: t(
          "For a son leaving with most of his life in a suitcase, ask what he wants to carry and what he would rather leave at home. A familiar personal scent can be a lovely reminder if there is room and it suits his trip. Another option is to choose the gift on his first visit back, when he can tell you what he actually misses.",
          "إذا كان ابنك سيسافر بحقيبة تحمل أغلب أغراضه، فاسأله عمّا يريد أخذه وما يفضّل إبقاءه في البيت. عطره المألوف قد يرافقه كذكرى إذا وجد له مكاناً وناسب رحلته. ويمكنكما تأجيل الاختيار إلى أول إجازة يعود فيها، عندما يعرف ما الذي اشتاق إليه فعلاً.",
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
      {
        q: t(
          "What can I give my son when he becomes a father?",
          "ماذا أهدي ابني بمناسبة مولوده الأول؟",
        ),
        a: t(
          "Ask if he would like something for himself or something to mark the date. A small personal keepsake with a note recalling the day you became his parent gives the gift a connection across generations. Leave the choice of gifts for the baby to the parents.",
          "اسأله إن كان يرغب في شيء لنفسه أو تذكار يؤرّخ لليوم. قطعة شخصية مع كلمة تصف يوم وُلد هو تجعل الهدية رابطاً بين جيلين. واترك اختيار ما يخصّ المولود الجديد للوالدين.",
        ),
      },
    ],
    related: ["for-brother", "for-a-teenager", "graduation"],
  },
  {
    slug: "for-wife",
    group: "family",
    label: t("Your wife", "الزوجة"),
    title: t("Gift ideas for your wife", "أفكار هدايا للزوجة"),
    summary: t(
      "Find an anniversary, birthday or Eid gift for your wife. Compare necklaces, abayas and fragrance around her style, a shared memory and the occasion ahead.",
      "أفكار هدية للزوجة في ذكرى الزواج أو عيد الميلاد أو العيد، من العقد والعباية إلى العطر، مع تفاصيل تساعدك على اختيار ما يشبه أسلوبها.",
    ),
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
    scenarios: [
      {
        title: t(
          "The outfit is ready, but she is still choosing jewellery",
          "حين تكون الإطلالة جاهزة وتبقى قطعة الحلي",
        ),
        body: t(
          "An outfit laid out for a wedding or Eid dinner gives you a better reference than a photograph of a model. Ask whether she wants anything near the neckline at all. If her abaya already has detailed embroidery there, she might be looking for a bracelet instead. Compare the cuff opening with the bracelet she has in mind so she can decide if the combination works.",
          "إذا جهّزت زوجتك ملابسها لعرس أو عشاء عيد، فهذه الإطلالة مرجع أدق من صورة عارضة. اسألها إن كانت تريد عقداً أصلاً. فإذا كان التطريز بارزاً حول ياقة العباية، فقد تفضّل سواراً. قارنا فتحة الكمّ وشكل السوار الذي يعجبها لتتخيّل كيف سيظهر وهي ترتديه.",
        ),
      },
      {
        title: t(
          "When you are apart on an anniversary",
          "إذا حلّت ذكرى الزواج وأنتما في مدينتين",
        ),
        body: t(
          "Give the anniversary its own moment, even if the present comes later. Call at a time you can both enjoy and tell her which memory made you choose the gift. If you plan to buy a scent, ask what she remembers about it before you settle on a bottle. The two of you may remember different details of the same evening.",
          "خصّصا وقتاً لذكرى زواجكما ولو وصلت الهدية لاحقاً. اتصل في ساعة تناسبكما واحكِ لها الذكرى التي جعلتك تفكّر في الهدية. وإذا اخترت عطراً مرتبطاً بتلك المناسبة، اسألها أي رائحة تتذكّرها قبل أن تحسم العبوة، فقد يحتفظ كل منكما بتفصيل مختلف من الأمسية نفسها.",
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
      {
        q: t(
          "How can I choose a birthday gift for my wife when her birthday is close to our anniversary?",
          "كيف أختار هدية لعيد ميلاد زوجتي إذا كان قريباً من ذكرى زواجنا؟",
        ),
        a: t(
          "Ask whether she wants to celebrate the dates separately. Let the birthday gift reflect something personal to her this year, while the anniversary note can celebrate something you experienced together. Even on the same evening, address each occasion in its own words.",
          "اسألها إن كانت تحب الاحتفال بكل مناسبة على حدة. اجعل هدية عيد ميلادها مرتبطة بشيء تحبّه لنفسها هذه السنة، واكتب لذكرى الزواج عن تجربة جمعتكما. حتى لو احتفلتما في أمسية واحدة، خصّص لكل مناسبة كلماتها.",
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
    summary: t(
      "Explore Eid, birthday and anniversary gifts for your husband. Compare oud for his mabkhara, oils to wear and keepsakes tied to your life together.",
      "أفكار هدايا للزوج في العيد وعيد ميلاده وذكرى الزواج، من خشب العود للمبخرة إلى الدهن للتعطّر، مع اقتراحات ترتبط بذكرياتكما المشتركة.",
    ),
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
    scenarios: [
      {
        title: t(
          "When he enjoys choosing the evening’s oud",
          "حين يحب اختيار عود الأمسية بنفسه",
        ),
        body: t(
          "If your husband is the one who chooses the wood whenever friends come round, invite him to pick a wood for an evening with just the two of you. Keep the label and write down what each of you noticed. In a year you can look at the note together before deciding whether to choose the same wood again.",
          "إذا كان زوجك يختار العود كلما اجتمع الأصدقاء، فاقترحي هذه المرة أمسية لكما وحدكما يتولّى هو اختيار خشبها. احتفظا باسم العود واكتبا ما أعجب كل واحد منكما في الرائحة. وفي العام المقبل يمكنكما العودة إلى الكلمة قبل أن تختارا الخشب نفسه أو تجرّبا غيره.",
        ),
      },
      {
        title: t(
          "An Eid gift from you and the children",
          "هدية عيد منك ومن الأبناء",
        ),
        body: t(
          "Let the children choose the memory and let an adult choose the fragrance. Ask each child where they last remember Dad getting ready for a family outing, then draw the scene or write one sentence about it. Pick a scent your husband actually wears. When he opens the gift, he can guess the occasion from the drawing before reading their words.",
          "اتركي للأبناء اختيار الذكرى وتولّي أنت اختيار العطر. اسأليهم عن آخر مرة يتذكّرون أن أباهم تجهّز فيها للخروج معهم. يمكنهم رسم المشهد أو وصفه في سطر، ثم اختاري عطراً يستعمله بالفعل. عند فتح الهدية، دعيه يخمّن المناسبة من الرسم قبل أن يقرأ كلماتهم.",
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
      {
        q: t(
          "My husband enjoys fragrance, but his collection is full. What would feel different?",
          "زوجي يحب العطور لكن مجموعته مكتملة، كيف أغيّر فكرة الهدية؟",
        ),
        a: t(
          "Ask him to choose a bottle he already owns for an evening you plan around him. Let the occasion be the gift, perhaps dinner at the place where you first spoke about that scent. His collection becomes part of the celebration.",
          "اطلبي منه اختيار عطر من مجموعته لأمسية رتّبتها له. يمكن أن تكون الهدية عشاءً في المكان الذي تحدّثتما فيه أول مرة عن ذلك العطر. وهكذا تصبح مجموعته جزءاً من المناسبة.",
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
    summary: t(
      "Choose a gift for your mother-in-law, father-in-law or both hosts. Find ideas for a first family lunch, an individual birthday and a thank-you after a stay.",
      "أفكار لهدية للحماة أو الحمو أو لأهل البيت معاً، من أول غداء مع أهل الزوج أو الزوجة إلى عيد ميلاد أحد الوالدين وشكرهما بعد الإقامة عندهما.",
    ),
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
    scenarios: [
      {
        title: t(
          "Your mother-in-law invites you to lunch for the first time",
          "حين تدعوك حماتك إلى الغداء للمرة الأولى",
        ),
        body: t(
          "Ask your partner whether this is a formal introduction or the family’s usual lunch. If your mother-in-law says to come as you are, take her at her word and thank her afterwards for something you enjoyed. If she suggests bringing something for the table, find out how many people are coming and what is already on the menu.",
          "اسأل شريك حياتك هل الدعوة للتعارف الرسمي أم هي جمعة العائلة المعتادة. إن قالت حماتك «وجودك يكفينا»، فاقبل دعوتها كما هي واشكرها بعدها على شيء أعجبك في اللقاء. وإن اقترحت أن تحضر شيئاً للسفرة، فاسأل عن عدد الحاضرين وما أعدّته حتى تختار ما يكمّل الغداء.",
        ),
      },
      {
        title: t(
          "A birthday gift for a father-in-law who collects books",
          "هدية عيد ميلاد للحمو الذي يجمع الكتب",
        ),
        body: t(
          "If your father-in-law has mentioned a book he wants, ask which edition and language he reads. A photograph of the cover can help you find the volume missing from a series. If choosing an edition is part of the pleasure for him, invite him to a bookshop and let him pick a copy while you are there together.",
          "إذا ذكر حموك كتاباً يتمنّى قراءته، فاسأله عن الطبعة واللغة التي يقرؤها. وقد تعينك صورة الغلاف على تمييز الجزء الذي ينقصه من سلسلة يجمعها. وإن كان يستمتع بالمفاضلة بين الطبعات، فادعه إلى المكتبة ليختار نسخته بنفسه وأهدِها إليه وأنتما معاً.",
        ),
      },
      {
        title: t(
          "When several relatives are bringing presents",
          "إذا كان أكثر من قريب سيحضر هدية",
        ),
        body: t(
          "On the first visit after an engagement or marriage, relatives on both sides may already be planning gifts. Ask your partner who is arranging what. If another family member is bringing a large shared set, you could add a thoughtful note to it or choose a smaller personal thank-you for the host. Agree whose names go on the gift before you arrive.",
          "في أول زيارة بعد الخطوبة أو الزواج، قد يكون الأهل من الجانبين قد رتّبوا هداياهم. اسأل شريك حياتك عمّن يتولّى كل هدية. إن كان أحد الأقارب سيحضر طقماً مشتركاً، تستطيع أن تضيف كلمة إليه أو تختار شكراً شخصياً لصاحب الدعوة. واتفقا على الأسماء التي ستُكتب على الهدية قبل الوصول.",
        ),
      },
      {
        title: t(
          "Thanking the family after an overnight stay",
          "شكر أهل البيت بعد المبيت عندهم",
        ),
        body: t(
          "A few days as a guest give you something more precise than a guess. Perhaps one parent made a point of showing you a particular oud or complimented a piece of jewellery you wore. Follow up on that conversation after the visit. Mention what they did to make you comfortable, and choose a gift that belongs to the person you are thanking.",
          "إذا أقمت لدى أهل شريك حياتك عدة أيام، فقد تكون عرفت شيئاً من ذوقهم. ربما أراك أحدهم عوداً يحبه أو أعجبته قطعة حلي ارتديتها. عُد إلى ذلك الحديث بعد الزيارة. اذكر ما فعله المضيف من أجلك، واختر شيئاً يستمتع به الشخص الذي تريد شكره بالذات.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "What can I write with a gift for my mother-in-law if we speak different languages?",
          "ماذا أكتب على بطاقة هدية لحماتي إذا كنّا نتحدّث لغتين مختلفتين؟",
        ),
        a: t(
          "Write one thing you remember her doing, such as making time to introduce you to everyone at dinner. Ask your partner how she likes to be addressed and have them help you write that line in her language. Sign it yourself so she knows the words came from you.",
          "اذكر موقفاً تتذكّره لها، مثلما خصّصت وقتاً لتعرّفك إلى الجميع على العشاء. اسأل شريك حياتك كيف تحب أن تخاطبها، واستعن به في كتابة العبارة بلغتها. ثم وقّع بخطّك لتعرف أنّ الشكر منك.",
        ),
      },
      {
        q: t(
          "Should I take a gift when I meet my father-in-law at a restaurant?",
          "هل أحمل هدية حين ألتقي بوالد زوجي أو زوجتي في مطعم؟",
        ),
        a: t(
          "Ask your partner whether the meal marks an occasion for him. At a birthday dinner, a card or a small present he can carry home works well. For a casual meal, a thank-you afterwards can be enough. If you have something bulky in mind, arrange to give it to him at home.",
          "اسأل شريك حياتك إن كان العشاء لمناسبة تخصّ والده. لعيد ميلاده تناسبه بطاقة أو هدية صغيرة يسهل أن يأخذها معه. أمّا في لقاء عادي فيمكن أن تكتفي برسالة شكر بعده. وإذا اخترت شيئاً كبير الحجم، فاتفق معه على تقديمه في البيت.",
        ),
      },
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
      {
        q: t(
          "Is it appropriate to give a personal gift to just one of my in-laws?",
          "هل يناسب أن أقدّم هدية شخصية لأحد والدي شريك حياتي وحده؟",
        ),
        a: t(
          "If the reason is personal, such as a birthday or help with a move, address the gift to that person and explain the occasion. For a general visit to both parents, thank both hosts and ask your partner how individual gifts are usually handed over in their family.",
          "إذا كان السبب يخصّ أحدهما، كعيد ميلاد أو مساعدة في الانتقال، فاكتب اسمه واذكر المناسبة. وعند زيارة الوالدين معاً اشكرهما كليهما، واسأل شريكك عن الطريقة المعتادة في عائلته لتقديم الهدايا الشخصية.",
        ),
      },
    ],
    related: [
      "for-family",
      "for-hosts",
      "for-sister-in-law",
      "for-brother-in-law",
    ],
    sources: [
      {
        label: t(
          "Experience Abu Dhabi on dining in an Emirati home",
          "دليل «حيّاكم في أبوظبي» لتناول الطعام في بيت إماراتي",
        ),
        url: {
          en: "https://visitabudhabi.ae/en/abu-dhabi-convention-and-exhibition-bureau/business-culture/dining",
          ar: "https://visitabudhabi.ae/ar/abu-dhabi-convention-and-exhibition-bureau/business-culture/dining",
        },
      },
    ],
  },
  {
    slug: "for-aunt",
    group: "family",
    label: t("Your aunt", "الخالة أو العمّة"),
    title: t("Gift ideas for your aunt", "أفكار هدايا للخالة أو العمّة"),
    summary: t(
      "Choose a birthday, Eid or thank-you gift for your aunt. Explore personal jewellery, a familiar scent and ideas from nieces and nephews who live apart.",
      "أفكار هدايا للخالة أو العمّة في عيد الميلاد والعيد وشكر الضيافة، من حليّها المفضّلة إلى رائحة تعرفها، مع أفكار من أبناء وبنات الإخوة.",
    ),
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
    scenarios: [
      {
        title: t(
          "For the aunt who looked after you growing up",
          "لعمّة أو خالة شاركت في تربيتك",
        ),
        body: t(
          "Think of one ordinary thing she did for you, like waiting with you after school or making room at her table every Friday. Write a few lines about what it meant at the time. If you choose jewellery, pick a detail connected to her own taste today and use the note to tell the older story. She gets something for herself as well as a memory.",
          "استرجع موقفاً بسيطاً فعلته لأجلك، مثل انتظارها معك بعد المدرسة أو ترك مكان لك على سفرتها كل جمعة. اكتب لها ماذا عنى لك ذلك آنذاك. وإذا اخترت حلياً، فليكن فيها تفصيل من ذوقها اليوم، واترك للبطاقة حكاية الأمس. هكذا تكون لها قطعة تخصّها وذكرى تجمعكما.",
        ),
      },
      {
        title: t(
          "A thank-you after she lent something for a wedding",
          "شكرها بعد أن أعارتك قطعة للمناسبة",
        ),
        body: t(
          "Return the borrowed piece the way she asked, then tell her which moment made you glad you wore it. If you want to give her something in return, look at the other pieces she wears with it. She may enjoy a complementary item, or she may have all the jewellery she wants and prefer a perfume oil she mentioned while you were getting ready.",
          "أعيدي القطعة بالطريقة التي طلبتها، واحكي لها عن اللحظة التي سعدت فيها بارتدائها. ثم فكّري في القطع التي تنسّقها معها عادة إن أردت إهداءها شيئاً. قد يعجبها ما يكمل طقمها، وقد تكون حليّها مكتملة وتفضّل عطراً زيتياً تحدّثت عنه وأنتما تتجهزان.",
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
      {
        q: t(
          "What can I give my aunt when she is coming as a guest this time?",
          "ماذا أهدي خالتي أو عمّتي إذا كانت هي ضيفتنا هذه المرة؟",
        ),
        a: t(
          "Make the occasion about something she likes. Ask what she wants to wear for the visit or which scent she has been enjoying recently. Giving her time to open the gift at your table can be a pleasant change when she is usually the one hosting.",
          "اجعل الهدية لشيء تحبّه هي. اسألها عمّا تحب ارتداءه في الزيارة أو عن عطر أعجبها مؤخراً. واترك لها وقتاً تفتح فيه الهدية وهي على سفرتكم، خصوصاً إن كانت هي صاحبة العزائم في العادة.",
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
    summary: t(
      "Explore Eid, birthday and retirement gifts for your uncle. Choose oud for his own burner or a misbaha he can use, with practical advice for a family visit.",
      "أفكار لعيد ميلاد العمّ أو الخال وللعيد والتقاعد، من عود لمبخرته إلى مسبحة يستخدمها فعلاً، مع اقتراحات تراعي ذوقه في البيت وخارجه.",
    ),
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
    scenarios: [
      {
        title: t(
          "When he brings a different misbaha on each visit",
          "إذا كان يأتي بمسبحة مختلفة في كل زيارة",
        ),
        body: t(
          "Ask your uncle to tell you how he decides which strand to take out with him. He might be matching the colour to his clothes or simply prefer a certain feel on a long drive as a passenger. His answer helps you distinguish a display piece from one he would carry. If you find two possibilities, show him the measurements and let him choose.",
          "اسأله كيف يقرّر أي مسبحة يأخذ معه في الزيارة. ربما ينسّق لونها مع لبسه، أو يفضّل ملمساً معيناً حين يطول جلوسه كراكب في السيارة. ستعرف من جوابه الفرق بين ما يعرضه وما يحب حمله. وإذا وجدت خيارين مناسبين، أره أبعادهما واترك له الاختيار.",
        ),
      },
      {
        title: t(
          "A retirement present from nieces and nephews",
          "هدية تقاعد من أبناء وبنات إخوته وأخواته",
        ),
        body: t(
          "He may have work colleagues organising a formal send-off and family arranging a separate meal. Find out what each group has planned before contributing to a large gift. A small personal choice at the family meal can be easier to enjoy. Ask someone to bring a photograph of him from his first job, with his permission, and give him time to tell the story.",
          "قد يرتّب زملاؤه حفلاً رسمياً وتنظّم العائلة غداءً آخر. اسألوا عن الخطة في المناسبتين قبل المساهمة في هدية كبيرة. قد تناسبه قطعة شخصية يفتحها على مهل في الغداء العائلي. وبإذنه، أحضروا صورة من بدايات عمله واتركوا له متعة رواية الحكاية.",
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
      {
        q: t(
          "My uncle is visiting from abroad and has little luggage space. How do I choose?",
          "عمّي أو خالي زائر من الخارج ومساحة حقيبته محدودة، ما الهدية الأنسب؟",
        ),
        a: t(
          "Ask him for the space he is comfortable setting aside. A strand he can carry home may make more sense than a large presentation box. If he wants oud for the trip, let him confirm the carrier and destination requirements before making the final choice.",
          "اسأله عن المساحة التي يستطيع تخصيصها للهدية. قد تناسبه مسبحة يستطيع حملها أكثر من علبة عرض كبيرة. وإذا رغب في أخذ العود معه، دعه يتأكد من شروط شركة النقل وبلد الوصول قبل حسم الاختيار.",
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
    summary: t(
      "Find a gift for your cousin for graduation, engagement or a family visit. Choose a keepsake or attar around a shared memory and their travel plans.",
      "أفكار لهدية ابن العم أو بنت الخالة عند التخرّج أو الخطوبة أو الزيارة، من قطعة للذكرى إلى عطر زيتي، تراعي ما يجمعكما وخطط السفر.",
    ),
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
    scenarios: [
      {
        title: t(
          "A cousin’s engagement when you know one partner well",
          "عند خطوبة قريب تعرفه أكثر مما تعرف شريك حياته",
        ),
        body: t(
          "Decide whether the gift is for your cousin or for the two of them. A personal keepsake is easy to address to the cousin you grew up with. If you want a joint present, ask the couple for one interest they share before choosing. You can congratulate both in the same card even when the piece itself was chosen for one person.",
          "حدّد إن كانت الهدية لقريبك أو للخطيبين معاً. القطعة الشخصية يمكنك تقديمها بالاسم لمن نشأت معه. أما الهدية المشتركة فيفيد أن تسألهما عن شيء يحبان استخدامه معاً. وفي الحالتين تستطيع تهنئتهما معاً في البطاقة، ولو كانت القطعة نفسها مختارة لأحدهما.",
        ),
      },
      {
        title: t(
          "Meeting again after years in different cities",
          "لقاء بعد سنوات في مدن مختلفة",
        ),
        body: t(
          "Your cousin may remember a shared school holiday as clearly as you do, while dressing quite differently today. Bring one old photograph to the visit and ask what they have taken up since you last met. If they mention a new interest in perfume oils, choose a scent together after the reunion. You can celebrate the old friendship while giving something that fits their life now.",
          "قد يتذكّر قريبك إجازة المدارس التي قضيتماها معاً بالتفاصيل نفسها، ويكون ذوقه اليوم قد تغيّر تماماً. أحضر صورة قديمة إلى اللقاء واسأله عمّا أصبح يحبّه منذ آخر مرة رأيته فيها. إذا حدّثك عن اهتمام جديد بالزيوت العطرية، اختارا الرائحة معاً بعد الزيارة. تحتفظان بالذكرى وتناسب الهدية حياته اليوم.",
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
      {
        q: t(
          "Should a cousin’s birthday gift be more personal than an Eid gift?",
          "هل تختلف هدية عيد ميلاد قريبي عن هدية العيد؟",
        ),
        a: t(
          "Think about who will be opening gifts with you. A birthday lets you focus on one cousin’s taste or achievement. At Eid, if several relatives are exchanging presents, agree a comfortable scale with the family and personalise your cousin’s card privately.",
          "فكّر فيمن سيفتح الهدايا معك. في عيد الميلاد تستطيع التركيز على ذوق قريب واحد أو إنجازه. أما إذا كان الأقارب جميعاً يتبادلون الهدايا في العيد، فاتفقوا على ما يناسب الجميع واكتب كلمة شخصية لقريبك في بطاقته.",
        ),
      },
    ],
    related: ["for-aunt", "for-siblings", "engagement"],
  },
];
