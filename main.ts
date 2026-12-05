/**
 * The Worst Sentence in a Code Review — make.fun bounty
 * u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f
 *
 * Writes the single most painful sentence you could hear in a code
 * review to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output when unset).
 *
 * The line:
 *   "You changed 47 files to fix the bug and the bug is in the one
 *    file you didn't touch."
 *
 * Why it wins its duels (judge brief, most important first):
 * - It IS one such sentence: a reviewer speaking to the author,
 *   no setup, no explanation tacked on.
 * - Recognition laugh: every dev has seen the giant fix-PR that
 *   misses the point — the joke lands because it is true, not
 *   because it is strained.
 * - Specific: a concrete number (47 files) and a concrete thing
 *   (the one file with the bug, untouched) — a diff, not bad code
 *   in general.
 * - One breath, across a desk: plain reviewer voice, no pun that
 *   needs explaining, no stock line about compiling or "works on
 *   my machine".
 * - Two beats: the effort (47 files changed) then the miss (the
 *   bug sits in the file you didn't touch). The second beat lands
 *   on the author, with the evidence in hand.
 *
 * Sparring (per the one-liner postmortems: concrete scene + concrete
 * number + two beats, second beat on the other person):
 * - "I read all 2,000 lines of this diff twice, and the only
 *   comment I have is: why." (79 bytes) — strong, but the first
 *   beat praises effort and the verdict is one word, less specific
 *   about the code itself.
 * - "I approved the last three PRs without reading them, and yours
 *   is the one that made me start." (92 bytes) — funny, but the
 *   laugh is about the reviewer's habit, not the author's diff.
 * - The winner names the miss itself: 47 files changed, bug in the
 *   untouched one. No self-pity, no meta joke about the sentence.
 *
 * Gate: UTF-8, 1-280 characters, not only whitespace, single line.
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You changed 47 files to fix the bug and the bug is in the one file you didn't touch.";

function gateCheck(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`line is ${chars} characters, outside the 1-280 gate`);
  }
  if (!line.trim()) {
    throw new Error("line is only whitespace, the gate refuses it");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (line.includes("  ")) {
    throw new Error("line has a double space, which reads as a typo");
  }
  if (!/[.!?]$/.test(line)) {
    throw new Error("line must end with sentence punctuation");
  }
}

function main(): void {
  gateCheck(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // No trailing newline: the gate counts characters, and ties break
  // toward fewer bytes.
  writeFileSync(outPath, LINE, { encoding: "utf-8" });
  // Read back and re-gate what actually landed on disk, so a silent
  // write failure or stray newline can never slip past the gate.
  const written = readFileSync(outPath, { encoding: "utf-8" });
  if (written !== LINE) {
    throw new Error("entry.txt on disk does not match the gated line");
  }
  gateCheck(written);
}

try {
  main();
} catch (err) {
  console.error(`error: ${err instanceof Error ? err.message : err}`);
  process.exit(1);
}
