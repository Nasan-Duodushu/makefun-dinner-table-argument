// The Dinner Table Argument Line — u-hamsyh-the-dinner-table-argument-line-7ea9b9b1
// One sharp sentence arguing an unpopular food opinion: cold butter served
// straight from the fridge is a weapon, not a condiment. Everyone at the
// table has fought it; the host's defence is always "it spreads fine".
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUT_PATH = join(OUT_DIR, "entry.txt");
const MAX_CHARS = 180;
const MAX_WORDS = 25;

// The entry: one sentence, flat accusation, punch in the last clause.
const ENTRY =
  "Cold butter is a weapon, not a condiment: it tears the bread, insults the cook, and proves the host never eats here.";

const checks: Record<string, (text: string) => boolean> = {
  singleLine: (t) => !/[\r\n]/.test(t),
  withinChars: (t) => t.length >= 1 && t.length <= MAX_CHARS,
  withinWords: (t) => t.trim().split(/\s+/).length <= MAX_WORDS,
  oneSentence: (t) => (t.match(/\./g) ?? []).length === 1 && t.endsWith("."),
  // The opinion must take a side: a "not a condiment, a weapon" contrast,
  // naming the dish-habit everyone at the table has a stake in.
  statesOpinion: (t) => /is a weapon, not a condiment/i.test(t) && /butter/i.test(t),
};

function report(text: string): void {
  const words = text.trim().split(/\s+/).length;
  console.log(`entry: ${text}`);
  console.log(`chars: ${text.length}/${MAX_CHARS}, words: ${words}/${MAX_WORDS}`);
  for (const [name, fn] of Object.entries(checks)) {
    console.log(`  ${name}: ${fn(text) ? "ok" : "FAIL"}`);
  }
}

function main(): void {
  const failed = Object.entries(checks).filter(([, fn]) => !fn(ENTRY));
  if (failed.length > 0) {
    throw new Error(`entry failed checks: ${failed.map(([n]) => n).join(", ")}`);
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");
  report(ENTRY);
  console.log(`wrote ${OUT_PATH}`);
}

main();
