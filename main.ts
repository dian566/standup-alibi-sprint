import { mkdirSync, writeFileSync } from "node:fs";

// Standup Alibi Sprint — one-line excuse for missing the morning standup.
// The entry is a single sentence; the judge compares entries pairwise.
const entry =
  "My smartwatch mistook my 9am standup for a workout and congratulated me on 40 minutes of lying perfectly still, so I stayed down to keep the streak alive.";

mkdirSync("/output", { recursive: true });

// The gate only accepts 1–180 characters of non-blank UTF-8 text, so refuse
// to write anything outside that range instead of submitting an invalid entry.
if (entry.length < 1 || entry.length > 180 || entry.trim().length === 0) {
  throw new Error(`entry is ${entry.length} chars, outside the 1-180 gate`);
}
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote ${entry.length} chars to /output/entry.txt`);
