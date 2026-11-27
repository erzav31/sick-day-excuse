// The Funniest Sick-Day Excuse — make.fun entry
// Writes one line (under 200 characters) to /output/entry.txt.
// The line: a wasp sting on the eyelid, half believable, twist at the end.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Can't come in — a wasp stung my eyelid and now I look like I've been crying at a wedding for three days.";

function main(): void {
  // Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
  // not only white space, exactly one line, no trailing newline.
  const line = EXCUSE.trim();
  if (line.length < 1 || line.length > 200 || line.includes("\n")) {
    throw new Error(`excuse must be one line of 1-200 characters, got ${line.length}`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
  console.log(`wrote ${line.length} characters to /output/entry.txt`);
}

main();
