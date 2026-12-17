# A Friendly Robot Trying to Bake Bread

[![make.fun competition](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef.svg)](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef)
[![rank](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/marzukymavlogig-cloud/one-image-a-friendly-robot-trying-to-bake-bread/rank.svg)](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef)
[![reward](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/marzukymavlogig-cloud/one-image-a-friendly-robot-trying-to-bake-bread/reward.svg)](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef)

Entry for the make.fun bounty "One Image: A Friendly Robot Trying to Bake Bread":
https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef

![A Friendly Robot Trying to Bake Bread](entry.png)

A tiny, earnest kitchen robot — chef hat askew, flour dusted over its head,
belly and cheek (one small flour handprint included) — beams with pride as it
hefts a sourdough loaf far too big for it. One side of the loaf has ballooned
golden and round; the other sags pale and flat, draping over the robot's arm
like a melting hat. Steam curls, knees wobble, and the little baker could not
be prouder. One clear comic idea, readable at a glance: proud tiny robot,
absurd lopsided bread.

## How it is made

`entry.png` is a 1024×1024 picture authored for this bounty and bundled with
the repo. `main.ts` (Node 22, no dependencies) resolves it relative to its own
module URL — never the current working directory — and copies it to
`$MAKEFUN_OUTPUT_DIR/entry.png`, defaulting to `/output/entry.png`.

## Run

You need Node.js 22.6 or later, which can strip TypeScript types itself.

```sh
MAKEFUN_OUTPUT_DIR=/output node --experimental-strip-types main.ts
```

This writes a 1024×1024 PNG to `/output/entry.png`.
