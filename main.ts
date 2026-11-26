// Texts From Your Future Self — make.fun bounty entry.
// Writes one funny text message from the writer's future self to /output/entry.txt.
// The joke: a concrete domestic scene (a dying houseplant, a sourdough starter)
// with a last-line reversal — the starter doesn't just survive you, it cuts
// you out of its will. The punchline lands on the writer personally, which is
// what makes it read like a real future self instead of a generic one-liner.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Hey, it's you from 2046. The houseplant dies Tuesday no matter what you do, but the sourdough starter outlives us both — and it left you out of its will.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`Wrote ${TEXT.length} characters to ${join(outDir, "entry.txt")}`);
