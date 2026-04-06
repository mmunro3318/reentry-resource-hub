import sharp from "sharp";
import { mkdirSync, statSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const imgDir = resolve(__dirname, "public/images");

mkdirSync(imgDir, { recursive: true });

const LOGO_WIDTH = 240;
const LOGO_HEIGHT = 293; // tallest source aspect, used as uniform canvas
const ICON_SIZE = 48;

const themes = [
  { name: "dark", src: resolve(root, "dark-theme-logo.png") },
  { name: "light", src: resolve(root, "light-theme-logo.png") },
  { name: "yass", src: resolve(root, "yass-theme-logo.png") },
];

async function processLogos() {
  for (const { name, src } of themes) {
    const meta = await sharp(src).metadata();

    // Full logo: fit into uniform bounding box, transparent padding
    await sharp(src)
      .resize({
        width: LOGO_WIDTH,
        height: LOGO_HEIGHT,
        fit: "contain",
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      })
      .png({ compressionLevel: 9 })
      .toFile(resolve(imgDir, `logo-${name}.png`));
    console.log(`logo-${name}.png done`);

    // Icon-only: crop top 70% (beaker without text), then fit to square
    const beakerHeight = Math.round(meta.height * 0.70);
    await sharp(src)
      .extract({ left: 0, top: 0, width: meta.width, height: beakerHeight })
      .resize({
        width: ICON_SIZE,
        height: ICON_SIZE,
        fit: "contain",
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      })
      .png({ compressionLevel: 9 })
      .toFile(resolve(imgDir, `icon-${name}.png`));
    console.log(`icon-${name}.png done`);
  }
}

async function main() {
  await processLogos();

  console.log("\n--- Output sizes ---");
  for (const { name } of themes) {
    const logo = resolve(imgDir, `logo-${name}.png`);
    const icon = resolve(imgDir, `icon-${name}.png`);
    const lm = await sharp(logo).metadata();
    const im = await sharp(icon).metadata();
    console.log(`logo-${name}.png: ${lm.width}x${lm.height}, ${(statSync(logo).size / 1024).toFixed(1)}KB`);
    console.log(`icon-${name}.png: ${im.width}x${im.height}, ${(statSync(icon).size / 1024).toFixed(1)}KB`);
  }
}

main().catch(console.error);
