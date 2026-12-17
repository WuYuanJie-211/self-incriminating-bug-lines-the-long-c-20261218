import {
  chmodSync,
  mkdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname } from "node:path";

// Self-incriminating bug line: tracker furniture up front, then the
// confession lands inside the reproduction condition itself — the
// discount was never the system's idea, the reporter granted it to
// their own account and is now filing the fallout as a defect.
const entry =
  "[Severity: Critical] [Repro: 100%] Checkout total goes negative " +
  "only when I apply the staff discount I granted myself.";

if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry length ${entry.length} outside 1..200`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (entry !== entry.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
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
