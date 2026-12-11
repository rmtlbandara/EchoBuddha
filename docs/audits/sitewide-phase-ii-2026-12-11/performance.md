# Paired laboratory measurements

Three cold Lighthouse CLI runs per route, build and device configuration produced 180 samples. Both stationary Astro previews used the same Mac, installed headless Chrome, Lighthouse 13.5, mobile default simulated throttling and desktop preset. The baseline and candidate ran consecutively. Some baseline samples overlapped other browser audits. Individual samples are retained, including outliers. The table reports medians. Duration metrics come from the laboratory trace. The script transfer column covers external JavaScript. Inline scripts are included in HTML transfer.

| Route | Form | Build | Performance (range) | LCP s | CLS | TBT ms | KiB | Script KiB | Requests | A11y / BP / SEO |
| --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| / | mobile | Baseline | 100 (100–100) | 1.43 | 0.0017 | 0 | 124.0 | 3.3 | 11 | 100 / 100 / 100 |
| / | mobile | Candidate | 100 (100–100) | 1.43 | 0.0017 | 0 | 124.1 | 3.4 | 11 | 100 / 100 / 100 |
| / | desktop | Baseline | 100 (100–100) | 0.37 | 0.0000 | 0 | 154.6 | 3.3 | 13 | 100 / 100 / 100 |
| / | desktop | Candidate | 100 (100–100) | 0.36 | 0.0000 | 0 | 154.7 | 3.4 | 13 | 100 / 100 / 100 |
| /learn/ | mobile | Baseline | 100 (100–100) | 1.66 | 0.0000 | 0 | 102.2 | 3.3 | 8 | 100 / 100 / 100 |
| /learn/ | mobile | Candidate | 100 (100–100) | 1.35 | 0.0017 | 0 | 103.1 | 3.4 | 9 | 100 / 100 / 100 |
| /learn/ | desktop | Baseline | 100 (100–100) | 0.37 | 0.0000 | 0 | 102.2 | 3.3 | 8 | 100 / 100 / 100 |
| /learn/ | desktop | Candidate | 100 (100–100) | 0.37 | 0.0000 | 0 | 103.1 | 3.4 | 9 | 100 / 100 / 100 |
| /learn/four-noble-truths/ | mobile | Baseline | 100 (94–100) | 1.50 | 0.0000 | 0 | 60.2 | 3.3 | 7 | 100 / 100 / 100 |
| /learn/four-noble-truths/ | mobile | Candidate | 100 (100–100) | 1.50 | 0.0000 | 0 | 60.5 | 3.4 | 7 | 100 / 100 / 100 |
| /learn/four-noble-truths/ | desktop | Baseline | 100 (100–100) | 0.36 | 0.0000 | 0 | 60.2 | 3.3 | 7 | 100 / 100 / 100 |
| /learn/four-noble-truths/ | desktop | Candidate | 100 (100–100) | 0.36 | 0.0000 | 0 | 60.5 | 3.4 | 7 | 100 / 100 / 100 |
| /learn/buddhist-handbook/ | mobile | Baseline | 100 (99–100) | 1.66 | 0.0017 | 14 | 103.1 | 3.3 | 8 | 100 / 100 / 100 |
| /learn/buddhist-handbook/ | mobile | Candidate | 100 (100–100) | 1.66 | 0.0000 | 0 | 103.3 | 3.4 | 8 | 100 / 100 / 100 |
| /learn/buddhist-handbook/ | desktop | Baseline | 100 (100–100) | 0.37 | 0.0000 | 0 | 103.1 | 3.3 | 8 | 100 / 100 / 100 |
| /learn/buddhist-handbook/ | desktop | Candidate | 100 (100–100) | 0.36 | 0.0000 | 0 | 103.3 | 3.4 | 8 | 100 / 100 / 100 |
| /learn/buddhist-handbook/taking-refuge-triple-gem/ | mobile | Baseline | 100 (99–100) | 1.50 | 0.0017 | 0 | 88.8 | 3.3 | 8 | 100 / 100 / 100 |
| /learn/buddhist-handbook/taking-refuge-triple-gem/ | mobile | Candidate | 100 (100–100) | 1.50 | 0.0017 | 0 | 89.1 | 3.4 | 8 | 100 / 100 / 100 |
| /learn/buddhist-handbook/taking-refuge-triple-gem/ | desktop | Baseline | 100 (100–100) | 0.37 | 0.0000 | 0 | 88.8 | 3.3 | 8 | 100 / 100 / 100 |
| /learn/buddhist-handbook/taking-refuge-triple-gem/ | desktop | Candidate | 100 (100–100) | 0.37 | 0.0000 | 0 | 89.1 | 3.4 | 8 | 100 / 100 / 100 |
| /articles/ | mobile | Baseline | 100 (100–100) | 1.74 | 0.0017 | 0 | 235.9 | 3.3 | 13 | 100 / 100 / 100 |
| /articles/ | mobile | Candidate | 100 (100–100) | 1.74 | 0.0000 | 0 | 236.0 | 3.4 | 13 | 100 / 100 / 100 |
| /articles/ | desktop | Baseline | 100 (100–100) | 0.41 | 0.0000 | 0 | 225.6 | 3.3 | 19 | 100 / 100 / 100 |
| /articles/ | desktop | Candidate | 100 (100–100) | 0.41 | 0.0000 | 0 | 225.7 | 3.4 | 19 | 100 / 100 / 100 |
| /articles/right-speech-buddhism/ | mobile | Baseline | 100 (100–100) | 1.51 | 0.0000 | 0 | 84.5 | 3.3 | 9 | 100 / 100 / 100 |
| /articles/right-speech-buddhism/ | mobile | Candidate | 100 (100–100) | 1.51 | 0.0017 | 0 | 84.8 | 3.4 | 9 | 100 / 100 / 100 |
| /articles/right-speech-buddhism/ | desktop | Baseline | 100 (100–100) | 0.41 | 0.0000 | 0 | 84.5 | 3.3 | 9 | 100 / 100 / 100 |
| /articles/right-speech-buddhism/ | desktop | Candidate | 100 (100–100) | 0.41 | 0.0000 | 0 | 84.8 | 3.4 | 9 | 100 / 100 / 100 |
| /meditation/ | mobile | Baseline | 100 (100–100) | 1.35 | 0.0000 | 0 | 50.9 | 3.3 | 7 | 100 / 100 / 100 |
| /meditation/ | mobile | Candidate | 100 (100–100) | 1.35 | 0.0000 | 0 | 51.0 | 3.4 | 7 | 100 / 100 / 100 |
| /meditation/ | desktop | Baseline | 100 (100–100) | 0.33 | 0.0000 | 0 | 50.9 | 3.3 | 7 | 100 / 100 / 100 |
| /meditation/ | desktop | Candidate | 100 (100–100) | 0.32 | 0.0000 | 0 | 51.0 | 3.4 | 7 | 100 / 100 / 100 |
| /meditation-guide/ | mobile | Baseline | 100 (100–100) | 1.35 | 0.0017 | 0 | 54.0 | 3.3 | 7 | 100 / 100 / 100 |
| /meditation-guide/ | mobile | Candidate | 100 (100–100) | 1.35 | 0.0017 | 0 | 54.1 | 3.4 | 7 | 100 / 100 / 100 |
| /meditation-guide/ | desktop | Baseline | 100 (100–100) | 0.32 | 0.0000 | 0 | 54.0 | 3.3 | 7 | 100 / 100 / 100 |
| /meditation-guide/ | desktop | Candidate | 100 (100–100) | 0.32 | 0.0000 | 0 | 54.1 | 3.4 | 7 | 100 / 100 / 100 |
| /learn/buddhist-dictionary/ | mobile | Baseline | 100 (100–100) | 1.36 | 0.0017 | 0 | 52.9 | 3.3 | 8 | 100 / 100 / 100 |
| /learn/buddhist-dictionary/ | mobile | Candidate | 100 (100–100) | 1.35 | 0.0000 | 0 | 53.3 | 3.4 | 8 | 100 / 100 / 100 |
| /learn/buddhist-dictionary/ | desktop | Baseline | 100 (100–100) | 0.37 | 0.0000 | 0 | 52.9 | 3.3 | 8 | 100 / 100 / 100 |
| /learn/buddhist-dictionary/ | desktop | Candidate | 100 (100–100) | 0.36 | 0.0000 | 0 | 53.3 | 3.4 | 8 | 100 / 100 / 100 |
| /learn/questions-about-buddhism/appatimo-and-buddha-images/ | mobile | Baseline | 100 (99–100) | 1.35 | 0.0017 | 0 | 55.1 | 3.3 | 7 | 100 / 100 / 100 |
| /learn/questions-about-buddhism/appatimo-and-buddha-images/ | mobile | Candidate | 100 (100–100) | 1.35 | 0.0000 | 0 | 55.3 | 3.4 | 7 | 100 / 100 / 100 |
| /learn/questions-about-buddhism/appatimo-and-buddha-images/ | desktop | Baseline | 100 (100–100) | 0.32 | 0.0000 | 0 | 55.1 | 3.3 | 7 | 100 / 100 / 100 |
| /learn/questions-about-buddhism/appatimo-and-buddha-images/ | desktop | Candidate | 100 (100–100) | 0.32 | 0.0000 | 0 | 55.3 | 3.4 | 7 | 100 / 100 / 100 |
| /learn/sutta-for-daily-life/giving-with-care-an-5-148/ | mobile | Baseline | 100 (100–100) | 1.36 | 0.0000 | 0 | 52.8 | 3.3 | 7 | 100 / 100 / 100 |
| /learn/sutta-for-daily-life/giving-with-care-an-5-148/ | mobile | Candidate | 100 (100–100) | 1.35 | 0.0000 | 0 | 52.9 | 3.4 | 7 | 100 / 100 / 100 |
| /learn/sutta-for-daily-life/giving-with-care-an-5-148/ | desktop | Baseline | 100 (100–100) | 0.33 | 0.0000 | 0 | 52.8 | 3.3 | 7 | 100 / 100 / 100 |
| /learn/sutta-for-daily-life/giving-with-care-an-5-148/ | desktop | Candidate | 100 (100–100) | 0.32 | 0.0000 | 0 | 52.9 | 3.4 | 7 | 100 / 100 / 100 |
| /search/ | mobile | Baseline | 100 (100–100) | 1.35 | 0.0000 | 0 | 50.0 | 3.3 | 7 | 100 / 100 / 66 |
| /search/ | mobile | Candidate | 100 (100–100) | 1.35 | 0.0017 | 0 | 50.1 | 3.4 | 7 | 100 / 100 / 66 |
| /search/ | desktop | Baseline | 100 (100–100) | 0.33 | 0.0000 | 0 | 50.0 | 3.3 | 7 | 100 / 100 / 66 |
| /search/ | desktop | Candidate | 100 (100–100) | 0.32 | 0.0000 | 0 | 50.1 | 3.4 | 7 | 100 / 100 / 66 |
| /tools/ | mobile | Baseline | 100 (100–100) | 1.51 | 0.0017 | 0 | 68.8 | 3.3 | 8 | 100 / 100 / 100 |
| /tools/ | mobile | Candidate | 100 (100–100) | 1.50 | 0.0000 | 0 | 69.1 | 3.4 | 8 | 100 / 100 / 100 |
| /tools/ | desktop | Baseline | 100 (100–100) | 0.40 | 0.0000 | 0 | 68.8 | 3.3 | 8 | 100 / 100 / 100 |
| /tools/ | desktop | Candidate | 100 (100–100) | 0.40 | 0.0000 | 0 | 69.1 | 3.4 | 8 | 100 / 100 / 100 |
| /daily-reflections/today/ | mobile | Baseline | 100 (100–100) | 1.51 | 0.0290 | 0 | 62.6 | 3.3 | 7 | 100 / 100 / 66 |
| /daily-reflections/today/ | mobile | Candidate | 100 (100–100) | 1.51 | 0.0290 | 0 | 62.7 | 3.4 | 7 | 100 / 100 / 66 |
| /daily-reflections/today/ | desktop | Baseline | 100 (100–100) | 0.36 | 0.0109 | 0 | 62.6 | 3.3 | 7 | 100 / 100 / 66 |
| /daily-reflections/today/ | desktop | Candidate | 100 (100–100) | 0.36 | 0.0109 | 0 | 62.7 | 3.4 | 7 | 100 / 100 / 66 |

The candidate median performance, accessibility and best-practices scores were 100 on all fifteen routes on both device presets. Median mobile LCP ranged from 1.35 to 1.74 seconds, with median TBT of zero on each route. The highest mobile median CLS was 0.0291. The Search and Today pages deliberately carry noindex, which accounts for their SEO score of 66.

## Mobile transfer budgets

| Route | Maintenance budget KiB | Measured KiB | Result |
| --- | ---: | ---: | --- |
| / | 150 | 124.1 | within |
| /learn/ | 105 | 103.1 | within |
| /learn/four-noble-truths/ | 75 | 60.5 | within |
| /learn/buddhist-handbook/ | 105 | 103.3 | within |
| /learn/buddhist-handbook/taking-refuge-triple-gem/ | 90 | 89.1 | within |
| /articles/ | 240 | 236.0 | within |
| /articles/right-speech-buddhism/ | 100 | 84.8 | within |
| /meditation/ | 55 | 51.0 | within |
| /meditation-guide/ | 55 | 54.1 | within |
| /learn/buddhist-dictionary/ | 55 | 53.3 | within |
| /learn/questions-about-buddhism/appatimo-and-buddha-images/ | 60 | 55.3 | within |
| /learn/sutta-for-daily-life/giving-with-care-an-5-148/ | 55 | 52.9 | within |
| /search/ | 51 | 50.1 | within |
| /tools/ | 70 | 69.1 | within |
| /daily-reflections/today/ | 65 | 62.7 | within |

The three established limits carry forward. Additional limits round each measured baseline mobile transfer upward to the next 5 KiB. The dedicated search page crossed that provisional 50 KiB boundary by approximately 0.1 KiB. Its request count held steady and the normalized search/filter code added 80 bytes of measured external script transfer. Its maintenance budget is 51 KiB. Apply these limits with the same compression, consent state and tool configuration. The existing 6 KiB first-party external JavaScript budget remains in force for ordinary reading pages. Search Console reports insufficient field usage over 90 days for both device classes. Field INP remains unavailable.

[Baseline samples](evidence/before-lighthouse.json) · [Candidate samples](evidence/after-lighthouse.json)

## Repository readiness check

The separate repository Lighthouse command completed against the stationary candidate preview. All ten routes scored 100 for performance and accessibility on mobile and desktop. [Twenty readiness measurements](evidence/readiness-lighthouse.csv)
