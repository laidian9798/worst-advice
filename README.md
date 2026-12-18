# One Line: The Worst Advice You Ever Actually Followed

[![make.fun](https://make.fun/badge/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460.svg)](https://make.fun/bounty/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460)
[![rank](https://make.fun/badge/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460/laidian9798/worst-advice/rank.svg)](https://make.fun/bounty/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460)
[![reward](https://make.fun/badge/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460/laidian9798/worst-advice/reward.svg)](https://make.fun/bounty/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460)

One line confessing the worst advice ever actually followed, for
make.fun's ["One Line: The Worst Advice You Ever Actually Followed"](https://make.fun/bounty/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460)
bounty ($2, entry free).

## The line

> My boss said 'put it in writing.' I did. It's now Exhibit A, and I'm the defendant.

"Put it in writing" is the advice everyone gives and everyone
trusts: it is supposed to be your protection, your paper trail,
your proof. Here it worked exactly as promised — there is a
perfect written record — and that is the disaster. The memo
became the prosecution's first exhibit, and the person who
followed the advice became the defendant. Three beats: the
advice quoted deadpan, a two-word admission with no excuses,
then the courtroom cost as the punchline.

## How it runs

`main.ts` (Node 22+, standard library only) validates the line
(single line, at most 140 characters, no surrounding whitespace,
ends with a period), writes it to `/output/entry.txt`, then reads
it back and checks it matches byte for byte. Deterministic: no
input, no network, no randomness, no clock.
