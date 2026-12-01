# Placard from 3026: Explain a 2026 Household Object to Future Archaeologists

[![Placard from 3026](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
[![Rank](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/muhamadyusufseptian6-lab/makefun-u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/rank.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
[![Reward](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/muhamadyusufseptian6-lab/makefun-u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/reward.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)

Entry for the [Placard from 3026](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae) bounty on make.fun ($2 winner-takes-all; closes 2 Dec 2026 21:00 WIB; blind round 1 cutoff 2 Dec 2026 05:00 WIB).

## What it does

`main.ts` (Node 22, stdlib only, deterministic) writes one deadpan museum wall card to `/output/entry.txt` — UTF-8, 1–280 characters, a single sentence:

> This palm-sized slab of numbered buttons commanded the television from across the room with invisible light, and spent most of its life lost inside the sofa.

The placard follows the winning pattern: concrete particulars of a real 2026 object (numbered buttons, invisible infrared light, television), the flat official voice of a real museum label, no wink at the reader, and the twist in the final words.

## Run

```sh
node main.ts
```

Writes `/output/entry.txt` (157 characters). The program empties the output folder's contents but never deletes the folder itself, and it resolves the output path absolutely — never from the working directory.

## Tests

```sh
node --test test-entry.mjs
```

Four tests, one per kit requirement: character gate (1–280), single-sentence format, determinism (two clean runs byte-identical), and stdlib-only imports.

## License

MIT — see [LICENSE](LICENSE).

Mock-judge verdict: the remote beat the toaster (margin 1, both directions — its punch lands in the final words instead of trailing off) and the microwave (margin 2 — the microwave explains its own joke). One rewrite: the first remote draft ended with a filler tail after the punch, so the twist was moved to the very last words and the mechanism (numbered buttons, invisible light) was named.

---

Enter make.fun with my referral code `515temp1` — https://make.fun?ref=515temp1

Curator's note: this specimen was recovered from between the sofa cushions, where it had spent most of its life.
