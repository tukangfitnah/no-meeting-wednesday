// no-meeting-wednesday — one line of office comedy for make.fun's
// "The One-Sentence Office Joke-Off".
//
// The joke: a company proud of its No-Meeting Wednesday still needs a
// meeting to plan it — and the planning meeting is what eats the day
// the policy was supposed to protect.
//
// This program does exactly one thing: write that single joke line,
// byte-for-byte with no trailing newline, to /output/entry.txt.
// No input, no network, no randomness, no branches — the same bytes
// every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function buildJoke(): string {
  const setup = "We hold a meeting every Tuesday to prepare for No-Meeting Wednesday";
  const punchline = "which is why Wednesday is now our busiest day";
  return `${setup}, ${punchline}.`;
}

const joke = buildJoke();

// Guard the bounty rules at runtime: exactly one sentence, under 200 chars.
const sentenceCount = joke.split(/[.!?]+/).filter((part) => part.trim().length > 0).length;
if (sentenceCount !== 1) {
  throw new Error(`Expected exactly one sentence, got ${sentenceCount}.`);
}
if (joke.length >= 200) {
  throw new Error(`Joke is ${joke.length} characters, must stay under 200.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), joke, "utf8");
