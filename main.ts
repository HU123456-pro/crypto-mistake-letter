import { mkdirSync, writeFileSync } from "node:fs";

// Craft note: warmth first — name the stomach-drop feeling before any
// advice, so the friend feels understood rather than lectured.
// Craft note: one lesson only (slow down when most certain, test small),
// because a list of rules would dilute the one that saves money.
// Craft note: close with a concrete tonight/tomorrow plan and trust.
const entry = `Hey,

I know that stomach-drop: you checked twice, clicked once, and the money is simply gone. It feels less like losing cash than discovering you cannot trust your own hands.

Please hear this from someone who has done it: one expensive mistake is tuition, not a verdict. The lesson worth keeping is boring and lifesaving — slow down at the exact moment you feel most certain. Send a tiny test first, read the address out loud, and never let urgency sign for you.

Tonight, close the app, eat something warm, and sleep. Tomorrow we will write down what happened while it is fresh. You are still the person I trust; you just own one scar that will protect every dollar after it.

— Me`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/entry.txt", entry + "\n", "utf8");
console.log(entry);
