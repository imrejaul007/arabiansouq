import type { GiftGuide } from "./gift-guide-types";

export const preferenceGiftGuides: GiftGuide[] = [
  {
    slug: "under-250-aed",
    group: "preferences",
    belowAed: 250,
    label: { en: "Under AED 250", ar: "أقل من ٢٥٠ درهماً" },
    title: {
      en: "Gift ideas under AED 250",
      ar: "أفكار هدايا بأقل من ٢٥٠ درهماً",
    },
    intro: {
      en: "If AED 250 is your limit, choose one thing the recipient will use. A small bottle of a familiar attar or a modest quantity of oud can make more sense than a large set with pieces they will put away.",
      ar: "إذا كانت ميزانيتك ٢٥٠ درهماً، فاختر قطعة واحدة يستفيد منها صاحب الهدية. قد يسعده عطر زيتي صغير من الروائح التي يحبها أو كمية قليلة من خشب العود أكثر من طقم يترك معظم قطعه في العلبة.",
    },
    summary: {
      en: "Plan a gift under AED 250 by comparing the exact attar bottle or oud weight, including delivery in your budget and checking what a set contains.",
      ar: "اختر هدية بأقل من ٢٥٠ درهماً بمقارنة سعر عبوة العطر الزيتي أو وزن العود المحدّد، واحسب التوصيل وراجع محتويات الطقم قبل أن تقرّر.",
    },
    scenarios: [
      {
        title: {
          en: "Your budget covers the whole handover",
          ar: "الميزانية تشمل كل تكاليف الهدية",
        },
        body: {
          en: "Imagine you have a strict AED 250 total and set aside AED 30 for delivery as a planning example. An item priced below AED 220 would leave the total below your limit if the fee did come to AED 30. Replace both figures with the selected variant's actual price and the confirmed delivery charge before paying.",
          ar: "لنفترض أن ميزانيتك الكاملة أقل من ٢٥٠ درهماً وأنك خصّصت افتراضياً ٣٠ درهماً للتوصيل. إذا اخترت قطعة بأقل من ٢٢٠ درهماً وبقي التوصيل ٣٠، يظل الإجمالي تحت السقف. استبدل هذين الرقمين بسعر الخيار الفعلي ورسوم العنوان المؤكدة قبل الدفع.",
        },
      },
      {
        title: {
          en: "You are comparing a bottle with a box",
          ar: "تقارن بين زجاجة عطر وصندوق هدايا",
        },
        body: {
          en: "Write down the exact bottle size, the description of each item in the box and the total price of each option. If your sister would use only the attar, compare what the same budget buys in that particular scent. Check the smallest listed variant separately, since a starting price can belong to a different size.",
          ar: "دوّن حجم الزجاجة ومكوّنات الصندوق وسعر كل اختيار كاملاً. إذا كانت أختك لا ترغب إلا في العطر الزيتي، فانظر ماذا يشتري المبلغ نفسه من الرائحة التي تحبّها. وراجع سعر الحجم الذي حدّدته، لأن سعر البداية قد يخصّ عبوة أخرى.",
        },
      },
    ],
    choices: [
      {
        type: "attar",
        title: {
          en: "A smaller bottle of a familiar scent",
          ar: "عبوة صغيرة من عطر مألوف",
        },
        body: {
          en: "Look at the price beside the actual bottle size. If the person already wears rose or musk, that detail is a better starting point than the size of the box.",
          ar: "قارن السعر المكتوب بجانب حجم العبوة التي ستختارها. إذا كان صاحب الهدية يستخدم الورد أو المسك، فهذه إشارة تفيدك في الاختيار أكثر من حجم العلبة.",
        },
      },
      {
        type: "oud",
        title: {
          en: "A small weight of oud for someone with a burner",
          ar: "كمية صغيرة من العود لمن لديه مبخرة",
        },
        body: {
          en: "For a friend who already burns wood chips, compare the net weight and the total price of each pack. The lowest price per gram can still put the whole purchase above budget.",
          ar: "إذا كان صديقك يبخّر بالعود، فقارن وزن الخشب الصافي وسعر العبوة كاملة. حتى لو كان سعر الغرام أقل في العبوة الكبيرة، فقد يتجاوز ثمنها ميزانيتك.",
        },
      },
    ],
    questions: [
      {
        q: {
          en: "Does under AED 250 include delivery?",
          ar: "هل تشمل ميزانية ٢٥٠ درهماً التوصيل؟",
        },
        a: {
          en: "The selection uses the item price. If your entire gift must come in under AED 250, leave room for any delivery charge and check the total for the recipient’s address before paying.",
          ar: "يعتمد الاختيار هنا على سعر القطعة. إذا كان سقفك يشمل الهدية والتوصيل معاً، فاترك جزءاً من المبلغ للرسوم وراجع الإجمالي لعنوان المستلم قبل الدفع.",
        },
      },
      {
        q: {
          en: "How do I divide the budget between two people?",
          ar: "كيف أقسّم الميزانية بين شخصين؟",
        },
        a: {
          en: "Set aside delivery first, then divide the balance. For a couple who use the same burner, one shared oud pack may be a better gift than two very small personal fragrances.",
          ar: "احسب تكلفة التوصيل أولاً ثم قسّم المبلغ المتبقي. ولزوجين يستعملان المبخرة نفسها، قد تكون عبوة عود واحدة للبيت أنسب من عطرين صغيرين.",
        },
      },
      {
        q: {
          en: "Does an item priced exactly AED 250 count as under AED 250?",
          ar: "هل يُعدّ المنتج بسعر ٢٥٠ درهماً بالضبط ضمن الهدايا بأقل من ٢٥٠؟",
        },
        a: {
          en: "No. ‘Under AED 250’ means the item price is strictly less than AED 250. For a total spending cap, include any applicable delivery or extras in your own calculation.",
          ar: "المقصود أن يكون سعر القطعة أقل فعلاً من ٢٥٠ درهماً. وإذا كان هذا سقف إنفاقك الكامل، فأدخل التوصيل وأي إضافات في حسابك أيضاً.",
        },
      },
    ],
    related: ["for-siblings", "for-colleague"],
  },
  {
    slug: "without-knowing-their-size",
    group: "preferences",
    sizeUnknown: true,
    label: { en: "When you don’t know their size", ar: "إذا لم تعرف المقاس" },
    title: {
      en: "Gifts you can choose without knowing their size",
      ar: "هدايا تختارها من دون معرفة المقاس",
    },
    intro: {
      en: "Start with something the recipient enjoys that needs no fitting. A wearable oil works if you know a scent they like. Oud wood suits someone who already uses a burner at home.",
      ar: "ابدأ بشيء يحبّه صاحب الهدية ولا يحتاج إلى تجربة مقاسه. اختر عطراً زيتياً إذا عرفت ذوقه في العطور، أو خشب عود إذا كان يستعمل المبخرة في بيته.",
    },
    summary: {
      en: "Choose a gift without guessing clothing or ring size. Compare wearable fragrance and home scent, or find the right measurements for a future fitting.",
      ar: "أفكار لهدايا لا تستدعي تخمين المقاس، من العطر الشخصي إلى بخور البيت، مع طريقة التحقّق من القياسات إذا اخترت ملابس أو حلياً لاحقاً.",
    },
    scenarios: [
      {
        title: {
          en: "You are buying for someone you meet only on family visits",
          ar: "تختار هدية لمن تراه في المناسبات فقط",
        },
        body: {
          en: "You may remember a cousin wearing oud at every Eid visit but have no idea what clothing size they wear. Ask whether the scent comes from oil or from wood used at home. That one distinction can narrow your choice without asking for measurements. If nobody knows the answer, keep the fragrance decision open until you can ask.",
          ar: "قد تتذكّر قريباً تفوح منه رائحة العود في كل زيارة عيد ولا تعرف مقاس ملابسه. اسأل هل الرائحة من دهن يتعطّر به أم من خشب يبخّر به البيت. يساعدك هذا التفصيل في الاختيار من دون قياسات. وإذا لم يعرف أحد، فأجّل قرار العطر حتى تتحدّث معه.",
        },
      },
      {
        title: {
          en: "The clothing is exactly their style, but the fit is uncertain",
          ar: "وجدت القطعة التي تعجبهم وتبقى مشكلة المقاس",
        },
        body: {
          en: "If the recipient has shared a garment they love, ask a trusted relative to take actual measurements from a similar piece laid flat with permission. Compare like with like, especially full length and garment width. If those details are unavailable, give a note inviting them to choose it together and keep the planned style as the surprise.",
          ar: "إذا شارك صاحب الهدية صورة قطعة أحبّها، فاطلب من قريب يثق به أن يقيس بإذنه قطعة مشابهة وهي مفرودة. قارن الطول الكامل والعرض بالطريقة نفسها التي يبيّنها وصف المنتج. وإذا تعذّر ذلك، فاجعل المفاجأة بطاقة تدعوه فيها لاختيار القطعة معك ثم تأكيد المقاس معاً.",
        },
      },
    ],
    choices: [
      {
        type: "dehn-al-oud",
        title: {
          en: "Oud oil for someone who wears fragrance",
          ar: "دهن عود لمن يحب التعطّر",
        },
        body: {
          en: "If they dab oil on before going out, ask which bottle they reach for most. Compare the scent description and volume with that reference before choosing your gift.",
          ar: "إذا كان يتعطّر بالدهن قبل الخروج، اسأل عن العبوة التي يفضّلها. قارن وصف الرائحة وحجم العبوة بما يستخدمه فعلاً.",
        },
      },
      {
        type: "bakhoor",
        title: {
          en: "Bakhoor for an established home ritual",
          ar: "بخور لمن اعتاد تبخير بيته",
        },
        body: {
          en: "If they already enjoy bakhoor, find out which blend they buy and whether they own a suitable burner. This choice makes sense even if you have never seen a garment label.",
          ar: "إذا كانوا يحبّون البخور، اسأل عن الخلطة التي يشترونها وعن المبخرة التي يستخدمونها. ويمكنك اختيار هذه الهدية من دون سؤالهم عن قياسات ملابسهم.",
        },
      },
    ],
    questions: [
      {
        q: {
          en: "Can I buy an abaya as a surprise if I only know her height?",
          ar: "هل أستطيع إهداء عباية إذا كنت أعرف طولها فقط؟",
        },
        a: {
          en: "Ask for the length and width of an abaya she already likes and compare them with the garment’s measurements. If that would spoil the surprise, invite her to choose the abaya with you.",
          ar: "اطلب طول عباية ترتاح فيها وعرضها، ثم قارنهما بقياسات القطعة المعروضة. وإن أردت أن تبقى الهدية مفاجأة، فاجعل اختيار العباية معاً جزءاً من المناسبة.",
        },
      },
      {
        q: {
          en: "Do I need measurements for jewellery?",
          ar: "هل أحتاج إلى قياسات عند اختيار المجوهرات؟",
        },
        a: {
          en: "Rings and rigid bangles depend on fit. Even a necklace sits differently depending on chain length. A photo of a piece they wear often can guide style, but ask for measurements if the fit matters.",
          ar: "تحتاج الخواتم والأساور الصلبة إلى مقاس دقيق، وحتى موضع العقد يتغيّر بطول السلسلة. صورة قطعة يلبسونها كثيراً تعرّفك بذوقهم، واسأل عن القياس إذا كان ضرورياً لراحة اللبس.",
        },
      },
      {
        q: {
          en: "Is every gift set suitable when I don’t know the recipient’s size?",
          ar: "هل يصلح أي طقم هدايا إذا لم أعرف المقاس؟",
        },
        a: {
          en: "Read the contents one by one. A set can include an abaya, ring or closed bangle alongside fragrance, and one item needing a fit is enough to make the whole set uncertain.",
          ar: "راجع محتويات الطقم قطعة قطعة. فقد يضم عباية أو خاتماً أو سواراً مغلقاً إلى جانب العطر، ووجود قطعة واحدة تحتاج إلى مقاس يجعل اختيار الطقم كله غير محسوم.",
        },
      },
    ],
    related: ["for-sister", "for-friend", "for-jewellery-lovers"],
  },
  {
    slug: "for-someone-who-doesnt-wear-perfume",
    group: "preferences",
    label: { en: "For someone who skips perfume", ar: "لمن لا يستخدم العطر" },
    title: {
      en: "Gifts for someone who doesn’t wear perfume",
      ar: "أفكار هدايا لمن لا يستخدم العطر",
    },
    intro: {
      en: "Start with the clothes or accessories they reach for most. A piece of jewellery in a familiar style or a garment with a confirmed fit gives you a personal choice without introducing a scent.",
      ar: "انتبه إلى الملابس والإكسسوارات التي يختارها صاحب الهدية عادةً. قطعة حلي بأسلوب مألوف أو قطعة ملابس عرفت مقاسها تتيح لك اختيار هدية شخصية بعيداً عن العطور.",
    },
    summary: {
      en: "Find a gift for someone who skips perfume by choosing jewellery or clothing they wear, confirming the fit and checking any scented extras in a set.",
      ar: "هدايا لمن لا يستخدم العطر، من حليّ وملابس تناسب ما يرتديه فعلاً، مع أسئلة عن المقاس ومكوّنات الأطقم وأي إضافات معطّرة.",
    },
    scenarios: [
      {
        title: {
          en: "They have asked for no fragrance at all",
          ar: "طلبوا هدية خالية من الروائح تماماً",
        },
        body: {
          en: "Treat the request as covering the whole gift, including packing and extras. Look for a piece of jewellery they would wear on its own or a garment with a confirmed fit. If a set lists perfume, bakhoor or scented wrapping, ask whether a separate unscented item can be chosen. Get a clear answer before ordering.",
          ar: "ضع في الحسبان الهدية وغلافها وتفاصيلها الصغيرة. اختر حليّاً تعرف أن صاحب الهدية سيرتديها وحدها أو ملابس تأكّدت من مقاسها. وإذا ذُكر في مكوّنات الطقم عطر أو بخور أو تغليف معطّر، اسأل هل يمكن اختيار قطعة منفصلة خالية من الروائح، وانتظر جواباً واضحاً قبل الشراء.",
        },
      },
      {
        title: {
          en: "They enjoy fashion but keep a very small wardrobe",
          ar: "يحبون الأزياء ويكتفون بقطع قليلة",
        },
        body: {
          en: "Ask which piece earns its place in their wardrobe every week. Someone who wears a simple jalabiya to family lunch may value a second cut with the same sleeve length and a different colour. Check fabric and care details too, particularly if they choose everyday pieces for how easy they are to look after.",
          ar: "اسأل عن القطعة التي تعود إليها صاحبة الهدية كل أسبوع. إذا كانت تختار جلابية بسيطة للغداء العائلي، فقد تسعدها قصّة قريبة بطول الكمّ نفسه ولون مختلف. راجع أيضاً القماش وتعليمات العناية، خاصة إذا كانت تفضّل قطعها اليومية لسهولة غسلها والاهتمام بها.",
        },
      },
    ],
    choices: [
      {
        type: "jewellery",
        title: {
          en: "Jewellery in a finish they wear",
          ar: "قطعة حلي بلمسة يحبّها",
        },
        body: {
          en: "Look at whether they wear plain, textured or stone-set pieces. Confirm the piece’s material, fastening and measurements, especially for rings and closed bangles.",
          ar: "لاحظ هل يفضّل القطع السادة أم المنقوشة أم المرصّعة. راجع مادة القطعة وطريقة إغلاقها وقياسها، خصوصاً للخواتم والأساور المغلقة.",
        },
      },
      {
        type: "jalabiya",
        title: {
          en: "A jalabiya for a familiar setting",
          ar: "جلابية تناسب جلساتها المعتادة",
        },
        body: {
          en: "For someone who wears jalabiyas, choose around the setting they dress for. A relaxed family lunch and a formal evening call for different sleeves, embellishment and ease of movement.",
          ar: "لمن ترتدي الجلابيات، فكّر أين ستلبس القطعة. جلابية غداء عائلي تختلف عن قطعة سهرة من حيث الأكمام والتطريز وسهولة الحركة.",
        },
      },
    ],
    questions: [
      {
        q: {
          en: "Would bakhoor work if they dislike perfume?",
          ar: "هل يصلح البخور هدية لمن لا يحب العطر؟",
        },
        a: {
          en: "Ask whether they enjoy scent in the home. Some people like a scented room but rarely wear perfume. If they prefer to avoid fragrance altogether, choose clothing or jewellery and leave out scented extras.",
          ar: "اسأل إن كانوا يحبّون تعطير البيت. بعض الناس يستمتعون برائحة البخور مع أنهم لا يتعطّرون. وإذا كانوا يفضّلون تجنّب الروائح كلها، فاختر ملابس أو حلياً من دون إضافات معطّرة.",
        },
      },
      {
        q: {
          en: "What if I don’t know their style either?",
          ar: "ماذا أهدي إذا كنت لا أعرف ذوقهم أيضاً؟",
        },
        a: {
          en: "Show them two very different styles and ask which they would actually wear. You can keep the final piece a surprise and still learn whether they prefer something subtle or noticeable.",
          ar: "اعرض عليهم صورتين لأسلوبين مختلفين واسأل أيهما يختارون للبس. ستعرف إن كانوا يفضّلون القطع الهادئة أو اللافتة، وتبقى القطعة النهائية مفاجأة.",
        },
      },
      {
        q: {
          en: "Can jewellery be a good gift if they rarely wear accessories?",
          ar: "هل أختار حلياً لمن نادراً ما يرتدي الإكسسوارات؟",
        },
        a: {
          en: "Look for evidence of a piece they already enjoy wearing. If they leave their jewellery at home most days and have never mentioned wanting more, invite them to choose clothing or another personal item instead.",
          ar: "فكّر إن كانت لديهم قطعة يستمتعون فعلاً بارتدائها. إذا كانوا يتركون الحلي في البيت غالباً ولم يذكروا رغبتهم في المزيد منها، فاعرض عليهم اختيار ملابس أو قطعة شخصية أخرى.",
        },
      },
    ],
    related: ["without-knowing-their-size", "birthday"],
  },
  {
    slug: "for-perfume-lovers",
    group: "preferences",
    label: { en: "Perfume lovers", ar: "محبو العطور" },
    title: {
      en: "Gifts for perfume lovers when you’re unsure of their scent",
      ar: "هدايا لمحبي العطور عندما لا تعرف عطرهم المفضّل",
    },
    summary: {
      en: "Choose a discovery set for someone who enjoys trying scents, a small attar for an oil wearer, or the exact perfume they already reach for.",
      ar: "كيف تختار بين مجموعة عينات لمن يحب تجربة الروائح، وعطر زيتي صغير لمن يستعمل الدهن، وعبوة من عطره المعتاد إذا عرفت اسمه وإصداره.",
    },
    intro: {
      en: "If you know someone loves perfume but can’t name a bottle they wear, ask what they last enjoyed trying. Someone who brings home a different sample every week might love a discovery set. Someone scraping the last drops from one bottle has given you a better clue. A photo of its label tells you which version to look for.",
      ar: "إذا كنت تعرف أن صاحب الهدية يحب العطور وتجهل اسم عطره، فاسأله عن آخر رائحة استمتع بتجربتها. من يعود كل أسبوع بعيّنة جديدة قد تفرحه مجموعة صغيرة يستكشفها على مهل. أمّا من يحرص على آخر قطرة في زجاجة بعينها، فصورة الملصق على زجاجته تساعدك في اختيار الإصدار الذي يحبّه.",
    },
    choices: [
      {
        type: "attar",
        title: {
          en: "A discovery set for someone who likes to compare",
          ar: "مجموعة عينات لمن يستمتع بمقارنة الروائح",
        },
        body: {
          en: "Read the names, volume and applicator listed for each sample. A set of three small rose oils makes sense for someone who wants to compare interpretations of rose. If they’re still exploring, look for different scent families in the format they use. Someone who collects spray samples may have little use for three oils with dabbers.",
          ar: "راجع اسم كل عيّنة وحجمها وطريقة وضعها. ثلاث عبوات صغيرة من دهن الورد تسعد من يحب تمييز رائحة وردة من أخرى. أمّا إن كان لا يزال يكتشف ذوقه، فابحث عن روائح متنوّعة بالطريقة التي اعتاد التعطّر بها. من يجمع عيّنات البخاخ قد يترك عبوات الدهن الثلاث على الرفّ.",
        },
      },
      {
        type: "attar",
        title: {
          en: "A familiar attar they can take with them",
          ar: "عبوة صغيرة من الدهن الذي يستخدمه خارج البيت",
        },
        body: {
          en: "If they take their favourite oil out before dinner, a smaller bottle of that same attar can earn a place in their bag. Compare its name and maker with their own bottle, then ask about the cap, applicator and volume. If their favourite comes as a spray, look for that spray in a smaller format.",
          ar: "إذا كان صاحب الهدية يحمل دهنه المفضّل في حقيبته ويتعطّر به قبل العشاء، فقد تنفعه عبوة أصغر منه. طابق الاسم واسم الصانع مع زجاجته، ثم اسأل عن الغطاء وأداة وضع الدهن وحجم العبوة. وإذا كان عطره المعتاد بخّاخاً، فابحث عن عبوة صغيرة من البخّاخ نفسه.",
        },
      },
    ],
    scenarios: [
      {
        title: {
          en: "Your sister remembers the scent, but you forgot its name",
          ar: "أختك تتذكّر الرائحة وأنت نسيت اسم العطر",
        },
        body: {
          en: "She once borrowed your rose perfume for a wedding. Before buying her a bottle, find out what she liked about it. If she says it reminded her of fresh petals and she usually skips sweet scents, that narrows a discovery set. If she says she wanted that very perfume, photograph your bottle and check the full name when you shop.",
          ar: "استعارت أختك عطر الورد منك يوم عرس. اسألها ماذا أعجبها فيه. إذا قالت إن رائحته تذكّرها بالبتلات الطازجة وإنها لا تحب الروائح الحلوة، صار من الأسهل اختيار عينات تجرّبها. وإذا قالت إنها تمنّت ذلك العطر بعينه، فصوّر زجاجتك وطابق الاسم كاملاً عند الشراء.",
        },
      },
      {
        title: {
          en: "They keep a wish list and already own several bottles",
          ar: "لديه زجاجات كثيرة وأسماء يتمنّى تجربتها",
        },
        body: {
          en: "Ask for two names on their list and whether they have tried them on. If one is a sample they finished and the other is a name they have only read about, the first makes a stronger full-bottle gift. For the second, make the gift a chance to try it together and let them choose after wearing it for a while.",
          ar: "اطلب منه اسمين من قائمته واسأله أيّهما جرّبه. إذا أنهى عيّنة من الأول واكتفى بالقراءة عن الثاني، فالأول أنسب إذا أردت شراء زجاجة كاملة. ويمكن أن تجعل هديتك للثاني موعداً تجرّبان فيه العطر معاً، وتترك له الاختيار بعد أن يتعطّر به بعض الوقت.",
        },
      },
    ],
    questions: [
      {
        q: {
          en: "Is a discovery set or a full bottle a better gift?",
          ar: "أأختار مجموعة عينات أم زجاجة كاملة؟",
        },
        a: {
          en: "Choose a discovery set if trying different scents is part of the pleasure. Choose a full bottle when they have worn and finished a sample or asked for a specific version. Check the exact edition on the label, especially if several bottles share a name.",
          ar: "اختر مجموعة عينات إذا كان التنقّل بين الروائح جزءاً من متعته بالعطر. وتناسبه الزجاجة الكاملة إذا أنهى عيّنة منها أو طلب إصداراً محدّداً. دقّق في اسم الإصدار على الملصق، خصوصاً إذا وجدت عدة زجاجات تحمل الاسم نفسه.",
        },
      },
      {
        q: {
          en: "They like Arabian perfume. Should I choose oud?",
          ar: "يحب العطور العربية، فهل أهديه عوداً؟",
        },
        a: {
          en: "Ask which Arabian perfume they enjoy and how they use it. They may mean a rose or musk oil, a spray they wear for evenings, or the scent of wood in a mabkhara at home. Their answer tells you whether to shop for a personal fragrance or a gift for a burner.",
          ar: "اسأله عن عطر عربي يحبّه ومتى يستعمله. لعلّه يقصد دهن الورد أو المسك، أو بخّاخاً يتعطّر به مساءً، أو رائحة عود يتصاعد من مبخرة البيت. من جوابه تعرف هل تبحث عن عطر شخصي أم خشب للتبخير.",
        },
      },
      {
        q: {
          en: "How can I choose a fragrance gift from abroad?",
          ar: "كيف أختار العطر هدية وأنا خارج الإمارات؟",
        },
        a: {
          en: "Ask someone close to the recipient for a clear photo of the bottle front and base. Confirm the volume, edition and delivery details for the actual gift. When all you know is a note they enjoy, include that in your enquiry and ask which samples contain it.",
          ar: "اطلب ممن يعرف صاحب الهدية صورة واضحة لواجهة زجاجته وقاعدتها. راجع حجم العبوة والإصدار وتفاصيل التوصيل للهدية التي ستختارها. وإذا لم تعرف سوى نفحة يحبّها، فاذكرها في استفسارك واسأل أيّ العيّنات تتضمّنها.",
        },
      },
    ],
    related: [
      "choosing-dehn-al-oud-as-a-gift",
      "for-oud-lovers",
      "for-sister",
      "sending-a-gift-from-abroad",
    ],
  },
  {
    slug: "for-jewellery-lovers",
    group: "preferences",
    sizeUnknown: true,
    label: { en: "Jewellery lovers", ar: "محبو المجوهرات" },
    title: {
      en: "Gifts for jewellery lovers when you don’t know their ring size",
      ar: "هدايا لمحبي المجوهرات عندما لا تعرف مقاس الخاتم",
    },
    summary: {
      en: "Choose between earrings and a necklace when ring size is unknown. Compare pieces they wear for length, fastening, metal colour and everyday style.",
      ar: "كيف تختار بين أقراط وقلادة عندما تجهل مقاس الخاتم؟ قارن طول القطعة وقفلها ولون المعدن بما يرتديه صاحب الهدية عادةً.",
    },
    intro: {
      en: "Start with a piece they wear on an ordinary day. If a small pendant appears in every family photo, another necklace in a length they like gives you room to choose a motif with meaning. If they change their earrings every morning, the shape and fastening of their favourite pair are better clues. Either way, you can leave their ring size a mystery.",
      ar: "تأمّل قطعة حلي يرتديها صاحب الهدية في يوم عادي. إذا كانت القلادة الصغيرة نفسها تظهر في كل صورة عائلية، فاختر قلادة بالطول الذي يحبّه وبتعليقة تذكّره بشيء يجمعكما. وإذا كان يبدّل الأقراط باستمرار، فانتبه إلى شكل الزوج المفضّل وطريقة إقفاله. وفي الحالتين تستطيع اختيار هدية من دون سؤال عن مقاس الخاتم.",
    },
    choices: [
      {
        type: "jewellery",
        title: {
          en: "A necklace that works with the chains they own",
          ar: "قلادة تناسب السلاسل التي يلبسها",
        },
        body: {
          en: "Find out whether they want to wear the new necklace on its own or layer it with another. Compare the clasp-to-clasp length with a chain they wear and check the pendant dimensions. For a pendant sold separately, ask whether its loop will slide over the end of their chain.",
          ar: "اسأل هل يحبّ لبس القلادة وحدها أم مع سلسلة أخرى. قارن طول السلسلة من طرف إلى طرف وهي مفتوحة بسلسلة يلبسها، وراجع أبعاد التعليقة. وإذا كانت التعليقة تُباع منفردة، فتأكّد أن فتحتها تتّسع لمرور طرف السلسلة الموجودة لديه.",
        },
      },
      {
        type: "jewellery",
        title: {
          en: "Earrings in a shape and fastening they already wear",
          ar: "أقراط بالشكل والقفل اللذين يرتاح لهما",
        },
        body: {
          en: "Look at how the earrings sit. Studs sit close to the ear, small hoops curve around it and drops hang below. Check whether they wear pierced or clip-on styles. When comparing hoops, use the stated diameter. For drops, look for the length from the fastening to the tip.",
          ar: "لاحظ كيف تبدو الأقراط عند اللبس. هناك أقراط صغيرة ملاصقة للأذن، وحلقات تلتفّ حولها، وأقراط تتدلّى أسفلها. تأكّد هل يلبس صاحب الهدية أقراطاً تحتاج إلى ثقب أم أقراطاً بمشبك. قارن قطر الحلقة في الوصف، أمّا القرط المتدلّي فراجع طوله من القفل إلى الطرف.",
        },
      },
    ],
    scenarios: [
      {
        title: {
          en: "She wears the same chain to work every day",
          ar: "تلبس السلسلة نفسها للعمل كل يوم",
        },
        body: {
          en: "Find out whether the chain has sentimental value or whether she simply likes its length. If she wants to keep wearing it alone, a pair of studs in a finish she often chooses can sit alongside it. If she has mentioned trying layers, measure her chain with permission and choose a second length that puts the two pendants at different heights.",
          ar: "اسألها عن سرّ هذه السلسلة. قد تكون ذكرى عزيزة، وقد يعجبها طولها فحسب. إذا كانت تحب لبسها وحدها، ففكّر في قرطين صغيرين باللون الذي تختاره عادة. أمّا إذا تحدّثت عن تنسيق سلسلتين، فاستأذنها في قياس سلسلتها واختر طولاً ثانياً يجعل كل تعليقة عند مستوى مختلف.",
        },
      },
      {
        title: {
          en: "The gift is for an occasion and you have only a photo",
          ar: "الهدية لمناسبة وليس لديك سوى صورة",
        },
        body: {
          en: "A photo of the outfit can show the neckline and the space around an earring. It cannot tell you ring size or the metal in an older piece. Ask whether the wearer wants one detail to stand out or a piece that blends in. Use the dimensions and material description to decide between two options that fit their answer.",
          ar: "تظهر في صورة الزي فتحة الياقة والمساحة التي يبرز فيها القرط. أما مقاس الخاتم ومعدن قطعة قديمة فيحتاجان إلى سؤال. اسأل صاحب المناسبة إن كان يريد قطعة تلفت النظر أو قطعة تنسجم بهدوء مع ملابسه. عندئذ قارن أبعاد خيارين ووصف معدنيهما لتحسم الاختيار.",
        },
      },
    ],
    questions: [
      {
        q: {
          en: "What jewellery can I give without knowing their ring size?",
          ar: "أي قطعة حلي أُهدي إذا لم أعرف مقاس الخاتم؟",
        },
        a: {
          en: "A necklace at a length they like or earrings in a fastening they use both avoid guessing ring size. If they specifically want a ring, make choosing it together part of the gift. Confirm the finger, size and sizing system before ordering.",
          ar: "اختر قلادة بالطول الذي يرتاح إليه صاحب الهدية أو أقراطاً بالقفل الذي يستعمله. وإذا تمنّى خاتماً تحديداً، فاجعل من اختياركما له معاً جزءاً من الهدية. قبل الطلب تأكّدا من الإصبع والمقاس ونظام القياس المذكور.",
        },
      },
      {
        q: {
          en: "How do I tell whether they would prefer earrings or a necklace?",
          ar: "كيف أعرف هل يفضّل الأقراط أم القلادة؟",
        },
        a: {
          en: "Think of the last two times you saw them. If they wore different earrings with the same chain, earrings give them another way to change the look. If you don’t know whether they wear earrings at all, ask about their favourite necklace and start there.",
          ar: "تذكّر آخر مرّتين التقيتما فيهما. إذا غيّر الأقراط وأبقى السلسلة نفسها، فقد تسعده أقراط جديدة ينوّع بها إطلالته. وإذا كنت تجهل إن كان يلبس أقراطاً أصلاً، فاسأل عن القلادة المفضّلة لديه وابدأ منها.",
        },
      },
      {
        q: {
          en: "Does a gold-coloured piece suit someone who only wears gold?",
          ar: "هل تصلح قطعة ذهبية اللون لمن لا يلبس إلا الذهب؟",
        },
        a: {
          en: "Ask what matters to them about gold. If they like the colour, compare finishes with a piece they wear. If they want a particular gold material or fineness, check the seller’s written material details for that exact piece. A photograph can help you choose the colour, while the description should identify the metal.",
          ar: "اسأل ما الذي يعجبهم في الذهب. إذا كان اللون، فقارن الدرجة بقطعة يلبسونها. وإذا كانوا يريدون ذهباً من عيار محدّد، فراجع وصف البائع المكتوب لمعدن القطعة المقصودة وعيارها. تساعدك الصورة على اختيار اللون، ومن الوصف تعرف المعدن.",
        },
      },
    ],
    related: ["without-knowing-their-size", "for-the-bride", "graduation"],
  },
];
