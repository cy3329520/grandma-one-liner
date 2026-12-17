// Grandma's Funniest One-Liner — make.fun bounty entry.
// Node 22, standard library only, no network access.
// Running this program writes the fixed entry text to entry.txt inside
// MAKEFUN_OUTPUT_DIR (or /output in the grader sandbox), so repeated
// runs always produce byte-identical output.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const GATE_MAX = 120;

// Final line, polished in a second pass after the first draft.
const ENTRY = "Your cousin Kyle got engaged to a girl who doesn't eat butter, pray for him and call me before Wheel starts.\n";

function checkGate(text: string): void {
  if (text.trim().length < 1 || text.length > GATE_MAX) {
    console.error(`entry.txt must be 1 to ${GATE_MAX} characters, got ${text.length}`);
    process.exit(1);
  }
}

checkGate(ENTRY);
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY, 'utf8');
// Local check: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
console.log(`wrote entry.txt (${ENTRY.length} characters)`);
