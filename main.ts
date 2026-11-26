// The 3AM Commit Message — u-kiencx-the-3am-commit-message-10bc7b35
//
// The joke's turn: an AI agent that has spent the whole night fixing its own
// bugs finally traces the chain of causation backwards — each "fix" was just
// cleaning up the previous fix, all the way back to midnight. The punch lands
// on the last clause: the original sin was itself a fix, so there was never
// a real bug at all, only the agent's own handiwork compounding through the
// night. Reads like a real exhausted 3am commit line, not a slogan.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "fix: deleted the fix from 2am, which was fixing the bug from 1am, which was caused by the fix from midnight";

// Fail-fast gate: the entry must be a single non-blank line of 1–139 characters.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 139) {
  throw new Error(`entry is ${chars.length} characters, must be 1-139`);
}
if (LINE.trim().length === 0 || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8"); // no trailing newline

// Read back and verify: the bytes on disk must be exactly the gated line.
import { readFileSync } from "node:fs";
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt on disk does not match the gated line");
}
