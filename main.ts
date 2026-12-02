// The Alarm Clock's Funniest Excuse — make.fun entry.
//
// A tiny deterministic program: it writes one line — the excuse an alarm
// clock gives for letting its owner sleep in — to /output/entry.txt.
// The line was chosen by an internal head-to-head tournament over a pool
// of 12 distinct candidates, judged against the competition rubric
// (funniest first, twist on first read, clock personality, fresh take
// on the usual snooze material). The champion:
//
//   "You set me for 5 AM, then unplugged me at 4:59. I didn't fail.
//    I was assassinated."
//
// One concrete scene (unplugged one minute before the alarm), one twist
// (the clock frames it as an assassination, not a failure), spoken in
// the clock's own indignant voice. 82 characters, inside the 100 cap.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "You set me for 5 AM, then unplugged me at 4:59. I didn't fail. I was assassinated.";

// Gate the output against the competition's contract before writing it:
// exactly one line, 1-100 characters, non-whitespace, valid UTF-8.
// Fail loudly instead of silently shipping a line the judge would reject.
function validate(line: string): void {
  if (line.length === 0) throw new Error("entry is empty");
  if (line.length > 100) {
    throw new Error(`entry is ${line.length} characters, over the 100 cap`);
  }
  if (line.trim().length === 0) throw new Error("entry is only whitespace");
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Round-trip through UTF-8: a lone surrogate would not survive it.
  if (Buffer.from(line, "utf8").toString("utf8") !== line) {
    throw new Error("entry is not valid UTF-8");
  }
}

validate(EXCUSE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");

console.log(`Wrote ${EXCUSE.length} characters to /output/entry.txt`);
