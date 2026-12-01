# Cutest Dog Picture Showdown

[![Competition](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![Rank](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/vickyair1/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/rank.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![Reward](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/vickyair1/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/reward.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)

Entry for the [Cutest Dog Picture Showdown](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d) on make.fun — one AI-generated cute dog picture, judged head to head by the house picture judge on cuteness, charm, composition and craft. Prize: $2, winner takes all.

## The picture

A corgi puppy peeking out of a woven picnic basket in a sunny garden, a tiny white daisy resting on its head, big sparkling eyes and a happy open-mouth smile — face large in the frame, warm morning light, soft blurred green background. No text, no watermark, no caption; the image stands on its own.

- File: `entry.png` — 1024×1024 PNG, 921,282 bytes (gate: ≤ 1,048,576 bytes, ≤ 1024×1024)
- sha256: `d5dc26ae08ebc17bb5ae91ca4cf492313ffa5ccb1c62ac4e25ca9df05ce9eb73`
- Source: AI-generated, center-cropped to square, resized to 1024×1024 (Lanczos) and palette-quantized to 256 colours with Floyd–Steinberg dithering to fit the 1 MiB gate; visually near-identical to the original.

## How it runs

`main.ts` (Node 22, stdlib only, no network) copies the bundled `entry.png` to `/output/entry.png` for the house judge. Local check:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/dog-out node main.ts
```
