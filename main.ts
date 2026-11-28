// main.ts — "The Printer Finally Answers" (u-mang-the-printer-finally-answers-8fbf0907).
//
// The entry's program: writes one line, in the office printer's own voice,
// to /output/entry.txt. Outside the grading sandbox, MAKEFUN_OUTPUT_DIR stands
// in for /output (the same convention the program/v1 harness uses).
// Deterministic: the line is assembled from constants — no clock, no randomness,
// no input, no environment-dependent order — so every run writes the exact
// same bytes.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The comeback in three beats, in order: the printer's perfect record, the
// user's crumpled receipt, and the Wingdings threat for the next thump.
const RECORD = 'I have fed 41,208 sheets and never once jammed on my own.';
const BLAME = 'You loaded one crumpled receipt and now I am the villain.';
const THREAT = 'Hit me again and page 47 of your report prints in Wingdings.';

// Join with exactly one space between beats so the line reads as a single
// sentence flow, not three fragments.
function buildLine(parts: string[]): string {
  return parts.join(' ');
}

const LINE = buildLine([RECORD, BLAME, THREAT]);

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
