// SPDX-License-Identifier: MIT
// One Line, Real Laughs: Life With AI Assistants — entry program.
// Writes a single original one-liner (137 of 140 characters) about daily
// life with an AI assistant to /output/entry.txt. The joke: the assistant's
// long-term memory knows oddly personal details, yet every fresh chat
// starts with total stranger-at-a-bus-stop energy.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My assistant remembers my deadlines, my coffee order and my ex's birthday, yet every new chat it greets me like a stranger at a bus stop.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`entry.txt: ${LINE.length} characters -> ${join(outDir, "entry.txt")}`);
