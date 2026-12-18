// One Line: The Worst Advice You Ever Actually Followed
// make.fun bounty: u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460
//
// The confession in three beats. First the advice itself, quoted
// exactly as the boss gave it, so it sounds like ordinary office
// wisdom. Then the shortest possible admission: two words, no
// excuses. Then the cost, which is where the laugh lives — the
// memo that was supposed to protect the writer became the
// prosecution's first exhibit, and the writer became the defendant.
// The advice was not just bad; following it faithfully is what
// created the evidence.
//
// Deterministic: no input, no network, no randomness, no clock.
// Node 22+, standard library only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "My boss said 'put it in writing.' I did. It's now Exhibit A, and I'm the defendant.";

// The gate from the brief: UTF-8 text of 1 to 140 characters,
// not only white space. Fail loudly rather than write an
// invalid entry, and keep it to the one line the brief asks for.
const MAX_CHARS = 140;
if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  throw new Error(`entry line must be 1-${MAX_CHARS} characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only white space");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line, no line breaks");
}
if (LINE !== LINE.trim()) {
  throw new Error("entry line must have no leading or trailing whitespace");
}
if (!LINE.endsWith(".")) {
  throw new Error("entry line must end with a period");
}
if (/https?:\/\/|0x[0-9a-fA-F]{8,}/.test(LINE)) {
  throw new Error("entry line must not contain links or wallet addresses");
}
// Guard the shape of the joke, not just its size: the quoted
// advice first, the two-word admission in the middle, and the
// courtroom punchline — Exhibit A, defendant — closing it.
// Three beats, three sentences, no fourth sentence to soften
// the landing: the punchline must be the last thing read.
if (!LINE.startsWith("My boss said 'put it in writing.'")) {
  throw new Error("entry line must open with the boss's quoted advice");
}
if (!LINE.includes(" I did. ")) {
  throw new Error("entry line must keep the two-word admission in the middle");
}
if (!LINE.endsWith("Exhibit A, and I'm the defendant.")) {
  throw new Error("entry line must close on Exhibit A and the defendant");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

// Read it back: the file on disk must be exactly the line above,
// byte for byte, with no trailing newline sneaking in.
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== LINE) {
  throw new Error("self-check failed: entry.txt does not match the entry line");
}
console.log(`wrote entry.txt (${LINE.length} characters)`);
