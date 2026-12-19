import fs from "node:fs";
import sharp from "sharp";

// The original vector is the canonical artwork. Never recreate or overwrite it.
const logo = fs.readFileSync("public/images/publisher-logo.svg");
const signature = fs.readFileSync("public/images/echo-buddha.svg");
const logoDataUrl = `data:image/svg+xml;base64,${signature.toString("base64")}`;
const logoImage = (x, y, size) => `<image href="${logoDataUrl}" x="${x}" y="${y}" width="${size}" height="${size*52/292}"/>`;
await sharp(logo).png({ compressionLevel: 9 }).toFile("public/images/publisher-logo.png");

// Derive browser and install icons from the same artwork, without stretching or cropping.
const small = Buffer.from(logo.toString().replace("M48 18", "M47 18").replace("L39 4L44 2", "L36 5L44 2").replace("59 52", "56 50").replace("43 48", "45 47"));
fs.writeFileSync("public/images/leaf.svg", small);
await sharp(logo).resize(512).png().toFile("public/images/buddha-brand-icon.png");
const faviconImages = [];
for (const size of [16, 32, 48, 96, 180, 192, 512]) {
  const file = size === 180 ? "apple-touch-icon.png"
    : size <= 96 ? `favicon-${size}x${size}.png` : `icon-${size}x${size}.png`;
  const icon = sharp(size <= 32 ? small : logo).resize(size, size);
  if (size >= 180) icon.flatten({ background: "#faf8f1" });
  const png = await icon.png({ compressionLevel: 9 }).toBuffer();
  fs.writeFileSync(`public/${file}`, png);
  if (size <= 48) faviconImages.push({size, png});
}
// ICO directories may contain PNG images; include all three actual favicon sizes.
const directory = Buffer.alloc(6 + faviconImages.length * 16);
directory.writeUInt16LE(1, 2);
directory.writeUInt16LE(faviconImages.length, 4);
let offset = directory.length;
for (const [index, { size, png }] of faviconImages.entries()) {
  const entry = 6 + index * 16;
  directory[entry] = size;
  directory[entry + 1] = size;
  directory.writeUInt16LE(1, entry + 4);
  directory.writeUInt16LE(32, entry + 6);
  directory.writeUInt32LE(png.length, entry + 8);
  directory.writeUInt32LE(offset, entry + 12);
  offset += png.length;
}
fs.writeFileSync("public/favicon.ico", Buffer.concat([directory, ...faviconImages.map(({png}) => png)]));

const sections = {
  default: ["Buddhism for everyday life", "Teachings, sources and practices"],
  learn: ["Learn Buddhism", "Teachings, terms and source studies"],
  meditation: ["Meditation", "Gentle guidance for your practice"],
  handbook: ["Buddhist Life & Practice", "The Echo Buddha Handbook"],
  quotes: ["Quotes & Reflections", "Original writing for everyday practice"]
};
for (const [name, [title, subtitle]] of Object.entries(sections)) {
  const leaf = logo.toString().match(/<path[^>]+>/)[0].replace("#174a40", "#dce7dc");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="#faf8f1"/>
    <g transform="translate(875 -40) scale(4.5)">${leaf}</g>
    ${logoImage(76,68,328)}
    <path d="M80 218H175" stroke="#a84328" stroke-width="7"/>
    <text x="76" y="333" font-family="Georgia,serif" font-size="76" fill="#162e29">${title.replaceAll("&", "&amp;")}</text>
    <text x="80" y="405" font-family="Arial,sans-serif" font-size="36" fill="#174a40">${subtitle}</text>
    <text x="80" y="562" font-family="Arial,sans-serif" font-size="26" fill="#963f28">echobuddha.com</text>
  </svg>`;
  if (name === "default") fs.writeFileSync("public/og-default.svg", svg);
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(`public/og-${name}.png`);
}
