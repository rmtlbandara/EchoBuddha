# Echo Buddha Handbook Part III · production verification

**PASS_DEPLOYED_VERIFIED.** The handbook went live on November 27, 2026 at 09:11:18 Asia/Colombo. Cloudflare version `65062396-321a-4b69-a2e7-2348d730e81c` serves 100% of Worker traffic for `echobuddha.com`. [Live Part III](https://echobuddha.com/learn/buddhist-handbook/#part-3) · [Release identity](https://echobuddha.com/release.json) · [Machine-readable receipt](receipts/2026-11-27-buddhist-handbook-part-three.json)

## Published scope

Part III adds [The Ten Unwholesome Actions](https://echobuddha.com/learn/buddhist-handbook/ten-unwholesome-actions/), [Non-Harming and the First Precept](https://echobuddha.com/learn/buddhist-handbook/non-harming-first-precept/), and [Kamma, Responsibility, and Results](https://echobuddha.com/learn/buddhist-handbook/kamma-responsibility-and-results/). The handbook now has 15 chapters in three parts. All ten supplied photographs were accounted for in the coverage matrix. The source ledger records verified early-discourse references, Theravāda commentary, unresolved photo provenance, and the reasons for handling sensitive material at the level of doctrine and care. The optional transcription was unnecessary. All 16 chapter references resolved with HTTP 200. [Implementation report](../handbook/HANDBOOK_PART_THREE_IMPLEMENTATION_REPORT.md) · [Source coverage](../handbook/HANDBOOK_SOURCE_CONTENT_AUDIT.md) · [Source ledger](../handbook/HANDBOOK_SOURCE_LEDGER.md) · [Image manifest](../handbook/HANDBOOK_IMAGE_MANIFEST.md)

Six existing pages have changes to visible main content. The handbook hub presents the new part, Home and Learn show the new chapter count, the final Part II chapter links forward, and Five Precepts and the beginner Karma lesson link to focused reading. Shared handbook CSS improves large-text reflow across the older chapters as well. Existing titles, publication dates, canonicals and indexability were preserved. The three new self-canonical detail routes contribute the only additions to the HTML and sitemap inventory. [Search intent map](../handbook/HANDBOOK_SEARCH_INTENT_MAP.md)

| Inventory | Before | Live |
| --- | ---: | ---: |
| Handbook parts | 2 | 3 |
| Handbook chapters | 12 | 15 |
| HTML routes, including 404 | 376 | 379 |
| Sitemap URLs | 178 | 181 |
| Internal search records | 355 | 358 |
| Noindex HTML routes | 198 | 198 |
| Routes held for manual monetization review | 103 | 106 |

## CI, deployment and live acceptance

- Starting main was `fdc74711bb6051c11efc7b9cc0f8163a57e16c80`. PR #123 used `codex/handbook-part-3-buddhist-ethics` and passed on head `e3507be84057130e5f2aa08b0f1dde02aa3117ef`. Both hosted jobs independently passed on merged main `a13897176ae24fe0b3a704ffe4939dea732a9230`. The local deterministic gate passed 142 tests and found zero high or critical dependency findings. [PR](https://github.com/rmtlbandara/EchoBuddha/pull/123) · [PR validation](https://github.com/rmtlbandara/EchoBuddha/actions/runs/45934621801) · [Exact-main validation](https://github.com/rmtlbandara/EchoBuddha/actions/runs/45935078797)
- The production workflow built and verified 880 files in the immutable manifest. Cloudflare deployment ID is `a02cbb39-5b2e-4664-ad79-bc6d3cb878f6`. Both the deployment and independent production smoke scored 15/15. [Production workflow](https://github.com/rmtlbandara/EchoBuddha/actions/runs/45935482146) · [Independent smoke](https://github.com/rmtlbandara/EchoBuddha/actions/runs/45935647514)
- Live parity checked Home, Learn, the handbook hub, all 15 chapters, both related lessons, all 12 new image renditions, and five technical files. Thirty-six responses matched exact artifact digests. Cloudflare prepends managed rules to robots.txt. The source-controlled suffix matched the artifact and public search crawling remains allowed. Live canonicals, structured data, security headers, ads.txt and sitemap counts passed. [Machine-readable receipt](receipts/2026-11-27-buddhist-handbook-part-three.json)
- Chrome passed 40 live checks at 320, 390, 768, 1280 and 1440 px. These include 12 enlarged-text checks, five actual search queries and three no-JavaScript reading checks. Axe reported zero violations in the tested pages and widths. The first live run exposed timing variability in the font-size simulation. The passing probe suppressed that transition inside the test only and preserved actual full-size text and no-overflow assertions. Screen-reader navigation was inspected through semantic landmarks and the browser accessibility tree. Dedicated screen-reader speech testing was outside the verified results.

## Performance

Lighthouse compared the prior released source and final candidate in the same local preview configuration. Each cell is a single lab observation. Lighthouse accessibility scored 100 on all profiles. The final hub HTML and bundled CSS change added about 433 bytes to Lighthouse's hub transfer estimate. Part III mobile images use 23,999–49,910 byte AVIFs on narrow screens. Both Search Console field reports showed insufficient usage data for the last 90 days, so there is no field LCP, CLS or INP result. TBT is a lab diagnostic.

| Page | Mobile performance | Mobile LCP | Mobile CLS | Mobile TBT | Desktop LCP |
| --- | ---: | ---: | ---: | ---: | ---: |
| Hub before | 88 | 1.739 s | 0.0017 | 442 ms | 0.378 s |
| Hub after | 100 | 1.660 s | 0 | 0 ms | 0.364 s |
| Chapter 12 before | 100 | 1.665 s | 0.0017 | 0 ms | 0.366 s |
| Chapter 12 after | 100 | 1.660 s | 0 | 0 ms | 0.372 s |
| Chapter 13 | 100 | 1.507 s | 0.0017 | 30 ms | 0.364 s |
| Chapter 14 | 100 | 1.356 s | 0 | 0 ms | 0.373 s |
| Chapter 15 | 100 | 1.356 s | 0 | 9 ms | 0.364 s |

## Search and account observations

| Area | Verified outcome |
| --- | --- |
| Google Search Console | The three new URLs were unknown to Google at inspection. Chapter 13's live test confirmed the page can be indexed and detected one valid breadcrumb. All three chapters and the expanded hub each received one “Indexing requested” confirmation. The hub was already indexed. The live sitemap has 181 entries. The dashboard still shows 178 for its successful Nov 23 read. |
| Bing Webmaster Tools | All three live inspections said “URL can be indexed by Bing.” The cached Bing Index view showed chapter 14 discovered but not crawled. Chapters 13 and 15 showed a successful fetch and “Indexing allowed? No” for that inspection snapshot. Bing flagged two empty alt attributes, which are the two decorative, aria-hidden site logos. Each chapter illustration has its own meaningful alt text. The successful Bing sitemap read remains at 178 URLs, last crawled Nov 24. |
| IndexNow | The deployment submitted 20 URLs at 09:11:24 Asia/Colombo and received HTTP 200. The plan lists three additions and 17 updates, including the older handbook chapters that received the shared CSS changes. There were zero removals. The existing canonical sitemap submissions were retained and no manual Bing submission duplicated the accepted IndexNow request. |
| AdSense | The post-release site row still shows “Needs attention,” “Low value content,” and authorized ads.txt. The decision row is dated November 21 at 05:14 Asia/Colombo. Policy Center shows “No current issues.” The site review remains outstanding. The release carries no ad scripts or manual slots. No review was requested. |

The indexing requests and live eligibility checks establish submission and crawl access. Indexing of the three new chapters had not been confirmed at handoff. No release, account or deployment action remains blocked.

## Pre-release search and analytics baseline

The 28-day Google Web report for Oct 28–Nov 24 showed 121 clicks, 4,980 impressions, 2.4% CTR and average position 10.9. The prior 28-day comparison showed 64 clicks, 4,102 impressions, 1.6% CTR and position 7.8. The current period showed 69 mobile, 45 desktop and 7 tablet clicks, and 76 United States, 11 United Kingdom, 4 Sri Lanka and 3 India clicks among the visible country rows. The hub, Five Precepts lesson and Karma lesson had zero clicks and respectively one, two and zero impressions in the current period. Handbook detail pages appeared separately. The hub was indexed with a matching selected canonical. Five Precepts and Karma showed “Crawled - currently not indexed” despite successful fetches and allowed indexing. The property-wide reports showed 123 indexed and 256 non-indexed URLs, 31 valid breadcrumb results, zero invalid breadcrumb results, and clear Manual Actions and Security Issues reports.

Bing Search Performance showed 128 clicks, 10.8K impressions and 1.18% CTR for Aug 27–Nov 26. The relevant “5 precepts” row showed 33 impressions and zero clicks. Site Explorer showed 170 indexed, zero errors, 97 warnings and two excluded. The separate AI Performance dashboard displayed 7.9K citations across 19 cited pages.

GA4 reported 105 Google organic sessions, 28 Bing organic sessions and 20 Ecosia organic sessions for Oct 30–Nov 26, with 213 engaged sessions and a 52.21% property-level engagement rate. The existing handbook path recorded 40 views and six active users, with 1m 40s of average engagement per active user. The handbook hub accounted for 13 views and five active users. The property device report showed 40 mobile, 33 desktop and one tablet active user. Visible country rows included 38 United States, 11 United Kingdom and 10 Sri Lanka active users. The chapter-level data describes page views and engagement, with organic session acquisition taken from the separate site-wide report.

## Recovery and measurement

The verified rollback target is Cloudflare version `551184b8-3d03-4f8f-ba99-18a48aa5f840`, from Git SHA `59766461e71a1c3a59917c95194efb40aad50be5`. The existing Rollback Production workflow can restore that exact version if a severe defect requires it. [Rollback runbook](ROLLBACK_RUNBOOK.md)

Exclude the Pacific deployment day, November 26. The first full descriptive window is November 27–December 24, with the existing finalization buffer making December 27 the earliest review date. The implementation report records checkpoints and separate future editorial opportunities. The release establishes a baseline for visits, crawler processing and policy status. It supports no causal inference about rankings, engagement or AdSense approval. [Implementation and follow-up](../handbook/HANDBOOK_PART_THREE_IMPLEMENTATION_REPORT.md)
