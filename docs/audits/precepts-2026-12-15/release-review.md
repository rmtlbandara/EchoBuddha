# Second and Third Precepts • release review

**Local candidate verified, 15 December 2026.** The candidate adds Part III chapters 3 and 4, bringing the handbook to 17 chapters (8 + 4 + 5). Production at baseline serves 15. Chapter 5 of Part III is the existing Kamma chapter at its original URL. Its publication date and source notes are preserved. The branch is `codex/handbook-second-third-precepts`. [Baseline and release identity](baseline.json) · [Test evidence](validation.json)

| Chapter and canonical path | What the reader can do |
| --- | --- |
| The Second Precept: Taking Only What Is Given · `/learn/buddhist-handbook/second-precept-not-stealing/` | Distinguish a mistake from a deliberate taking, recognise responsibility for entrusted resources, understand the traditional five groups and decide how to repair a concrete loss. |
| The Third Precept: Sexual Responsibility and Respect · `/learn/buddhist-handbook/third-precept-sexual-misconduct/` | Read the early household formulation alongside later analysis, distinguish lay training from celibacy, and recognise coercion, broken commitments and misuse of authority. |

## Editorial assessment

The twelve-photo matrix reconciles all five groups and the transition between precepts. Direct comparison with the Pāli commentary corrected spellings and established the monastic context. Separate passages support the five factors of taking, the four factors of misconduct and Bodhi’s explanation of willing acceptance. The chapter examples were written independently. No scanned pages, copied hunter story, operational theft instructions, or deterministic claims about bodily characteristics were published in the candidate. A modern example about the freedom to refuse illustrates dependence on a teacher. The NHS source concerns consent and services in its own jurisdiction. The editorial review was conducted by the implementation agent. There was no independent human or monastic sign-off. [Photo matrix](../../handbook/HANDBOOK_SOURCE_CONTENT_AUDIT.md) · [Citation ledger](../../handbook/HANDBOOK_SOURCE_LEDGER.md) · [Image rights](../../handbook/HANDBOOK_IMAGE_MANIFEST.md)

| Editorial judgment | Second | Third | Evidence and limitation |
| --- | ---: | ---: | --- |
| Doctrinal accuracy /20 | 19 | 19 | Distinct monastic, lay and modern accounts checked against named passages. English presentation of the technical factors is interpretive. |
| Sources /15 | 14 | 14 | Direct Pāli and secondary exposition agree on the relevant structures. The supplied edition has no title page. |
| Originality /15 | 15 | 15 | Umbrella and community fund, retreat teacher and continued access. Independent introductions and chapter sequences. |
| Practical depth /15 | 15 | 14 | Repair and fair measure are worked through; support guidance stays general across jurisdictions. |
| Natural writing /10 | 9 | 9 | Concrete decisions carry the argument. The unavoidable technical terms take concentration. |
| Dignity and safeguarding /10 | 10 | 10 | Poverty, bodily responses, gender and pregnancy loss are excluded as grounds for blame. Coercion and complicity receive distinct treatment. |
| Architecture /5 | 5 | 5 | Existing overview, series sequence, readable anchors and search results checked. |
| Search presentation /5 | 5 | 5 | Static HTML, unique H1, canonicals, structured data, licensed share images and sitemap verified locally. |
| Performance and accessibility /5 | 4 | 4 | Local Chrome, responsive reflow, axe and Lighthouse evidence. Field data and native screen-reader testing remain unavailable. |
| Total /100 | 96 | 95 | Editorial self-assessment for this candidate. |

## Release evidence and limits

The deterministic release gate passed under pinned Node 22.23.4 and npm 10.9.9. The built inventory has 382 HTML pages, 184 sitemap URLs and 361 internal search entries. Privacy and ad policy are enforced by the existing runtime. The new pages are on manual monetisation hold and the hub is excluded. Each new page is an Article with BreadcrumbList and a self-canonical. The hub lists 17 articles and remains a CollectionPage. The publisher policies and restrictions were examined for the non-graphic educational treatment. No advertising approval follows from that review.

Installed Chrome checked the landing page, chapter counts, adjacent links, all five Part III chapters, fonts and images, 320–1440 px layouts, 200% text, keyboard navigation, ten requested search concepts and JS-disabled reading. The site-wide browser suite exercised nine consent scenarios and 18 accessibility routes. The separate tools suite passed in Playwright Chromium, Firefox and WebKit. Initial concurrent browser runs timed out; independent reruns passed. The four chapter Lighthouse samples in the evidence are local lab measurements. Actual production or Chrome UX Report measurements require publication and enough traffic. [Compact evidence](validation.json)

The original checkout contains unrelated work. This candidate started from the remote default branch in a separate worktree. Six dependency PRs were left alone. The site uses a manual exact-main deployment workflow with an explicit reviewed IndexNow URL list. The previous verified production artifact and rollback version are documented in the [December 11 receipt](../../deployments/receipts/2026-12-11-archive-cards-footer.json). Before any rollback, confirm that version is still available. [Rollback procedure](../../deployments/ROLLBACK_RUNBOOK.md)

At pre-release inspection both new URLs returned HTTP 404 and were absent from the production sitemap. Google inspection, Google requests, Bing submission and IndexNow have no release receipt. Leave the search services untouched until production verification. The owner’s local Chrome session verified the Echo Buddha accounts on December 15. Google reported 182 discovered URLs in the successful canonical sitemap and 134 indexed pages across the domain. Bing last crawled the successful 182-URL canonical sitemap on December 13. GA4 reported activity for the established site. AdSense Sites showed “Getting ready” and authorised ads.txt. Policy Center showed “No current issues.” The Cloudflare dashboard displayed a sign-in screen. The local consent checks and pre-release account observations cover different evidence. The full baseline is kept in the private project handover.

The standard Lighthouse readiness suite also completed. The first hosted release job passed. Its browser job identified an obsolete November revision date in the Five Precepts overview assertion. The corrected assertion requires the December 15 revision to be visible and retains the separate October reference-table date check.

Existing GitHub schedules include Production Smoke on Wednesdays at 04:31 UTC and Search Measurement on Thursdays at 05:23 UTC. The latest successful measurement run inspected was December 10 (48646622981). Scheduled jobs require functioning GitHub Actions runners. No additional scheduled task was created. Following a verified release, use the existing measurement collector and the 7-, 14-, 30-, 60- and 90-day review horizons from the actual release date.

**Next release action.** Pass the two hosted Validate checks before merging. Confirm the exact-main CI and dispatch Deploy Production with the merged SHA and reviewed URLs. Verify the serving commit, Cloudflare allocation, smoke checks, both live articles, hub and IndexNow response. Only then inspect priority URLs in Search Console. If the release date moves, correct the two candidate publication dates and affected modification dates before release. [Workflow](../../../.github/workflows/deploy-production.yml)

Platform references examined include [people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), [recrawl guidance](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl), [structured data](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data), [publisher restrictions](https://support.google.com/publisherpolicies/answer/10437795), [Bing URL submission](https://www.bing.com/webmasters/help/URL-Submission-62f2860b), [IndexNow](https://www.indexnow.org/documentation), [Web Vitals](https://web.dev/articles/vitals), [GitHub Actions](https://docs.github.com/en/actions) and [Cloudflare versions and deployments](https://developers.cloudflare.com/workers/configuration/versions-and-deployments/).
