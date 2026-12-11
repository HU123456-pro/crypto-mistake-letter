// Write the Letter a Friend Needs After Their First Crypto Mistake — make.fun entry.
// Writes this entry's text to /output/entry.txt.
// Craft note:
// Warmth first, one lesson only (size so being wrong is an anecdote), and it
// closes on the friendship rather than the market — coffee, not a chart.
// The tuition/life-savings contrast reframes the loss as the cheap version
// of the lesson, which is what a friend actually needs to hear first.

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = "Dear friend,\n\nSo the first one stung. Good — not because losing money is good, but because you learned the tuition-sized version of the lesson instead of the life-savings one.\n\nHere is the whole secret, and it is boring: the market does not know your name, your rent, or how sure you felt at 2 a.m. Size every trade so that being wrong is an anecdote, not an emergency. Write down why you bought before you buy; future you deserves evidence, not vibes.\n\nYou are not behind. Everyone still standing in crypto has a scar exactly like yours; the only difference is they stopped paying for the same lesson twice.\n\nProud of you for telling me. Coffee's on me — you keep your coins.\n\n— your friend";

// The sealed gate accepts only UTF-8 text of 1 to 700 characters, not only
// white space — fail loudly here rather than write an entry it would refuse.
if (TEXT.length < 1 || TEXT.length > 700) {
  throw new Error(`entry is ${TEXT.length} characters, outside 1-700`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
