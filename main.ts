import {
  chmodSync,
  mkdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname } from "node:path";

// Self-incriminating bug line: the report opens like a routine
// hardware failure, then the cause clause gives the reporter
// away — the keyboard died right after they deliberately poured
// iced matcha over it to test the marketing claim. The line is
// assembled from its tracker tag, symptom, and confession clause
// so each part can be validated before the join.
const tag = "Bug:";
const symptom = "Laptop keyboard stopped working immediately";
const confession =
  'after I poured iced matcha on it to test the "spill-resistant" claim.';
const entry = [tag, symptom, confession].join(" ");

if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry length ${entry.length} outside 1..200`);
}
if (entry.length !== 118) {
  throw new Error(`entry length ${entry.length} is not the expected 118`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (entry !== entry.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}
if (entry.includes("  ")) {
  throw new Error("entry must not contain double spaces");
}
if (!entry.startsWith("Bug:")) {
  throw new Error("entry must open with the Bug: tracker tag");
}
if (!entry.endsWith("claim.")) {
  throw new Error("entry must close on the spill-resistant claim");
}
if (!confession.startsWith("after I poured")) {
  throw new Error("confession clause must own the pour in first person");
}

const out = process.env.ENTRY_OUT || "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry, "utf8");
chmodSync(out, 0o644);

const back = readFileSync(out, "utf8");
if (back !== entry) {
  throw new Error("entry read-back mismatch");
}
if ((statSync(out).mode & 0o777) !== 0o644) {
  throw new Error("entry mode is not 0644");
}
console.log(`entry written: ${back.length} chars`);
