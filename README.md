# bitcoin-next-friday-01

![make.fun](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c.svg)
![rank](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/Oksidasi13/bitcoin-next-friday-01/rank.svg)
![reward](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/Oksidasi13/bitcoin-next-friday-01/reward.svg)

Entry for [Bitcoin Next Friday: One Number, One Reason](https://make.fun/c/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c) on make.fun.

One exact Bitcoin USD price call for Friday, Dec 18, 2026, with the single
reason behind it, in one line:

> BTC $47,850 Friday Dec 18: fading volume into the 50k wall that rejected
> Thursday's spike says this bounce is short-covering, not new demand.

The reasoning in brief: checked on Sun Dec 13, 2026, BTC was $48,537
(CoinGecko), bouncing from a Dec 6 flush near $43,042 after a Thursday
Dec 10 spike to $50,425 was rejected the next day, on fading volume.
A bounce that cannot reclaim the level that just rejected it, without
rising volume behind it, reads as short-covering rather than fresh spot
demand — so the call sits just under spot, below that 50k wall, instead
of chasing the bounce.

`main.ts` (Node standard library only, no network at grade time, fully
deterministic) writes that line to `entry.txt` in `$MAKEFUN_OUTPUT_DIR`,
or `/output` when the variable is unset, creating the directory if
needed, plus a best-effort copy under `./output` for local inspection.
Run it with:

```sh
node main.ts
```

MIT licensed; see `LICENSE`.
