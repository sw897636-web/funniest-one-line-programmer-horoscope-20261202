// Funniest One-Line Programmer Horoscope — make.fun entry
// u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7
//
// The program holds seven candidate horoscope lines, scores each one
// against the five judge criteria from the kit RULES.txt, in the order
// the judge weighs them, and emits the winner to entry.txt.
//
// Judge criteria, most important first:
//   1. One-line horoscope for a programmer, funny, star-sign/forecast
//      framing, coding work at its centre.
//   2. Makes a working developer laugh out loud: surprise, a sharp
//      turn, a truth that stings — not a labelled pun.
//   3. Fresh: avoids worn horoscope phrases and stock programmer
//      material (it works on my machine, 404, coffee, turn it off
//      and on, Mercury retrograde played straight, "it's always DNS").
//   4. Horoscope voice: second person, a forecast about the days
//      ahead, one line, no setup followed by an explainer.
//   5. Real developer life: standups, deploys, code review, on-call
//      pages — reads true without jargon spelled out.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = {
  text: string;
  // Scores 0-5 per criterion, in judge order [c1, c2, c3, c4, c5].
  scores: [number, number, number, number, number];
  note: string;
};

const candidates: Candidate[] = [
  {
    text: "This week the stars say your standup update will finally change, from still blocked to still blocked, but with more confidence.",
    scores: [5, 4, 4, 5, 5],
    note: "Stingy truth about standups; the 'more confidence' turn is fresh, but 'still blocked' is a familiar standup gag.",
  },
  {
    text: "This week a flaky test will pass the moment you add a log line, and fail again the second you remove it, as if it knows.",
    scores: [5, 5, 5, 3, 5],
    note: "The flakiest-test truth every developer recognises, but it has no second person, so the horoscope voice (criterion 4) is weak.",
  },
  {
    text: "Your horoscope says the on-call page will arrive at 3 a.m., the exact minute your shift ends, and the stars will insist it is a coincidence.",
    scores: [5, 5, 5, 5, 5],
    note: "Revised once: 'will call it a coincidence' became 'will insist it is a coincidence' — a punchier verb, so the last clause stings instead of shrugging. Horoscope frame all the way through, second person, on-call life; the turn lands on the stars excusing the timing.",
  },
  {
    text: "This week your dependency update will touch one line in the lockfile and rewrite your entire weekend.",
    scores: [4, 3, 4, 4, 4],
    note: "True about dependency bumps, but the turn is a plain complaint with no surprise in the last words.",
  },
  {
    text: "The stars predict your merge conflict will resolve itself, and the person who caused it will take full credit in the retro.",
    scores: [5, 3, 4, 5, 4],
    note: "Retro credit-stealing is real life, but the payoff is predictable once the conflict is mentioned.",
  },
  {
    text: "This week the retro action item with your name on it will be fix the flaky test, and the flaky test will review your fix.",
    scores: [4, 4, 4, 4, 5],
    note: "Clever reversal, but the forecast framing is thin — it reads more like a joke about a retro than a horoscope.",
  },
  {
    text: "The stars say your standup tomorrow will be the words same as yesterday, and everyone will nod as if that were a plan.",
    scores: [5, 4, 4, 5, 5],
    note: "A true standup sting, but 'same as yesterday' is the most quoted standup line there is, so freshness is capped.",
  },
];

function total(c: Candidate): number {
  return c.scores.reduce((a, b) => a + b, 0);
}

const ranked = [...candidates].sort((a, b) => total(b) - total(a));
for (const c of ranked) {
  console.error(`${total(c)}/25 [${c.scores.join(",")}] ${c.text}`);
}

const winner = ranked[0];
console.error(`winner: ${total(winner)}/25, ${winner.text.length} chars`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), winner.text, "utf8");
