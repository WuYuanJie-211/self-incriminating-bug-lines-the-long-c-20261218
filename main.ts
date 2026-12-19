import {
  chmodSync,
  mkdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname } from "node:path";

// Self-incriminating bug line: the severity tag opens like a
// routine tracker report, then the verification clause gives the
// reporter away — the missing confirmation was confirmed by
// running the destructive command against the production users
// table three minutes ago, so the proof is the confession.
const entry =
  "[Critical] Production database accepts DROP TABLE without " +
  "confirmation, as verified three minutes ago on users_prod.";

if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry length ${entry.length} outside 1..200`);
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
if (!entry.startsWith("[Critical]")) {
  throw new Error("entry must open with the [Critical] severity tag");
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
