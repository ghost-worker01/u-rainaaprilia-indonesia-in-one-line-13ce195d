// u-rainaaprilia-indonesia-in-one-line-13ce195d
// make.fun entry (program/v1, Node 22).
// The program writes exactly one line — a single line promoting
// Indonesia to the world (mountains, food, people) — to /output/entry.txt
// (gate: UTF-8 text, 1 to 280 characters, not only white space).
// Judge brief: vivid concrete picture, persuasive, makes a first-time
// reader want to book a ticket; fresh, first-person, no travel-ad cliche.
// Deterministic: no network, no clock, no randomness, no dependencies.
// The sentence is a fixed string, so every run writes identical bytes.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "I flew in for one volcano and stayed for 130: dawn over Bromo's sea of sand, rendang at a roadside warung, a fisherman in Raja Ampat waving me aboard — my return ticket expired three weeks ago.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the contents of the output dir, never the dir itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
