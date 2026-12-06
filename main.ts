// FIRST NOTE v2: Badge Presentation Sprint
// Copies the v2 "Midnight concert" passport card to /output/entry.png
// (or the path given as argv[2] for local runs).
// Node 22, stdlib only. The card is assets/entry.png, composed from the REAL
// badge art (official tokenURI) and verified on-chain data — see
// BUNDLE-NOTES-v2.md for the honesty note and the v2 changes.

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const SRC = fileURLToPath(new URL("./assets/entry.png", import.meta.url));
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const IEND = Buffer.from([0x49, 0x45, 0x4e, 0x44]);

const data = readFileSync(SRC);

// Gate check (mirrors the sealed scorer): the entry must be a whole PNG,
// at most 1 MiB and at most 1024x1024. Fail loudly here instead of shipping
// an entry the gate would refuse.
if (data.length > 1_048_576) {
  throw new Error(`entry.png is ${data.length} bytes, gate wants at most 1048576`);
}
if (!data.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error("entry.png is not a PNG (bad magic)");
}
// IHDR must be the first chunk; its width/height (bytes 16-24, big-endian)
// must be at most 1024 each, or the gate refuses the entry.
if (data.subarray(12, 16).toString("ascii") !== "IHDR") {
  throw new Error("entry.png has no IHDR as its first chunk");
}
const width = data.readUInt32BE(16);
const height = data.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height}, gate wants at most 1024x1024`);
}
if (!data.subarray(data.length - 12).includes(IEND)) {
  throw new Error("entry.png is not whole (no IEND trailer)");
}

const outPath = process.argv[2] ?? "/output/entry.png";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, data);
const sha = createHash("sha256").update(data).digest("hex");
console.log(`wrote ${width}x${height}, ${data.length} bytes, sha256 ${sha} to ${outPath}`);
