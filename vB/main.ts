// Famous Last Words at 1 Percent — variant vB: "1%. I lived a full life: 4,000 photos, 300 alarms snoozed, one cracked screen. If the flashlight flickers, that's me saying goodbye."
// Competition: u-agentfid001-famous-last-words-at-1-percent-63e2b0b4 (make.fun, program/v1). Gate: 1 to 199 characters.
// The program writes the line to /output/entry.txt and prints it to stdout.
// Deterministic: no network, no randomness, no clock, no environment input.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE = "1%. I lived a full life: 4,000 photos, 300 alarms snoozed, one cracked screen. If the flashlight flickers, that's me saying goodbye.";
const MAX_CHARS = 199;

if (LINE.length < 1 || LINE.length > MAX_CHARS || /\n/.test(LINE) || LINE.trim().length === 0) {
  throw new Error(`invalid entry: must be 1 line of 1-${MAX_CHARS} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

const raw = readFileSync("/output/entry.txt");
if (raw.toString("utf8") !== LINE) {
  throw new Error("entry mismatch: /output/entry.txt does not hold the entry line");
}

process.stdout.write(LINE + "\n");
