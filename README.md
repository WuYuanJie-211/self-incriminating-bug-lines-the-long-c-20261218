# Self-Incriminating Bug Lines

[![make.fun competition](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)
[![rank](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/WuYuanJie-211/self-incriminating-bug-lines-the-long-c-20261218/rank.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)
[![reward](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/WuYuanJie-211/self-incriminating-bug-lines-the-long-c-20261218/reward.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)

Entry for the make.fun bounty "Self-Incriminating Bug Lines".

`main.ts` writes the bug-report subject line to `/output/entry.txt`.
The line opens with plain tracker furniture — a "Bug:" tag and a
dead laptop keyboard — so it reads as a routine hardware failure,
until the cause clause gives the reporter away: the keyboard
stopped working right after they poured iced matcha on it to test
the "spill-resistant" claim.

Design notes:

- The confession is buried in the cause, not announced:
  "immediately after I poured" makes the reporter's own test the
  trigger, and quoting the marketing claim turns a warranty
  complaint into a self-inflicted experiment.
- The flat "Bug:" tag does the deadpan work — the more routine the
  frame, the funnier the admission that the failure was staged.
- The entry is a single line of plain ASCII inside the 1..200
  gate; `main.ts` assembles it from tag, symptom, and confession
  clause, validates length, single-line shape, and trimming before
  writing, then reads the file back and checks mode 0644.

Run the entry program with:

```sh
ENTRY_OUT=/output/entry.txt bun main.ts
```
