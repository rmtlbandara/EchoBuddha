# Publishing in the reading edition

The [candidate review and visual baselines](audits/reading-edition-2026-12-19/README.md) describe the December 2026 change. Use this alongside the [editorial approval process](publishing.md).

## Add a reading

1. Check for an existing owner, duplicate intent and the right source and safety treatment. Preserve the canonical, publication date and section IDs of existing work.
2. Add an article to the approved article data or a source study to the sutta collection. Use a genuine ISO publication day. Only dated studies enter the mixed archive. The latest three dated entries come from the same collection. Equal dates sort by path. Undated articles remain browsable. Keep future drafts outside public data until release. A display filter alone does not protect an unpublished page.
3. Write a title and short description that make sense off the homepage. The first item supplies the lead. Inspect a real 390 px viewport with consent visible. Avoid putting a headline in the image.
4. Add a topic through the shared collection. The type menu separates articles from studies, and article counts exclude studies. Topic pages and search remain ordinary destinations. Do not build indexable parameter combinations or log text from the reader.
5. For Handbook additions, register ordered parts and named chapters in the Handbook data. Check previous and next, part anchors, the chapter image, source list and date. Update the approved inventory and expected count when the book actually changes. The homepage reads its label from the book data.

## Supply publication art

* Record the creator, permitted use, source, crop, attribution and license evidence in the private asset file. Keep editable masters outside the public build. Check hands, face, script, sacred objects and geographic claims. Distinguish illustrative art from evidence.
* For articles, set the thumbnail to a 1200 × 675 WebP under public/images/articles and supply imageAlt. Add the same stem as AVIF and generate both formats with -240, -480 and -800 suffixes. Run node scripts/generate-article-image-variants.mjs --cards-only to refresh only small card renditions. Include -4x3.webp and -1x1.webp for structured data. An optional leadImage with path and alt can supply a different full-size reading image. A diagram has its own path, alt and caption. Generate the full responsive set for each. Keep instructional labels readable and provide an equivalent in text.
* For dated studies, set cardImage with path, width, height, alt and optional credit. Use public/images/studies, 1200 × 675 with -320 and -640 variants or an approved 800 × 450 source with -320. Supply both WebP and AVIF at each width.
* Use lowercase hyphenated filenames and paths starting at /images/. The archive uses a centered 4:3 crop and the lead can narrow next to a long title. Keep important content in the central three quarters of a 16:9 master. Check at about 100 and 152 CSS pixels, at both pixel densities, on the reading and in a link preview. Cards use empty alternatives because the adjacent heading is the same destination. Reading images and social metadata carry descriptions.
* The reading preview uses the dedicated publication artwork. Section graphics belong to section pages. A missing or invalid rendition must fail the build with its path. Never substitute a generic preview. Preserve prior image URLs for shared links.

## Keep the visual language consistent

Use the paper, forest, ink, brown, line and focus variables in global.css. The reading column targets 66ch with 1.65 line height. Let long words wrap and controls grow. Use local serif headings, Georgia or Cambria for continuous text, and system sans for controls. Prefer a rule between items, a named next step and a short parent breadcrumb. Use a disclosure only for secondary material. Keep paragraph and source access independent of JavaScript.

Use the local signature at 144–192 CSS px, one named home link and decorative image alt. The square SVG is the source for publisher PNG, install icons and small-size adjustments. The signature contains outlined Newsreader type under the [SIL Open Font License](https://github.com/productiontype/Newsreader). Run node scripts/generate-brand-images.mjs after an authorized master update. Compare actual 16–96 px icons and verify the favicon, publisher, manifest and all five share images. Avoid moving stable browser icon URLs.

## Verify

Use the pinned install, deterministic release gate and applicable browser suites from [CONTRIBUTING](../CONTRIBUTING.md). Check a stationary build at 320, 390, 768, 1024 and 1440 px, both sides of changed breakpoints and enlarged type. Compare the visual baselines. Exercise filtered and empty collections, Back, keyboard escape, failed images and no script. Test citations and return links. Preserve the privacy contract and inactive ads. Any material release needs per-file review and a dated measurement intervention.
