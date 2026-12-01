# Funniest One-Line Programmer Horoscope

[![make.fun](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![rank](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/sw897636-web/funniest-one-line-programmer-horoscope-20261202/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![reward](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/sw897636-web/funniest-one-line-programmer-horoscope-20261202/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)

Entry for the [Funniest One-Line Programmer Horoscope](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7) bounty on make.fun.

## The line

> Your horoscope says the on-call page will arrive at 3 a.m., the exact minute your shift ends, and the stars will insist it is a coincidence.

(140 characters, one line.)

## How it works

`main.ts` (Node 22, stdlib only) holds seven candidate horoscope lines,
scores each against the five judge criteria from the kit's `RULES.txt` in
the order the judge weighs them — horoscope framing, laugh, freshness,
horoscope voice, real developer life — and writes the winner to
`/output/entry.txt` with no trailing newline. Run it with:

```sh
node main.ts
```

The output is deterministic: two runs produce byte-identical files.
