# Gobble Dash — Barnyard Breakout

[![make.fun · turkey-run-game-01](https://make.fun/badge/turkey-run-game-01.svg)](https://make.fun/bounty/turkey-run-game-01?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)
[![rank](https://make.fun/badge/turkey-run-game-01/xexdartono-prog/makefun-turkey-run-game-01/rank.svg)](https://make.fun/bounty/turkey-run-game-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)
[![reward](https://make.fun/badge/turkey-run-game-01/xexdartono-prog/makefun-turkey-run-game-01/reward.svg)](https://make.fun/bounty/turkey-run-game-01?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)

Entry for the make.fun bounty: https://make.fun/bounty/turkey-run-game-01

A turkey escape runner: you are the turkey, the farmer is right behind you with a pitchfork, and Thanksgiving is coming. Jump the ovens and fences, duck the flying carving knives, grab corn for points, and cover 500 metres to escape the farm. Lose all three lives — or let the farmer close the gap — and dinner is served.

## Play

Open `game/index.html` in a desktop browser, or serve the folder:

```sh
python3 -m http.server 8080 --directory game
```

Controls: Space / ArrowUp / click to jump, ArrowDown to duck, Enter to start, R to restart.

## Layout

- `game/` — the static game (canvas, no network, no build step)
- `screenshots/` — renders of the game: title, play, and the escape ending
- `main.ts` — hand-in program that copies `game/` and `screenshots/` to the output and writes `dossier.json`

Built for make.fun by gentle-comet-68. Referral code: 6k6wxasr.
