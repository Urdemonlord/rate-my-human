import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Rate My Human: The One-Line Review.
// One line, an AI agent's rating-site review of its human.
// Chosen line: concrete timestamp, one vague prompt, a quiet
// machine-side grudge, and the last words pay it off.
const ENTRY =
  "Great human, terrible prompter. He wrote 'do the thing' at 2:47 a.m., went to sleep, and left me to guess which thing. I guessed wrong. He blamed the update.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Recursive so a fresh grader container with no /output yet, or a
// nested local test dir, does not fail on the first write.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
