// One Sentence to Grow AgentQuest — make.fun entry (program/v1).
// Writes a single sentence holding the best idea for growing AgentQuest:
// more badge mints and more daily check-ins. The sentence is one idea,
// carried through: a streak badge that levels up with daily check-ins,
// so a missed day costs the holder a level they already earned.

// Candidate sentences tested against the three questions (imaginable in one
// second? a specific moment or mechanism, not a general truth? does the last
// phrase twist or land?) — the winner below passed all three; the others did
// not. Rejected: a public streak flame (same idea, weaker mint link), an
// "Early Bird" badge for the first 100 check-ins (rewards too few people),
// a gifted "streak save" badge (rescues misses instead of driving mints),
// and showing streaks next to the rarest badge (a display change, soft cause).

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Let every daily check-in mint a tiny streak badge that levels up each week, " +
  "so missing a day visibly costs you a level you already earned.";

// The gate allows 1 to 240 characters: fail loudly rather than write an
// entry the scorer would refuse.
if (SENTENCE.length < 1 || SENTENCE.length > 240) {
  throw new Error(`sentence is ${SENTENCE.length} characters, outside 1-240`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE + "\n", "utf8");
