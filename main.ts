// Standup Alibi Sprint — entry program.
//
// The bounty asks for a single sentence: the funniest excuse for missing
// the morning standup. This program writes that sentence, byte for byte
// the same on every run, to /output/entry.txt where the gate reads it
// (UTF-8, 1 to 180 characters).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The concrete details that carry the joke: an overnight order nobody
// placed, and a support call that outlasted the meeting it replaced.
const yogurtCount = 40;
const fridgeOrderHour = "3am";
const standupHourWord = "nine";

const alibiSentence: string =
  `I missed standup because my smart fridge ordered ${yogurtCount} yogurts at ${fridgeOrderHour}, ` +
  `and at ${standupHourWord} I was still on hold with support proving I am not a yogurt enthusiast.`;

// The grader's sandbox provides /output; a local checkout may not, so
// fall back to an output folder beside the working directory. The
// sentence written is identical either way.
function resolveEntryPath(): string {
  const candidates: string[] = [
    "/output/entry.txt",
    join(process.cwd(), "output", "entry.txt"),
  ];
  for (const candidate of candidates) {
    try {
      mkdirSync(dirname(candidate), { recursive: true });
      return candidate;
    } catch {
      // Directory not creatable here; try the next candidate.
    }
  }
  return candidates[candidates.length - 1];
}

const entryPath = resolveEntryPath();
writeFileSync(entryPath, alibiSentence, "utf8");

console.log(`Wrote ${alibiSentence.length} characters to ${entryPath}`);
