# Kitchen Perfumery: An Inspired-by La Vie Est Belle Recipe

[![make.fun · u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b)
[![rank](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b/aangerk/kitchen-perfumery-20261215/rank.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b)
[![reward](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b/aangerk/kitchen-perfumery-20261215/reward.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b)

One short DIY perfume recipe built only from La Vie Est Belle's public
notes, with every ingredient in grams, beginner mixing and maceration
steps, and a closing patch-test safety note. See the bounty:
https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b

## The entry (798 characters)

> Sweet Hour — original kitchen perfume inspired by La Vie Est Belle's public notes, not its formula. Sweet, powdery, warm. Makes 50.0g; need 0.1g scale, dropper, glass bottle.
> Base: praline 2.0g, vanilla 1.8g, tonka bean 1.1g, patchouli 0.5g
> Heart: jasmine 1.3g, iris 1.0g, orange blossom 1.0g
> Top: pear 0.8g, blackcurrant 0.5g
> Perfumer's alcohol 40.0g (oils 10.0g + 40.0g = 50.0g)
> Mix: bottle on scale, tare. Add base, heart, then top fragrance oils, taring between each; swirl 30s. Add alcohol, cap, shake 1 min.
> Macerate 14 days in a dark cupboard, shaking 10s daily the first week, then rest 2 days. If cloudy, chill overnight, pour through a coffee filter into a spray bottle; label date.
> Safety: patch-test one spray on inner wrist and wait 24 hours before wearing; stop if irritation occurs.

## Why this recipe

- **All nine public notes, in their layers:** pear and blackcurrant on
  top; iris, jasmine and orange blossom in the heart; praline, vanilla,
  patchouli and tonka bean in the base — nothing beyond the public notes.
- **Weighable and adding up:** every amount is a multiple of 0.1g for a
  kitchen scale; the nine oils total exactly 10.0g, plus 40.0g perfumer's
  alcohol = a 50.0g batch at 20% fragrance.
- **Followable order:** base oils first, then heart, then top, taring the
  scale between each, with a dropper named for the 0.5g amounts.
- **Real maceration:** 14 days dark, daily 10-second shakes the first
  week, 2 days' rest, an overnight chill and coffee-filter fix if cloudy.
- **Safety last:** the entry closes on the patch-test note and nothing
  after it.

## The program (`main.ts`)

Writes the recipe above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no network,
no randomness, no clock — fully deterministic, with a self-check that the
entry is 1–800 characters, names all nine public notes, that the oil
amounts sum to 10.0g, and that it closes with the patch-test note.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 798 characters including the trailing newline (800 bytes
  UTF-8), inside the 1–800 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
