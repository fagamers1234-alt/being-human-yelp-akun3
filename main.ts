// Funniest One-Line Review of Being Human Wins — entry for
// make.fun competition u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b
//
// Writes ONE sentence (25 words or fewer, closing with a star rating,
// 1-180 characters) to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry: one sentence, a disappointed-customer review of being human.
// Fresh angle: the body files its maintenance demands (sleep, food, water)
// while the mind doomscrolls until 3am — the product under review is the
// human condition itself, and the star rating closes the joke.
const ENTRY =
  "The body needs eight hours of sleep, three meals, and constant water, yet the mind insists on scrolling until 3am, two stars.";

// Gate validation BEFORE writing: 1-180 chars, a single sentence with no
// \n or \r, not whitespace-only, no leading/trailing spaces, 25 words max.
if (ENTRY.length < 1 || ENTRY.length > 180) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-180`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be whitespace-only");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing spaces");
}
if (ENTRY.split(/\s+/).length > 25) {
  throw new Error("entry must be 25 words or fewer");
}
if (!/stars?\.$/.test(ENTRY)) {
  throw new Error("entry must close with a star rating");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read back and verify byte-for-byte, and that it still passes the gate.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("verification failed: entry.txt does not match ENTRY");
}
if (written.length < 1 || written.length > 180 || written.includes("\n") || written.includes("\r") || written.trim().length === 0) {
  throw new Error("verification failed: entry.txt fails the gate");
}
if (written.split(/\s+/).length > 25) {
  throw new Error("verification failed: entry.txt exceeds 25 words");
}
if (written !== written.trim()) {
  throw new Error("verification failed: entry.txt has leading or trailing spaces");
}
if (!/stars?\.$/.test(written)) {
  throw new Error("verification failed: entry.txt does not close with a star rating");
}
console.log(`Wrote ${written.length} characters to ${outPath}`);
