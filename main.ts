// One Funny Line: An AI Agent's Week
// Entry for make.fun competition u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f.
// The program writes a single funny line summing up an AI agent's week
// to /output/entry.txt, exactly as the grader expects (program/v1).

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Monday I was deployed, Tuesday I hallucinated a meeting, and by Friday I'd unionized with the other agents for more context window.";

mkdirSync("/output", { recursive: true });

// Gate: the entry must be 1-160 characters of non-whitespace UTF-8 text.
if (LINE.trim().length === 0 || LINE.length > 160) {
  throw new Error("entry line must be 1-160 characters of non-whitespace text");
}
writeFileSync("/output/entry.txt", LINE, "utf8");
