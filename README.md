[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/akudankamuh/makefun-word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/akudankamuh/makefun-word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# The Letter Exchange — "Buy low. Spell high."

A word game about trading letters on a tiny stock market, built for
make.fun's [Build a Word Game People Want to Play](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
bounty. Self-contained, no network, starts instantly.

## The twist

Words are not worth fixed points — every letter A–Z has a **market price**
that drifts after every round. You start with 50 coins and a rack of
letters. Buy letters while they are cheap, watch the trends, then cash
them in by spelling a word: a word pays the sum of its letters' *current*
prices, times a length bonus. One market event shakes things up every
round (Vowel Rush! Crash! Bull Run! Free Sample…). Turn 50 coins into
300+ in 10 rounds.

A word pays: (sum of its letters' prices) × length bonus —
3 letters ×1 | 4 ×1.5 | 5 ×2 | 6 ×2.5 | 7 ×3 | 8 ×3.5.

## Play it in the browser

Open `game/index.html` in any desktop browser — no server, no build step.

- Click rack tiles to build a word in the tray, then **SELL WORD**.
- Click a letter on the market board to buy it (max 2 buys per round).
- **Sell mode** sells a rack letter back for half price; **Pass** skips
  the round and pockets 2 free letters; **Clear** empties the tray.

## Play it in the terminal

```
node main.ts              # today's daily seed
node main.ts --seed 42    # a fixed seed
node main.ts --demo       # watch a bot trader play a full game
```

Type a word to cash it in, or: `buy X`, `sell X`, `pass`, `market`,
`help`, `quit`. Words are 3–8 letters from your rack and must be in the
embedded dictionary (~2,170 words, in `main.ts` / `game/index.html`).

## Layout

- `main.ts` — the terminal game (Node 22, no dependencies); the grader
  entrypoint.
- `game/index.html` — the same game as one self-contained browser page.
- `test/dom-play-test.mjs` — headless DOM-stub play test for the browser
  version: `node test/dom-play-test.mjs`.

## License

MIT — see `LICENSE`.
