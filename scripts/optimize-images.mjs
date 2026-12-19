// Downloads every photo once, converts it to WebP (480px + 960px wide) and saves it in public/images.
//
//   1.  npm install -D sharp
//   2.  node scripts/optimize-images.mjs          (add --force to redo files that already exist)
//
// Afterwards the site serves everything from /images and never contacts imgur or Pexels.
import sharp from "sharp";
import { mkdir, access, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SOURCES } from "./image-sources.mjs";

const WIDTHS = [480, 960];
const QUALITY = 78;
const OUT = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "public",
  "images",
);
const force = process.argv.includes("--force");

const exists = async (p) => {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
};
const kb = async (p) => `${Math.round((await stat(p)).size / 1024)} KB`;

async function download(url) {
  let lastErr;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36",
          Accept: "image/*",
        },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return Buffer.from(await res.arrayBuffer());
    } catch (err) {
      lastErr = err;
      await new Promise((r) => setTimeout(r, 800 * attempt));
    }
  }
  throw lastErr;
}

await mkdir(OUT, { recursive: true });
const failed = [];
let done = 0;

for (const [name, url] of Object.entries(SOURCES)) {
  const files = WIDTHS.map((w) => path.join(OUT, `${name}-${w}.webp`));
  if (!force && (await Promise.all(files.map(exists))).every(Boolean)) {
    console.log(`skip   ${name} (already there)`);
    done++;
    continue;
  }
  try {
    const input = await download(url);
    for (let i = 0; i < WIDTHS.length; i++) {
      await sharp(input)
        .rotate() // respect the phone's orientation flag
        .resize({ width: WIDTHS[i], withoutEnlargement: true })
        .webp({ quality: QUALITY, effort: 5 })
        .toFile(files[i]);
    }
    console.log(
      `ok     ${name}  ${await kb(files[0])} / ${await kb(files[1])}`,
    );
    done++;
  } catch (err) {
    console.log(`FAILED ${name}  (${err.message})`);
    failed.push(name);
  }
}

console.log(
  `\n${done}/${Object.keys(SOURCES).length} images ready in public/images`,
);
if (failed.length) {
  console.log("\nThese could not be downloaded:\n  " + failed.join("\n  "));
  console.log(
    "\nFix: open the address in scripts/image-sources.mjs in your browser, save the picture,",
  );
  console.log(
    "then run it through https://squoosh.app (WebP) and save it as public/images/<name>-960.webp",
  );
  console.log(
    "and a 480px-wide copy as public/images/<name>-480.webp. Or just run the script again.",
  );
  process.exitCode = 1;
}
