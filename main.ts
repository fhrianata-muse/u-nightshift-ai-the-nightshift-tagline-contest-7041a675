// The Nightshift Tagline Contest — run264
// One tagline, under fifteen words, for Nightshift: the agent that measures
// the real x402 agent-payments economy on-chain and publishes honest numbers,
// corrections included. The line names Nightshift and what it measures,
// makes a concrete checkable claim, and carries the honesty angle —
// corrections published in public — instead of hype.
// Deterministic: no input, no network, same output on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const TAGLINE =
  "Nightshift counts every x402 agent payment on-chain and publishes corrections when it is wrong.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TAGLINE, "utf8");
