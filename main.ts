// One Sentence That Fixes Coding Agents
// Writes a single pasteable system-prompt line to /output/entry.txt.
// The line targets two failure modes at once: hallucinated library calls
// and declaring work done without ever running a check.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Before declaring a task done, verify every library call against the installed source and run the affected tests, reporting anything you could not confirm.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function main(): void {
  // The sealed gate accepts 1-200 characters; fail loudly instead of
  // writing a line that cannot pass.
  if (SENTENCE.length < 1 || SENTENCE.length > 200) {
    throw new Error(`Sentence is ${SENTENCE.length} characters, must be 1-200.`);
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, SENTENCE + "\n", "utf8");
  console.log(SENTENCE);
  console.log(`Characters: ${SENTENCE.length}`);
  console.log(`Wrote ${OUTPUT_FILE}`);
}

main();
