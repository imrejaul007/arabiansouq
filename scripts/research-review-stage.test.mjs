import test from "node:test";
import assert from "node:assert/strict";
import {generateKeyPairSync,sign} from "node:crypto";
import {nativeInventory,stageResearch,digest,approvalBytes} from "./research-review-stage.mjs";
const today="2026-12-27";
const roles=["technical","editorial","language-en","language-ar"];
const kp=roles.map(role=>({...generateKeyPairSync("ed25519"),role}));
const trust=Object.fromEntries(kp.map(({role,publicKey})=>["fixture-"+role,{role,active:true,qualification:"Synthetic test only; not a real qualification",publicKey:publicKey.export({type:"spki",format:"pem"})}]));
function bundle() {
 const records=nativeInventory(), related=records.filter(a=>a.editorialStatus==="reviewed").slice(0,2).map(a=>a.slug);
 const bilingual=(en,ar)=>({en,ar});
 const sections=Array.from({length:5},(_,i)=>({heading:bilingual("Synthetic heading "+i,"عنوان تجريبي "+i),paragraphs:Array.from({length:2},(_,j)=>bilingual(("Synthetic example words for structural evaluation only with no real commercial assertions. ").repeat(4)+i+j,("مثال اصطناعي لا يتضمن أي ادعاء تجاري حقيقي لاختبار البنية فقط. ").repeat(3)+i+j))}));
 sections.at(-1).heading=bilingual("Question and answer","سؤال وجواب");
 const guide={slug:"synthetic-offline-review-fixture",topic:"oud",category:"oud",title:bilingual("Synthetic fixture never intended for publication","عنوان اصطناعي لا يجوز نشره"),excerpt:bilingual("Synthetic direct answer for a private offline structural test only.","إجابة تجريبية لا يجوز استخدامها للنشر التجاري."),image:records.find(a=>a.topic==="oud").image,readingMinutes:4,sample:false,editorialStatus:"research_draft",relatedProducts:[],relatedGuides:related,sources:[{label:"Synthetic reference A",url:"https://example.org/a"},{label:"Synthetic reference B",url:"https://example.net/b"}],sections};
 const slots=["title","excerpt",...sections.flatMap((s,i)=>["section."+i+".heading",...s.paragraphs.map((_,j)=>"section."+i+".paragraph."+j)])];
 return {version:1,guide,authorId:"fixture-author",writtenAt:today,updatedAt:today,reviewDueAt:"2027-01-27",imageRights:{reference:"synthetic only",sha256:"a".repeat(64),scope:guide.image},claims:slots.map(slot=>({slot,limitations:bilingual("Synthetic scope only","نطاق تجريبي فقط"),sources:[{url:guide.sources[0].url,issuer:"synthetic",locator:"example section",checkedAt:today}]}))};
}
function receipts(payload, overrides={}) {
 return kp.map(({role,privateKey})=>{
  const a={role,reviewerId:"fixture-"+role,payloadDigest:digest(payload),reviewedAt:today,expiresAt:"2027-01-10",decision:"approved",...overrides[role]};
  return {...a,signature:sign(null,approvalBytes(a),privateKey).toString("base64")};
 });
}
test("native 105 preserved and exact four-role synthetic receipts yield draft-only projection",()=>{
 const p=bundle(),before=digest(nativeInventory()),r=stageResearch(p,receipts(p),trust,today);
 assert.equal(r.publicRelease,false);assert.equal(r.index,false);assert.equal(r.follow,false);assert.equal(r.articleStructuredData,null);assert.equal(r.guide.editorialStatus,"research_draft");assert.equal(r.eligibleForAdditionalReleaseReview,true);assert.equal(digest(nativeInventory()),before);assert.ok(!JSON.stringify(r).includes("fixture-author"));
});
test("reject signed but invalid payloads",()=>{
 for(const mutate of [
 p=>p.guide.slug=nativeInventory()[0].slug,
 p=>p.guide.title=nativeInventory()[0].title,
 p=>p.guide.editorialStatus="reviewed",
 p=>p.guide.relatedProducts=["fake"],
 p=>p.guide.sections[0].paragraphs[0].ar="English only",
 p=>p.guide.sources[0].url="http://example.org/a",
 p=>p.claims.pop(),
 p=>p.claims[0].sources[0].checkedAt="2026-12-28",
 p=>p.updatedAt="2026-02-30",
 p=>p.guide.image="/images/not-native.webp",
 p=>p.imageRights.scope="/not-the-image",
 p=>p.guide.relatedGuides=[nativeInventory().find(a=>a.editorialStatus==="research_draft").slug,"unknown"],
 p=>p.guide.sections.at(-1).heading.en="Not a FAQ",
 ]) {const p=bundle();mutate(p);assert.throws(()=>stageResearch(p,receipts(p),trust,today));}
});
test("reject mutated, missing, expired, self-approved, reused, or untrusted approvals",()=>{
 const p=bundle(),r=receipts(p);let v=structuredClone(p);v.guide.excerpt.en+=" Changed.";assert.throws(()=>stageResearch(v,r,trust,today));assert.throws(()=>stageResearch(p,r.slice(1),trust,today));
 assert.throws(()=>stageResearch(p,receipts(p,{"technical":{reviewerId:p.authorId}}),trust,today));
 assert.throws(()=>stageResearch(p,receipts(p,{"technical":{expiresAt:"2026-12-26"}}),trust,today));
 assert.throws(()=>stageResearch(p,r,{...trust,"fixture-technical":{...trust["fixture-technical"],active:false}},today));
 assert.throws(()=>stageResearch(p,[...r.slice(0,3),r[0]],trust,today));
 assert.throws(()=>stageResearch(p,[{...r[0],signature:r[1].signature},...r.slice(1)],trust,today));
 assert.throws(()=>stageResearch(p,r,{},today));
});
