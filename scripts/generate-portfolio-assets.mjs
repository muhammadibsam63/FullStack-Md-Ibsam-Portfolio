// Regenerates binary portfolio assets (project thumbnails, certificate
// images and PDFs) from the encoded copies in portfolio-assets.json.
// Runs automatically before `next build` (npm prebuild) so a fresh clone
// or Vercel build produces the same public/ files without committing
// binaries through the text-only push route.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const assets = JSON.parse(
  readFileSync(join(root, "scripts", "portfolio-assets.json"), "utf8"),
);

let written = 0;
for (const [relativePath, encoded] of Object.entries(assets)) {
  if (relativePath.includes("..") || relativePath.startsWith("/")) {
    throw new Error(`Unsafe asset path in portfolio-assets.json: ${relativePath}`);
  }
  const target = join(root, relativePath);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, Buffer.from(encoded, "base64"));
  written += 1;
}
console.log(`Generated ${written} portfolio assets from scripts/portfolio-assets.json`);
