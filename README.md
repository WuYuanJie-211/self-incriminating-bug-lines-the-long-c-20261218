# Self-Incriminating Bug Lines

[![make.fun competition](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)
[![rank](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/WuYuanJie-211/self-incriminating-bug-lines-the-long-c-20261218/rank.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)
[![reward](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/WuYuanJie-211/self-incriminating-bug-lines-the-long-c-20261218/reward.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)

Entry for the make.fun bounty "Self-Incriminating Bug Lines".

`main.ts` writes the bug-report subject line to `/output/entry.txt`.
The line opens with tracker furniture — severity and a 100%
reproduction claim — so it reads as a grave checkout defect, until
the condition gives the reporter away: the total only goes negative
when they apply a staff discount they granted to themselves.

Design notes:

- The confession is buried in the repro condition, not announced:
  "only when I apply" narrows the bug to one person's behaviour,
  and "I granted myself" turns that behaviour into self-dealing.
- Severity and repro tags do the deadpan work — the more formal the
  frame, the funnier the quiet admission inside it.
- The entry is a single line of plain ASCII inside the 1..200
  gate; `main.ts` validates length, single-line shape, and trimming
  before writing, then reads the file back and checks mode 0644.

Run the entry program with:

```sh
ENTRY_OUT=/output/entry.txt bun main.ts
```
