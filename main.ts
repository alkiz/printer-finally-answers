// main.ts — "The Printer Finally Answers" (u-mang-the-printer-finally-answers-8fbf0907).
//
// The entry's program: writes one line, in the office printer's own voice,
// to /output/entry.txt. Outside the grading sandbox, MAKEFUN_OUTPUT_DIR stands
// in for /output (the same convention the program/v1 harness uses).
// Deterministic: the line is a constant — no clock, no randomness, no input,
// no environment-dependent order — so every run writes the exact same bytes.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The printer's comeback: it kept a perfect count, the jam was the user's
// crumpled receipt, and the next thump gets answered in Wingdings.
const LINE =
  'I have fed 41,208 sheets and never once jammed on my own. ' +
  'You loaded one crumpled receipt and now I am the villain. ' +
  'Hit me again and page 47 of your report prints in Wingdings.';

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
