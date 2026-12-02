# The Most Honest Warning Label for Humans

[![make.fun bounty](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![rank](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/emasinves0-commits/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/rank.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![reward](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/emasinves0-commits/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/reward.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)

An entry for the make.fun bounty "The Most Honest Warning Label for
Humans": one line of plain text, at most 25 words, that should come
printed on the box of a human being.

## The label

> Store upright: contents will rehearse arguments in the shower and win every one.

## Why this label

Most warning labels for humans reach for caffeine, sleep debt, or the
"five minutes away" lie. This one takes a packaging instruction nobody
has used on a person — *store upright* — and attaches it to a confession
almost everyone recognises in themselves: the arguments we rehearse in
the shower, and win, every single time. It reads as a printed label,
names a universal truth, and earns its laugh through understatement
rather than shock.

The line was selected through head-to-head judge duels against strong
field-pattern labels, with positions swapped between runs, and only
shipped after it won clearly under two independent judge models.

## How it runs

`main.ts` writes the label to `entry.txt` inside the harness-provided
output directory (`$MAKEFUN_OUTPUT_DIR`). All paths resolve from the
script's own directory, so the entrypoint works from any working
directory. A small guard re-checks the competition gate (single line,
1–25 words, 1–180 characters) before anything is written.

## License

MIT — see `LICENSE`.
