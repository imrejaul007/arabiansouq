import type { GiftProductInterest } from "./gift-product-interests";

// Inputs are already normalized by gift search. Keep Arabic grammatical prefixes
// on a product noun, and require whole words in both languages.
const arabic = (noun: string) =>
  "(?:[وف]?(?:[بكل]?(?:ال)?|لل))(?:" + noun + ")";
const terms: Record<GiftProductInterest, string> = {
  tasbih:
    "tasb(?:ee|i)hs?|m[iea]sba(?:h|ha|hah)s?|s[uei]bhas?|prayer beads?|" +
    arabic("مسباح|مسابيح|مسبحه|مسابح|سبحه|سبح|حبات التسبيح"),
  "gift-set":
    "(?:(?:perfume|fragrance|oud|attar|bakhoor|jewell?ery|prayer bead|tasbih) )?(?:gift (?:sets?|box(?:es)?|hampers?|baskets?)|(?:perfume|fragrance) sets?|(?:filled|curated) gift box(?:es)?|hampers?)|" +
    arabic(
      "(?:اطقم|طقم|بوكس|بوكسات|مجموعه|مجموعات|صندوق|صناديق|علبه|علب|سله|سلال) (?:ال)?(?:هدايا|هديه|عطور|عطريه)|بوكس هدايا جاهز",
    ),
  abaya: "abayas?|abayahs?|" + arabic("عبايه|عبايا|عبايات|عباءه|عباءات"),
  jalabiya:
    "j[ae]ll?[ae]b(?:i?yy?a|ey?a|ias?)s?|galabeyas?|" +
    arabic("جلابيه|جلابيات"),
  bakhoor: "b[au]kh(?:oo|ou|u)rs?|dukh(?:oo|ou|u)n|" + arabic("بخور|دخون"),
  "dehn-al-oud":
    "(?:dehn|dahn|dhan|duhn|dhen) ?(?:(?:al|el) ?)?oudh?(?: perfume oils?)?|oudh? oils?|" +
    arabic("(?:عطر )?دهن ?(?:ال)?عود|زيت (?:ال)?عود"),
  oud:
    "(?:oudh?|agarwood) (?:wood|chips?|pieces?)|wood chips? of oudh?|" +
    arabic("(?:خشب|اخشاب|رقائق|قطع|اعواد|كسر) (?:ال)?عود|عود (?:ال)?خشب"),
  attar:
    "(?:attars?|ittars?)(?: perfume oils?)?|" + arabic("عطر زيتي|عطور زيتيه"),
  perfume: "perfumes?|fragrances?|" + arabic("عطر|عطور"),
  jewellery:
    "jewell?ery|necklaces?|pendants?|earrings?|bracelets?|rings?|" +
    arabic("مجوهرات|حلي|سلسال|قلاده|اقراط|خاتم|سوار|اسواره|اسوره"),
};
const termPatterns = (Object.keys(terms) as GiftProductInterest[]).map(
  (key) => ({
    key,
    pattern: new RegExp("(?<!\\S)(?:" + terms[key] + ")(?!\\S)", "gu"),
  }),
);

const excludeBefore =
  /(?:^| )(?:(?:no|not|nor|except|excluding|without|avoid|avoids|avoiding|instead of|rather than|other than|anything but|free from|allergic to|dislikes?|hates?|doesnt (?:like|want|wear)|dont (?:like|want|wear)|(?:doesnt|dont|does not|do not) (?:include|contain)|do not (?:like|want)|isnt into)(?: (?:a|an|the|any|some|more|another|wearing|buying|burning|black|embroidered|floral|of|kind|type)){0,3}|(?:[وف]?(?:بدون|دون|بلا|غير|بدل)|الا|باستثناء|تجنب|تجنبي|اتجنب|بعيدا عن|مو|مب|مش|ما ابي|ما ابغي|ما ابغى|ما اريد|لا يشمل|لا تشمل|لا يحتوي علي|لا تحتوي علي|ما فيه|ما فيها|ما تحب|ما يحب|لا تحب|لا يحب|لا تريد|لا يريد|لا اريد)(?: اي| شراء)?)$/u;
const tasteBefore =
  /(?:^| )(?:(?:likes?|loves?|prefers?|enjoys?|collects?|wears?|already (?:owns?|has)|interested in|fan of|favourite|favorite)(?: (?:a|an|the|wearing|buying|burning|black|embroidered|rose|floral|traditional|strong)){0,3}|(?:يحب|تحب|احب|يفضل|تفضل|يجمع|تجمع|يلبس|تلبس|[ولب]?(?:محب|محبي|عاشق|عشاق|محبه|عاشقه)))$/u;
const rememberAlternative =
  /^(?:(?:gift|present|هديه) )?(?:and|or|nor|and or|و|او|ولا|و لا)(?: (?:a|an|the|some|any))?$/u;

const avoidSmoke =
  /(?:^| )(?:smoke free|smokeless|smoke sensitive|sensitive to smoke|avoids? (?:any )?smoke|cannot tolerate smoke|cant tolerate smoke|without (?:any )?(?:smoke|burning)|no (?:smoke|burning)|(?:[وف]?(?:بدون|بلا|دون)) (?:دخان|تدخين|حرق|تبخير)|(?:ما|لا) (?:يحبون|يحب|تحب|يتحمل|يتحملون|تتحمل) (?:ال)?دخان|حساسيه من (?:ال)?دخان)(?= |$)/u;
const avoidScent =
  /(?:^| )(?:scent free|fragrance free|perfume free|unscented|without fragrance|(?:بلا|دون|بدون) (?:رائحه|روائح))(?= |$)/u;

type ProductTerm = { key: GiftProductInterest; start: number; end: number };

/** Only call after establishing that the shopper is asking about a gift. */
export function positiveGiftProducts(query: string): GiftProductInterest[] {
  // A box for wrapping a present and a filled gift set are different purchases.
  if (
    /(?:^| )(?:empty (?:gift )?(?:box(?:es)?|hampers?|baskets?)|(?:gift )?box(?:es)? (?:to (?:hold|wrap|put|pack)|for (?:wrapping|packaging))|(?:gift )?box(?:es)? (?:dimensions|measurements)|gift box(?:es)? for (?:an? |the |my |her |his )?(?:necklace|bracelet|earrings|ring|watch|perfume bottle|bottle of perfume|tasbih)(?= |$)|(?:صندوق|علبه|بوكس|علب|صناديق)(?: (?:ال)?(?:هديه|هدايا))? (?:فارغه?|فاضيه?|للتغليف)|(?:تغليف|قياسات|ابعاد|مقاس) (?:ال)?(?:بوكس|صندوق|علبه))(?: |$)/u.test(
      query,
    )
  )
    return [];
  const matches: ProductTerm[] = [];
  for (const { key, pattern } of termPatterns) {
    for (const match of query.matchAll(pattern)) {
      matches.push({
        key,
        start: match.index,
        end: match.index + match[0].length,
      });
    }
  }
  matches.sort((a, b) => a.start - b.start || b.end - a.end);
  const included = new Set<GiftProductInterest>();
  const ruledOut = new Set<GiftProductInterest>();
  let lastEnd = -1;
  let previousExcluded = false;
  let previousTaste = false;
  let setComponent = false;
  let precedingProduct: GiftProductInterest | undefined;
  let unmatchedAlternative = false;
  for (const { key, start, end } of matches) {
    if (start < lastEnd) continue; // عطر زيتي is one attar, not a second perfume.
    const before = query.slice(0, start).trimEnd();
    const after = query.slice(end).trimStart();
    // "Flowers or an abaya" leaves a choice open. Keep this distinct from
    // "attar or perfume", where both options can be carried to the enquiry.
    if (
      /(?:^| )(?:or|او|ولا)(?: (?:a|an|the|some))?$/.test(before) &&
      !matches.some(
        (m) =>
          m.end <= start &&
          rememberAlternative.test(query.slice(m.end, start).trim()),
      )
    )
      unmatchedAlternative = true;
    if (
      /^(?:or|او|ولا)(?: |$)/.test(after) &&
      !matches.some(
        (m) =>
          m.start >= end &&
          rememberAlternative.test(query.slice(end, m.start).trim()),
      )
    )
      unmatchedAlternative = true;
    const separator = query.slice(lastEnd, start).trim();
    const joinedArabic = separator === "" && query[start] === "و";
    // A named oil inside a set is a component, while “a set or an oil” is a choice.
    setComponent =
      (precedingProduct === "gift-set" &&
        /^(?:of|with|containing|including|فيه|فيها|بداخله|تضم|يضم|يحتوي علي)(?: (?:a|an|the))?$/u.test(
          separator,
        )) ||
      (setComponent &&
        (/^and(?: an?| the)?$|^و$/u.test(separator) || joinedArabic));
    precedingProduct = key;
    const excluded: boolean =
      excludeBefore.test(before) ||
      /^(?:free|is (?:out|excluded)|isnt an option)(?= |$)/u.test(after) ||
      (previousExcluded &&
        (rememberAlternative.test(separator) || joinedArabic));
    const taste: boolean =
      tasteBefore.test(before) ||
      /^(?:lovers?|loving|enthusiasts?|collectors?|fans?)(?= |$)/u.test(
        after,
      ) ||
      (previousTaste && (rememberAlternative.test(separator) || joinedArabic));
    previousTaste = taste;
    previousExcluded = excluded;
    lastEnd = end;
    if (excluded) {
      ruledOut.add(key);
      continue;
    }
    if (
      taste ||
      setComponent ||
      (key === "tasbih" &&
        (/(?:^| )(?:digital|electronic|app|عداد|الكتروني|تطبيق)(?: (?:for|ل))?$/.test(
          before,
        ) ||
          /^(?:counter|app|application|digital|electronic|الكترونيه|رقميه)(?= |$)/u.test(
            after,
          ))) ||
      /(?:^| )(?:notes? of|scent of|smells like|scented with|برائحه|بريحه|بنفحات)$/u.test(
        before,
      ) ||
      /^(?:scented|inspired) (?:perfume|fragrance)(?= |$)/u.test(after) ||
      /^(?:sizes?|sizing|size unknown|مقاس)(?= |$)/u.test(after) ||
      /(?:^| )(?:size of (?:the|her|his|my)|مقاس|قياس)$/u.test(before) ||
      (avoidSmoke.test(query) && (key === "bakhoor" || key === "oud")) ||
      (avoidScent.test(query) &&
        ["perfume", "attar", "dehn-al-oud", "bakhoor", "oud"].includes(key))
    )
      continue;
    included.add(key);
  }
  const choices = [...included].filter((key) => !ruledOut.has(key));
  return unmatchedAlternative && choices.length === 1 ? [] : choices;
}
