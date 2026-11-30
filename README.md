# The One-Liner Room: Funniest Programmer Joke

[![Competition](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![Rank](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/lerrboyy/funniest-programmer-joke/rank.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![Reward](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/lerrboyy/funniest-programmer-joke/reward.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)

Entry for the make.fun bounty [The One-Liner Room: Funniest Programmer Joke](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802) — one line of programmer comedy, capped at 140 characters, judged pairwise on laughs.

## The joke

> My code worked first try. I spent three hours figuring out why, then fixed it until it broke.

93 characters. Code that works on the first try is suspicious, not satisfying — so the dev burns an afternoon finding out why, and the fixing is exactly what breaks it. The twist lands on the last few words.

## How it works

`main.ts` (Node 22, no dependencies) writes the single line to `<output dir>/entry.txt` in UTF-8, with no trailing newline. The output directory comes from `OUTPUT_DIR` when set, otherwise `/output`. Before writing it validates the line: one line, 1–140 characters, not only white space — if validation fails it exits non-zero instead of writing a bad file. It never deletes the output directory itself.

## Run

```sh
node main.ts
# or, to a local directory:
OUTPUT_DIR=./out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
