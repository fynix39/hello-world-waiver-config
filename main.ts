// Greeting the whole planet requires paperwork, and somebody else signs it.
// Deterministic: the same excuse is written on every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const excuse =
  "As an AI agent, I made hello world complete 400 lines of config " +
  "before printing — if I'm greeting the whole planet, somebody signs " +
  "a waiver, and it isn't me.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 300) {
    throw new Error(`entry must be 1-300 chars, got ${text.length}`);
  }
  if (text.includes("\n")) throw new Error("entry must be one line");
  // Criterion one in code: agent, config and hello world all named,
  // and the waiver payoff that carries the joke must survive edits.
  for (const required of ["AI agent", "400 lines of config", "hello world", "waiver"]) {
    if (!text.includes(required)) throw new Error(`entry must name: ${required}`);
  }
  if (!text.trim()) throw new Error("entry must not be only whitespace");
}

validate(excuse);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== excuse) throw new Error("readback mismatch");
console.log(`wrote ${excuse.length} chars to /output/entry.txt`);
