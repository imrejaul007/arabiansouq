/**
 * Editorial box MOCKUPS, never photographs of real products.
 * Deterministically generates twenty distinct WebP tiles without network requests.
 * The merchant must replace these with actual product photos before launch.
 */
import { readFile, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const data = JSON.parse(
  await readFile(
    path.join(root, "data/ramadan-2027-gift-composition-plan.json"),
    "utf8",
  ),
);
const sets = data.sets;
if (!Array.isArray(sets) || sets.length !== 20) {
  throw new Error("Twenty tracked gift concepts are required");
}
const target = path.join(root, "public/images/gift-concepts");
await mkdir(target, { recursive: true });

function typeFor(sku) {
  if (sku.includes("BURNER")) return "burner";
  if (sku.includes("CHILD-GARMENT")) return "small-garment";
  if (
    sku.includes("ABAYA") ||
    sku.includes("JALABIYA") ||
    sku.includes("KAFTAN")
  )
    return "garment";
  if (sku.includes("BRACELET")) return "bracelet";
  if (sku.includes("NECKLACE")) return "necklace";
  if (sku.includes("TASBIH")) return "tasbih";
  if (sku.includes("MAJLIS") || sku.includes("BAKHOOR")) return "bakhoor";
  if (sku.includes("PERFUME-")) return "spray";
  if (
    sku.includes("MUSK") ||
    sku.includes("ATTAR") ||
    sku.includes("DEHN") ||
    sku.includes("DEHEN") ||
    sku.includes("HINDI")
  )
    return "oil";
  if (
    sku.includes("MURI") ||
    sku.includes("SSN") ||
    sku.includes("ZY-") ||
    sku.includes("BOL-")
  )
    return "wood";
  return "wood";
}
const motifs = {
  oil: '<rect x="92" y="41" width="54" height="101" rx="12" fill="url(#amber)" stroke="#a9783d" stroke-width="3"/><rect x="103" y="27" width="32" height="20" rx="4" fill="url(#gold)"/><ellipse cx="119" cy="27" rx="18" ry="7" fill="#bfa06b"/><rect x="103" y="75" width="32" height="41" rx="3" fill="#fff5e3" opacity=".45"/><circle cx="119" cy="91" r="10" fill="none" stroke="#d2ac72" stroke-width="2"/>',
  spray:
    '<rect x="80" y="44" width="82" height="98" rx="12" fill="url(#glass)" stroke="#c2a177" stroke-width="3"/><rect x="101" y="27" width="40" height="20" rx="2" fill="url(#gold)"/><rect x="111" y="19" width="20" height="10" rx="2" fill="#b59a72"/><rect x="95" y="75" width="52" height="34" rx="4" fill="#fff5e3" opacity=".56"/><circle cx="122" cy="92" r="9" fill="none" stroke="#b79a6e" stroke-width="2"/>',
  wood: '<ellipse cx="122" cy="126" rx="72" ry="21" fill="#a7815d"/><path d="M61 126L70 74Q123 58 173 74L185 126Z" fill="#dac5a5" stroke="#a1835f" stroke-width="3"/><ellipse cx="122" cy="74" rx="52" ry="16" fill="#5e3c29"/><path d="M91 69L111 54L120 62L102 78M122 72L146 53L159 62L134 81M82 82L102 67L109 79L91 91M126 86L156 73L165 85L138 97" fill="#a37240" stroke="#543720" stroke-width="3" stroke-linejoin="round"/>',
  garment:
    '<path d="M102 29L76 49L47 109L79 124L89 106L89 152L153 152L153 106L163 124L196 109L167 49L142 29L127 46L119 56Z" fill="url(#fabric)" stroke="#bc985e" stroke-width="3"/><path d="M101 33L120 60L143 33M119 62L119 146M84 115L98 115M143 115L157 115" stroke="#d4ad75" stroke-width="3" fill="none"/><path d="M106 61L106 141M132 61L132 141" stroke="#8d5b49" opacity=".46" stroke-width="2"/>',
  "small-garment":
    '<path d="M106 46L89 56L67 98L93 109L103 100L100 141L143 141L140 100L154 109L177 98L155 56L139 46L122 64Z" fill="#e6c5bb" stroke="#be956e" stroke-width="3"/><path d="M106 49L122 64L139 49M121 69L121 135" fill="none" stroke="#bd7d8d" stroke-width="3"/>',
  necklace:
    '<path d="M63 45C66 147 176 147 179 45" fill="none" stroke="#d1a446" stroke-width="6"/><path d="M113 122L122 108L133 122L124 143Z" fill="url(#gold)" stroke="#ac853d" stroke-width="2"/><circle cx="122" cy="122" r="5" fill="#fff7e3"/>',
  bracelet:
    '<ellipse cx="122" cy="93" rx="51" ry="47" fill="none" stroke="#cba047" stroke-width="14"/><ellipse cx="122" cy="93" rx="32" ry="29" fill="none" stroke="#f9eac3" stroke-width="3"/><circle cx="166" cy="94" r="9" fill="#f8e6bb" stroke="#a98241" stroke-width="2"/><circle cx="79" cy="94" r="9" fill="#f8e6bb" stroke="#a98241" stroke-width="2"/>',
  tasbih:
    Array.from({ length: 19 }, (_, i) => {
      const angle = (i * 2 * Math.PI) / 19;
      return (
        '<circle cx="' +
        (122 + 49 * Math.cos(angle)).toFixed(1) +
        '" cy="' +
        (95 + 42 * Math.sin(angle)).toFixed(1) +
        '" r="7" fill="#8a5435" stroke="#c79d68" stroke-width="2"/>'
      );
    }).join("") +
    '<path d="M122 135L122 155L113 166L122 157L131 166L122 155" fill="#ba8d55" stroke="#b7834b" stroke-width="2"/>',
  bakhoor:
    '<ellipse cx="121" cy="128" rx="75" ry="18" fill="#a88555"/><path d="M54 75L68 122Q120 144 176 122L190 75Z" fill="#d2b183" stroke="#a98a55" stroke-width="3"/><ellipse cx="122" cy="76" rx="68" ry="18" fill="#5c3b2e"/><path d="M83 81L91 63L110 69L111 86Z M118 79L131 58L150 73L146 86Z M155 79L164 65L176 79Z" fill="#39241e" stroke="#725344" stroke-width="3"/>',
  burner:
    '<path d="M68 58L78 112Q120 143 166 112L176 58Z" fill="url(#gold)" stroke="#9b7739" stroke-width="4"/><ellipse cx="122" cy="58" rx="54" ry="14" fill="#5e3f29" stroke="#ba9251" stroke-width="4"/><path d="M122 129L122 156M83 159L163 159" stroke="#a7834a" stroke-width="9" stroke-linecap="round"/><path d="M94 79L103 95L113 79L122 95L133 79L144 95L153 79" fill="none" stroke="#fff2c9" stroke-width="3"/>',
};

function svgFor(set, index) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(set.slug))
    throw new Error("Invalid gift concept slug");
  const types = set.components
    .flatMap((component) =>
      Array.from({ length: Math.min(component.quantity, 5) }, () =>
        typeFor(component.sku),
      ),
    )
    .slice(0, 6);
  const cols = types.length === 4 ? 2 : Math.min(types.length, 3);
  const rows = Math.ceil(types.length / cols);
  const slotW = cols === 1 ? 260 : cols === 2 ? 247 : 185;
  const slotH = rows === 1 ? 287 : 165;
  const gap = 14;
  const groupW = cols * slotW + (cols - 1) * gap;
  const groupH = rows * slotH + (rows - 1) * gap;
  const left = (800 - groupW) / 2;
  const top = 352 + (320 - groupH) / 2;
  const color =
    index % 3 === 0 ? "#281e22" : index % 3 === 1 ? "#59402e" : "#562b38";
  const slots = types
    .map((type, i) => {
      const row = Math.floor(i / cols);
      const x = left + (i % cols) * (slotW + gap);
      const y = top + row * (slotH + gap);
      const scale = Math.min(slotW / 242, slotH / 178);
      const motifX = (slotW - 242 * scale) / 2;
      const motifY = (slotH - 178 * scale) / 2;
      return (
        '<g transform="translate(' +
        x +
        " " +
        y +
        ')">' +
        '<rect width="' +
        slotW +
        '" height="' +
        slotH +
        '" rx="18" fill="#fffaf0" stroke="#d9c59b" stroke-width="3"/>' +
        '<g transform="translate(' +
        motifX +
        " " +
        motifY +
        ") scale(" +
        scale +
        ')">' +
        (motifs[type] || motifs.oil) +
        "</g>" +
        "</g>"
      );
    })
    .join("");
  const gradients =
    '<defs><radialGradient id="bg"><stop offset="0" stop-color="#fffdf8"/><stop offset="1" stop-color="#e6d7c3"/></radialGradient>' +
    '<linearGradient id="gold" x2="1" y2="1"><stop stop-color="#ffeab8"/><stop offset=".5" stop-color="#bf9854"/><stop offset="1" stop-color="#f4d898"/></linearGradient>' +
    '<linearGradient id="amber" x2="0" y2="1"><stop stop-color="#f4c56e"/><stop offset=".6" stop-color="#8a4327"/><stop offset="1" stop-color="#4c201d"/></linearGradient>' +
    '<linearGradient id="glass" x2="0" y2="1"><stop stop-color="#ead8b3" stop-opacity=".8"/><stop offset=".6" stop-color="#bd8a57"/><stop offset="1" stop-color="#704642"/></linearGradient>' +
    '<linearGradient id="fabric" x2="0" y2="1"><stop stop-color="' +
    color +
    '"/><stop offset="1" stop-color="#130f13"/></linearGradient>' +
    '<filter id="shadow"><feGaussianBlur stdDeviation="13"/></filter></defs>';
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">' +
    gradients +
    '<rect width="800" height="800" fill="url(#bg)"/>' +
    '<ellipse cx="400" cy="733" rx="298" ry="38" fill="#77614f" opacity=".25" filter="url(#shadow)"/>' +
    '<path d="M102 269L146 92Q400 37 655 92L698 269Z" fill="#4c1021" stroke="#c8a165" stroke-width="7"/>' +
    '<path d="M145 230L171 115Q400 71 626 115L654 230Z" fill="#671c2d" stroke="#b49361" stroke-width="3"/>' +
    '<path d="M183 196Q400 126 618 196M240 145Q400 102 558 145" fill="none" stroke="#c39a5e" stroke-width="3" opacity=".75"/>' +
    '<circle cx="399" cy="168" r="24" fill="none" stroke="#c6a56b" stroke-width="4"/>' +
    '<path d="M387 169L400 150L412 169L400 188Z" fill="none" stroke="#dbba80" stroke-width="3"/>' +
    '<rect x="81" y="286" width="638" height="418" rx="22" fill="#5e142b" stroke="#b9965c" stroke-width="8"/>' +
    '<rect x="107" y="312" width="586" height="364" rx="16" fill="#efe2c6" stroke="#e1c79a" stroke-width="4"/>' +
    slots +
    '<path d="M81 673H719V706Q400 745 81 706Z" fill="#6e1730" stroke="#ba915b" stroke-width="3"/>' +
    '<path d="M354 713L400 686L444 713L417 729L399 720L382 729Z" fill="#a56550" stroke="#e6b987" stroke-width="2"/>' +
    '<rect x="212" y="759" width="376" height="25" rx="12" fill="#fff7e8" opacity=".95"/>' +
    '<text x="400" y="776" font-family="sans-serif" font-size="14" letter-spacing="2" text-anchor="middle" fill="#7b5361">CONCEPT MOCKUP · NOT A PRODUCT PHOTO</text>' +
    "</svg>"
  );
}
const seen = new Set();
for (const [index, set] of sets.entries()) {
  if (seen.has(set.slug)) throw new Error("Duplicate gift concept");
  seen.add(set.slug);
  const svg = svgFor(set, index);
  const out = path.join(target, set.slug + ".webp");
  await sharp(Buffer.from(svg)).webp({ quality: 82, effort: 5 }).toFile(out);
}
console.log(
  "Generated " + sets.length + " distinct non-photographic gift mockups",
);
