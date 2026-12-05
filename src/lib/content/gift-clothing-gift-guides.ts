import type { GiftGuide } from "./gift-guide-types";

const t = (en: string, ar: string) => ({ en, ar });

export const clothingGiftGuides: GiftGuide[] = [
  {
    slug: "choosing-an-abaya-as-a-gift",
    group: "preferences",
    label: t("An abaya as a gift", "عباية هدية"),
    title: t(
      "How to choose an abaya as a gift in the UAE",
      "كيف تختار عباية هدية في الإمارات؟",
    ),
    summary: t(
      "Choose an open or closed abaya she will wear. Compare her favourite cut, sleeve and hem with the maker’s size chart before you order.",
      "كيف تختار بين عباية مفتوحة ومغلقة؟ استعن بعباية تحبّها صاحبة الهدية، وقارن قصّتها وطولها وأكمامها بدليل مقاسات الموديل الذي تفكّر فيه.",
    ),
    intro: t(
      "Ask which abaya she wore most recently and what she liked about it. A sister who mentions the cuffs that stay clear of her keyboard has told you more than a photograph of her favourite colour could. Someone who says she wore hers open over a particular dress has given you an outfit to match. Once you know what the gift will be worn with, borrow a similar abaya with her permission and compare the details that matter to her.",
      "اسألها عن آخر عباية لبستها وما الذي أعجبها فيها. لو قالت أختك إن أكمامها ما تلامس لوحة المفاتيح وهي تكتب، فقد عرفت تفصيلاً أهم من لونها المفضّل. ولو ذكرت أنها تحب تلبسها مفتوحة فوق فستان معيّن، فصار عندك فستان تنسّق معه الهدية. استأذنها في الاستعانة بعباية مشابهة من دولابها وقارن التفاصيل التي تهمّها.",
    ),
    choices: [
      {
        type: "abaya",
        title: t(
          "An open front for an outfit she already owns",
          "عباية مفتوحة تنسّقها مع ملابسها",
        ),
        body: t(
          "If she wants her dress or trousers to show, start with the front edges and the sleeves. Does the abaya fall open, tie at the waist, or fasten with press studs? Ask to see it worn the way she plans to wear it. If her dress has gathered sleeves, compare the width at the upper arm as well as the cuff. A wide cuff alone tells you little about the room further up.",
          "إذا تحب أن يظهر الفستان أو البنطلون تحت العباية، انتبه أولاً إلى فتحتها وأكمامها. هل تبقى مفتوحة، أو تُربط بحزام، أو تُغلق بكبسات؟ اطلب صورة لها بالطريقة التي تنوي لبسها بها. وإذا كانت أكمام فستانها مزمومة، فقارن وسع أعلى الكم أيضاً. قد تكون فتحة الكم واسعة وهو أضيق عند العضد.",
        ),
      },
      {
        type: "abaya",
        title: t(
          "A closed front with the shape she likes",
          "عباية مغلقة بالقصّة التي ترتاح فيها",
        ),
        body: t(
          "For someone who likes the front to stay closed, use a closed abaya as your reference. Ask where the opening is and how she puts it on. Compare the width across the chest and hips with her own garment, then look at how the skirt falls below the hip. If she usually reaches for a straighter cut, ask for a front and side view before choosing one that flares towards the hem.",
          "لمن تحب أن تبقى العباية مغلقة من الأمام، اختر عباية مغلقة من دولابها للمقارنة. اسأل عن موضع الفتحة وكيفية اللبس. قارن العرض عند الصدر والورك بعبايتها، ثم انظر إلى اتساعها من الورك إلى أسفل. إذا كانت تحب القصّة المستقيمة، فاطلب صورة من الأمام والجانب قبل أن تختار لها قصّة تتّسع عند الذيل.",
        ),
      },
    ],
    scenarios: [
      {
        title: t(
          "She wants a second abaya for workdays",
          "تريد عباية ثانية للدوام",
        ),
        body: t(
          "Her usual work abaya has narrow cuffs and a pocket that fits her access card. Keep those two details on the shortlist. Ask the shop to measure the cuff opening and show the pocket on the actual style. Then choose a colour or a line of stitching she would enjoy. You can still surprise her without changing the features she relies on every morning.",
          "لعباية الدوام التي تحبها أكمام ضيّقة عند المعصم وجيب تضع فيه بطاقة الدخول. ليكن هذان أول ما تبحث عنه. اطلب من المحل قياس فتحة الكمّ وصورة توضح الجيب في الموديل نفسه. بعدها تبقى لك حرية اختيار لون تحبّه أو درزة جميلة تفاجئها بها، وتحتفظ هي بالتفاصيل التي تحتاجها كل صباح.",
        ),
      },
      {
        title: t(
          "She has chosen a dress for a family visit",
          "اختارت فستانها لزيارة عائلية",
        ),
        body: t(
          "Say the dress has a patterned neckline and full sleeves. An open abaya with a plain front can leave the pattern visible. Ask her to try her current abaya over that dress to see where the sleeve catches, if anywhere. Use that sleeve measurement when comparing the gift. If a matching shayla would finish her outfit, ask the seller to list exactly which pieces come with it.",
          "لنفترض أن فستانها ذو ياقة منقوشة وأكمام واسعة. قد تعجبها معه عباية مفتوحة وسادة من الأمام حتى يظهر النقش. اقترح أن تجرّب إحدى عباياتها فوق الفستان وتلاحظ إن كان الكمّ يضيق في موضع معيّن. استفد من قياسه حين تختار الهدية. وإذا أرادت شيلة من اللون نفسه، فتأكّد أيّ قطع يشملها الطقم.",
        ),
      },
      {
        title: t(
          "You know her usual number but are changing makers",
          "تعرف مقاس عبايتها المعتاد وتشتري من محلّ آخر",
        ),
        body: t(
          "Send the new maker the measurements of her favourite abaya, with the units and the points you measured between. Diva Atelier describes its numbered sizes by shoulder-to-hem length. HIMMA asks for length separately from size. If the new cut offers the right length but differs at the shoulder, have the maker check both figures before you choose.",
          "أرسل للمحل الجديد قياسات عبايتها المفضّلة مع الوحدة والموضع الذي بدأ منه كل قياس وانتهى عنده. لدى «ديفا أتيليه» يشير رقم المقاس إلى طول العباية من الكتف إلى الذيل، بينما تطلب «هِمّة» طول العباية بشكل منفصل عن المقاس. إذا وافق طول الموديل الجديد عبايتها واختلف عرض الكتف، فاطلب من المحل مراجعة القياسين معاً.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "How can I check abaya length without asking for her height?",
          "كيف أعرف طول العباية المناسب من غير أن أسأل عن طولها؟",
        ),
        a: t(
          "Ask if she can lay out an abaya whose hem falls where she likes it with her usual shoes. Use the starting point on the new maker’s diagram, run the tape to the bottom edge and write down the unit. Note whether the reference has been shortened. A favourite hem length is especially helpful when she wears the same abaya with flats most days.",
          "اطلب منها أن تفرد عباية يعجبها طولها مع الحذاء الذي تلبسه عادةً. ابدأ من النقطة المحدّدة في رسم المحل الجديد، ومدّ شريط القياس إلى الحافة السفلية وسجّل الوحدة. اسألها إن كانت قد قصّرت العباية بعد شرائها. يعطيك طولها الحالي مرجعاً يناسبها خصوصاً إذا كانت تلبسها غالباً مع حذاء مسطّح.",
        ),
      },
      {
        q: t(
          "Is a chest measurement the full circumference?",
          "هل قياس الصدر في الجدول هو المحيط الكامل؟",
        ),
        a: t(
          "Read the heading or ask the maker. HIMMA, for example, measures its abayas laid flat from one underarm to the other. A circumference goes all the way around. Tell the shop whether the number you took is a flat garment width, a garment circumference or a body measurement. Ask for the corresponding figure on the style you are considering.",
          "راجع وصف القياس أو اسأل المحل. تقيس «هِمّة» مثلاً عرض العباية وهي مفرودة من تحت إبط إلى الآخر، أما المحيط فيدور حول القطعة كاملة. وضّح للبائع إن كان الرقم الذي معك لعرض العباية المفرودة، أو لمحيطها، أو لقياس الجسم، واطلب منه القياس المقابل في الموديل الذي أعجبك.",
        ),
      },
      {
        q: t(
          "Can an open-front abaya also be worn fastened?",
          "هل يمكن إغلاق العباية المفتوحة من الأمام؟",
        ),
        a: t(
          "That depends on the design. Ask where the first and last fasteners sit and how far the fronts overlap when closed. A single tie near the waist gives a different result from a line of press studs. If she wants to wear it both ways, ask for a front view in each position and check the one she expects to wear most.",
          "الأمر يتوقف على تصميمها. اسأل عن موضع أول كبسة وآخر كبسة، وعن مقدار تداخل الطرفين عند الإغلاق. فالربطة الواحدة قرب الخصر تعطي شكلاً مختلفاً عن صفّ من الكبسات. إذا أرادت لبسها بالطريقتين، فاطلب صورة لكل طريقة وانظر خصوصاً إلى الشكل الذي ستختاره في أغلب الأيام.",
        ),
      },
      {
        q: t(
          "What can I give her if she likes to choose her own fit?",
          "كيف أهديها عباية وهي تفضّل اختيار المقاس بنفسها؟",
        ),
        a: t(
          "Put two designs you think she would like in a card and invite her to choose one with you. If a fitting or a custom hem is part of the gift, agree the appointment and ask the maker when the cut becomes final. Leave shortening and embroidery until she has approved the length and placement.",
          "ضع في البطاقة صورتين لموديلين يذكّرانك بذوقها وادعُها لاختيار واحد معك. إذا شملت الهدية موعد قياس أو تفصيلاً لطول معيّن، فاتفقا على الموعد واسأل الخيّاط متى يبدأ القصّ. اترك التقصير والتطريز إلى أن تختار هي الطول وموضع الزخرفة.",
        ),
      },
    ],
    related: [
      "choosing-a-jalabiya-as-a-gift",
      "without-knowing-their-size",
      "for-sister",
      "for-wife",
    ],
    sources: [
      {
        label: t(
          "Diva Atelier, garment measurements and abaya length",
          "ديفا أتيليه، قياسات العباية وطريقة تحديد طولها",
        ),
        url: {
          en: "https://www.divaatelier.ae/products/ayah-overall",
          ar: "https://www.divaatelier.ae/ar/products/ayah-overall",
        },
      },
      {
        label: t(
          "HIMMA, how to measure a favourite abaya",
          "هِمّة، طريقة أخذ القياسات من عباية مناسبة (بالإنجليزية)",
        ),
        url: { en: "https://www.himmawear.ae/blog/abaya-size-guide-uae" },
      },
      {
        label: t(
          "Hanayen, an example of a closed-front abaya",
          "حناين، مثال على عباية مغلقة من الأمام",
        ),
        url: {
          en: "https://hanayen.com/products/plain-closed-front-cut-abaya",
          ar: "https://hanayen.com/ar/products/plain-closed-front-cut-abaya",
        },
      },
    ],
  },
  {
    slug: "choosing-a-jalabiya-as-a-gift",
    group: "preferences",
    label: t("A jalabiya as a gift", "جلابية هدية"),
    title: t(
      "How to choose a jalabiya as a gift in the UAE",
      "كيف تختار جلابية هدية في الإمارات؟",
    ),
    summary: t(
      "Find a jalabiya for everyday wear or a family gathering. Compare its cut, sleeve opening, embroidery and finished length with a dress she enjoys wearing.",
      "اختر جلابية للبس اليومي أو للعزائم العائلية. قارن القصّة وفتحة الكمّ وموضع التطريز والطول بجلابية تحبّ صاحبة الهدية أن تلبسها.",
    ),
    intro: t(
      "If she says she would love a jalabiya, ask when she pictures wearing it. A loose printed dress for a quiet Friday and an embroidered one she has been saving for the next family invitation can both be excellent gifts. Find out which one is missing from her wardrobe. Then look at the neckline, sleeve and side view together, so you can picture how the dress will feel when she sits or reaches for something.",
      "إذا قالت لك إنها تتمنّى جلابية، اسألها متى تتخيّل نفسها تلبسها. قد تريد جلابية واسعة بنقشة خفيفة ليوم جمعة هادئ، أو قطعة مطرّزة تتطلّع إلى لبسها في العزيمة المقبلة. اعرف أيهما ينقصها، ثم انظر إلى فتحة الرقبة والكمّ وصورة الجلابية من الجانب حتى تتصوّر كيف ستلبسها عندما تجلس أو تمدّ يدها.",
    ),
    choices: [
      {
        type: "jalabiya",
        title: t(
          "A loose everyday cut with a print she likes",
          "جلابية يومية واسعة بنقشة تحبّها",
        ),
        body: t(
          "Start with the dress she reaches for when friends drop in. If she likes the width below the waist, look for a similar flare and compare where it begins. Check the neckline opening and the sleeve where she turns back the cuff. For a dress she wants to wear often, ask for its care label and choose a routine she is happy to keep up.",
          "ابدأ من الجلابية التي تختارها إذا مرّت عليها صديقة. إذا تحب وسعها من تحت الخصر، فابحث عن قصّة مشابهة ولاحظ من أين يبدأ الاتّساع. تأكّد من فتحة الرقبة ومن شكل الكمّ إذا ثنت طرفه. ولأنها تريد الإكثار من لبسها، اطلب صورة لبطاقة العناية حتى تختار قطعة تناسب طريقتها في الغسيل.",
        ),
      },
      {
        type: "jalabiya",
        title: t(
          "An embroidered jalabiya for a family gathering",
          "جلابية مطرّزة لعزيمة عائلية",
        ),
        body: t(
          "Choose where she would enjoy seeing the detail. Embroidery around the neckline can be enough if she prefers plain cuffs. If she likes decorated sleeves, ask for a close-up of the inside as well as the outside and check where the cuff falls on her wrist. On a design with a slit, ask how far it runs up the side and whether the lining ends at the same point.",
          "فكّر أين تحب أن يظهر التطريز. قد يكفيها نقش عند فتحة الرقبة إذا كانت تفضّل الأكمام السادة. وإذا كانت تحب الأكمام المشغولة، فاطلب صورة مقرّبة للكم من الداخل والخارج وتحقّق من موضع نهايته على معصمها. وللقطعة ذات الفتحة الجانبية، اسأل عن ارتفاعها وأين تنتهي البطانة بالنسبة إليها.",
        ),
      },
    ],
    scenarios: [
      {
        title: t(
          "She is hosting lunch and wants to wear the gift that day",
          "ستستقبل أهلها على الغداء وتودّ لبس الهدية يومها",
        ),
        body: t(
          "She loves a bright neckline but keeps pushing wide cuffs back when she reaches across the table. Shortlist a dress with the detail at the neck and a cuff close to the one she already likes. Ask her to check the ease at the hip while seated in her reference dress. This gives you a choice she can enjoy from greeting the first guest to sitting down for lunch.",
          "تحب التطريز الملوّن عند الرقبة، لكنها كلما مدّت يدها على المائدة أعادت الكم الواسع إلى الخلف. ابحث عن جلابية يتركّز الشغل فيها عند الرقبة وبفتحة كمّ قريبة من جلابيتها المفضّلة. واسألها عن الوسع الذي ترتاح فيه عند الورك إذا جلست. بذلك تختار قطعة تناسبها من استقبال أول الضيوف إلى الجلوس معهم على الغداء.",
        ),
      },
      {
        title: t(
          "She often shortens her dresses and likes a border at the hem",
          "اعتادت تقصير جلابياتها وأعجبها تطريز على الذيل",
        ),
        body: t(
          "A photograph shows exactly the border she likes, right at the bottom edge. Ask for the finished length and a photo showing how high the embroidery reaches. Have a tailor confirm where the altered hem would fall before commissioning the work. If shortening would cut through the motif, look for a similar colour with the pattern around the neckline instead.",
          "وجدت في الصورة التطريز الذي تحبّه على الحافة السفلية تماماً. اطلب الطول النهائي وصورة توضّح إلى أي ارتفاع يصل النقش. قبل الاتفاق على التعديل، دع الخيّاط يبيّن أين ستصبح الحافة بعد التقصير. إذا كان القصّ سيأخذ جزءاً من الرسمة، فقد تجد لوناً مشابهاً ويكون التطريز فيه حول الرقبة.",
        ),
      },
      {
        title: t(
          "Two sisters want coordinated jalabiyas for Eid",
          "أختان تحبّان تنسيق جلابيتيهما للعيد",
        ),
        body: t(
          "Ask each sister which cut and length she would wear again after Eid. They might both like the same shade of blue while one wants an A-line dress and the other prefers a straighter shape. Record their measurements separately and mark each parcel with a name. The colour can tie the gifts together while each sister gets the sleeve and fit she chose.",
          "اسأل كل أخت عن القصّة والطول اللذين ستعود إلى لبسهما بعد العيد. قد تعجبهما درجة الأزرق نفسها وتحب إحداهما قصّة تتّسع بالتدريج، بينما تفضّل الأخرى قصّة مستقيمة. سجّل قياسات كل واحدة على حدة واكتب اسمها على الهدية. يكفي اللون ليجمع الإطلالتين وتبقى لكل أخت القصّة والأكمام التي اختارتها.",
        ),
      },
    ],
    questions: [
      {
        q: t(
          "Can I order a relaxed jalabiya using just her usual dress size?",
          "هل يكفي مقاس فستانها المعتاد لاختيار جلابية واسعة؟",
        ),
        a: t(
          "Use it to start a shortlist. MJ Creations describes an A-line jalabiya using paired letter sizes and gives both the flat chest width and the full chest circumference. Louzan lists sleeve opening, hip and length separately. Compare a jalabiya she already wears with the actual style chart in matching units, including at the shoulders where a flared skirt gives no extra room.",
          "يفيد المقاس المعتاد في تحديد الخيارات الأولية. يعرض متجر «إم جي كرييشنز» لقصّته الواسعة مقاسات تجمع حرفين، ويبيّن عرض الصدر والقطعة مفرودة ومحيطه الكامل. ويذكر «لوزان» فتحة الكمّ والورك والطول كلّاً على حدة. قارن جلابية تلبسها فعلاً بجدول الموديل وبوحدة القياس نفسها، خصوصاً عند الكتفين لأن اتّساع الذيل لا يزيد عرضهما.",
        ),
      },
      {
        q: t(
          "How do I check whether she will want a slip underneath?",
          "كيف أعرف إن كانت ستحتاج إلى لبس بطانة منفصلة تحتها؟",
        ),
        a: t(
          "Ask which parts of this colour and style are lined, how far the lining extends and whether it is attached. A close-up of the sleeve and skirt against the light can help her decide. If she prefers one piece she can put on as it is, have the seller confirm the layers included with the dress before you order.",
          "اسأل عن الأجزاء المبطّنة في اللون والموديل اللذين اخترتهما، وإلى أين تصل البطانة وهل هي مخيطة بالقطعة. قد تساعدها صورة مقرّبة للكمّ والتنورة أمام الضوء على الاختيار. وإذا كانت تحب أن تلبس الجلابية كما هي، فاطلب من البائع أن يؤكّد ما يأتي معها قبل الطلب.",
        ),
      },
      {
        q: t(
          "What should I ask about beading or embroidery before ordering?",
          "ماذا أسأل عن الخرز أو التطريز قبل شراء الجلابية؟",
        ),
        a: t(
          "Ask for the position of the work on the neckline, sleeves or hem, and a clear view of the stitching on the reverse. Check the care label for this garment. If she expects to shorten a sleeve or hem, show the tailor the motif and the intended new length first. That gives her a chance to keep the detail she chose the dress for.",
          "اطلب تحديد موضع الشغل على الرقبة أو الأكمام أو الذيل وصورة واضحة للخياطة من الداخل. وراجع بطاقة العناية الخاصة بالقطعة. إذا كانت تريد تقصير الكمّ أو الذيل، فأرِ الخيّاط النقش والطول المطلوب أولاً حتى يتبيّن إن كان يمكن الاحتفاظ بالتفصيل الذي أعجبها في الجلابية.",
        ),
      },
      {
        q: t(
          "Is a jalabiya a good hostess gift for someone I am visiting?",
          "هل تناسب الجلابية هديةً لصاحبة البيت عند الزيارة؟",
        ),
        a: t(
          "It works when you know she wants one for herself and have enough detail about her taste and fit. Address the parcel to her and let her open it when she chooses. If all you know is that the family invited you over, ask someone close to her whether she would enjoy selecting a dress together, or choose a gift the household can share.",
          "تكون هدية جميلة إذا كنت تعرف أنها تتمنّى جلابية لنفسها وتعرف ذوقها وما يناسبها من قصّات. اكتب اسمها على الهدية واترك لها اختيار وقت فتحها. أمّا إذا كان ما تعرفه عنها يقتصر على الدعوة، فاسأل شخصاً قريباً منها إن كانت تحب أن تختارا الجلابية معاً، أو خذ هدية يستمتع بها أهل البيت جميعاً.",
        ),
      },
    ],
    related: [
      "choosing-an-abaya-as-a-gift",
      "for-hosts",
      "eid",
      "for-siblings",
    ],
    sources: [
      {
        label: t(
          "MJ Creations, A-line jalabiya cut and size chart",
          "إم جي كرييشنز، قصّة الجلابية الواسعة ودليل مقاساتها (بالإنجليزية)",
        ),
        url: { en: "https://mjcreations.ae/pages/jalabiya-size-chart" },
      },
      {
        label: t(
          "Louzan, jalabiya measurements and sleeve opening",
          "لوزان، قياسات الجلابية وفتحة الكمّ",
        ),
        url: {
          en: "https://louzanfashion.com/ae/en/c/women/customized-jalabiya",
          ar: "https://louzanfashion.com/ae/ar/c/women/customized-jalabiya",
        },
      },
      {
        label: t(
          "Louzan, an example of embroidery placement and side slits",
          "لوزان، مثال على موضع التطريز والفتحات الجانبية في الجلابية",
        ),
        url: {
          en: "https://louzanfashion.com/ae/en/p/party-wear-jalabia-with-crystals-and-embroidery-0002c03rg",
          ar: "https://louzanfashion.com/ae/ar/p/party-wear-jalabia-with-crystals-and-embroidery-0002c03rg",
        },
      },
    ],
  },
];
