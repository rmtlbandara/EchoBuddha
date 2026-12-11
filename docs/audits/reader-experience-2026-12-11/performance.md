# Performance evidence

These are median laboratory measurements from three cold launches per route, build and form factor. Lighthouse 13.5.0 used headless Google Chrome 158 on the same Mac, the mobile default and the desktop preset, isolated browser profiles and two loopback Astro previews. Each route had alternating before and after runs. The first exploratory round included an intermediate stylesheet and is excluded from the paired table. Some runs shared the Mac with validation processes. Timing variation is visible in the retained samples.

| Page | Device | Build | Performance | LCP (s) | CLS | TBT (ms) | Transfer (KiB) | Script transfer (KiB) | Requests | A11y / best practices / SEO |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Homepage | mobile | before | 100 | 1.47 | 0.0000 | 0 | 123.1 | 3.0 | 11 | 100 / 100 / 100 |
| Homepage | mobile | after | 100 | 1.43 | 0.0017 | 34 | 124.0 | 3.3 | 11 | 100 / 100 / 100 |
| Homepage | desktop | before | 100 | 0.37 | 0.0004 | 0 | 153.6 | 3.0 | 13 | 100 / 100 / 100 |
| Homepage | desktop | after | 100 | 0.37 | 0.0004 | 0 | 154.6 | 3.3 | 13 | 100 / 100 / 100 |
| Right Speech article | mobile | before | 100 | 1.55 | 0.0000 | 0 | 84.0 | 3.0 | 9 | 100 / 100 / 100 |
| Right Speech article | mobile | after | 100 | 1.53 | 0.0000 | 1 | 84.5 | 3.3 | 9 | 100 / 100 / 100 |
| Right Speech article | desktop | before | 100 | 0.39 | 0.0004 | 0 | 84.0 | 3.0 | 9 | 100 / 100 / 100 |
| Right Speech article | desktop | after | 100 | 0.42 | 0.0000 | 0 | 84.5 | 3.3 | 9 | 100 / 100 / 100 |
| Four Noble Truths | mobile | before | 99 | 1.40 | 0.0000 | 148 | 59.5 | 3.0 | 7 | 100 / 100 / 100 |
| Four Noble Truths | mobile | after | 100 | 1.40 | 0.0000 | 58 | 60.2 | 3.3 | 7 | 100 / 100 / 100 |
| Four Noble Truths | desktop | before | 100 | 0.36 | 0.0004 | 0 | 59.5 | 3.0 | 7 | 100 / 100 / 100 |
| Four Noble Truths | desktop | after | 100 | 0.37 | 0.0000 | 0 | 60.2 | 3.3 | 7 | 100 / 100 / 100 |

Request totals and transfer reflect Chrome’s network log for the measured viewport and consent state. The local preview determines transfer encoding. The external script total omits inline code already counted in HTML transfer. The homepage does not fetch the search index on load.

For maintenance, compare mobile homepage transfers against 150 KiB and first-party external script transfers against 6 KiB under this same configuration. Compare the Right Speech article against 100 KiB and the Four Noble Truths guide against 75 KiB. Investigate additional requests or a repeatable regression against the medians. Use a new baseline if the test configuration changes.

Search Console reported insufficient field data on both mobile and desktop over 90 days. Field LCP, INP and CLS, and any change in reader engagement, remain unavailable for this release.

[Individual Lighthouse samples](evidence/lighthouse-samples.json)

Across the three routes, the final mobile medians were 100 for performance, accessibility, best practices and SEO. The homepage added about 0.9 KiB in this configuration and kept 11 requests. Its median TBT increased from 0 to 34 ms, while median LCP moved from 1.47 to 1.43 seconds. The largest individual timing variance occurred during the concurrent validation run. These results support release readiness under the measured conditions.
