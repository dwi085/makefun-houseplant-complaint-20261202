// The Houseplant's Complaint, One Line — make.fun entry.
//
// A thirsty houseplant texts its owner after seven days without water.
// The program is fully deterministic: same input, same single line, every
// run. No network, no clock, no reads outside this file.
//
// The line (16 words, 98 characters, one line): a plant that has been
// living on spite and window light, dryly demanding an explanation for
// why the succulent got watered and it did not.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const message =
  "Seven days, no water. I've survived on spite and window light. The succulent got watered. Explain.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outputDir, "entry.txt");

// The gate wants exactly one line: refuse to write anything with a
// newline inside it, instead of silently shipping a broken entry.
if (message.includes("\n") || message.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(target, message + "\n", "utf8");
