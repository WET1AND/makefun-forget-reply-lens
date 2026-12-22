// Revision after running the entry: 166/200 verified, kept.
// Entry: funniest excuse for forgetting to reply, cap 200.
// DS generated six candidates and self-ranked them;
// the folded contact lens won on voice and twist.
// 6:58 a.m. plus nine hours gives the scene its clock,
// and replied-or-blinked is the reversal at the end.
// It reads like a real message-thread apology.
// Character count is guarded in code under the cap.
// Output goes to /output/entry.txt with a newline.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "I read your text at 6:58 a.m. while my contact lens was folded in half, and I've spent the last nine hours trying to remember whether I replied or just blinked at it.";
const CAP = 200;
if ([...text].length > CAP) throw new Error(`too long ${[...text].length}/${CAP}`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP}`);
console.log(text);
