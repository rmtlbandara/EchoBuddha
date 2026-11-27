# Handbook Part III · implementation and release scope

Prepared 2026-11-27 in Asia/Colombo for [Echo Buddha](https://echobuddha.com/learn/buddhist-handbook/). The release starts from GitHub main `fdc74711bb6051c11efc7b9cc0f8163a57e16c80` and the independently observed production release `59766461e71a1c3a59917c95194efb40aad50be5`. The source evidence, original art and route approvals are recorded alongside this report. [Production verification and receipt](../deployments/2026-11-27-buddhist-handbook-part-three.md)

## Reader experience

Part III, Buddhist Ethics & Wholesome Living, adds three chapters to the existing Handbook collection of eight Part I and four Part II chapters.

| Chapter | Use |
| --- | --- |
| 13 · The Ten Unwholesome Actions | Learn the complete early Buddhist list and its wholesome counterparts, with a comparison to the precepts and Eightfold Path. |
| 14 · Non-Harming and the First Precept | Read the Pāli undertaking and the later five-factor analysis. Apply the distinction between intention, injury, foreseeable risk and care. |
| 15 · Kamma, Responsibility, and Results | Study participation at a distance, exceptional gravity within Buddhist doctrine, ripening, and the limits of attributing suffering to past conduct. |

The hub shows all three parts and 15 chapters, with a shortcut to Part III. Existing chapter URLs, publication dates and source sections are preserved. Chapter 12 leads into chapter 13. The Home and Learn cards report the actual count, and the Five Precepts and beginner Karma lessons provide relevant links to the in-depth chapters. The existing static Astro templates generate the HTML, Article/BreadcrumbList and CollectionPage/ItemList metadata, share images, canonicals, search and sitemap.

## Source, editorial and rights review

[Photo coverage](HANDBOOK_SOURCE_CONTENT_AUDIT.md), [verified references](HANDBOOK_SOURCE_LEDGER.md), [image provenance](HANDBOOK_IMAGE_MANIFEST.md) and [query ownership](HANDBOOK_SEARCH_INTENT_MAP.md) document the release.

The three openings use a list, an ordinary accident and a shared decision respectively. Subheadings follow a reader's questions and move from explanation to examples and practice. The glossary terms and exact Pāli undertaking were checked separately from English synthesis. The writing was revised in place and never sent to QuillBot. The original photographs and modern translations were used as reference material. The site uses original prose and the short traditional Pāli undertaking.

The safety pass prioritized preventing harm and making repair. It removed operational story details and moral rankings applied to people experiencing distress. The discussion of a suffering animal separates doctrinal and veterinary judgment. The chapter on ripening explicitly protects reader dignity and acknowledges the conduct of others and multiple causes. The suicide paragraph offers a practical route to help and emergency support, following WHO communication principles. No human specialist sign-off is claimed.

## Discovery, account and monetization baseline

| Surface | Observation before deployment |
| --- | --- |
| Google Search Console | Correct Domain property. Canonical sitemap successful with 178 discovered pages, last read November 23. Manual Actions and Security Issues showed no issues. Both mobile and desktop Core Web Vitals reports had insufficient usage data for the last 90 days. |
| Bing Webmaster Tools | Canonical site and sitemap successful with 178 discovered URLs, last crawled November 24. |
| AdSense Sites | EchoBuddha needs attention for “Low value content.” The site row was updated November 21 at 05:14 Asia/Colombo and ads.txt was authorized. |
| AdSense Policy Center | “No current issues.” This is separate from the Sites review state. |
| Google Analytics | EchoBuddha property accessible. Reports snapshot had 105 Google organic sessions, 28 Bing organic sessions and 20 Ecosia organic sessions for October 30–November 26. The Home dashboard displayed 21 active users in its last-seven-days view. These are property-level, consent-dependent observations. No new chapter had pre-release engagement or landing-page history. |
| Cloudflare | Custom domain `echobuddha.com` served by Worker `echobuddha`, with version `551184b8` at 100% and Ready. |

The three details are indexable and held for manual monetization review. The handbook hub remains in the excluded navigation family. Existing robots, advertising, consent, analytics and security settings are preserved. The release contains no AdSense submission, Auto Ads activation, or social publication.

## Release validation

Local deterministic release validation passed 142 tests, SEO and source audits, historical boundaries, policy safeguards and the dependency check with zero high or critical issues. The targeted Chrome run passed 40 checks, covering 320, 390, 768, 1280 and 1440 px viewports, axe, keyboard navigation to Part III, source list and image delivery, diacritic search, and reading with JavaScript disabled. A separate 200% text exercise caught narrow-width overflow in the hub cards, First Precept source list and handbook header/footer. The reflow rules were corrected and 12 enlarged-text checks were added to the hosted gate. Chrome visual review examined the hub and First Precept chapter at mobile and desktop widths. The accessibility tree showed the expected heading hierarchy, breadcrumbs and chapter regions. Screen-reader speech was not audited with a dedicated assistive technology.

Official guidance consulted includes [Google people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), [Google crawling and indexing](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl), [Google Images](https://developers.google.com/search/docs/appearance/google-images), [Discover](https://developers.google.com/search/docs/appearance/google-discover), [Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals) and the [IndexNow protocol](https://www.indexnow.org/documentation).

## Final editorial challenge

The separate editorial pass tested the draft as a Theravāda reader and as a Buddhist reader from another tradition. It checked the 3/4/3 list, the canonical undertaking, the later doctrinal status of the five factors, the edition-dependent numbering of Cunda, and distinctions between observable effects and ripening. It replaced an introductory commentary link with the section that supports the five factors and revised the wording on the intent to heal.

The global beginner, disability, illness and grief passes checked the definitions and examples against likely readings. The release keeps the attribution of choices precise, recognises multiple causes of suffering, and uses supportive language for distress and bereavement. The rights pass found no reproduced source photographs, long translation excerpts or transcribed case narratives. The discovery and publisher passes checked independent query intent, appropriate artwork, ordinary internal links, the indexable routes and manual monetization holds. The production pass required the existing deployment and smoke workflow.

## Follow-up and sharing

At 7, 14 and 28 days, review the three URLs' inspection status, canonical selection, query impressions, clicks, CTR, Bing discovery and consented engagement. At 60 and 90 days, examine trends, image discovery if reported, and whether field Core Web Vitals are available. Interpret the results against the dated baseline and the 28-day finalized descriptive window. Keep review outcomes, access limitations and any separate AdSense authorization explicit. The checkpoints are a measurement plan.

Future publication opportunities include a short before/during/after reflection in Daily Reflections, a paired speech-restraint example on Facebook, an Instagram or Pinterest illustration about non-harming in ordinary life, a YouTube explainer on the 3/4/3 structure, and a sourced Medium essay on the difference between consequence and ripening. These are editorial ideas. No social posts were scheduled or published.
