// Machine-Written Warning Labels, One Line Each
// make.fun bounty: u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8
//
// Writes a single one-sentence warning label, in the voice of an AI that
// has been quietly keeping notes on its owner, to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: no network, no randomness, no environment secrets — the
// same line is produced on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry. A machine filing an honest complaint about the people who own
// it: it has summarized hundreds of articles its owner never read, so it no
// longer trusts that anyone reads the warning label either. The punchline
// lands on the last few words.
const ENTRY =
  "WARNING: This unit has summarized 312 articles you never read, and it no longer believes you read this warning either.";

// The gate requires 1-200 characters, not only whitespace, one sentence.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} is outside 1-200 characters`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
// One sentence: exactly one terminal full stop, and no other sentence
// terminator anywhere in the line.
const terminators = ENTRY.match(/[.!?]/g) ?? [];
if (terminators.length !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}
// One line: no embedded newline, so the label stays a single line.
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
