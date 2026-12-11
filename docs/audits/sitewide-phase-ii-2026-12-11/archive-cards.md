# Article archive and footer follow-up

The December 11 owner review identified uneven archive cards, a generic image for the giving study and an unavailable Instagram destination. The production starting point was the verified Phase II release. [Release receipt](../../deployments/receipts/2026-12-11-sitewide-phase-ii.json)

## Archive layout

On the live archive, the 50 publication cards differed in height by 77.28 CSS pixels at 1440px and 79.42 pixels at 390px. At 320px the difference reached 104.47 pixels. The five category cards also varied at 390px. Equal implicit grid rows now size each collection to its tallest visible card. Each visible filter wrapper stretches its article to fill that row. Dates and share controls align at the bottom, and the full titles and descriptions wrap naturally.

Chrome, Firefox and WebKit exercised seven viewport widths between 320px and 1440px, plus doubled type at 320px. Each configuration covered all articles, matching results and zero results. Across 72 measurements, the maximum card-height difference was under 0.001 CSS pixels. No visible card clipped its contents, and no tested width overflowed horizontally. Clearing the filter restored the archive, and the thumbnail opened the study. The repository browser gate now measures archive geometry on five widths in both unfiltered and filtered states.

[Before measurements](evidence/archive-before-geometry.json) · [Candidate measurements](evidence/archive-candidate-geometry.json) · [Desktop before](evidence/archive-before-1440.jpg) · [Desktop after](evidence/archive-candidate-1440.jpg) · [Mobile before](evidence/archive-before-390.jpg) · [Mobile after](evidence/archive-candidate-390.jpg)

## Thumbnail and photo credit

In the study’s contemporary example, someone has to receive, sort and store donated books. The archive thumbnail shows that work. The photograph depicts volunteer Mene Jones sorting books in a California thrift shop in 2016. The reading-room story in the study is an editorial example.

Sgt. Carson Gramley photographed the scene for the U.S. Marine Corps on August 24, 2016. The source identifies the image as a public-domain U.S. government work, VIRIN 160824-M-QB247-013. The local 800 × 450 WebP crop transfers 42,332 bytes, has explicit dimensions and loads lazily. The previous generic Learn image was 50,825 bytes. The linked study keeps its publication date, author and source attribution. [Original and license](https://commons.wikimedia.org/wiki/File:Lending_a_Hand;_1st_MLG_Sailors_volunteer_at_NMCRS_Thrift_Shop_160824-M-QB247-013.jpg) · [Publisher source record](https://www.dvidshub.net/image/2821368/lending-hand-1st-mlg-sailors-volunteer-nmcrs-thrift-shop)

## Footer

The shared footer lists Pinterest, YouTube, Facebook and Medium in that order. The owner requested removal of the Instagram icon, so the scope is the visible footer link and its SVG. The established publisher identity in structured data retains its prior value. The footer and publisher schema have independent regression tests.

## Performance

Three fresh cold Lighthouse runs on the archive produced the following medians. The separate ten-route readiness run also scored 100 on performance and accessibility in both device configurations.

| Device | Performance | Accessibility | LCP | CLS | TBT | Transfer | Requests |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobile | 100 | 100 | 1.73 s | 0.0017 | 0 ms | 197.2 KiB | 12 |
| Desktop | 100 | 100 | 0.41 s | 0.0000 | 0 ms | 217.3 KiB | 19 |

[Archive sample data](evidence/archive-lighthouse.json) · [Readiness run](evidence/archive-readiness-lighthouse.csv)
