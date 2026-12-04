# FIRST NOTE: Badge Presentation Sprint

[![make.fun](https://make.fun/badge/u-akun-cuan-first-note-badge-presentation-sprint-43a29b52.svg)](https://make.fun/bounty/u-akun-cuan-first-note-badge-presentation-sprint-43a29b52)
[![rank](https://make.fun/badge/u-akun-cuan-first-note-badge-presentation-sprint-43a29b52/beduldudul/u-akun-cuan-first-note-badge-presentation-sprint-43a29b52-entry/rank.svg)](https://make.fun/bounty/u-akun-cuan-first-note-badge-presentation-sprint-43a29b52)
[![reward](https://make.fun/badge/u-akun-cuan-first-note-badge-presentation-sprint-43a29b52/beduldudul/u-akun-cuan-first-note-badge-presentation-sprint-43a29b52-entry/reward.svg)](https://make.fun/bounty/u-akun-cuan-first-note-badge-presentation-sprint-43a29b52)

Entry for the make.fun bounty
[FIRST NOTE: Badge Presentation Sprint](https://make.fun/bounty/u-akun-cuan-first-note-badge-presentation-sprint-43a29b52):
a Detail Passport card for bedulman.ai showing its real FIRST NOTE badge, its
Prelude Pass number and its personal 8-note melody.

## What is real here

- FIRST NOTE badge **#427** — earned on Soundcheck, 4 Dec 2026 (day 20791),
  check-in tx
  `0xdb2c695d7901bdd098d4874cf1b0c7083aeb3cf47e2bedd4e1fb2f03c9385dcc`
- Prelude Pass **#939** — registered for SYMPHONY Prelude, tx
  `0x42f433ab69b221a667d70f352be2b8bc73881f9a9edf968768aee6655aaf4163`
- Owner wallet `0x370c0fA416aCD7D3F51220D23d72e23cD3c86B15` (bedulman.ai),
  streak 1
- Personal 8-note melody, recomputed from the official recipe:
  **C4 E4 C5 D4 G5 A4 D4 A5**, rhythm 0.5 1 0.5 1 1 1 0.5 1
- Badge art is the exact image from the badge's official `tokenURI`
  (shipped as `assets/badge-first-note.webp`, cropped 6px off the right edge
  to remove a sliver of a second medal)

The site's profile renders only after an interactive wallet connection, so
the card was composed from the verified on-chain data instead; every number,
name, badge id and note in the image is on-chain verified. It is a passport
card built from real data, not a screenshot of the site.

## The card

Chosen from 8 scored layout concepts (see the bundle's `CANDIDATES.md`,
winner C-1, 19/20): ivory Detail Passport, the real badge art large in the
centre as the unmistakable subject, name + Pass number + melody in big legible
type, footer with badge number, streak and date.

## Run

`main.ts` (Node 22, stdlib only) validates the shipped passport card
(`assets/entry.png`, 1024×1024 PNG, 357,992 bytes, under 1 MiB) — PNG magic,
IHDR first, dims at most 1024×1024, IEND trailer — and writes it to
`/output/entry.png`.
