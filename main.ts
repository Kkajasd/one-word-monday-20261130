// One Word for Monday — entry program (Node stdlib only).
// Writes a single word to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR when set).
// The word must be 1-200 characters, a single word on a single line,
// non-blank — the gate rejects anything else, so validate before writing.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Sparkday";

function main(): void {
  // Guard: exactly one word, one line, 1-200 characters, non-blank.
  if (!WORD || WORD.length < 1 || WORD.length > 200) {
    throw new Error(`entry word must be 1-200 characters, got ${WORD.length}`);
  }
  if (/\s/.test(WORD)) {
    throw new Error("entry word must be a single word with no whitespace");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  // Create the output directory when missing; never delete it (grader bind-mount).
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // Write exactly the word, no trailing newline.
  writeFileSync(outPath, WORD, "utf8");
  console.log(`wrote ${WORD.length} characters to ${outPath}`);
}

main();
