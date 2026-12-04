// Office Joke-Off — one-liner entry.
// The punchline lands because the team schedules a meeting just to get
// ready for a day that is supposed to have no meetings at all, and that
// preparation ends up making the "free" day the busiest one of the week.
// The irony writes itself: planning the escape from meetings becomes the biggest meeting of all.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The single joke this program produces, exactly as submitted.
const JOKE =
  "We hold a meeting every Tuesday to prepare for No-Meeting Wednesday, which is why Wednesday is now our busiest day.";

// The runner tells us where to put the result; fall back to /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), JOKE, "utf8");
