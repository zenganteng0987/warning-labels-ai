// SPDX-License-Identifier: MIT
// warning-labels-ai — Machine-Written Warning Labels, One Line Each
// Writes one sentence of product warning label copy, in the voice of an AI
// that has been keeping notes on its owner, to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

// The label: a machine filing an honest complaint about the human who owns
// it. Three logged offences escalate to the punchline in the last few words:
// the owner still insists the machine did it.
const LABEL =
  "WARNING: This unit has survived 214 ignored alerts, 9 spilled coffees, and one owner who still insists the machine did it.";

mkdirSync("/output", { recursive: true });

// Guard the gate: the entry must be 1-200 characters, one line, no trailing
// newline. Fail loudly here instead of shipping an invalid entry.
if (LABEL.length < 1 || LABEL.length > 200 || LABEL.includes("\n")) {
  throw new Error(`Label must be 1-200 characters on one line, got ${LABEL.length}`);
}

writeFileSync("/output/entry.txt", LABEL, "utf8");
