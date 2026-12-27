// Offline private review adapter. Never imported by the application or sitemap.
import { createHash, createPublicKey, verify } from "node:crypto";
import { readFileSync } from "node:fs";
const GROUPS = ["ramadan", "oud", "fragrance", "fashion", "jewellery", "gift-sets", "uae-guides"];
const ROLES = ["technical", "editorial", "language-en", "language-ar"];
const keys = (obj, names) => !!obj && typeof obj === "object" && !Array.isArray(obj) &&
  Object.keys(obj).sort().join("|") === [...names].sort().join("|");
const text = (v, n = 1) => typeof v === "string" && v.trim().length >= n && v.length <= 20000;
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const day = v => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) &&
  Number.isFinite(Date.parse(v + "T00:00:00Z")) && new Date(v+"T00:00:00Z").toISOString().slice(0,10) === v;
const requireThat = (ok, reason) => { if (!ok) throw new Error("Staging denied: "+reason); };
export function canonicalJSON(v) {
  if (v === null || typeof v === "string" || typeof v === "boolean" || Number.isSafeInteger(v)) return JSON.stringify(v);
  if (Array.isArray(v)) return "["+v.map(canonicalJSON).join(",")+"]";
  requireThat(v && Object.getPrototypeOf(v) === Object.prototype, "non-JSON or non-integer content");
  return "{"+Object.keys(v).sort().map(k=>JSON.stringify(k)+":"+canonicalJSON(v[k])).join(",")+"}";
}
export const digest = v => createHash("sha256").update(canonicalJSON(v)).digest("hex");
const normalized = v => v.normalize("NFKC").replace(/\s+/g," ").trim().toLocaleLowerCase("en");
const bilingual = (v,n=1) => keys(v,["en","ar"])&&text(v.en,n)&&text(v.ar,n)&&/[A-Za-z]/.test(v.en)&&/[\u0600-\u06ff]/.test(v.ar)&&normalized(v.en)!==normalized(v.ar);
const safeSource = v => { try {const u=new URL(v);return u.protocol==="https:"&&!u.username&&!u.password&&!u.hostname.endsWith(".internal")&&!u.hostname.endsWith(".local")&&u.hostname!=="localhost"&&!u.port&&!/^\d/.test(u.hostname)&&!u.hostname.includes(":");} catch{return false;} };
export function nativeInventory() {
  const records=GROUPS.flatMap(topic=>JSON.parse(readFileSync(new URL("../src/lib/research/"+topic+".json",import.meta.url),"utf8")).map(a=>({...a,topic})));
  requireThat(records.length===105&&new Set(records.map(a=>a.slug)).size===105&&records.filter(a=>a.editorialStatus==="reviewed").length===20,"native inventory changed; re-audit and extend verifier before staging");
  return records;
}
function validate(payload, records, today) {
  requireThat(keys(payload,["version","guide","authorId","writtenAt","updatedAt","reviewDueAt","imageRights","claims"]),"payload shape");
  requireThat(payload.version===1&&text(payload.authorId)&&day(payload.writtenAt)&&day(payload.updatedAt)&&day(payload.reviewDueAt)&&payload.writtenAt<=payload.updatedAt&&payload.updatedAt<=today&&today<=payload.reviewDueAt,"dates or author");
  const g=payload.guide;
  requireThat(keys(g,["slug","category","topic","title","excerpt","image","readingMinutes","sample","editorialStatus","relatedProducts","relatedGuides","sources","sections"]),"native guide shape");
  requireThat(typeof g.slug==="string"&&slugPattern.test(g.slug)&&g.slug.length<=120&&GROUPS.includes(g.topic)&&records.some(a=>a.topic===g.topic&&a.category===g.category),"slug/topic/category");
  requireThat(bilingual(g.title,12)&&bilingual(g.excerpt,35)&&!records.some(a=>a.slug===g.slug||["en","ar"].some(l=>normalized(a.title[l])===normalized(g.title[l])||normalized(a.excerpt[l])===normalized(g.excerpt[l]))),"collision or incomplete bilingual title/answer");
  requireThat(g.sample===false&&g.editorialStatus==="research_draft"&&Array.isArray(g.relatedProducts)&&g.relatedProducts.length===0,"must stay non-commercial draft");
  requireThat(Number.isInteger(g.readingMinutes)&&g.readingMinutes>=1&&g.readingMinutes<=40&&records.some(a=>a.image===g.image)&&keys(payload.imageRights,["reference","sha256","scope"])&&text(payload.imageRights.reference)&&/^[a-f0-9]{64}$/.test(payload.imageRights.sha256)&&payload.imageRights.scope===g.image,"image rights/reading time");
  requireThat(Array.isArray(g.relatedGuides)&&g.relatedGuides.length>=2&&new Set(g.relatedGuides).size===g.relatedGuides.length&&g.relatedGuides.every(s=>records.some(a=>a.slug===s&&a.editorialStatus==="reviewed")),"related guide");
  requireThat(Array.isArray(g.sources)&&g.sources.length>=2&&g.sources.every(s=>keys(s,["label","url"])&&text(s.label)&&safeSource(s.url))&&new Set(g.sources.map(s=>s.url)).size===g.sources.length,"source URLs");
  requireThat(Array.isArray(g.sections)&&g.sections.length>=5&&g.sections.every(s=>keys(s,["heading","paragraphs"])&&bilingual(s.heading)&&Array.isArray(s.paragraphs)&&s.paragraphs.length&&s.paragraphs.every(p=>bilingual(p,20))),"full native bilingual sections");
  requireThat(g.sections.flatMap(s=>s.paragraphs).map(p=>p.en).join(" ").trim().split(/\s+/).length>=300&&g.sections.flatMap(s=>s.paragraphs).map(p=>p.ar).join(" ").length>=500,"body length");
  // FAQ is rendered as ordinary final native section; no fabricated FAQ schema.
  requireThat(g.sections.at(-1).heading.en==="Question and answer"&&g.sections.at(-1).heading.ar==="سؤال وجواب"&&g.sections.at(-1).paragraphs.length>=2,"explicit bilingual question and answer");
  const slots=["title","excerpt",...g.sections.flatMap((s,i)=>["section."+i+".heading",...s.paragraphs.map((_,j)=>"section."+i+".paragraph."+j)])];
  requireThat(Array.isArray(payload.claims)&&payload.claims.length===slots.length&&new Set(payload.claims.map(c=>c.slot)).size===slots.length&&payload.claims.every(c=>keys(c,["slot","sources","limitations"])&&slots.includes(c.slot)&&bilingual(c.limitations)&&Array.isArray(c.sources)&&c.sources.length>0&&c.sources.every(s=>keys(s,["url","issuer","locator","checkedAt"])&&g.sources.some(x=>x.url===s.url)&&text(s.issuer)&&text(s.locator)&&day(s.checkedAt)&&s.checkedAt<=payload.updatedAt)),"claim-source coverage");
}
export function approvalBytes(approval) { return Buffer.from(canonicalJSON(approval),"utf8"); }
export function stageResearch(payload,receipts,trust,today=new Date().toISOString().slice(0,10)) {
  requireThat(day(today),"clock format");
  const records=nativeInventory();
  validate(payload,records,today);
  requireThat(Array.isArray(receipts)&&receipts.length===ROLES.length&&new Set(receipts.map(r=>r?.role)).size===ROLES.length&&new Set(receipts.map(r=>r?.reviewerId)).size===ROLES.length&&trust&&typeof trust==="object","four distinct role receipts");
  const payloadDigest=digest(payload), usedKeys=new Set();
  for (const receipt of receipts) {
    requireThat(keys(receipt,["role","reviewerId","payloadDigest","reviewedAt","expiresAt","decision","signature"])&&ROLES.includes(receipt.role)&&text(receipt.reviewerId)&&receipt.reviewerId!==payload.authorId&&receipt.payloadDigest===payloadDigest&&receipt.decision==="approved"&&day(receipt.reviewedAt)&&day(receipt.expiresAt)&&payload.updatedAt<=receipt.reviewedAt&&receipt.reviewedAt<=today&&today<=receipt.expiresAt&&receipt.expiresAt<=payload.reviewDueAt,"signature scope/date/role");
    const reviewer=Object.hasOwn(trust,receipt.reviewerId)?trust[receipt.reviewerId]:null;
    requireThat(reviewer&&reviewer.active===true&&reviewer.role===receipt.role&&text(reviewer.qualification)&&text(reviewer.publicKey),"external qualified reviewer trust");
    const pub=createPublicKey(reviewer.publicKey);
    const fingerprint=createHash("sha256").update(pub.export({type:"spki",format:"der"})).digest("hex");
    requireThat(pub.asymmetricKeyType==="ed25519"&&!usedKeys.has(fingerprint),"distinct Ed25519 keys");
    usedKeys.add(fingerprint);
    const {signature,...approval}=receipt;
    requireThat(typeof signature==="string"&&/^[A-Za-z0-9+/]{86}==$/.test(signature)&&verify(null,approvalBytes(approval),pub,Buffer.from(signature,"base64")),"invalid signed receipt");
  }
  // No file or route writes, no promotion and no private receipt projection.
  return {mode:"offline-review-only",eligibleForAdditionalReleaseReview:true,publicRelease:false,index:false,follow:false,articleStructuredData:null,guide:structuredClone(payload.guide)};
}
