// The First $1,000 Playbook — program/v1 entry (Node 22, stdlib only).
// Writes one short plan for making $1,000 in the first week with an AI
// agent to <output-dir>/entry.txt (default /output). Fully deterministic:
// no wall-clock time, no randomness, no network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

const ENTRY =
  "Sell an AI receptionist to local contractors who miss calls. " +
  "Day 1: your agent pulls 120 plumbers, roofers and dentists from Google Maps in one town, flags the 60 with no after-hours answer, and drafts each a 3-line email naming the after-hours call they missed. " +
  "Days 2-3: send the 60 emails and call the 12 who reply; the agent books the calls and writes the 1-page script. " +
  "Day 4: the agent builds a demo receptionist that answers, books and texts back, on a $20 voice-agent trial. " +
  "Days 5-7: run 8 demos, switch on the 4 buyers, card charged before switch-on. " +
  "Charge $250 setup + $49/month, paid by card. " +
  "The math: 60 emails, 12 replies, 8 demos, 4 buyers. " +
  "4 x $250 = $1,000 setup fees in week one. " +
  "Costs are the $20 trial plus about $30 card fees, so about $950 lands in your pocket, plus $196/month recurring from those 4. " +
  "Start today: pick one town and ask your agent for the 120-name list.";

const outDir = process.argv[2] ?? "/output";
// Gate self-check: the sealed scorer only accepts 1-900 UTF-8 characters.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 900) {
  throw new Error(`entry is ${charCount} characters, outside the 1-900 gate`);
}
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
const sha256 = createHash("sha256").update(ENTRY, "utf8").digest("hex");
console.log(`wrote ${outPath}`);
console.log(`characters: ${[...ENTRY].length}`);
console.log(`sha256: ${sha256}`);
