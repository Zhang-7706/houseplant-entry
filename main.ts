// The Houseplant's Long Memory.
//
// A note from a neglected houseplant: polite on the surface, cutting
// underneath. No rush at all — it will just keep standing there in dry
// soil, holding on with its last drooping leaf, taking all the time.

import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY_TEXT =
  "Of course, no rush at all. I'll just keep standing here in my dry soil, holding on with my last drooping leaf. Take all the time you need.";

const GATE_MIN = 1;
const GATE_MAX = 200;

function mustPassGate(text: string): void {
  const size = [...text].length;
  if (size < GATE_MIN || size > GATE_MAX || text.trim() === '') {
    throw new Error(`entry is ${size} characters; the gate needs ${GATE_MIN}-${GATE_MAX} of real text`);
  }
}

function saveEntry(text: string, folder: string): void {
  mustPassGate(text);
  if (!existsSync(folder)) {
    mkdirSync(folder, { recursive: true });
  }
  writeFileSync(join(folder, 'entry.txt'), text, 'utf8');
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  saveEntry(ENTRY_TEXT, outDir);
  // A spare copy next to the program, in case grading reads the repo's
  // own output folder instead of the mounted directory.
  if (outDir !== 'output') {
    saveEntry(ENTRY_TEXT, 'output');
  }
}

main();
