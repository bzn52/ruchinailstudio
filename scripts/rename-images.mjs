// Gives the photos keyword-friendly file names (helps Google Images), then updates the paths in
// src/config.js and index.html to match. Run once from the project root:
//
//   node scripts/rename-images.mjs --dry-run     shows what would change, touches nothing
//   node scripts/rename-images.mjs               does it
//
// Safe to run twice: files and paths that are already renamed are skipped.
import fs from "node:fs";
import path from "node:path";

const DRY = process.argv.includes("--dry-run");
const IMAGES = path.join("public", "images");
const WIDTHS = [480, 960];

const NAMES = {
  hero: "nail-salon-kathmandu-hero",
  about: "nail-salon-kathmandu-about",
  "gallery-1": "nail-art-kathmandu-gallery-1",
  "gallery-2": "nail-art-kathmandu-gallery-2",
  "gallery-3": "nail-art-kathmandu-gallery-3",
  "gallery-4": "nail-art-kathmandu-gallery-4",
  "gallery-5": "nail-art-kathmandu-gallery-5",
  "gallery-6": "nail-art-kathmandu-gallery-6",
  "gallery-7": "nail-art-kathmandu-gallery-7",
  "gallery-8": "nail-art-kathmandu-gallery-8",
  "gel-extension": "gel-nail-extensions-kathmandu",
  "gel-overlay": "gel-overlay-nails-kathmandu",
  "gel-refill": "gel-refill-nails-kathmandu",
  removing: "gel-nail-removal-kathmandu",
  design: "nail-art-design-kathmandu",
  stones: "nail-stones-kathmandu",
};

let renamed = 0;
let skipped = 0;
const missing = [];

for (const [oldName, newName] of Object.entries(NAMES)) {
  for (const w of WIDTHS) {
    const from = path.join(IMAGES, `${oldName}-${w}.webp`);
    const to = path.join(IMAGES, `${newName}-${w}.webp`);
    if (fs.existsSync(from) && !fs.existsSync(to)) {
      console.log(`${DRY ? "would rename" : "rename"}  ${from}  ->  ${to}`);
      if (!DRY) fs.renameSync(from, to);
      renamed++;
    } else if (fs.existsSync(to)) {
      skipped++;
    } else {
      missing.push(from);
    }
  }
}

/** Replace text in a file and report how many places changed. */
function patch(file, pairs) {
  if (!fs.existsSync(file)) {
    console.log(`(skipped ${file}: not found)`);
    return;
  }
  let text = fs.readFileSync(file, "utf8");
  let count = 0;
  for (const [a, b] of pairs) {
    const parts = text.split(a);
    count += parts.length - 1;
    text = parts.join(b);
  }
  console.log(
    `${DRY ? "would update" : "updated"}  ${file}  (${count} path${count === 1 ? "" : "s"})`,
  );
  if (!DRY && count) fs.writeFileSync(file, text);
}

// config.js stores each photo as "/images/<name>" (no size, no extension)
patch(
  path.join("src", "config.js"),
  Object.entries(NAMES).flatMap(([o, n]) => [
    [`"/images/${o}"`, `"/images/${n}"`],
    [`'/images/${o}'`, `'/images/${n}'`],
  ]),
);
// index.html preloads the hero image
patch("index.html", [["/images/hero-", `/images/${NAMES.hero}-`]]);

console.log(
  `\n${renamed} file(s) ${DRY ? "to rename" : "renamed"}, ${skipped} already done.`,
);
if (missing.length) {
  console.log("\nNot found (check the file names in public/images):");
  for (const m of missing) console.log("  " + m);
}
if (DRY)
  console.log("\nThis was a dry run. Run again without --dry-run to apply.");
