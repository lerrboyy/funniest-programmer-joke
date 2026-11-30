// The One-Liner Room: Funniest Programmer Joke
// Entry for make.fun bounty u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802
//
// Writes a single line of programmer comedy to <output dir>/entry.txt.
// The gate requires UTF-8 text of 1-140 characters, not only white space.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My code worked first try. I spent three hours figuring out why, then fixed it until it broke.";

function main(): void {
  // One line, no newlines inside, 1-140 characters, not only white space.
  if (JOKE.length < 1 || JOKE.length > 140) {
    console.error(`error: joke is ${JOKE.length} characters, must be 1-140`);
    process.exit(1);
  }
  if (JOKE.trim().length === 0 || JOKE.includes("\n") || JOKE.includes("\r")) {
    console.error("error: joke must be a single non-blank line");
    process.exit(1);
  }

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  // Create the directory if missing. Never delete it: on the grader it is
  // a mount point, so only its contents are ever touched (here: one file).
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, JOKE, "utf8");
  // Read it back and confirm the file is byte-exact: the gate scores the
  // file, not the string in memory, so a mismatch must fail loudly here.
  const written = readFileSync(outPath, "utf8");
  if (written !== JOKE) {
    console.error("error: entry.txt does not match the joke byte-for-byte");
    process.exit(1);
  }
  console.log(`wrote ${JOKE.length} characters to ${outPath}`);
}

main();
