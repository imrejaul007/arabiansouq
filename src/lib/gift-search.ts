import { cities, ceilings } from "./shopping";
import {
  giftProductInterests,
  type GiftProductInterest,
} from "./gift-product-interests";
import { positiveGiftProducts } from "./gift-product-search";
import type { GiftGuide } from "./content/gift-guide-types";
import { giftGuides } from "./gift-guides";
import {
  giftFamilyMembers,
  type GiftFamilyMemberKey,
} from "./gift-family-members";
import { calendarGiftGuides } from "./content/gift-calendar";

type GiftDestination = "/gifts" | "/ramadan-gifts" | "/corporate-gifting";

const familyMemberNames: Record<GiftFamilyMemberKey, string> = {
  stepmother:
    "stepmother|step mother|stepmom|stepmum|step mom|step mum|bonus mom|bonus mum|dad wife|father wife|wife of my father|wife of my dad|زوجه ابي|زوجه والدي|زوجه ابوي|مرات ابويا",
  stepfather:
    "stepfather|step father|stepdad|step dad|bonus dad|mother husband|mum husband|mom husband|husband of my mother|husband of my mum|husband of my mom|زوج امي|زوج والدتي|ريل امي",
  grandmother: "grandma|grandmother|granny|gran|nan|nana|جدتي|الجده|يدتي|يدوتي",
  grandfather: "grandpa|grandfather|grandad|granddad|grandpop|جدي|الجد",
  "mother-in-law":
    "mother in law|motherinlaw|mum in law|mom in law|partner mother|husband mother|wife mother|husband mum|wife mum|husband mom|wife mom|ام زوجي|ام زوجتي|ام الزوج|ام الزوجه|والده زوجي|والده زوجتي|حماتي",
  "father-in-law":
    "father in law|fatherinlaw|dad in law|partner father|husband father|wife father|husband dad|wife dad|اب زوجي|اب زوجتي|ابو زوجي|ابو زوجتي|اب الزوج|اب الزوجه|والد زوجي|والد زوجتي|حماي",
};

// These are things a buyer might call a recipient or situation. Product names
// belong to the catalogue search and do not establish a gift intent by themselves.
const aliases: Record<string, string> = {
  "for-a-stepparent":
    "stepparent|step parent|step parents|stepparents|bonus parent",
  "for-a-caregiver":
    "caregiver|caregivers|care giver|care givers|carer|carers|care partner|care partners|someone caring for|the person caring for|person who looks after|family caregiver|family carer|مقدم الرعايه|مقدمه الرعايه|مقدمي الرعايه|مقدمه رعايه|مقدم رعايه|من يعتني بي|من يعتني بامي|من تعتني بامي|الممرضه التي اعتنت بامي|الممرض الذي اعتني بي",
  baptism:
    "baptism|christening|baptised|baptized|معموديه|معموديته|معموديتها|تعميد|تعميده|تعميدها|حفل العماد|مراسم العماد|مناسبه العماد|مناسبه عماده|مناسبه عمادها|عماد ابني|عماد ابنتي|عماد بنتي|عماد الطفل|عماد الطفله|عماد طفل|عماد طفله",
  "hospital-visit":
    "hospital visit|visiting in hospital|visiting someone in hospital|visiting someone in the hospital|get well|get well soon|hospital to visit|in hospital|in the hospital|في المستشفي|بعد العمليه|after a hospital stay|after discharge from hospital|زياره مريض|زياره مريضه|عياده المريض|عياده مريض|مريض في المستشفي|مريضه في المستشفي|شفاء عاجل|سلامات بعد العمليه|بعد الخروج من المستشفي|سلامتك|مريض|مريضه",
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
    "grandparents|grandparent|اجداد|اجدادي|الجدين|الجد والجده|يدي ويدتي",
  "for-daughter": "daughter|بنتي|ابنتي|الابنه",
  "for-son": "son|ابني|ولدي|الابن",
  "for-wife": "wife|زوجتي|مرتي|حرمتي|الزوجه",
  "for-husband": "husband|hubby|زوجي|ريلي|الزوج",
  "for-in-laws":
    "in laws|inlaws|parents in law|daughter in law|son in law|زوجه ابني|زوج بنتي|زوج ابنتي|اهل زوجي|اهل زوجتي|اهل الزوج|اهل الزوجه",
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
    "child|children|kid|kids|toddler|toddlers|preschooler|little one|little grandson|little granddaughter|young grandson|young granddaughter|حفيدي الصغير|حفيدتي الصغيره|بنتي الصغيره|ابنتي الصغيره|ابني الصغير|طفل|طفله|طفلي|طفلتي|اطفال|اطفالي|عيالي الصغار",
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
    "fathers day|father day|عيد الاب|يوم الاب|عيد الاباء|يوم الاباء|عيد اب",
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
  "for-a-newborn":
    "newborn|newborns|newborn baby|new born|new baby|baby|baby boy|baby girl|مولود|مولوده|رضيع|رضيعه|بيبي|مولودها|مولودهما|مولودهم",
  "for-new-father":
    "new father|new dad|new daddy|first time father|first time dad|first time daddy|father to be|dad to be|father of the newborn|father of the new baby|baby father|اب جديد|الاب الجديد|ابو المولود|اب المولود|والد المولود|ابو المولوده|والد المولوده",
  "for-new-parents":
    "new parents|first time parents|expectant parents|expecting parents|parents to be|both new parents|parents of the newborn|parents of the new baby|baby parents|newborn parents|اهل المولود|اهل المولوده|والدي المولود|والدا المولود|والدي المولوده|والدين جدد|الوالدان الجديدان|الوالدين الجديدين|الوالدين الجدد|الابوين الجديدين|الابوين الجدد|الام والاب الجدد|ام واب المولود|ام المولود وابوه|اب وام المولود",
  "becoming-an-older-sibling":
    "big sister|big brother|big sibling|older sister|older brother|older sibling|older child|اخ المولود|اخت المولود|اخ المولوده|اخت المولوده|اخت كبيره|اخ كبير|اخت كبري|اخ اكبر|اخت اكبر|الاخت الكبيره|الاخ الكبير|الاخ الاكبر|الاخت الكبري|الاخت الاكبر|الطفل الاكبر|الطفله الكبري|طفلي الاكبر|ابني الكبير|بنتي الكبيره|اخا كبيرا|اختا كبري",
  "for-new-mother":
    "new mother|new mum|new mom|new mama|first time mom|first time mum|first time mother|baby mother|mother of the newborn|mother of the new baby|ام جديده|الام الجديده|ام المولود|ام المولوده|الام بعد الولاده|توني والده",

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

type Phrase = { slug: string; words: string[]; member?: GiftFamilyMemberKey };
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
  const namedMembers = new Map<string, GiftFamilyMemberKey>();
  for (const member of giftFamilyMembers) {
    if (member.guide !== guide.slug) continue;
    for (const name of familyMemberNames[member.key].split("|")) {
      const term = normalize(name);
      unique.add(term);
      namedMembers.set(term, member.key);
    }
  }
  for (const alias of unique) {
    const words = alias.split(" ");
    const bucket = phrases.get(words[0]) ?? [];
    bucket.push({ slug: guide.slug, words, member: namedMembers.get(alias) });
    phrases.set(words[0], bucket);
  }
}

type Hit = {
  slug: string;
  start: number;
  end: number;
  member?: GiftFamilyMemberKey;
};
const giftWords =
  /(?:^| )(?:gifts?|gifting|presents?|[وفبل]?(?:ال)?(?:هديه|هدايا)|(?:اهدي|نهدي|يهدي|تهدي)(?:ها|ه|هن|هم|كم|ك|نا|ني)?|اهداء)(?: |$)/u;
const shoppingQuestion =
  /(?:what (?:can|should|could|do) (?:i|we) (?:get|buy|give|bring)|what to (?:buy|get|give|bring)|ideas? for|شو (?:اشتري|اجيب|اخذ)|ماذا (?:اشتري|اقدم)|وش (?:اشتري|اجيب))/u;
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

const olderRole = "becoming-an-older-sibling";
const newbornRole = "for-a-newborn";
const arrivalRoles = new Set([
  olderRole,
  newbornRole,
  "for-new-parents",
  "for-new-mother",
  "for-new-father",
]);
const motherRelatives = new Set([
  "for-sister",
  "for-wife",
  "for-mother",
  "for-daughter",
  "for-friend",
  "for-sister-in-law",
]);
const fatherRelatives = new Set([
  "for-brother",
  "for-husband",
  "for-father",
  "for-son",
  "for-brother-in-law",
]);
const olderTransition =
  /(?:^| )(?:becom(?:e|es|ing)|became|going to be|about to be|promoted to|soon to be|newly|new|now|صار|صارت|سيصبح|ستصبح|اصبح|اصبحت|بتصير|بيصير|راح تصير|راح يصير)(?: an?| the)?$/u;
const siblingArrival =
  /^(?:(?:gifts?|presents?) )?(?:(?:from|of|with|for welcoming|welcoming|meeting) (?:a |the |their |her |his )?(?:new )?(?:baby|newborn|baby sibling)|(?:when|as|now that|before|after) (?:a |the |our |their |her |his )?(?:new )?(?:baby(?: brother| sister| sibling)?|sibling|newborn) (?:arrives|arrived|comes|came|is born|was born)|(?:عند|بعد|قبل|مع|بمناسبه|بسبب) (?:قدوم|ولاده|وصول|استقبال) (?:ال)?(?:مولود|مولوده|اخ|اخت|اخوه|اخوها|اخيه|اخيها|اخته|اختها|اخيهم)|من (?:ال)?مولود(?:ه)?)(?: |$)/u;
const becameParent =
  /^(?:(?:who |that )?(?:just |recently )?(?:became|has become) (?:a |an? new )?(?:mother|mum|mom|father|dad|parents?)|(?:who |that )?(?:just |recently )?gave birth|(?:who |that )?(?:just |recently )?(?:had|welcomed) (?:a |their |her |his |our )?(?:first |new )?baby|(?:after|following) (?:giving birth|childbirth|(?:their|her|his|our) (?:first |new )?baby (?:was born|arrived))|(?:اللي |التي )?(?:توها |توه |لسه |توا )?(?:ولدت|والده)|بعد (?:ولادتها|الولاده)|(?:اللي |الذي |التي )?(?:رزق|رزقت) (?:بمولود|بمولوده)|(?:اللي )?(?:صار اب|صارت ام))(?: |$)/u;

function arrivalRole(
  slug: string,
  words: string[],
  start: number,
  end: number,
) {
  const before = words.slice(Math.max(0, start - 5), start).join(" ");
  const after = words.slice(end, end + 12).join(" ");
  if (slug === olderRole)
    return olderTransition.test(before) ||
      siblingArrival.test(after) ||
      /(?:^| )(?:new baby|newborn)$/.test(before) ||
      /(?:^| )المولود(?:ه)?$/u.test(words.slice(start, end).join(" "))
      ? slug
      : undefined;
  if (
    slug === newbornRole &&
    (/(?:^| )(?:(?:had|having|welcomed|expects|expecting|arrival of|birth of)(?: (?:a|the|my|our|their|her|his))?(?: (?:new|first))?|قدوم|وصول|زياره|ولاده|استقبال|بمناسبه)$/u.test(
      before,
    ) ||
      /^(?:shower|visit|arrival|arrives|arrived|is born|was born)(?: |$)/u.test(
        after,
      ))
  )
    return undefined;
  if (
    slug === "for-parents" &&
    /(?:^| )(?:newborn|baby) and (?:his|her|its|their|the)$/u.test(before)
  )
    return "for-new-parents";
  if (becameParent.test(after)) {
    if (slug === "for-parents" || slug === "for-couples")
      return "for-new-parents";
    // "My friend had a baby" does not state the friend's gender in English.
    if (
      motherRelatives.has(slug) &&
      (slug !== "for-friend" ||
        /صديقت|رفيجت|صاحبتي|ولدت|giving birth/.test(
          words.slice(start, end + 7).join(" "),
        ))
    )
      return "for-new-mother";
    if (fatherRelatives.has(slug)) return "for-new-father";
  }
  return slug;
}

function recipientHit(hit: Hit) {
  const group = guideBySlug.get(hit.slug)?.group;
  return group === "family" || group === "people";
}

function addressed(words: string[], hit: Hit) {
  const before = words.slice(Math.max(0, hit.start - 4), hit.start).join(" ");
  return (
    /(?:^| )(?:for|to|حق|الي)(?: (?:my|our|your|a|an|the|both|her|his|their)){0,2}$/u.test(
      before,
    ) || /^[ول]?ل./u.test(words[hit.start])
  );
}

// Keep family senders out of recipient results, including a second named giver
// in “from Grandma and Grandpa” and kinship modifiers in “from my older sister”.
function recipients(words: string[], hits: Hit[]) {
  const stepRelations = hits.filter((hit) => hit.slug === "for-a-stepparent");
  const unrelated = new Set<Hit>();
  for (const step of stepRelations) {
    // The husband of a stepmother and the mother of a stepfather have no
    // unambiguous relationship to the shopper. Preserve other named addressees.
    const relation = hits.find(
      (hit) =>
        hit !== step &&
        recipientHit(hit) &&
        ((hit.start === step.end &&
          /^(?:husband|wife|mother|father|mum|mom|dad)$/.test(
            words[hit.start],
          )) ||
          (hit.end === step.start &&
            /^(?:[ولب]?(?:ال)?(?:ام|والده|اب|والد|زوج|زوجه|اخ|اخت))$/u.test(
              words[hit.start],
            ))),
    );
    const previous = words[step.start - 1] || "";
    if (
      relation ||
      /^(?:[ولب]?(?:ال)?(?:والده|والد|زوجه|زوج|ام|اب|اخ|اخت))$/u.test(previous)
    ) {
      unrelated.add(step);
      if (relation) unrelated.add(relation);
    }
  }
  const people = hits.filter((hit) => recipientHit(hit) && !unrelated.has(hit));
  const givers: Hit[] = [];
  const receiverHits = people.filter((hit) => {
    const before = words.slice(Math.max(0, hit.start - 6), hit.start).join(" ");
    const giver =
      /(?:^| )(?:from|من)(?: (?:my|our|your|their|his|her|a|an|the|both|big|little|older|elder|younger|adult|new)){0,3}$/u.test(
        before,
      ) ||
      givers.some(
        (prev) =>
          prev.end <= hit.start &&
          (/^(?:and|و)(?: (?:my|our|the|their|his|her))?$/u.test(
            words.slice(prev.end, hit.start).join(" "),
          ) ||
            (prev.end === hit.start &&
              (/^و/u.test(words[hit.start]) || arrivalRoles.has(prev.slug)))),
      );
    if (giver) givers.push(hit);
    const excluded =
      /(?:^| )(?:(?:not|except)(?: for)?(?: (?:my|our|the|a|an|her|his))?|(?:و?ليس(?:ت)?|مو|مب|مش)(?: من اجل)?)$/u.test(
        before,
      );
    return !giver && !excluded;
  });
  // “A present for Mum’s caregiver” names the care recipient in a possessive.
  // “Bakhoor for the hosts at the baby’s baptism” names the guest of honour too.
  const caregiver = receiverHits.find((hit) => hit.slug === "for-a-caregiver");
  const baptism = hits.find((hit) => hit.slug === "baptism");
  const adultAddressee = receiverHits.some(
    (hit) => !youngRecipients.has(hit.slug) && addressed(words, hit),
  );
  const descriptors = receiverHits.filter((hit) => {
    if (
      caregiver &&
      hit !== caregiver &&
      caregiver.end <= hit.start &&
      /^(?:my|our|the)?$/.test(
        words.slice(caregiver.end, hit.start).join(" "),
      ) &&
      /^(?:for|after|رعايه|الرعايه)$/.test(words[caregiver.end - 1])
    )
      return true;
    if (
      caregiver &&
      hit !== caregiver &&
      caregiver.end <= hit.start &&
      /^(?:for|of|who (?:helps|cares for|looks after)|التي تعتني|الذي يعتني)(?: (?:my|our|the|a|an))?$/.test(
        words.slice(caregiver.end, hit.start).join(" "),
      )
    )
      return true;
    if (
      !baptism ||
      !adultAddressee ||
      !youngRecipients.has(hit.slug) ||
      addressed(words, hit)
    )
      return false;
    return (
      receiverHits.some(
        (parent) =>
          ["for-mother", "for-father", "for-parents"].includes(parent.slug) &&
          parent.end <= hit.start &&
          /^(?:of (?:a|the|my|our)?)?$/.test(
            words.slice(parent.end, hit.start).join(" "),
          ),
      ) ||
      hit.end === baptism.start ||
      (baptism.end <= hit.start &&
        /^(?:of )?(?:a|the|my|our)?$/.test(
          words.slice(baptism.end, hit.start).join(" "),
        ))
    );
  });
  // A relative adjacent to "newborn" can identify whose baby it is. The same
  // relationship after a conjunction identifies a separate recipient.
  const audience = receiverHits.filter(
    (hit) =>
      !descriptors.includes(hit) &&
      !receiverHits.some(
        (baby) =>
          baby.slug === newbornRole &&
          !arrivalRoles.has(hit.slug) &&
          ((hit.end === baby.start && !addressed(words, baby)) ||
            (baby.end === hit.start &&
              !addressed(words, hit) &&
              !/^و/u.test(words[hit.start]))),
      ),
  );
  if (!audience.some((hit) => arrivalRoles.has(hit.slug))) return audience;
  const directed = audience.filter((hit) => addressed(words, hit));
  if (!directed.length) return audience;
  return audience.filter(
    (hit) =>
      directed.includes(hit) ||
      directed.some(
        (target) =>
          target.end <= hit.start &&
          (/^(?:and|و)(?: (?:my|our|the|their|his|her))?$/u.test(
            words.slice(target.end, hit.start).join(" "),
          ) ||
            (target.end === hit.start && /^و/u.test(words[hit.start]))),
      ),
  );
}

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
          const end = start + phrase.words.length;
          if (
            phrase.slug === "hospital-visit" &&
            (phrase.words.length === 1 ||
              (words.length === phrase.words.length &&
                /discharge|hospital stay|^in (?:the )?hospital$|في المستشفي|بعد العمليه|سلامات|شفاء|get well soon/.test(
                  query,
                ))) &&
            !giftWords.test(query) &&
            !shoppingQuestion.test(query)
          )
            continue;
          let slug = arrivalRole(phrase.slug, words, start, end);
          if (!slug || !guideBySlug.has(slug)) continue;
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
            end,
            member: phrase.member,
          });
        }
      }
    }
  }
  // A child “who is becoming a big sister” is one recipient. Match the whole
  // relationship so a giver or a recipient prefix applies to both parts.
  for (const role of hits.filter((hit) => hit.slug === olderRole)) {
    const baby = hits.find(
      (hit) => hit.slug === newbornRole && hit.end === role.start,
    );
    if (baby) hits.push({ ...role, start: baby.start });
    const child = hits.find(
      (hit) =>
        hit.end <= role.start &&
        role.start - hit.end <= 8 &&
        [
          "for-sister",
          "for-brother",
          "for-a-child",
          "for-a-teenager",
          "for-niece",
          "for-nephew",
          "for-son",
          "for-daughter",
        ].includes(hit.slug) &&
        /^(?:(?:who|whos|that|is|has|just|she|he|a|اللي|التي|الذي) )*(?:becom(?:e|es|ing)|became|going to be|about to be|promoted to|soon to be|new|now|صارت?|ستصبح|سيصبح|اصبحت?|بتصير|بيصير)(?: an?| the)?$/u.test(
          words.slice(hit.end, role.start).join(" "),
        ),
    );
    if (child) hits.push({ ...role, start: child.start });
  }
  for (const role of hits.filter(
    (hit) => hit.slug === "for-a-caregiver" || hit.slug === "for-a-stepparent",
  )) {
    const owner = hits.find(
      (hit) =>
        hit.end === role.start &&
        recipientHit(hit) &&
        (role.slug === "for-a-caregiver" || /^[a-z]+$/.test(words[hit.start])),
    );
    if (owner) hits.push({ ...role, start: owner.start });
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
          !(other.slug === "baptism" && youngRecipients.has(hit.slug)) &&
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
function recipientAge(query: string, hits: Hit[], audience: Set<Hit>) {
  const directlyAddressed = query.match(
    /(?:^| )(?:for|to) (?:my |our |a |an |the )?(\d{1,2}) (?:year old|years old|yo|y o)(?: |$)/u,
  );
  if (directlyAddressed) return Number(directlyAddressed[1]);
  const english = query.match(
    /(?:^| )(?:niece|nephew|son|daughter|child|kid)(?: is| aged?| is turning) (\d{1,2})(?: |$)/u,
  );
  const arabic = query.match(
    /(?:^| )(?:عمرها|عمره|بعمر) (\d{1,2}) (?:سنوات|سنين|سنه|اعوام|عاما)(?: |$)/u,
  );
  const result = english ?? arabic;
  if (!result || result.index === undefined) return undefined;
  const prefix = query.slice(0, result.index).trim();
  const ageStart = prefix ? prefix.split(" ").length : 0;
  const person = hits.findLast(
    (hit) =>
      recipientHit(hit) && hit.start <= ageStart && hit.end >= ageStart - 1,
  );
  return person && !audience.has(person) ? undefined : Number(result[1]);
}

const firstFathersDay =
  /(?:^| )(?:first fathers? day|[لب]?اول (?:عيد|يوم) (?:ل?لاب|الاب|اب)|(?:عيد|يوم) الاب (?:الاول|لاول مره))(?= |$)/u;

const stockOrService =
  /(?:^| )(?:gift (?:cards?|wrap|wrapping|boxes|box|sets?|hampers?|baskets?|vouchers?|bags?|receipts?)|(?:بطاقات?|بطاقه|قسيمه|قسائم|تغليف|ورق|اكياس|علبه|علب|طقم|اطقم|صندوق|صناديق|بوكس|بوكسات|مجموعه|مجموعات|سله|سلال) (?:ال)?(?:هدايا|هديه))(?: |$)/u;
const giftVisit =
  /(?:^| )(?:for (?:a |our |my |the )?(?:family|iftar|eid) visit|لزياره (?:عائليه|الاهل|العائله)|عند زياره (?:الاهل|العائله))(?: |$)/u;
const youngRecipients = new Set([
  "for-a-child",
  "for-a-newborn",
  "becoming-an-older-sibling",
]);

function childGift(query: string, audience: Set<Hit>, age: number | undefined) {
  if ([...audience].some((hit) => youngRecipients.has(hit.slug))) return true;
  return (
    (age !== undefined && age < 13) ||
    /(?:^| )(?:for|to) (?:my |our |a |an |the )?\d{1,2} (?:months?|weeks?) old(?: |$)/u.test(
      query,
    )
  );
}

function productInterests(
  query: string,
  words: string[],
  audience: Set<Hit>,
  child: boolean,
) {
  if (child) return [];
  const addressedRecipient = [...audience].some(
    (hit) => !weakGender.has(hit.slug) && addressed(words, hit),
  );
  const giftCue =
    giftWords.test(query.replace(stockOrService, " ")) ||
    (stockOrService.test(query) &&
      /(?:gift (?:sets?|box(?:es)?|hampers?|baskets?)|(?:طقم|بوكس|صندوق|سله|مجموعه) (?:ال)?هدايا)(?: |$)/u.test(
        query,
      ) &&
      !!giftBudget(query)) ||
    /(?:gift (?:sets?|box(?:es)?|hampers?|baskets?) for (?:him|her|someone|eid|ramadan|a birthday|christmas)|(?:بوكس|طقم|صندوق|مجموعه) (?:ال)?هدايا (?:له|لها|للعيد|لرمضان))(?= |$)/u.test(
      query,
    ) ||
    /(?:^| )(?:choos(?:e|ing)|which|what|compare|كيف (?:اختار|نختار)|اي) (?:a |an |the )?(?:gift (?:set|box|hamper|basket)|(?:بوكس|طقم|صندوق|مجموعه) (?:ال)?هدايا)(?: |$)/u.test(
      query,
    ) ||
    shoppingQuestion.test(query);
  if (!giftCue && !addressedRecipient && !giftVisit.test(query)) return [];
  return positiveGiftProducts(query);
}

/** Keep chosen product terms in the order the shopper used them. */
export function searchGiftProductInterests(
  query: string,
): GiftProductInterest[] {
  const normalized = normalizeSearch(query);
  if (!normalized) return [];
  const words = normalized.split(" ");
  const hits = matches(normalized);
  const audience = new Set(recipients(words, hits));
  return productInterests(
    normalized,
    words,
    audience,
    childGift(normalized, audience, recipientAge(normalized, hits, audience)),
  );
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
  const audience = new Set(recipients(words, hits));
  const age = recipientAge(query, hits, audience);
  const child = childGift(query, audience, age);
  const products = productInterests(query, words, audience, child);
  const firstFather = query.match(firstFathersDay);
  const explicit =
    giftWords.test(query) ||
    shoppingQuestion.test(query) ||
    products.length > 0 ||
    firstFather?.[0].trim() === query;
  const allIntent = words.every(
    (word, index) =>
      incidentalWords.has(word) ||
      hits.some((hit) => hit.start <= index && hit.end > index),
  );
  // A sender's taste can appear in the same question as the actual recipient.
  // Keep it out of the guide results when the shopper names another addressee.
  const mentionedPeople = hits.filter(
    (hit) => recipientHit(hit) && hit.slug !== "for-oud-lovers",
  );
  const addressedPerson = [...audience].some(
    (hit) => mentionedPeople.includes(hit) && addressed(words, hit),
  );
  const backgroundPeople = mentionedPeople.filter(
    (hit) =>
      !audience.has(hit) ||
      (products.length &&
        addressedPerson &&
        !addressed(words, hit) &&
        /^(?:(?:who|really|also|usually|التي|الذي|اللي) )*(?:likes?|loves?|collects?|wears?|يحب|تحب|تفضل|يفضل)(?: |$)/u.test(
          words.slice(hit.end, hit.end + 5).join(" "),
        )),
  );
  const scores = new Map<string, number>();
  for (const hit of hits) {
    if (recipientHit(hit) && !audience.has(hit)) continue;
    if (backgroundPeople.includes(hit)) continue;
    if (
      [perfumeGuide, jewelleryGuide, "for-oud-lovers"].includes(hit.slug) &&
      backgroundPeople.some(
        (person) =>
          person.end <= hit.start &&
          /^(?:(?:who|really|also|usually|التي|الذي|اللي) ?)*$/u.test(
            words.slice(person.end, hit.start).join(" "),
          ),
      )
    )
      continue;
    const guide = guideBySlug.get(hit.slug)!;
    const specificallyAddressed =
      addressed(words, hit) &&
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
  // A first Father's Day is a gift for a new father when he is the recipient.
  // The calendar occasion remains available alongside that guidance.
  if (
    explicit &&
    scores.has("fathers-day") &&
    guideBySlug.has("for-new-father") &&
    firstFather &&
    [...audience].every(
      (hit) => hit.slug === "for-father" || hit.slug === "for-new-father",
    )
  ) {
    scores.delete("for-father");
    scores.set("for-new-father", 58);
  }
  // An explicitly stated age is more specific than a general niece or son page.
  if (
    age !== undefined &&
    age <= 19 &&
    (explicit || positiveGiftProducts(query).length > 0)
  ) {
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
  if (budget?.limit && (explicit || allIntent || budget.standalone)) {
    const slug = `under-${budget.limit}-aed`;
    if (guideBySlug.has(slug)) scores.set(slug, groupPriority.preferences + 3);
  }
  if (child) {
    for (const { guide } of Object.values(giftProductInterests))
      scores.delete(guide);
  }
  if (products.length) {
    // Three visible results can carry a recipient, occasion, and product.
    // City and price have their own navigation links in the shop.
    for (const [slug, score] of scores) {
      const group = guideBySlug.get(slug)?.group;
      if (
        (group === "family" || group === "people") &&
        !weakGender.has(slug) &&
        slug !== "for-oud-lovers"
      )
        scores.set(slug, Math.max(score, 39));
      else if (group === "occasion") scores.set(slug, Math.max(score, 36));
    }
    for (const product of products) {
      const slug = giftProductInterests[product].guide;
      if (guideBySlug.has(slug))
        scores.set(slug, Math.max(scores.get(slug) ?? 0, 34));
    }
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

/** Preserve an individual relative only when that person is the identified recipient. */
export function searchFamilyMember(
  query: string,
  guideSlug: string,
): GiftFamilyMemberKey | undefined {
  if (!giftFamilyMembers.some((member) => member.guide === guideSlug))
    return undefined;
  const value = normalizeSearch(query);
  if (!value) return undefined;
  const audience = recipients(value.split(" "), matches(value));
  const member = audience[0]?.member;
  return member &&
    audience.every((hit) => hit.slug === guideSlug && hit.member === member)
    ? member
    : undefined;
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
  return cue && !stockOrService.test(normalized) ? "/gifts" : undefined;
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
