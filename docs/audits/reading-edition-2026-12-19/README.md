# Reading edition · candidate review, 19 December 2026

[Phone](comparison-390.jpg) · [Desktop](comparison-1440.jpg) · [Archive crops](archive-art.jpg) · [Publishing guide](../../reading-edition.md)

## First screen

On installed Chrome 159, the same 390 × 844 viewport produced these positions in CSS pixels from the top. The control used 32c48199, the version serving before this change. The rejected library experiment was a local prototype using the same publication data. The final reading edition includes refinements after that comparison.

| Measurement | Control | Library | Reading edition |
| --- | ---: | ---: | ---: |
| Masthead | 67 | 63 | 63 |
| Latest title on home | 2430 | 882 | 455 |
| Handbook | 4979 | 385 | 1180 |
| First archive title | 1445 | 696 | 480 |
| First paragraph on MN 56 | 479 | 373 | 297 |
| Home height | 8661 | 3832 | 4174 |
| Archive height | 32903 | 18270 | 18502 |

The single-row control masthead in this Chrome build differed from the reported two-row case. The new signature fits without a separate miniature name. At 390 px the first lesson and practice links start at 290 and 291. The current title ends at 543 and the optional analytics notice starts at 575. At 1366 × 768 both actions and the identifiable current title are in view. The archive keeps its full list so older readings are reachable through browser Find as well as filters. It remains a long page.

## Decision record

Scores are design judgments on a five-point scale, weighted as shown. The library test rearranged actual DOM and used shared scripts and assets. Its payload is a prototype estimate. Scores do not represent user testing.

| Criterion | Weight | Control | Illustrated edition | Task-led library |
| --- | ---: | --- | --- | --- |
| First task and navigation | 25% | 2 · repeated choices before reading | 5 · direct lesson, practice and current story | 4 · lookup first, current story below fold |
| Reading | 20% | 3 · repeated title and credit | 5 · opening above credit, compact parents | 4 · early credit interrupts entry |
| Phone and text enlargement | 20% | 3 · archive begins below fold | 5 · result visible, controls wrap | 4 · expanded topics push result lower |
| Identity and art | 15% | 2 · small lettering and generic share tile | 5 · leaf, story-specific gate and letters | 4 · same signature, art secondary to lookup |
| Growth | 10% | 3 · mixed collection scope | 4 · explicit type, counted topics, generated latest | 5 · lookup and handbook prioritized |
| Delivery | 10% | 4 · fast static control | 5 · smaller cold homepage and archive | 5 · same local image and script budget |
| Weighted score | | 2.70 | 4.90 | 4.20 |

The illustrated edition borrows the library’s direct reference links and filtering. The two other emblem sketches were an open book with a central leaf and a single angled echo shape. At 16 px the fold lost definition and the angled mark read as a generic leaf. The retained Bodhi silhouette has one strong tip with negative space echoing the contour. Outlined Newsreader is confined to the signature. Local serif display, Georgia prose, a 66ch reading column and system controls keep diacritics readable without a web font request.

## Interior review

| Family | Reader benefit and preserved behavior |
| --- | --- |
| Home, Start Here, Learn | One front-page issue, guided first lesson and subject directory serve separate intentions. No fixed newest story. |
| Articles, topics, studies | Shared date order, smaller row art, labeled link copying, intrinsic grid tracks and a full-width archive. Dated sutta studies are a separate type. Category totals cover the 49 articles. |
| Source readings and general lessons | Short parent links leave room for the opening. Dates and the editorial line share a block. Full titles remain in H1 and structured data. The undated notes retain source-first reading, without invented dates. |
| Four Truths, Eightfold Path | Retain six lessons, forward and return targets, and the 2/3/3 training groups. They let a reader keep their place. Test lesson one to MN 56 and the Vajirā disclosure with SN 5.10 in lesson six. |
| Handbook | Preserve part IDs, chapter numbers, names and previous/next. Reduce heavy panels so chapter titles lead. Keep existing illustrations with their chapters. |
| Questions, dictionary and resources | Direct short answers with source context, spelling-aware lookup and linked terms. Keep letter jumps and curated source descriptions for non-script access. |
| Dhammapada, quote and reflection | Keep source and original writing visibly distinct. Retain thematic browsing and UTC selection. Add searchable reflection entries and expandable practice guidance. |
| Meditation and tools | Time choices, adjacent safety advice, selectable duration, quiet default, optional finish tone and the original deadline calculation. The seven-day practice, breathing, glossary and generators stay local. |
| Trust, author, policy, support | Jump links lead to the relevant standard or contact. Keep verified identity, email, policy commitments and organizational byline as written. Plain text with a stable reading measure helps readers scan legal terms. |
| Search, navigation, privacy and missing pages | Native disclosure navigation, separate modal search, query-free search submissions, retry after failure, searchable directory fallback and a real 404 with a search action. Optional analytics no longer traps Tab. No ad runtime or placement changes. |

## Integrity and art

The clean control and candidate each built 383 HTML pages, 185 sitemap URLs and 362 search records. Search index, sitemap, redirects, robots rules, ads.txt and headers matched byte for byte. No canonical, robots directive, author, publication metadata, schema type or external target set changed. All prior IDs remain, and internal fragment targets resolve. Interface differences include six H1 revisions, the archive title, compact bylines and new section links. The homepage now marks up its three publication dates. No syndicated feed was present to migrate.

All 51 archive entries use distinct local images. The three publication-level share changes are MN 56, AN 5.148 and Appreciative Joy. The open gate under a mango canopy and the envelope crossing light and shadow are original illustrations. The comparison diagram stays in full-size reading context with a text equivalent. The [existing volunteer source record](../sitewide-phase-ii-2026-12-11/archive-cards.md) identifies Sgt. Carson Gramley’s public-domain photograph. Its 800 × 450 original remains unchanged. A 4:3 center frame keeps the volunteer and box together. Site reuse of existing material confers no unrelated stock licensing rights.

## Acceptance

Node 22.23.4, npm 10.9.9, Astro 7.4.12. Clean locked release gate passed including image checks, lint, typecheck and 153 tests. The semver 7.8.6 lockfile patch addresses the control advisory. The revised homepage assertions follow the new destinations and order. Handbook coverage still checks all 17 entries. The consent test resolves the exact approved superseding digest while keeping the historical baseline intact.

Installed Chrome covered all HTML at 320 and 1440 px plus 48 representative layouts at the breakpoint matrix, short landscape, text spacing, forced colors on the failed-image path and doubled type. Axe found no tagged violations on the representative desktop sweep. Playwright Chromium, Firefox and WebKit supplemented Chrome. Browser checks include 98 editorial route/viewport checks, 68 Handbook checks, 52 question combinations, guide and practice suites, consent withdrawal and negative network cases. A stub verifies optional chime control in the engine suite. A separate muted Chrome context exercised the real oscillator. No personal information was sent through contact or sharing actions.

This is automated and keyboard evidence. It cannot establish full WCAG conformance or physical device behavior. Safari remote automation was unavailable and system settings were left intact. No VoiceOver, hardware keyboard occlusion or audible tone quality claim. Field vitals require a sufficient real audience.

## Release boundary

Deploy only the reviewed merge tree at the then-current full main SHA through Deploy Production. For serious regressions use the [guarded rollback procedure](../../deployments/ROLLBACK_RUNBOOK.md) after reconfirming the last good version. The pre-release target was Worker 9ac09723-3f3a-43e1-a6a2-d08afd86c2f3 at 100% for 32c48199b4d012663fc0ca84b5658a3b8e6b079b. Record actual service and smoke evidence separately.
