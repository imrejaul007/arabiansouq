import test from "node:test";
import assert from "node:assert/strict";
import {
  orderingFaq,
  briefChat,
  chatNumber,
  selectionChats,
} from "../src/lib/enquiry-chat";
const phone = "971500000000";
test("reject invalid destinations and empty selections", () => {
  assert.equal(chatNumber("+" + phone), phone);
  for (const value of ["+0" + phone, "123", "+12345678?text=foo", undefined]) {
    assert.equal(chatNumber(value), undefined);
    assert.deepEqual(selectionChats(value, "ar", ["a"]), []);
  }
  assert.deepEqual(selectionChats(phone, "en", []), []);
});
test("gift draft includes only approved fields and preserves bilingual free text", () => {
  const f = new FormData();
  for (const [k, v] of Object.entries({
    email: "private@example.org",
    requestId: "sensitive",
    quantity: "30",
    city: "دبي",
    requestedDate: "2027-01-20",
    unitBudget: "400",
    message: "عود & مسك + #1",
    intent: "order",
  }))
    f.set(k, v);
  const link = new URL(briefChat(phone, "ar", "هدية", f, false)!);
  assert.equal(link.pathname, "/" + phone);
  assert.equal(link.searchParams.size, 1);
  const message = link.searchParams.get("text")!;
  for (const value of ["دبي", "30", "2027-01-20", "400", "عود & مسك + #1"])
    assert.ok(message.includes(value));
  assert.doesNotMatch(message, /private|sensitive|أود طلب/);
  assert.match(
    decodeURIComponent(briefChat(phone, "en", "12 g", f, true)!),
    /like to order.*\n12 g\nQuantity · 30/,
  );
});
test("long Arabic shortlists split by encoded size without dropping pieces", () => {
  const items = Array.from(
    { length: 24 },
    (_, i) => "قطعة من مجموعة العود المميزة رقم " + i,
  );
  const groups = selectionChats(phone, "ar", items);
  assert.ok(groups.length > 1);
  assert.deepEqual(
    groups.flatMap((g) => g.lines),
    items,
  );
  for (const g of groups) assert.ok(g.href!.length <= 1850);
});

test("FAQ reflects checkout and preserves custom merchant copy", () => {
  const original =
    "Can I place a paid order now? Arabian SouQ is preparing its live assortment. The public checkout remains disabled until actual available inventory, seller policies, delivery fees and processor verification are complete. A preview product or a zero-stock listing is not a payable offer.";
  assert.match(orderingFaq(original, "en", false), /payment is closed/);
  assert.match(
    orderingFaq(original + "\n\nMore", "en", true),
    /Yes,.*\n\nMore$/,
  );
  assert.equal(orderingFaq("Custom answer", "en", false), "Custom answer");
});
