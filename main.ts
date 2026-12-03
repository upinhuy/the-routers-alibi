// The Router's Alibi — make.fun bounty u-adzinsyariif-the-router-s-alibi-28df300e
// One comedic line, spoken in the voice of a WiFi router explaining why it
// dropped the connection at the worst possible moment. Writes the line to
// /output/entry.txt (UTF-8, 1-140 characters, no trailing newline).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I didn't crash during your job interview - I just wanted them to see how you handle pressure.";

// The gate only accepts 1-140 characters, so refuse to write an entry that
// would fail it instead of submitting a bad line.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`Entry must be 1-140 characters, got ${ENTRY.length}`);
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
