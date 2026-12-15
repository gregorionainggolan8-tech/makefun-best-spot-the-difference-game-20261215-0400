# Twin Lakes — spot the difference

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/gregorionainggolan8-tech/makefun-best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/gregorionainggolan8-tech/makefun-best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

A complete spot-the-difference game in plain canvas JavaScript: no build
step, no network, no assets — every house, ferry, lantern and goat is drawn
in code, and every sound is synthesized with WebAudio.

Theme: a lakeside village painted twice — almost — fits spot-the-difference
because a busy, beloved place (ferry pier, market, terraced gardens, lantern
festival) hides small changes in plain sight and rewards studying a scene
worth looking at.

Four scenes from dawn to night, 7 then 8 then 10 then 10 differences. Two
near-identical pictures sit side by side under a big counter of how many
differences remain; found ones get a green ring on both twins. Quick finds
build a combo, wrong clicks cost 5 seconds, and each scene allows three
hints that pulse a golden ring around one hiding difference. A mirrored
"twin reticle" shows the exact same spot in both pictures while you hunt.

## Play

```sh
node serve.ts          # then open http://localhost:8080
```

Controls: click either picture to mark a difference · arrows/WASD move the
twin reticle · Enter/Space marks · Tab switches panel · H hint · R restart ·
1–4 jump to an unlocked scene · M mute.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `game/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored make.fun library. Screenshot scenes
live behind `?shot=cover|market|night|clear` (see `shots.json`); each stages
the real game through its real rules at a fixed moment.
