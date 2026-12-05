import type { GiftGuide } from "./gift-guide-types";

const t = (en: string, ar: string) => ({ en, ar });

export const accessoryGiftGuides: GiftGuide[] = [
  {
    slug: "choosing-prayer-beads-as-a-gift",
    group: "preferences",
    label: t("Choosing prayer beads", "اختيار المسبحة للإهداء"),
    title: t("How to choose prayer beads as a gift", "كيف تختار مسبحة هدية؟"),
    summary: t(
      "Choose a tasbih or misbaha by bead count, shape, weight and finish. Compare it with a strand the recipient carries or make choosing it together part of the gift.",
      "اختر مسبحة هدية بحسب عدد الحبّات وشكلها ووزنها وطرف الخيط. قارنها بمسباح يستعمله صاحب الهدية، أو اصطحبه ليختار بيده ما يعجبه.",
    ),
    intro: t(
      "If the person carries prayer beads, ask to see the strand they reach for most. Do they like the oval beads, the way the cord moves or the short tassel that slips into a pocket? Knowing one of those details helps you choose a tasbih they will enjoy handling. For someone receiving their first misbaha, offer to let them choose the feel for themselves.",
      "إذا كان صاحب الهدية يحمل مسباحاً، فاطلب أن يريك المسباح الذي يكثر من استعماله. أيحبّ شكل حبّاته البيضاوي أم حركة الخيط بين أصابعه أم الشرّابة القصيرة التي يسهل وضعها في الجيب؟ تفصيل واحد كهذا يقرّبك من اختياره. وإذا كانت مسبحته الأولى، فادعه ليجرّبها بيده.",
    ),
    choices: [
      {
        type: "tasbih",
        title: t(
          "A strand close to the one they carry",
          "مسبحة قريبة من التي يحملها",
        ),
        body: t(
          "Note the number of beads, whether they are round or oval, and the size of one bead in millimetres. Ask if the measurement on a listing is the bead width or the length of the whole strand. Two photographs taken at different scales can make quite different beads look alike.",
          "دوّن عدد الحبّات وشكلها، مستديرة أم بيضاوية، وقِس حبّة واحدة بالملليمتر. عند قراءة الوصف، تحقّق هل القياس المذكور عرض الحبّة أم طول المسبحة كاملة. قد تبدو الحبّات متشابهة في صورتين التُقطتا من مسافتين مختلفتين.",
        ),
      },
      {
        type: "tasbih",
        title: t(
          "A different colour with a familiar feel",
          "لون جديد وملمس مألوف",
        ),
        body: t(
          "For someone who already owns several strands, ask which feature they would most like to change. You could keep the bead shape and try a colour they mentioned, or keep the colour and look for a simpler cord end. Ask to see the tassel and spacers as well as the main beads before deciding.",
          "لمن يقتني أكثر من مسباح، اسأله أيّ تفصيل يحبّ تغييره. يمكنك إبقاء شكل الحبّات واختيار لون ذكر أنه يعجبه، أو الاحتفاظ باللون والبحث عن خيط أبسط عند الطرف. اطلب صورة تُظهر الشرّابة والفواصل مع الحبّات قبل أن تختار.",
        ),
      },
    ],
    scenarios: [
      {
        title: t(
          "Your father has kept the same misbaha for years",
          "إذا كان والدك يحتفظ بمسباح واحد منذ سنوات",
        ),
        body: t(
          "Ask what makes that strand special. It might be a gift with a story he wants to keep, even if its cord is worn. He may welcome a second strand to carry on everyday outings. If he does, use his favourite as a reference for weight and bead size and let him keep the original exactly as it is.",
          "اسأل والدك ما الذي يحبّه في مسباحه. ربما كان هدية لها حكاية يودّ الاحتفاظ بها حتى لو بهت خيطها. وقد تعجبه فكرة مسباح آخر يحمله في مشاويره اليومية. إن رغب بذلك فاستعن بمسباحه القديم لمعرفة الوزن وحجم الحبّات اللذين يرتاح لهما، ويبقى الأول معه بما يحمله من ذكرى.",
        ),
      },
      {
        title: t(
          "Two relatives are choosing an Eid gift from different cities",
          "قريبان يختاران هدية عيد من مدينتين مختلفتين",
        ),
        body: t(
          "One of you can ask the recipient about the bead count and colour. The other can look at the proposed strand in person. Send a photo beside a ruler and a close view of the cord end, then agree on one strand. If its weight matters to the recipient, get the weight from the maker before pooling your contributions.",
          "ليعرف أحدكما من صاحب الهدية العدد واللون اللذين يفضّلهما، ويعاين الآخر المسبحة المقترحة. أرسلا صورة لها إلى جانب مسطرة وصورة مقرّبة لطرف الخيط، ثم اتفقا على القطعة. وإن كان وزنها يهمّه فاسألا الصانع عنه قبل جمع المبلغ.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "Do tasbih, misbaha and the Emirati word misbah refer to prayer beads?",
          "هل تُستعمل كلمات مسبحة وسبحة ومسباح للقطعة نفسها؟",
        ),
        a: t(
          "These names are used for strands of prayer beads. If the recipient calls theirs a misbah, use that word when asking about it. The seller will still need the bead count, dimensions and finish to help you find a similar strand.",
          "هذه تسميات شائعة للسبح. إذا كان صاحب الهدية يسمّيها مسباحاً، فاستعمل الكلمة التي يعرفها حين تسأله عن اختياره. وللوصول إلى قطعة شبيهة بمسباحه، يحتاج البائع أيضاً إلى عدد الحبّات وقياسها وشكل طرف الخيط.",
        ),
      },
      {
        q: t(
          "How many beads should I choose for a gift?",
          "كم حبّة أختار في مسبحة الهدية؟",
        ),
        a: t(
          "Ask whether the person has a preferred count. Sharjah Heritage Days featured strands with 33, 66 and 99 beads. The count can help you narrow the choice, then check the bead dimensions and full length to see whether the strand will suit the way they carry it.",
          "اسأل إن كان الشخص يفضّل عدداً معيّناً. عُرضت في أيام الشارقة التراثية مسابح من ٣٣ و٦٦ و٩٩ حبّة. يساعدك العدد على تضييق الخيارات، ثم يبيّن لك قياس الحبّة وطول المسبحة كاملة مدى ملاءمتها للطريقة التي يحملها بها.",
        ),
      },
      {
        q: t(
          "What should I ask if I can only see a picture of the beads?",
          "ماذا أسأل إذا لم تتوفر لدي إلا صورة للمسبحة؟",
        ),
        a: t(
          "Request the stated bead material, size, total weight and a picture of the complete strand laid flat. If the person likes to feel how the beads run through their fingers, take them to choose it with you or ask the seller about exchange terms before buying.",
          "اطلب اسم خامة الحبّات وقياسها والوزن الكلّي، وصورة للمسبحة ممدودة بكامل طولها. وإذا كان الشخص يريد أن يجرّب حركة الحبّات بين أصابعه، فاصطحبه ليختارها معك أو استفسر من البائع عن شروط الاستبدال قبل الشراء.",
        ),
      },
    ],
    sources: [
      {
        label: t(
          "Sharjah Heritage Days on bead counts, cords and individual preferences",
          "مسابح عُرضت في أيام الشارقة التراثية وأذواق مقتنيها (بالإنجليزية)",
        ),
        url: {
          en: "https://sharjah24.ae/en/Articles/2021/03/31/SHD-showcases-vibrant-varieties-of-the-misbaha",
        },
      },
      {
        label: t(
          "Al Qarm examples of bead counts and cord finishes",
          "أمثلة من مسابيح القرم على أعداد الحبّات وأشكال الخيوط",
        ),
        url: {
          en: "https://www.qarm.ae/en/",
          ar: "https://www.qarm.ae/product/coconut-shell-tasbih-brown-black-tassel",
        },
      },
    ],
    related: ["for-father", "for-grandparents", "eid", "choosing-a-gift-set"],
  },
  {
    slug: "choosing-a-gift-set",
    group: "preferences",
    label: t("Choosing a gift set", "اختيار طقم هدايا"),
    title: t(
      "How to choose a gift set or filled gift box",
      "كيف تختار طقم هدايا أو بوكس هدايا متكاملاً؟",
    ),
    summary: t(
      "Choose a filled gift box for one person or a household. Compare named pieces, sizes and quantities, then check which items you can select for the recipient.",
      "اختر طقم هدايا لشخص واحد أو لأهل بيت. قارن بين القطع وأحجامها وكمياتها، وتعرّف إلى المحتويات الثابتة وتلك التي تستطيع اختيارها بحسب ذوق مَن تهديه.",
    ),
    intro: t(
      "Start with the piece you most want the recipient to open. If it is a fragrance they wear, check its exact name, format and volume. If it is a gift for several people, list what each person could take home. Then read the contents for the specific box you plan to give and decide whether the other pieces belong in that gift.",
      "ابدأ بالقطعة التي تتمنّى أن يفتحها صاحب الهدية أولاً. إن كانت عطراً يتطيّب به، فتحقّق من اسمه ونوعه وسعته. وإن كانت الهدية لأكثر من شخص، ففكّر في ما يمكن أن يأخذه كل واحد معه. ثم اقرأ قائمة محتويات البوكس الذي ستختاره وحدّد ما إذا كانت بقية القطع تناسبهم أيضاً.",
    ),
    choices: [
      {
        type: "gift-set",
        title: t("A coordinated set for one person", "طقم متناسق لشخص واحد"),
        body: t(
          "Look for two pieces the person would use on different days or in different ways. Someone who wears a favourite perfume might welcome another format of the same scent. Confirm whether the second bottle contains the same fragrance, a different scent or something intended for the home.",
          "ابحث عن قطعتين يستعملهما الشخص في وقتين أو بطريقتين مختلفتين. من يلبس عطراً مفضّلاً قد يفرح به في صيغة أخرى. تحقّق مما إذا كانت العبوة الثانية تحمل الرائحة نفسها أو عطراً مختلفاً أو معطّراً مخصّصاً للبيت.",
        ),
      },
      {
        type: "gift-set",
        title: t(
          "A filled box the household can share",
          "بوكس هدايا يمكن لأهل البيت تقاسمه",
        ),
        body: t(
          "Count the usable pieces and find out which ones can be given separately. A single oil bottle with its applicator is one present. Two independently packaged scents can go to two people. If you would like each person to open something individually, confirm which items have their own boxes.",
          "احسب القطع التي تُستعمل فعلاً واسأل أيّها يصلح أن يُهدى بمفرده. قارورة الدهن وأداة وضعه هدية واحدة. أمّا عطران مغلّفان على حدة فيمكن تقديم كلّ منهما لشخص. وإذا أردت أن يفتح كل واحد هديته بنفسه، فتأكّد من العبوات التي تأتي في علب مستقلة.",
        ),
      },
    ],
    scenarios: [
      {
        title: t(
          "A fixed set and a box you can personalise look similar",
          "إذا تشابه طقم جاهز وبوكس تختار محتوياته",
        ),
        body: t(
          "Suppose two boxes show a perfume, incense and a small accessory. In one, the contents are fixed. In the other, you may need to choose a scent and an incense separately. Check the selected options and the final contents together. If you know the host’s favourite incense but only one of the offered perfumes, ask which part of the box they would enjoy choosing.",
          "قد تظهر في صورتَي طقمين قارورة عطر وبخور وقطعة صغيرة. محتويات الأول ثابتة، وفي الثاني قد يلزم اختيار العطر والبخور كلّاً على حدة. راجع الاختيارات والقائمة النهائية معاً. وإذا كنت تعرف بخور المضيف المفضّل ولا تعرف ذوقه إلا في عطر واحد، فاسأله عن الجزء الذي يحبّ أن يختاره بنفسه.",
        ),
      },
      {
        title: t(
          "A farewell box from several colleagues",
          "هدية وداع في بوكس واحد من عدّة زملاء",
        ),
        body: t(
          "Ask one colleague to confirm the main item and another to collect the messages for the card. Compare the cost of the complete filled set with the amount everyone agreed to spend. If the exact box exceeds it, choose a smaller combination that still includes the piece the recipient wanted. Check for any separate charge for the card or wrapping.",
          "ليتأكّد أحد الزملاء من القطعة الأساسية وليجمع آخر عبارات الوداع للبطاقة. قارنوا كلفة الطقم بمحتوياته مع المبلغ المتّفق عليه. إذا تجاوزت الكلفة الميزانية، فاختاروا طقماً أصغر يضمّ القطعة التي أرادها الزميل. واستفسروا عمّا إذا كان للبطاقة أو التغليف ثمن إضافي.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "How can I tell whether I am buying a filled gift box?",
          "كيف أتأكّد من أن بوكس الهدايا يحتوي على هدايا فعلاً؟",
        ),
        a: t(
          "Look for a list naming each item inside the box and its quantity. If the description gives only box dimensions, ribbon colour or card options, ask for a list of included gifts before ordering. Packaging measurements alone will not tell you what the recipient opens.",
          "ابحث عن قائمة تذكر اسم كل قطعة داخل البوكس وكميتها. وإذا وجدت أبعاد العلبة ولون الشريط وخيارات البطاقة فقط، فاطلب قائمة الهدايا المشمولة قبل الطلب. لن تعرف ما سيجده صاحب الهدية في الداخل من قياس العلبة وحده.",
        ),
      },
      {
        q: t(
          "How do I compare two gift sets with a different number of pieces?",
          "كيف أقارن بين طقمين يختلف فيهما عدد القطع؟",
        ),
        a: t(
          "Write down the name and size of the piece the person cares about most. A perfume set with two small bottles may contain less of their favourite scent than one larger bottle. Count accessories separately and compare what each person would actually enjoy using.",
          "اكتب اسم القطعة التي تهمّ الشخص أكثر من غيرها وحجمها. قد يضمّ طقم من قارورتين صغيرتين كميةً أقلّ من عطره المفضّل مقارنة بقارورة واحدة كبيرة. احسب الملحقات على حدة وقارن القطع التي سيستمتع باستعمالها فعلاً.",
        ),
      },
      {
        q: t(
          "What should I confirm about a made-to-order gift set?",
          "ماذا أتحقّق منه عند اختيار بوكس يمكن تخصيصه؟",
        ),
        a: t(
          "Ask which pieces are fixed and which require your choice. Emirates Pride’s BOD box is one example where the shopper chooses a perfume and an oud or dakhoon option and the list names a picker. For your own gift, confirm the exact selected items, quantities and any substitutions before paying.",
          "اسأل عن المحتويات الثابتة وتلك التي يتوقّف اختيارها عليك. في صندوق BOD من فخر الإمارات، مثلاً، يختار المشتري العطر وأحد خيارات العود أو الدخون، وتذكر القائمة ملقطاً. تحقّق لهديتك من القطع المختارة وكمياتها وأيّ بدائل مقترحة قبل الدفع.",
        ),
      },
    ],
    sources: [
      {
        label: t(
          "Emirates Pride UAE selection and contents of a personalised gift box",
          "فخر الإمارات عن اختيارات البوكس المخصّص ومحتوياته",
        ),
        url: {
          en: "https://emiratespride.com/ae/product/bod-box",
          ar: "https://emiratespride.com/ae/ar/product/bod-box",
        },
      },
    ],
    related: [
      "for-family",
      "group-gift",
      "for-colleague",
      "choosing-prayer-beads-as-a-gift",
    ],
  },
];
