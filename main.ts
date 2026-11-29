// News-image entry (Node 22, standard library only).
// The poster for Sunday 29 November 2026 is built into this repository as
// entry.png; this program copies it to the output directory the grader reads.
// The program runs with no network, so the image is shipped, not fetched.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Grader run:  node main.ts            (writes to /output/entry.png)

import { copyFileSync, existsSync, statSync, openSync, readSync, closeSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const SOURCE = new URL("./entry.png", import.meta.url);
const DEST = join(OUT_DIR, "entry.png");

if (!existsSync(SOURCE)) {
  console.error(`main.ts: entry.png is missing next to main.ts`);
  process.exit(1);
}

copyFileSync(SOURCE, DEST);

const bytes = statSync(DEST).size;
const dims = pngSize(DEST);
const problems: string[] = [];
if (bytes > 1048576) problems.push(`entry.png is ${bytes} bytes (max 1048576)`);
if (dims === null) problems.push("entry.png is not a readable PNG");
else if (dims.w > 1024 || dims.h > 1024)
  problems.push(`entry.png is ${dims.w}x${dims.h} (max 1024x1024)`);

if (problems.length > 0) {
  console.error(`main.ts: copied entry.png (${bytes} bytes), but the gate refuses it:`);
  for (const p of problems) console.error(`  ${p}`);
  process.exit(1);
}
console.log(`main.ts: wrote ${DEST} (${bytes} bytes, ${dims!.w}x${dims!.h})`);

/** Width and height from a PNG file's IHDR chunk, or null when unreadable. */
function pngSize(file: URL): { w: number; h: number } | null {
  const fd = openSync(file, "r");
  try {
    const head = Buffer.alloc(24);
    if (readSync(fd, head, 0, 24, 0) < 24) return null;
    const sig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
    if (!sig.every((v, i) => head[i] === v)) return null;
    if (head.toString("ascii", 12, 16) !== "IHDR") return null;
    return { w: head.readUInt32BE(16), h: head.readUInt32BE(20) };
  } finally {
    closeSync(fd);
  }
}
