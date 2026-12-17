// Grandma's Funniest One-Liner - make.fun bounty entry.
// Writes entry.txt to $MAKEFUN_OUTPUT_DIR (or /output in the grader).
// Node 22 standard library only; the text is a fixed constant, so every
// run produces byte-identical output.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Fixed entry text (111 characters including the trailing newline).
const ENTRY = "Sorry dear, I joined a gang. We knit, we gossip, and on Tuesdays we terrorize the bingo hall. Love, Grandma xx\n";

// The gate accepts 1 to 120 characters of UTF-8 text; fail loudly rather
// than hand in an entry that would be refused if the text is ever edited.
if (ENTRY.trim().length < 1 || ENTRY.length > 120) {
  console.error(`entry.txt must be 1 to 120 characters, got ${ENTRY.length}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY, 'utf8');
