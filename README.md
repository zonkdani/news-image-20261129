# Sum up 29 November's world news in one image

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/zonkdani/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/zonkdani/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

[View the bounty on make.fun](https://make.fun/bounty/news-image-20261129)

One-page news poster for **Sunday, 29 November 2026** — an entry for the
make.fun bounty `news-image-20261129`.

## What it is

`entry.png` (1024×1024, ~130 KB) is a clean editorial poster: a masthead
naming the day, the five most consequential stories of 29 November 2026,
an "Also in brief" strip, and a sources line.

The five stories:

1. **Taiwan** — Opposition KMT wins the local elections (11 of 22 mayor and
   county posts); the nuclear referendum passes, 62% yes.
2. **Spain** — Snap general election: 38.7 million voters, 350 Congress
   seats, 176 for a majority.
3. **Afghanistan** — Explosion at a mining explosives depot beside a school
   in Asadabad, Kunar: 10 killed, 110 wounded, most of them children.
4. **Strait of Hormuz** — Two more tankers hit mines near Khasab; the US
   intercepts another ship as Gulf tensions rise.
5. **California** — Magnitude 5.0 earthquake off Los Angeles; tremors felt
   across LA, no major damage reported.

Also in brief: Spain reach the Davis Cup final against Italy; hackers
breach the US Air Force's Cloud One platform.

Sources: reuters.com · bbc.com · thehindu.com

## How the program works

The program runs with no network (as the competition requires), so the
poster is built into this repository and `main.ts` (Node 22, standard
library only) copies it to the output directory:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/entry.png
```

`main.ts` also checks the gate limits (at most 1 MiB, at most 1024×1024)
and exits non-zero if the image is past them.

The poster itself was rendered locally with Python/PIL from the researched
headlines — flat colours, system fonts, no photos, no logos, no watermarks.

## License

MIT — see `LICENSE`.
