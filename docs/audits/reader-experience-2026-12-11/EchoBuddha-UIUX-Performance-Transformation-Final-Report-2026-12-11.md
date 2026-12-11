# Echo Buddha reader experience release · December 11, 2026

## Release decision

**PASS_PRODUCTION_DEPLOYED_AND_VERIFIED.** Cloudflare assigned 100% of traffic to version `5ee48ad8-817a-461d-8eeb-f0cb56ac8c18` at 11:15:08 UTC on December 11. Both GitHub checks passed on the reviewed head and on merged main. The production SHA is `2380bff54a2d6164d5f12827f5f77d07b1e5e376`. The public site returned the expected SHA and all 380 HTML bodies matched the approved artifact. [PR #131](https://github.com/rmtlbandara/EchoBuddha/pull/131) · [Deployment](https://github.com/rmtlbandara/EchoBuddha/actions/runs/48771037005) · [Release receipt](../../deployments/receipts/2026-12-11-reader-experience.json)

The reader can begin a first lesson, try beginner meditation, or enter the six-lesson Four Noble Truths guide from the opening screen. The archive and homepage draw from the same dated collection, including published sutta studies. Search handles an unavailable index and a new query during loading. The meditation timer measures elapsed time across delayed callbacks. Shared reading and navigation changes apply to the full publication.

## Project and release baseline

The baseline is the private EchoBuddha repository, Astro static build, Node 22.23.4, npm 10.9.9 and manual Cloudflare Workers deployment. The live release endpoint identified the exact SHA above. The previous deployment receipt records version `56142299-91f4-4d1a-87bc-4b90fabb8582` serving 100% at 10:23:14 UTC on December 11. This is the rollback target. Verify the live version and use the repository rollback workflow if a production defect requires it. [Rollback runbook](../../deployments/ROLLBACK_RUNBOOK.md)

The original checkout was on an older logo receipt branch with untracked owner files. Implementation used a separate worktree based on verified remote main. GitHub listed six Dependabot PRs and zero open issues. The main branch API reported protection disabled. The production environment listed a branch policy. The manual workflow requires its submitted SHA to match current main, performs validation and builds the deployable artifact.

The local project intelligence collection includes the phase 9–16 review, editorial playbook, brand standards, competitor research, measurement history, and December 11 deployment and publication receipts. The latest handover supersedes the former December 12 publication plan. PR #129 published the giving study and PR #130 aligned its archive card. The earlier handover records the cancelled one-time launch and two later unpublished drafts. This change edits presentation, navigation and interaction. The original Dhamma material, publication records and automation configuration stay in their governed sources. No matching project surfaced in the ChatGPT project browser during this review. The local handover supplied the recovered history.

## Research and design choices

| Evidence | Application |
| --- | --- |
| Access to Insight separates beginnings from textual study. Dhammatalks names the tradition and translator. SuttaCentral identifies the individual discourse and translator. | Keep the beginner orientation, the six lessons, and their authoritative reading destinations individually addressable. Link forward from a lesson using the next lesson’s real heading. |
| Tricycle gives beginners a distinct entrance. Lion’s Roar labels meditation, mindful living and teachings. Plum Village identifies its tradition. BPS presents substantial books as independent resources. | Group routes by reader intent, preserve editorial attribution, and give the Handbook its own study section with its data-derived chapter count. |
| GOV.UK’s directory uses ordinary links with specific destinations. Nielsen Norman Group explains how readers judge where a link leads. Google Search Central recommends crawlable, descriptive anchors. | Give the most-used journeys descriptive actions and preserve independent links when scripting is disabled. |
| WAI’s disclosure navigation example and WCAG reflow guidance cover ordinary navigation, keyboard focus and readable narrow layouts. | Keep navigation a list of links, restore focus on Escape, provide a no-script search destination and test doubled root text size. |
| Astro’s islands guidance, Chrome Lighthouse guidance, web.dev Web Vitals and MDN’s Page Visibility API documentation distinguish static content, lab measurements and background scheduling. | Render home and archive lists at build time, normalize the index only when searching, and calculate timer time from a deadline. |
| Google AdSense site readiness prioritizes original content and usability. Cloudflare records versions separately from traffic assignments. | Preserve the ad and consent boundaries. Treat the deployed version, assigned traffic and independent site verification as separate evidence. |

[Access to Insight](https://www.accesstoinsight.org/) · [Dhammatalks](https://www.dhammatalks.org/) · [SuttaCentral](https://suttacentral.net/sn56.11/en/sujato) · [BPS](https://www.bps.lk/) · [Tricycle](https://tricycle.org/) · [Lion’s Roar](https://www.lionsroar.com/) · [Plum Village](https://plumvillage.org/) · [GOV.UK](https://www.gov.uk/browse) · [Information scent](https://www.nngroup.com/articles/information-scent/) · [Google Search Central](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) · [WAI navigation](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/) · [Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) · [Astro](https://docs.astro.build/en/concepts/islands/) · [Web Vitals](https://web.dev/articles/vitals) · [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview) · [Page visibility](https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API) · [AdSense](https://support.google.com/adsense/answer/7299563) · [Cloudflare](https://developers.cloudflare.com/workers/configuration/versions-and-deployments/)

## Homepage and design system

The local directory prototype placed three route descriptions beside the lead. At mobile width those repeated the three choices beneath the hero and extended the opening sequence. The selected layout gives the primary beginner action the first focusable position within the hero, a second action for meditation, and a single illustrated study destination. On small screens the linked study title replaces the illustration. Comparing the actual desktop renderings shows the selected layout fits the three main pathways below the hero in the first viewport. [Directory prototype](evidence/directory-desktop.jpg) · [Mobile prototype](evidence/directory-mobile.jpg)

| View | Previous release | Candidate |
| --- | --- | --- |
| Desktop | [Homepage](evidence/before-desktop.jpg) | [Homepage](evidence/after-desktop.jpg) |
| Mobile | [Homepage](evidence/before-mobile.jpg) | [Homepage](evidence/after-mobile.jpg) |

The page proceeds from the hero to reader pathways, foundational reading sequence, latest reading, curated guides, Handbook, daily practice, source-aware questions and editorial policies. The archive jump links take readers directly to search and the chronological collection. The daily gateway identifies original reflections and leads to the existing UTC selection and full permalink. Previously its permanent first excerpt could imply a different daily selection.

Use forest `#243e37` for the dark lead panel, paper `#fffdf8` for its primary action, ink `#26231f` for headings and green `#4f6f52` for secondary emphasis on paper. Gold remains an accent and focus indicator. Keep the current Georgia and system sans-serif stacks. Shared prose uses a 70ch maximum and 1.0625rem paragraph/list type. Headings scale down on smaller screens. Components wrap intrinsic text and allow controls to shrink within their grid cells. Preserve native semantics for lists, dates and links. Cards for recent stories and editorial selections must continue to draw on canonical content data.

## Issue resolution

| ID and priority | Previous behavior and impact | Implementation and acceptance evidence |
| --- | --- | --- |
| H1 · High | The opening image occupied prominent space without providing a route into the newest foundational guide. | The homepage links the study title and illustration to the established guide, and keeps a text link on mobile. Verified by keyboard from the homepage. |
| H2 · High | No homepage entry for the latest published sutta study. The archive’s sort depended on collection order for same-day ties. | Shared build-time collection filters future-dated entries, orders by date then path, and feeds the archive and three-item list. Built-output test compares the homepage with archive schema. The December 11 study opens at its existing URL. |
| H3 · Medium | Hero actions, an introductory link row, and consecutive cards repeated similar destinations. | Short intent descriptions, one route per pathway and an ordered first-reading sequence. See homepage screenshots. |
| H4 · Medium | The static reflection sample and current UTC selection could differ. | The homepage explains the selection and links to it. The daily page and its fallback retain their scheduling rules. Confirmed by opening the selected permalink. |
| N1 · Medium | The mobile menu focused the first matching link in document order even from another active section. A short landscape viewport could clip later links. | Header focuses the current link first, scrolls the open list and restores the trigger on Escape. Tools joins primary navigation. Quotes remain in the footer and search. |
| S1 · High | Search treated a failed index request as zero matches and cached the failure through the page session. Delayed results could overwrite a later query. | Retryable error state, latest-query guard and working search link before enhancement. Simulated a 503, retried on the same page, opened a result, and tested recovery from a genuine zero-result query. |
| S2 · Medium | Full-text normalization ran for every query and common spelling variants could rank differently. | Normalize indexed fields on demand once per page and match Dhamma/Dharma and kamma/karma consistently. Verified accented dictionary searches. |
| L1 · Medium | A reader finishing a lesson had to find the guide contents again to move by heading. | Five descriptive forward links connect the six existing anchored lessons. Browser test follows contents to lesson one to lesson two. |
| T1 · High | Meditation timer subtracted one second per callback. A throttled browser could extend a session. | Compute remaining milliseconds from the deadline, resynchronize on visibility change, preserve time on pause and announce completion. Browser tests advance a clock across a delayed callback and exercise resume and reset. |
| R1 · High | Enlarging text exposed min-content width and long-label overflow across multiple templates, including archive cards, tools and search. | Shared wrapping, shrinkable controls and shrinkable grid children. Re-tested 21 representative routes at 200% root type size at three widths. |
| R2 · Medium | A 5.6rem desktop heading could consume most of the first viewport on an older long-form article. | Bound shared headline size and balance wrapping. Separate the headline measure from body reading width. Inspect the desktop comparison sheets. |
| A1 · Medium | The archive placed editorial explanation ahead of search and browsing. | Move the original explanation after the listing and add native jump links to search and articles. Link/fragment inventory covers both targets. |
| E1 · External | Instagram returned “Profile isn't available” for the owner's recorded URL. Medium displayed the Echo Buddha publication. | Retain the approved profile URL and ordering. Account ownership or a replacement URL cannot be inferred from the public response. |

## Validation and maintenance

The production crawl used the public sitemap and internal HTML links. All 379 reachable pages returned success, with no observed sitemap canonical or robots failure. The local before/after inventory compares routes, H1 counts, canonical tags, robots directives, linked files and fragment targets. See [inventory](evidence/inventory.json), [journeys](evidence/journeys.json), [accessibility](evidence/accessibility.json), [consent](evidence/consent.json), [viewport checks](evidence/geometry.json), [enlarged text](evidence/resize.json) and [performance](performance.md).

Test coverage includes installed Chrome, automated Chromium, Firefox and WebKit, keyboard actions, no-JavaScript navigation, reduced-motion contexts and axe. Automated and keyboard coverage is bounded by the tested routes and states. Physical-device testing, a manual screen-reader pass and a complete WCAG certification are outside the observed evidence.

On December 11 Search Console listed the apex sitemap as successful with 181 discovered pages. The live sitemap contained 182. Search Console reported insufficient usage data for both device types over the last 90 days. Page indexing listed discovered and crawled exclusions. Bing listed both apex and historical www sitemap entries. The authenticated GA4 property displayed the homepage, Handbook and daily prompt in its report. AdSense showed **Getting ready**. The prior dated owner receipt records one review request. Approval, further crawling and finalized post-release analytics depend on external services. Exclude audit traffic and restart the stable comparison window after deployment. [Baseline](PRE_RELEASE_BASELINE.json)

For future releases, run the exact Node/npm lockfile build, deterministic release gate, consent/accessibility gate, tools and guide browser suites, and repeated comparable Lighthouse runs. Preserve the December 11 publication and the disabled December 12 publication task. Apply the per-file intervention ledger to future approved source changes. Use the PR and exact-main deployment workflow, compare the deployed tree with the candidate, and append live SHA, version, traffic, smoke and external verification to the handover.

## Release evidence and status

Application commit `c8731b1d50513fe0b7601239859fe429cb39aa16` contains the reviewed implementation and two regression checks. The release gate ran 147 tests, with zero failures. The dependency gate found zero high or critical vulnerabilities. The lockfile install reported four moderate findings. CSS, the header and shared search change the rendered bytes across pages, so IndexNow page digests change. Sitemap, search index, robots, ads.txt, redirects and headers matched byte for byte. [Delivery hashes](evidence/delivery.json)

The candidate had 25,340 valid internal references, including 831 fragments, and zero horizontal overflow across 632 ordinary-size route/viewport checks. All 63 enlarged-text checks passed. Chrome’s 18-template accessibility suite found zero violations. The Handbook suite passed 40 checks, the editorial suite passed 98 route/viewport checks, and the questions suite passed 52 combinations. Tools passed in Chromium, Firefox and WebKit. [Handbook](evidence/handbook.json) · [Editorial](evidence/editorial.json) · [Questions](evidence/questions.json) · [Tools](evidence/tools.json) · [Topic guides](evidence/guides.json)

Earlier tests run while the preview directory was rebuilding saw an image decode failure and missing routes. The full browser suite passed against the stationary candidate build. An early no-script journey selected a hidden error-state link. The corrected journey follows the visible directory entry to the dictionary and passed. Full template contact sheets and homepage captures are in the evidence directory. Mobile screenshots use browser viewports. [Desktop templates before](evidence/before-templates-desktop.jpg) · [After](evidence/after-templates-desktop.jpg) · [Mobile templates before](evidence/before-templates-mobile.jpg) · [After](evidence/after-templates-mobile.jpg) · [Full desktop homepage](evidence/after-full-desktop.jpg) · [Full mobile homepage](evidence/after-full-mobile.jpg) · [Open mobile navigation](evidence/after-menu.jpg)

## Independent production verification

The deployment smoke gate passed 15 checks. A separate production-monitor workflow resolved the new deployment and also passed all 15 checks. The browser checked 387 public responses and observed the expected status on every one. All 380 HTML bodies matched the immutable artifact, including the 404 response. Of the seven additional resources, six had identical bytes. Cloudflare prepended its documented managed crawler policy to robots.txt. The response retained the complete repository policy, crawler permissions and sitemap declaration. [Main CI](https://github.com/rmtlbandara/EchoBuddha/actions/runs/48770984127) · [Independent smoke](https://github.com/rmtlbandara/EchoBuddha/actions/runs/48771414513)

At a 390 CSS-pixel viewport, the live menu opened, Escape closed it and focus returned to its trigger. Four spelling checks returned the intended dictionary entries. An empty search recovered. The timer paused, held the reading, resumed and reset to five minutes. The archive and homepage agreed on the latest study. The daily selection linked to its matching permalink. Eight rendered routes had no horizontal overflow or broken eager images. Their recorded paint samples describe this browser session. [Browser evidence](evidence/production-browser.json) · [Live desktop](evidence/live-desktop.jpg) · [Live mobile](evidence/live-mobile.jpg)

A first diagnostic load in the browser profile made Analytics requests before the test established the stored preference. A repeat visit with the site-specific preference cleared showed the consent prompt and zero Google requests. Reloading after rejection also made zero Google requests. After explicit acceptance, one diagnostic page view reached the configured GA4 collection endpoint for the homepage. The test ended with rejection restored. Exclude this visit from organic measurement.

IndexNow accepted the two reviewed URLs, the homepage and article archive, with HTTP 200. Google Search Console showed the homepage as indexed and accepted one homepage recrawl request. It added the URL to its priority queue. Search-engine processing, the AdSense review and comparable field metrics remain external. Exclude December 11 from the new measurement window. The next 28 full Pacific days are December 12 through January 8, with finalized data to be checked from January 11.

| Status field | Verified release status |
| --- | --- |
| PROJECT_CONTEXT_REVIEW_STATUS | Local intelligence and production receipts reviewed. Named hosted ChatGPT project unavailable in the connected project list. |
| HOMEPAGE_TRANSFORMATION_STATUS | Implemented and rendered on mobile, tablet, laptop and desktop. |
| DESIGN_SYSTEM_STATUS | Shared type, reading measure, forest color, responsive wrapping and control sizing verified. |
| SITEWIDE_UIUX_STATUS | Shared interface updated across 380 generated HTML pages. |
| NAVIGATION_STATUS | Mobile disclosure, focus restoration, standard links and no-script access tested. |
| SEARCH_STATUS | Accent and vocabulary variants, empty results and failed-index retry tested. |
| READING_EXPERIENCE_STATUS | Representative long-form, long-title, reference and source-study pages inspected. |
| STRUCTURED_LEARNING_STATUS | Six in-page lessons, companion guide and sequential Handbook navigation verified. |
| MOBILE_RESPONSIVENESS_STATUS | 632 viewport cases and 63 enlarged-text cases passed. |
| ACCESSIBILITY_STATUS | Automated and keyboard gates passed within documented coverage. |
| PERFORMANCE_STATUS | Paired lab results in performance.md. Field data unavailable. |
| SEO_INTEGRITY_STATUS | Sitemap and search-index bytes identical. Canonical, robots and H1 counts preserved. |
| CONTENT_INTEGRITY_STATUS | Full built route set preserved. December 11 study verified first in the generated list. |
| GA4_STATUS | Intended collection endpoint and opt-in page view observed in production. Comparable post-release outcomes are pending. |
| GOOGLE_SEARCH_CONSOLE_STATUS | Sitemap successful. Homepage indexed and recrawl accepted. Insufficient field data. |
| BING_STATUS | Apex property and sitemap observed. IndexNow accepted two URLs. Subsequent indexing remains external. |
| ADSENSE_STATUS | Getting ready. Earlier review request recorded. |
| SECURITY_STATUS | Existing headers preserved. Dependency gate passed. |
| AUTOMATED_TEST_STATUS | Deterministic release and browser gates passed locally, on the reviewed PR and on merged main. |
| CHROME_VERIFICATION_STATUS | Installed Chrome used for rendered, keyboard, accessibility, enlarged-type and timer journeys. |
| GITHUB_CI_STATUS | Both checks passed on the exact PR head and merged main. |
| PRODUCTION_DEPLOYMENT_STATUS | Verified at 100% traffic on the merged release SHA. |
| PRODUCTION_VERIFICATION_STATUS | All 380 HTML bodies matched and both smoke gates passed. |
| DOCUMENTATION_STATUS | Report, regression tests, baseline and dated evidence recorded. |
| OWNER_ACTION_REQUIRED | NONE. |
| OVERALL_VERDICT | PASS_PRODUCTION_DEPLOYED_AND_VERIFIED. |
