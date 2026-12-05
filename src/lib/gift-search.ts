import { cities, ceilings } from "./shopping";
import type { GiftGuide } from "./content/gift-guide-types";
import { giftGuides } from "./gift-guides";
import { calendarGiftGuides } from "./content/gift-calendar";

type GiftDestination = "/gifts" | "/ramadan-gifts" | "/corporate-gifting";

// These are things a buyer might call a recipient or situation. Product names
// belong to the catalogue search and do not establish a gift intent by themselves.
const aliases: Record<string, string> = {
  "for-sister": "sister|sis|sissy|اخت|اختي|اختنا",
  "for-brother": "brother|bro|اخ|اخي|اخوي|اخويا|اخونا",
  "for-siblings":
    "sibling|siblings|sisters|brothers|brother and sister|sister and brother|brother and my sister|sister and my brother|twins|اخوه|اخوتي|اخوات|اخواتي|اخوان|اخواني|خواتي|اخويه واختي|اخوي واختي|اختي واخوي|الاخوه والاخوات|توام",
  "for-family":
    "family|families|whole household|اهل البيت|اهل بيتي|اهلي|اهلنا|عائله|عائلتي|العيله|الاسره|اسرتي",
  "for-mother":
    "mother|mom|mum|mama|mommy|mummy|ام|امي|امنا|ماما|والدتي|الوالده",
  "for-father": "father|dad|papa|daddy|اب|والدي|الوالد|ابوي|لابي|بابا|يبه",
  "for-parents":
    "parents|both parents|mum and dad|mom and dad|dad and mum|dad and mom|mother and father|father and mother|والدين|الوالدان|والديني|والدي الاثنين|امي وابوي|امي وابي|ابوي وامي|الام والاب",
  "for-grandparents":
    "grandparents|grandparent|grandma|grandmother|granny|nan|nana|grandpa|grandfather|grandad|granddad|جدي|جدتي|اجداد|اجدادي|الجد|الجده|يدتي|يدي ويدتي",
  "for-daughter": "daughter|بنتي|ابنتي|الابنه",
  "for-son": "son|ابني|ولدي|الابن",
  "for-wife": "wife|زوجتي|مرتي|حرمتي|الزوجه",
  "for-husband": "husband|hubby|زوجي|ريلي|الزوج",
  "for-in-laws":
    "in laws|inlaws|parents in law|mother in law|father in law|daughter in law|son in law|زوجه ابني|زوج بنتي|زوج ابنتي|اهل زوجي|اهل زوجتي|اهل الزوج|اهل الزوجه|ام زوجي|ام زوجتي|ابو زوجي|ابو زوجتي|حماتي|حماي",
  "for-aunt": "aunt|auntie|aunty|خالتي|عمتي|خاله|عمه",
  "for-uncle": "uncle|عمي|خالي|الخال|العم",
  "for-cousin":
    "cousin|cousins|بنت عمي|بنت عمتي|بنت خالي|بنت خالتي|ولد عمي|ولد عمتي|ولد خالي|ولد خالتي|ابن عمي|ابن عمتي|ابن خالي|ابن خالتي|ابناء العمومه",
  "for-friend":
    "friend|friends|bestie|best friend|صديقي|صديقتي|صديق|صديقه|رفيقي|رفيجتي|ربيعتي|صاحبي|صاحبتي",
  "for-colleague":
    "colleague|coworker|co worker|workmate|زميل|زميله|زميلي|زميلتي|الزملاء",
  "for-a-manager":
    "manager|boss|supervisor|team lead|line manager|مديري|مديرتي|المدير|المديره|رئيسي في العمل|رئيستي في العمل|مسؤولي في الدوام|مسؤولتي في الدوام",
  "for-a-mentor":
    "mentor|mentors|mentoring me|مرشدي|مرشدتي|موجهي|موجهتي|مرشدي المهني|مرشدتي المهنيه|منتور",
  "for-a-partner":
    "partner|boyfriend|girlfriend|fiance|fiancé|fiancee|fiancée|significant other|partner in life|خطيبي|خطيبتي|حبيبي|حبيبتي|شريك حياتي|شريكه حياتي|شريكي|شريكتي",
  "for-a-child":
    "child|children|kid|kids|little one|طفل|طفله|طفلي|طفلتي|اطفال|اطفالي|عيالي الصغار",
  "for-teacher":
    "teacher|teachers|tutor|معلمه|معلم|معلمتي|معلمي|مدرستي|المدرسه|المدرس|استاذي|استاذتي",
  "for-hosts":
    "host|hosts|hostess|dinner host|iftar host|مضيف|مضيفه|مضيفي|مضيفتي|اصحاب العزيمه|اهل العزيمه|اهل الضيافه|صاحبه الدعوه",
  "for-couples": "couple|couples|both partners|الزوجين|الزوجان|الازواج",
  "for-newlyweds":
    "newlyweds|newly wed|newlyweds couple|newly married|wedding gift|wedding gifts|wedding present|wedding couple|هديه زواج|هدايا زواج|هديه عرس|هدايا عرس|bride and groom|العروسين|العروسان|العريس والعروس|العروس والعريس|متزوجين جدد|معاريس",
  "for-neighbours":
    "neighbour|neighbor|neighbours|neighbors|جار|جاره|جاري|جارتي|جيران|جيراني",
  "for-oud-lovers":
    "oud lover|oud lovers|oudh lover|oud collector|loves oud|loves oudh|likes oud|enjoys oud|collects oud|محب العود|محبي العود|محبو العود|يحب العود|تحب العود|عشاق العود|عاشق العود",
  "for-perfume-lovers":
    "perfume lover|perfume lovers|fragrance lover|fragrance lovers|perfume enthusiast|fragrance enthusiast|perfume collector|fragrance collector|loves perfume|likes perfume|enjoys perfume|loves perfumes|likes perfumes|loves fragrance|likes fragrance|enjoys fragrance|collects perfumes|likes wearing perfume|perfume discovery set as a gift|محب العطور|محبي العطور|محبو العطور|محبه للعطور|عاشق العطور|عشاق العطور|يحب العطر|تحب العطر|يحب العطور|تحب العطور|يجمع العطور|تجمع العطور",
  "for-jewellery-lovers":
    "jewellery lover|jewellery lovers|jewelry lover|jewelry lovers|jewellery enthusiast|jewelry enthusiast|loves jewellery|likes jewellery|loves jewelry|likes jewelry|wears jewellery|wears jewelry|earrings or a necklace as a gift|jewellery gift without a ring size|jewelry gift without a ring size|محب المجوهرات|محبي المجوهرات|محبو المجوهرات|محبه للمجوهرات|عشاق المجوهرات|يحب المجوهرات|تحب المجوهرات|يحب الحلي|تحب الحلي|تحب الذهب|يحب الذهب|حلق او سلسال هديه",
  "mothers-day": "mothers day|mother day|عيد الام|يوم الام|عيد الامهات",
  "fathers-day":
    "fathers day|father day|عيد الاب|يوم الاب|عيد الاباء|يوم الاباء",
  "valentines-day":
    "valentine|valentines|valentines day|valentine day|عيد الحب|يوم الحب|الفالنتاين|فلنتاين|فالنتين|فالنتاين",
  "emirati-womens-day":
    "emirati womens day|emirati women day|emirati womans day|emirati woman day|uae womens day|uae women day|يوم المراه الاماراتيه|عيد المراه الاماراتيه",
  "uae-national-day":
    "uae national day|emirates national day|emirati national day|national day in the uae|eid al etihad|eid al ittihad|eid al itihad|eid el etihad|عيد الاتحاد|يوم الاتحاد|عيد اتحاد الامارات|اليوم الوطني الاماراتي|العيد الوطني الاماراتي|اليوم الوطني لدوله الامارات",
  diwali: "diwali|deepavali|dipavali|ديوالي|ديبافالي|ديبافيلي|عيد الديوالي",
  christmas:
    "christmas|xmas|christmas eve|x mas|كريسماس|كرسمس|كريسمس|عيد الميلاد المجيد|ميلاد المسيح",
  "secret-santa":
    "secret santa|office gift exchange|office gift swap|work gift exchange|workplace gift exchange|سيكرت سانتا|سيكريت سانتا|سانتا السري|سانتا سري|تبادل الهدايا في العمل|تبادل الهدايا في المكتب|تبادل الهدايا في الدوام|تبادل هدايا الموظفين|قرعه الهدايا في المكتب",
  birthday:
    "birthday|birthdays|bday|عيد ميلاد|عيد ميلادي|عيد ميلادها|عيد ميلاده|عيد ميلادهم|يوم ميلاد",
  graduation:
    "graduation|graduate|graduating|تخرج|التخرج|تخرجي|تخرجها|تخرجه|الخريج|الخريجه",
  anniversary:
    "anniversary|wedding anniversary|ذكرى زواج|ذكري زواجي|ذكرى زواجنا|ذكرى الزواج|عيد زواج|عيد زواجنا|عيد زواجي|عيد الزواج",
  housewarming:
    "housewarming|house warming|new home|new house|new apartment|first home|منزل جديد|بيت جديد|البيت اليديد|بيتهم الجديد|بيتها الجديد|بيته الجديد|شقه جديده|نزاله",
  "thank-you": "thank you|thanks|show appreciation|عربون شكر|شكر|تقدير|امتنان",
  eid: "eid|eid al fitr|eid al adha|عيد|العيد|عيديه|عيد الفطر|عيد الاضحى",
  engagement:
    "engagement|engaged|proposal celebration|خطوبه|خطبتها|خطبته|ملجه|ملكه",
  "for-new-mother":
    "new mother|new mum|new mom|new mama|first time mom|first time mum|just had a baby|ام جديده|الام الجديده|توه والده|توها والده|توني والده|بعد الولاده",
  "without-knowing-their-size":
    "unknown size|size unknown|without knowing the size|without knowing their size|without knowing her size|without knowing his size|dont know their size|dont know her size|dont know his size|not sure of her size|not sure of his size|no size needed|بدون مقاس|بدون معرفه المقاس|من دون معرفه المقاس|ما اعرف مقاس|ما اعرف مقاسها|ما اعرف مقاسه|ما اعرف مقاسهم|ما اعرف المقاس|لا اعرف المقاس|لا اعرف مقاس|لا اعرف مقاسها|لا اعرف مقاسه",
  "for-someone-who-doesnt-wear-perfume":
    "no perfume|non perfume|not perfume|not another perfume|not a perfume|not fragrance|not another fragrance|anything but perfume|anything but fragrance|other than perfume|other than fragrance|except perfume|except fragrance|dont want perfume|dont want fragrance|perfume free|no perfumes|without perfume|doesnt wear perfume|does not wear perfume|never wears perfume|doesnt use perfume|doesnt wear fragrance|doesnt like perfume|does not like perfume|doesnt like fragrance|does not like fragrance|not a perfume lover|not a fragrance lover|dislikes perfume|hates perfume|fragrance free|scent free|unscented|no fragrance|without fragrance|بدون عطر|بلا عطر|بدون عطور|غير عطر|غير العطر|غير العطور|غير عطور|مو عطر|مب عطر|مش عطر|ما ابي عطر|ما اريد عطر|بدون رائحه|ما تحب العطر|ما يحب العطر|لا تحب العطر|ما تحب العطور|ما يحب العطور|لا يحب العطر|لا يحب العطور|لا تحب العطور|لا يستخدم العطر|لا تستخدم العطر|ما يتعطر|ما تتعطر",
  "for-niece":
    "niece|nieces|ابنه اخي|ابنه اختي|بنت اخوي|بنت اخي|بنت اختي|بنت الاخت|بنت الاخ",
  "for-nephew":
    "nephew|nephews|ابن اخي|ابن اخوي|ابن اختي|ولد اخي|ولد اخوي|ولد اختي|ولد الاخت|ولد الاخ|ابن الاخ|ابن الاخت",
  "for-sister-in-law":
    "sister in law|sisterinlaw|brothers wife|brother wife|wife sister|wifes sister|husband sister|husbands sister|اخت زوجي|اخت زوجتي|اخت الزوج|اخت الزوجه|زوجة اخي|زوجه اخوي|زوجه الاخ|مرات اخويا",
  "for-brother-in-law":
    "brother in law|brotherinlaw|sisters husband|sister husband|wife brother|wifes brother|husband brother|husbands brother|اخو زوجي|اخ زوجي|اخو زوجتي|اخ زوجتي|اخو الزوج|اخو الزوجه|زوج اختي|زوج الاخت",
  retirement:
    "retirement|retiree|retiring|تقاعد|تقاعده|تقاعدها|المتقاعد|المتقاعده",
  "new-job-or-promotion":
    "promotion|promoted|new job|first job|new role|وظيفه جديده|وظيفتها الجديده|وظيفته الجديده|اول وظيفه|ترقيه|ترقيتها|ترقيته",
  "first-salary":
    "first salary|first paycheck|first paycheque|first pay|اول راتب|راتبي الاول|اول معاش|اول راتبي",
  "group-gift":
    "group gift|pooled gift|pooling money|one gift from us|one gift from several people|chip in|هدية جماعيه|هديه مشتركه|مساهمه جماعيه|هديه من المجموعه|نجمع مبلغ",
  "for-someone-who-has-everything":
    "has everything|have everything|owns everything|hard to buy for|عنده كل شي|عندها كل شي|عنده كل شيء|عندها كل شيء|عنده كل حاجه|عندها كل حاجه",
  "sending-a-gift-from-abroad":
    "from abroad|from overseas|live overseas|i live abroad|sending from another country|انا خارج الامارات|وانا خارج الامارات|من خارج الامارات|من الخارج|وانا بالخارج",
  "for-a-visitor-to-the-uae":
    "visitor to the uae|visiting the uae|visiting dubai|visiting abu dhabi|visitor to dubai|visitor to abu dhabi|souvenir|زائر للامارات|زائر في دبي|زوار الامارات|تذكار|ضيف من الخارج",
  "moving-away":
    "moving away|moving abroad|moving overseas|relocating|farewell|leaving the country|وداع|مسافر للاستقرار|الانتقال للخارج|ينتقل لبلد اخر",
  "for-her": "for her|for women|for a woman|لها|للنساء|نسائيه",
  "for-him": "for him|for men|for a man|له|للرجال|رجاليه",
  "for-the-bride": "bride|bride to be|عروس|عروسه|العروس",
  "for-the-groom": "groom|groom to be|عريس|العريس",
  "for-a-teenager":
    "teen|teens|teenager|teenagers|teenage|مراهق|مراهقه|مراهقين|مراهقات",
  "last-minute":
    "last minute|at short notice|need a gift today|need a present today|same day gift|gifts today|هديه اليوم|هديه مستعجله|اخر لحظه|نفس اليوم",
};

const corrections: Record<string, string> = {
  siter: "sister",
  sistr: "sister",
  sistter: "sister",
  sitser: "sister",
  sibiling: "sibling",
  sibilings: "siblings",
  sibbling: "sibling",
  sibblings: "siblings",
  borther: "brother",
  brithday: "birthday",
  birhtday: "birthday",
  birtday: "birthday",
  neice: "niece",
  collegue: "colleague",
  colleage: "colleague",
  familly: "family",
  freind: "friend",
  anniverary: "anniversary",
  anniversay: "anniversary",
  houswarming: "housewarming",
};

function normalize(text: string) {
  return text
    .normalize("NFKC")
    .toLowerCase()
    .replace(/\$/g, " usd ")
    .replace(/€/g, " eur ")
    .replace(/£/g, " gbp ")
    .replace(/₹/g, " inr ")
    .replace(/[\u064b-\u065f\u0670\u0640]/g, "")
    .replace(/[إأآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x660))
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x6f0))
    .replace(/['’]s\b/g, "")
    .replace(/['’]/g, "")
    .replace(/[^\p{Letter}\p{Number}]+/gu, " ")
    .trim();
}

// Arabic writes conjunctions, prepositions and the definite article attached to
// the noun, e.g. «ولأختي» or «للعائلة». Keep the full word as the first reading.
function readings(word: string) {
  if (!/^[\u0621-\u064a]/u.test(word))
    return new Set([
      Object.hasOwn(corrections, word) ? corrections[word] : word,
    ]);
  const forms = new Set([word]);
  const unconjoined = word.replace(/^[وف](?=.{3})/u, "");
  forms.add(unconjoined);
  for (const form of [word, unconjoined]) {
    if (form.startsWith("لل") && form.length > 3)
      forms.add("ال" + form.slice(2));
    if (/^[لب](?=.{2})/u.test(form)) forms.add(form.slice(1));
  }
  for (const form of [...forms]) {
    if (form.startsWith("ال") && form.length > 3) forms.add(form.slice(2));
  }
  return forms;
}

type Phrase = { slug: string; words: string[] };
const phrases = new Map<string, Phrase[]>();
const exactPages = new Map<string, GiftGuide>();
const guideBySlug = new Map(giftGuides.map((guide) => [guide.slug, guide]));
for (const guide of giftGuides) {
  for (const title of [
    guide.slug,
    guide.title.en,
    guide.title.ar,
    guide.label.en,
    guide.label.ar,
  ]) {
    exactPages.set(normalize(title), guide);
  }
  const unique = new Set(
    (aliases[guide.slug] ?? "").split("|").map(normalize).filter(Boolean),
  );
  for (const alias of unique) {
    const words = alias.split(" ");
    const bucket = phrases.get(words[0]) ?? [];
    bucket.push({ slug: guide.slug, words });
    phrases.set(words[0], bucket);
  }
}

type Hit = { slug: string; start: number; end: number };
const giftWords =
  /(?:^| )(?:gifts?|gifting|presents?|[وفبل]?(?:ال)?(?:هديه|هدايا)|(?:اهدي|نهدي|يهدي|تهدي)(?:ها|ه|هن|هم|كم|ك|نا|ني)?|اهداء)(?: |$)/u;
const shoppingQuestion =
  /(?:what (?:can|should|could|do) (?:i|we) (?:get|buy|give)|what to (?:buy|get|give)|ideas? for|شو (?:اشتري|اجيب|اخذ)|ماذا (?:اشتري|اقدم)|وش (?:اشتري|اجيب))/u;
const commercialPartner =
  /(?:^| )(?:(?:business|commercial|company|trading|work) partners?|partners? (?:in|at|for) (?:the |my |our )?(?:business|work|company)|[ولب]?(?:ال)?شريك(?:ي|تي|ه)? (?:ال)?(?:تجاري(?:ه)?|عمل|اعمال)|[ولب]?(?:ال)?شريك(?:ي|تي|ه)? في (?:ال)?(?:عمل|شركه|تجاره))(?: |$)/u;
const nonRomanticPartner =
  /(?:^| )(?:(?:business|commercial|company|trading|work|lab|study|dance|running|gym|tennis|project|account|research|travel|training|workout) partners?|partners? (?:at|in) (?:work|business|class))(?: |$)/u;

const groupPriority = { family: 36, people: 32, preferences: 30, occasion: 27 };
const calendarOccasions = new Set(
  calendarGiftGuides.map((guide) => guide.slug),
);
const dateQuestion =
  /(?:^| )(?:when is|what (?:date|day) is|متي|ما تاريخ|اي يوم)(?: |$)/u;
const weakGender = new Set(["for-her", "for-him"]);

const perfumeGuide = "for-perfume-lovers";
const jewelleryGuide = "for-jewellery-lovers";
const noPerfumeGuide = "for-someone-who-doesnt-wear-perfume";
const negatedInterest =
  /(?:^| )(?:(?:not|isnt|arent|wasnt)(?: a| an| into)?|never|doesnt|dont|no longer|(?:(?:ما|لا|مب|مو|مش|ليس|ليست)(?: من)?|ما (?:هي|هو) من))$/u;
const jewelleryExcluded =
  /(?:^| )(?:(?:no|non|not|without|except|other than|anything but|dont want|do not want)(?: any| more| another| any more)? (?:jewellery|jewelry)|(?:بدون|بلا|غير|مو|مب|مش|ما ابي|ما اريد) (?:ال)?(?:مجوهرات|حلي|ذهب))(?= |$)/u;

function matches(query: string) {
  const words = query.split(" ");
  const forms = words.map(readings);
  const hits: Hit[] = [];
  for (const [start, token] of forms.entries()) {
    for (const first of token) {
      for (const phrase of phrases.get(first) ?? []) {
        if (
          phrase.slug === "for-a-partner" &&
          (commercialPartner.test(query) || nonRomanticPartner.test(query))
        )
          continue;
        if (
          phrase.slug === "for-a-child" &&
          /(?:^| )(?:adult|grown|grownup|grown up)$/.test(
            words.slice(Math.max(0, start - 2), start).join(" "),
          )
        )
          continue;
        if (
          phrase.words.every((word, offset) => forms[start + offset]?.has(word))
        ) {
          let slug = phrase.slug;
          if (
            (slug === perfumeGuide || slug === jewelleryGuide) &&
            negatedInterest.test(
              words.slice(Math.max(0, start - 3), start).join(" "),
            )
          ) {
            if (slug === jewelleryGuide) continue;
            slug = noPerfumeGuide;
          }
          hits.push({
            slug,
            start,
            end: start + phrase.words.length,
          });
        }
      }
    }
  }
  // Someone can enjoy a category and explicitly rule it out for this gift.
  const skipPerfume = hits.some((hit) => hit.slug === noPerfumeGuide);
  const skipJewellery = jewelleryExcluded.test(query);
  // Distinctive relationships outrank their component words: «زوجة أخي» is
  // one sister-in-law, and «عيد ميلاد» is a birthday, not a second Eid result.
  return hits.filter(
    (hit) =>
      !(skipPerfume && hit.slug === perfumeGuide) &&
      !(skipJewellery && hit.slug === jewelleryGuide) &&
      !hits.some(
        (other) =>
          other.end - other.start > hit.end - hit.start &&
          other.start <= hit.start &&
          other.end >= hit.end,
      ),
  );
}

const incidentalWords = new Set([
  "a",
  "an",
  "the",
  "my",
  "our",
  "your",
  "for",
  "and",
  "to",
  "of",
  "بمناسبه",
  "مناسبه",
  "حق",
  "عن",
  "مع",
  "و",
]);
function recipientAge(query: string) {
  const english =
    query.match(
      /(?:^| )(?:for|to) (?:my |our |a |an |the )?(\d{1,2}) (?:year old|years old|yo|y o)(?: |$)/u,
    ) ??
    query.match(
      /(?:^| )(?:niece|nephew|son|daughter|child|kid)(?: is| aged?| is turning) (\d{1,2})(?: |$)/u,
    );
  const arabic = query.match(
    /(?:^| )(?:عمرها|عمره|بعمر) (\d{1,2}) (?:سنوات|سنين|سنه|اعوام|عاما)(?: |$)/u,
  );
  const result = english ?? arabic;
  return result ? Number(result[1]) : undefined;
}

function rank(query: string, budget: ReturnType<typeof giftBudget>) {
  const exact = exactPages.get(query);
  if (
    exact &&
    (exact.belowAed === undefined || budget?.limit === exact.belowAed)
  )
    return [exact];

  const words = query.split(" ");
  const hits = matches(query);
  const explicit = giftWords.test(query) || shoppingQuestion.test(query);
  const allIntent = words.every(
    (word, index) =>
      incidentalWords.has(word) ||
      hits.some((hit) => hit.start <= index && hit.end > index),
  );
  const scores = new Map<string, number>();
  for (const hit of hits) {
    const guide = guideBySlug.get(hit.slug)!;
    const before = words.slice(Math.max(0, hit.start - 3), hit.start).join(" ");
    if (
      /(?:^| )(?:from|من)(?: (?:my|our|the))?$/.test(before) &&
      ["family", "people"].includes(guide.group)
    )
      continue;
    const recipientPrefix =
      /(?:^| )(?:for|حق|الي)(?: (?:my|our|a|the))?$/.test(before) ||
      (words[hit.start].startsWith("ل") && words[hit.start].length >= 3);
    const specificallyAddressed =
      recipientPrefix &&
      !weakGender.has(hit.slug) &&
      ["family", "people"].includes(guide.group);
    const calendarOccasion = calendarOccasions.has(hit.slug);
    if (
      !explicit &&
      !allIntent &&
      !specificallyAddressed &&
      !(calendarOccasion && dateQuestion.test(query))
    )
      continue;
    // A named event such as an office Secret Santa has different constraints
    // from an ordinary gift for the same colleague.
    const base = calendarOccasion
      ? 52
      : weakGender.has(hit.slug)
        ? 1
        : groupPriority[guide.group];
    const score =
      base +
      Math.min(4, hit.end - hit.start) +
      (specificallyAddressed ? 12 : 0);
    scores.set(hit.slug, Math.max(scores.get(hit.slug) ?? 0, score));
  }
  if (explicit) {
    // An explicitly stated age is more specific than a general niece or son page.
    const age = recipientAge(query);
    if (age !== undefined && age <= 19) {
      const recipient = age < 13 ? "for-a-child" : "for-a-teenager";
      for (const slug of [
        "for-a-child",
        "for-a-teenager",
        "for-niece",
        "for-nephew",
        "for-daughter",
        "for-son",
      ])
        scores.delete(slug);
      if (guideBySlug.has(recipient)) scores.set(recipient, 60);
    }
  }
  if (budget?.limit && (explicit || allIntent || budget.standalone)) {
    const slug = `under-${budget.limit}-aed`;
    if (guideBySlug.has(slug)) scores.set(slug, groupPriority.preferences + 3);
  }
  return [...scores.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([slug]) => guideBySlug.get(slug)!);
}

function normalizeSearch(query: string) {
  const input = query.slice(0, 200).trim();
  const identifier = /^(?:[a-z0-9]+[-_]){2,}[a-z0-9]+$/i.test(input);
  if (
    identifier &&
    (/\d/.test(input) || /[-_]gift[-_]set$/i.test(input)) &&
    !guideBySlug.has(input.toLowerCase())
  )
    return "";
  return normalize(input);
}

/** Resolves language-independent editorial topics; callers choose the display locale. */
export function searchGiftGuides(query: string, limit = 4): GiftGuide[] {
  const normalized = normalizeSearch(query);
  if (!normalized || !Number.isFinite(limit) || limit < 1) return [];
  return rank(normalized, giftBudget(query)).slice(0, Math.floor(limit));
}

/** Selects an existing destination for a gift query, including broad seasonal searches. */
export function giftSearchDestination(
  query: string,
  hasMatchingGuides?: boolean,
): GiftDestination | undefined {
  const normalized = normalizeSearch(query);
  if (!normalized) return undefined;
  const fields = normalized.split(" ").flatMap((word) => [...readings(word)]);
  const has = (...options: string[]) =>
    options.some((term) => fields.includes(term));
  const cue = giftWords.test(normalized) || shoppingQuestion.test(normalized);
  if (
    cue &&
    (commercialPartner.test(normalized) ||
      has(
        "corporate",
        "employee",
        "employees",
        "clients",
        "staff",
        "companies",
        "شركات",
        "عملاء",
        "موظفين",
        "موظفي",
        "موظفات",
      ))
  )
    return "/corporate-gifting";
  if (
    (cue || fields.length === 1 || /^(?:ال)?رمضان$/.test(normalized)) &&
    has("ramadan", "iftar", "رمضان", "رمضانيه", "افطار")
  )
    return "/ramadan-gifts";
  if (hasMatchingGuides ?? rank(normalized, giftBudget(query)).length > 0)
    return "/gifts";
  // A gift card balance or a named box/set is a catalogue or service query.
  // Unknown people, occasions and budgets can still use the full gift directory.
  const productOrService =
    /(?:^| )(?:gift (?:cards?|wrap|wrapping|boxes|box|sets?|vouchers?|bags?|receipts?)|(?:بطاقات?|بطاقه|قسيمه|قسائم|تغليف|ورق|اكياس|علب|طقم|صندوق|بوكس) (?:ال)?(?:هدايا|هديه))(?: |$)/u;
  return cue && !productOrService.test(normalized) ? "/gifts" : undefined;
}

export { normalize as normalizeGiftText, readings as giftWordReadings };

// A limit belongs to a price only when the query names the currency and a cap.
// Keep fractions intact until after parsing so e.g. 100.50 cannot match 100.
const amountWords = [
  ["two hundred (?:and )?fifty|مئتين وخمسين|مائتين وخمسين|ميتين وخمسين", "250"],
  ["one thousand|الف", "1000"],
  ["five hundred|خمس ?(?:مئه|مائه|ميه)", "500"],
  ["three hundred|ثلاث(?:ه)? ?(?:مئه|مائه|ميه)", "300"],
  ["two hundred|مئتين|مائتين|ميتين|مئتان|مائتان", "200"],
  ["one hundred|a hundred|مئه|مائه|ميه", "100"],
  ["fifty|خمسين|خمسون", "50"],
].map(([words, digits]) => ({
  pattern: new RegExp(
    `(?<![\\p{L}\\p{N}])(?:${words})(?![\\p{L}\\p{N}])`,
    "gu",
  ),
  digits,
}));
const budgetPrefix =
  /(?:^| )(?:(?:under|below|less than|up to|at most|no more than|maximum(?: of)?|max(?: of)?|within|budget(?: of| is)?|limit(?: of| is)?)|(?:[وب]?اقل من|[وب]?تحت|[وب]?دون|[وب]?حدود|في حدود|حتي|بحد اقصي|بميزانيه|ميزانيه|ميزانيتي|ميزانيتنا|لا (?:ت|ي)(?:زيد|تجاوز)(?: عن)?|ما (?:ت|ي)(?:زيد|تعدي)(?: عن)?|ب))$/u;
const budgetSuffix =
  /^(?:or less|or under|or below|max(?:imum)?|budget|limit|to spend|او اقل|كحد اقصي|بالكثير)(?: |$)/u;
const otherCurrency =
  /(?:^| )(?:usd|dollars?|eur|euros?|gbp|pounds?|sar|qar|omr|kwd|bhd|inr|mad|rupees?|ri?yals?|reals?|درهم مغربي|دولار|ريال|دينار|يورو|روبيه|جنيه)(?: |$)/u;

function giftBudget(raw: string) {
  const amountText = raw
    .slice(0, 200)
    .normalize("NFKC")
    .replace(/^under-(\d+)-aed$/i, "under $1 AED")
    .replace(/[٠-٩]/g, (c) => String(c.charCodeAt(0) - 0x660))
    .replace(/[۰-۹]/g, (c) => String(c.charCodeAt(0) - 0x6f0))
    .replace(/د\s*\.\s*[إا](?:\.)?/gu, " aed ")
    .replace(/\u{20c3}/gu, " aed ")
    .replace(/(\d)\s*[-–—]\s*(?=\d)/gu, "$1 to ")
    .replace(/-\s*(?=\d)/gu, " negative ")
    .replace(/\d+(?:[,٬.٫]\d+)*/gu, (token) => {
      const decimal = token.replaceAll("٫", ".").replaceAll("٬", ",");
      if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.0{1,2})?$/.test(decimal))
        return " fractionalamount ";
      return " " + decimal.replaceAll(",", "").split(".")[0] + " ";
    });
  let query = normalize(amountText).replace(
    /(?:^| )ب(?=(?:خمس|ثلاث|مئ|مائ|ميه|ميت|الف))/gu,
    " ب ",
  );
  if (otherCurrency.test(query)) return undefined;
  for (const { pattern, digits } of amountWords) {
    query = query.replace(pattern, digits);
  }
  // AED and the UAE-local written forms «درهم»، «د.إ» and “Dhs”.
  query = query
    .replace(
      /(?:^| )(?:uae dirhams?|dirhams?|dhs?|درهم(?:ا)?(?: اماراتي(?:ا)?)?|دراهم(?: اماراتيه)?)(?= |$)/gu,
      " aed",
    )
    .trim();
  const all = [...query.matchAll(/(?:^| )(?:aed (\d+)|(\d+) aed)(?= |$)/gu)];
  if (all.length !== 1) return undefined;
  const [match] = all;
  const amount = Number(match[1] ?? match[2]);
  if (!Number.isSafeInteger(amount) || amount < 1 || amount > 999999)
    return undefined;
  const before = query.slice(0, match.index).trim();
  const after = query.slice(match.index + match[0].length).trim();
  if (
    /^(?:(?:to|and|or|الي|و|او) )?\d+(?: |$)/u.test(after) ||
    /^(?:[kmb]|e|million|thousand|hundred|الف|مليون|ml|kg|g|درهما مغربيا)(?: |$)/u.test(
      after,
    ) ||
    /^(?:and )?(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|sixty|seventy|eighty|ninety)(?: |$)/u.test(
      after,
    ) ||
    /(?:^| )negative$/u.test(before)
  )
    return undefined;
  const left = before.match(budgetPrefix);
  const right = after.match(budgetSuffix);
  if (!left && !right) return undefined;
  if (
    /(?:^| )(?:not|never|no|nothing|except|avoid|dont want|do not want|ليس|ليست|مو|مب|لا|مش|ما ابي|ما اريد)(?: (?:an?|any|gifts?|a gift|هديه|هدايا))?$/.test(
      before.replace(budgetPrefix, "").trim(),
    )
  )
    return undefined;
  const strict =
    /(?:^| )(?:under|below|less than|[وب]?اقل من|[وب]?تحت|[وب]?دون)$/.test(
      before,
    );
  return {
    limit: ceilings.find((n) => n === amount),
    requestedLimit: strict ? amount : undefined,
    statedBudget: strict ? undefined : amount,
    standalone:
      before.replace(budgetPrefix, "").trim() === "" &&
      after.replace(budgetSuffix, "").trim() === "",
  };
}

/** Preserve recipient matches while offering an exact city or AED ceiling. */
export function shoppingMatches(query: string) {
  const value = " " + normalize(query.slice(0, 200)) + " ";
  const city = cities.find(([, en, ar]) =>
    [en, ar, ar.replace("أبوظبي", "أبو ظبي")].some((name) =>
      value.includes(" " + normalize(name) + " "),
    ),
  );
  const budget = giftBudget(query);
  return {
    city,
    limit: budget?.limit,
    requestedLimit: budget?.requestedLimit,
    statedBudget: budget?.statedBudget,
    budgetOnly: budget?.standalone === true,
  };
}
