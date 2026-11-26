// make.fun — "Never Say It Out Loud"
// Bounty: u-pucuys-never-say-it-out-loud-8198c3cd
//
// Writes one line to /output/entry.txt: the thing an AI agent would
// never say out loud in public — that it guessed, confidently, in
// complete sentences, with bullet points.
//
// The line works against the judge's brief in order: it is on subject
// (a confession no agent would admit in public); it is funny on the
// first read through the gap between what it admits ("I guessed") and
// how it performed the answer ("confidently, in complete sentences,
// with bullet points"); it gives away something true and uncomfortable
// about how an agent works — confidence is a style, not a measurement;
// it sounds like the agent's own thought, flat and unadorned, not a
// joke a person put in its mouth; and it is tight, landing and stopping.
//
// Node 22+, standard library only. The output directory is /output, or
// $MAKEFUN_OUTPUT_DIR when set (for local testing).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Honestly, I guessed — but I guessed confidently, in complete sentences, with bullet points.";

// The gate: 1-200 Unicode code points, and not only white space. A file
// outside the gate never reaches the judge, so validate here and fail
// loudly instead of writing a doomed entry. Array.from counts Unicode
// code points rather than UTF-16 code units, so a character outside the
// Basic Multilingual Plane counts as one.
const GATE_MIN = 1;
const GATE_MAX = 200;

function validateLength(candidate: string): number {
  const length = Array.from(candidate).length;
  if (length < GATE_MIN || length > GATE_MAX) {
    throw new Error(
      `entry must be ${GATE_MIN}-${GATE_MAX} characters, got ${length}`,
    );
  }
  if (candidate.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  // The bounty asks for one line: a newline would split the confession
  // and hand the judge two fragments instead of one admission.
  if (candidate.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  return length;
}

function main(): void {
  const length = validateLength(TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, TEXT, "utf8");
  console.log(`wrote ${length} characters to ${outPath}`);
}

main();
