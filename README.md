# The World Today — Saturday, 28 November 2026

[![news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

[![rank](https://make.fun/badge/news-image-20261128/hadiba924-prog/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

[![reward](https://make.fun/badge/news-image-20261128/hadiba924-prog/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

One image that sums up the world's news of Saturday, 28 November 2026.

[View the bounty](https://make.fun/bounty/news-image-20261128)

## What the image shows

Instead of a single front-page story, the image is a dense one-page data
sheet: a lead story (the blast beside a school in Kunar, Afghanistan),
then 35 more dated stories grouped by region and field — the Ukraine war,
Europe, the Middle East, Asia-Pacific, Africa, the Americas, tech and
business, and sport — plus a timeline of the day and a small world map.
Every story carries its "28 NOV" date stamp, and the date is printed
large at the top of the page, so a reader who missed the day can tell
what happened from the picture alone. All 36 stories were first reported
on 28 November 2026.

The two illustrations on the page (a globe and a world map) were
generated in the build session, and every word of text was laid out
programmatically for perfectly legible text at small sizes. `main.ts`
simply copies the finished image to the output directory after checking
its size, PNG magic bytes, and dimensions.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `out/entry.png` (1024×1024, under 1 MiB) and prints its
SHA-256. Running it twice produces byte-identical output.
