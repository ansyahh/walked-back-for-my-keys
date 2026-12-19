// One Line: The Funniest Excuse for Being Late to Work — make.fun entry.
//
// Most late excuses blame traffic or an alarm. This one blames a car
// the speaker does not own, and the comedy is in the timeline: the
// car would not start, so he walked, and only halfway there did he
// remember there is no car — which sends him back home for the keys
// he never needed for a car in the first place. Each clause makes
// the previous one worse, and the whole confession fits one breath.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

type Beat = { moment: string; text: string };

const timeline: Beat[] = [
  { moment: "apology", text: "Sorry I'm late:" },
  { moment: "the problem", text: "my car wouldn't start," },
  { moment: "the effort", text: "so I walked halfway here" },
  { moment: "the realization", text: "before remembering I don't own a car" },
  { moment: "the penalty", text: "and had to go back for my house keys." },
];

// The beats only work in this order — the realization has to land
// after the effort, or there is no joke — so pin the sequence down
// before assembling, and refuse to build a shuffled excuse.
const expectedOrder = ["apology", "the problem", "the effort", "the realization", "the penalty"];
const actualOrder = timeline.map((beat) => beat.moment);
if (actualOrder.join("|") !== expectedOrder.join("|")) {
  throw new Error(`beats out of order: ${actualOrder.join(", ")}`);
}

const excuse = timeline.map((beat) => beat.text).join(" ");

// The bounty caps the line at 160 characters and the gate accepts
// 1–500 characters of UTF-8 on a single line. Verify all of that
// here so a bad edit fails locally instead of at grading.
const LIMIT = 160;
if (excuse.includes("\n")) throw new Error("excuse must be one line");
if (excuse.length === 0 || excuse.length > LIMIT) {
  throw new Error(`excuse is ${excuse.length} characters, limit is ${LIMIT}`);
}
if (!excuse.endsWith(".")) throw new Error("excuse should end as a sentence");

const destination = "/output/entry.txt";
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, excuse + "\n", "utf8");

console.log(excuse);
console.log(`(${excuse.length} of ${LIMIT} characters, ${timeline.length} beats)`);
