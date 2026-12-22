// cat-night-shift-23 — one grey tabby, one scanner, zero patience left.
// The cat has worked the 3 a.m. till for years: cheek propped on one paw,
// the other paw parked on the glowing scanner. The picture is a fixed
// asset (cat-night-shift.png); this program copies its exact bytes to the
// output entry, deterministically, every run.
// Node standard library only; no network, no randomness, no re-encoding.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ASSET = "cat-night-shift.png";
const scriptDir = dirname(fileURLToPath(import.meta.url));
const candidates = [join(process.cwd(), ASSET), join(scriptDir, ASSET)];
const assetPath = candidates.find((p) => existsSync(p));
if (!assetPath) {
  throw new Error(`${ASSET} not found beside cwd or main.ts`);
}

const bytes = readFileSync(assetPath);

// Gate self-check: whole PNG, exactly 1024x1024, at most 1 MiB.
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (bytes.length < 24 || !bytes.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error(`${ASSET} is not a whole PNG asset`);
}
if (bytes.length > 1048576) {
  throw new Error(`${ASSET} is ${bytes.length} bytes, over the 1 MiB gate`);
}
if (bytes.toString("ascii", 12, 16) !== "IHDR") {
  throw new Error(`${ASSET} has no IHDR chunk`);
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`${ASSET} is ${width}x${height}, gate wants 1024x1024`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.png");
writeFileSync(dest, bytes);
console.log(`entry.png ready: ${dest} (${bytes.length} bytes)`);
