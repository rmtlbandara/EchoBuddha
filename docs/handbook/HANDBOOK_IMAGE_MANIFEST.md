# Handbook Image Manifest

Date: 2026-11-03

All thirteen images are original project assets generated with OpenAI image generation across the two handbook releases. No stock, scraped, archival, or third-party religious image was used. Masters are 1672×941 PNG files; production derivatives are 1600×900 and 800×450 (16:9) in AVIF and WebP. The browser receives width-based `srcset` and `sizes`; the true hero image is loaded eagerly with explicit intrinsic dimensions. AVIF is preferred and WebP is the fallback. Each chapter image is used in visible content, Open Graph/Twitter metadata, and the corresponding `Article.image` object.

| Page | Production basename | Concept | Alt text | Master file |
|---|---|---|---|---|
| `/learn/buddhist-handbook/` | `buddhist-life-practice-handbook` | Bodhi leaves, manuscript, bowl, path, distant stupa at dawn | Bodhi leaves, a palm-leaf manuscript, an alms bowl, and a path toward a distant stupa at dawn | `exec-e4315af6-ccc4-4f24-bf3c-563d21e62cca.png` |
| `/learn/buddhist-handbook/buddha-as-refuge/` | `buddha-as-refuge` | Empty teaching seat and medicine bowl beneath a Bodhi tree | An empty teaching seat and medicine bowl beneath a Bodhi tree at dawn | `exec-b351cdd0-e778-4889-a348-f74817fab03c.png` |
| `/learn/buddhist-handbook/dhamma-as-refuge/` | `dhamma-as-refuge` | Manuscripts and lamp beside an onward path | Palm-leaf manuscripts and an oil lamp beside a path leading toward sunrise | `exec-62c9fef1-4a86-46a5-a122-170fd4e9f181.png` |
| `/learn/buddhist-handbook/sangha-as-refuge/` | `sangha-as-refuge` | Robes, bowl, and cushions in a monastery courtyard | Meditation cushions, folded robes, and an alms bowl in an open monastery courtyard | `exec-7d7a5254-0644-4ac5-a52a-fb7e2845490f.png` |
| `/learn/buddhist-handbook/taking-refuge-triple-gem/` | `taking-refuge-triple-gem` | Three balanced refuge symbols in a home practice space | A Bodhi leaf, palm-leaf manuscript, and alms bowl in a quiet home practice space | `exec-9915e2f7-6e8f-493a-b6fd-6b0d252c4751.png` |
| `/learn/buddhist-handbook/forms-of-refuge-theravada/` | `forms-of-refuge-theravada` | Four paths converging at a teaching seat | Four garden paths converging beneath a Bodhi tree toward a teaching seat | `exec-4e3736fb-2421-4a3d-9539-0380f1281c30.png` |
| `/learn/buddhist-handbook/refuge-devas-buddhist-practice/` | `refuge-devas-buddhist-practice` | Stupa, Bodhi tree, and distinct devale in Sri Lankan landscape | A stupa, Bodhi tree, and separate devale shrine in a Sri Lankan landscape at twilight | `exec-fce5d78c-19ed-4b16-adb1-bb71b3d49b26.png` |
| `/learn/buddhist-handbook/respecting-triple-gem/` | `respecting-triple-gem` | Clean temple courtyard, stupa, Bodhi tree, flowers, books | A clean temple courtyard with a stupa, Bodhi tree, Buddha image, flowers, and Dhamma books | `exec-6e9876d6-4d20-41ff-8d80-8ecad70a8b38.png` |
| `/learn/buddhist-handbook/lay-sangha-relationship/` | `lay-sangha-relationship` | Open meeting veranda with offering, books, and shared seating | An open monastery meeting veranda with a meal offering, Dhamma books, and community chairs | `exec-d7bbc1c4-d090-481f-ae7d-ee9a4440206a.png` |
| `/learn/buddhist-handbook/becoming-a-lay-buddhist/` | `becoming-a-lay-buddhist` | Home-practice threshold, flowers, lamp, and monastery path | A home practice threshold with flowers, an oil lamp, and a path toward a quiet monastery garden | `exec-be3606b9-be3f-4fab-8a3f-7151f5bd9959.png` |
| `/learn/buddhist-handbook/qualities-of-a-lay-buddhist/` | `qualities-of-a-lay-buddhist` | Manuscript, bowl, lamp, flowers, and ten natural seeds | A quiet veranda with a blank palm-leaf manuscript, alms bowl, oil lamp, flowers, and ten natural seeds | `exec-709514cd-7e98-4e7b-b197-ee89d483221a.png` |
| `/learn/buddhist-handbook/practicing-for-yourself-and-others/` | `practicing-for-yourself-and-others` | Two study cushions, manuscript, flowers, and branching path | Two study cushions beside a blank palm-leaf manuscript and flowers in an open monastery pavilion | `exec-da4e8e84-5156-40e2-83bf-a87a6b8303f0.png` |
| `/learn/buddhist-handbook/households-sangha-accountability/` | `households-sangha-accountability` | Orderly meeting veranda, upright bowl, robe, two chairs, and open doorway | An orderly monastery meeting veranda with two chairs, an upright alms bowl, folded robe, and open doorway at dusk | `exec-b85f74cb-a6de-4fbb-8f19-f32dbb53ef74.png` |

Master directory: `/Users/tharindu/.codex/generated_images/01a0d83e-0260-72c0-8133-d918a830d1bd/`

Production directory: `public/images/handbook/refined/`

The Part II masters are stored in the same generated-image directory listed below. The discarded first draft for chapter 10 is not used; its corrected replacement is the master recorded above.

## Generation method and prompt family

Mode: new generation, with targeted edits to remove pseudo-text or watermark-like artifacts on the Buddha, Taking Refuge, Forms, and Respect images. The shared prompt requested a calm, contemplative, premium editorial illustration in warm cream, forest green, muted brown, and restrained gold; accurate generic Buddhist symbolism; natural light; generous 16:9 composition; and no text, logos, fantasy effects, glowing supernatural figures, fake archaeology, or stock-photo staging. Each image then received the page-specific concept in the table above.

## Verification

- All 52 production files exist and exceed 30 KB.
- Full-size production images are 1600×900, responsive variants are 800×450, and markup retains explicit 1600×900 intrinsic dimensions to prevent layout shift.
- The original nine-image set and all four Part II masters were visually inspected for composition, artifacts, pseudo-text, and religious sensationalism. One Part II draft was corrected to remove an ornamental crown-like object, patterned cloth, beads, and a decorative box before production use.
- Every chapter has a distinct image path; no logo is used as a chapter social image.
- Public image paths are not blocked by `robots.txt`; pages emit `max-image-preview:large`.

## Part III illustrations, 2026-11-27

Generated for Echo Buddha with OpenAI ImageGen from original text prompts. No uploaded photographs, branded assets or third-party reference images were used. The images serve as editorial illustrations, with no documentary or religious-art attribution. The new files are project assets under the applicable OpenAI output terms. Source PNGs remain private. See [OpenAI Terms of Use](https://openai.com/policies/terms-of-use/).

Each 1672×941 PNG was inspected and cropped to 16:9. Each basename below has a 1600×900 `.avif` and `.webp`, plus 800×450 `-800.avif` and `-800.webp` under `public/images/handbook/refined/`.

| Basename | Concept and rendered alt text | Source master | Bytes at 800 px (AVIF / WebP) | Bytes at 1600 px (AVIF / WebP) |
| --- | --- | --- | ---: | ---: |
| `ten-unwholesome-actions` | A woodland footpath branching around a low mossy rise | `exec-b54cae07-5a7b-46a1-a915-366f555a6e0b.png` | 49,910 / 95,320 | 164,795 / 297,584 |
| `non-harming-first-precept` | A small snail moving along a rain-damp leaf beside a garden stone | `exec-3d8926c7-14e4-4cfb-960b-e4f5d3dd5ad0.png` | 26,884 / 55,774 | 72,141 / 148,164 |
| `kamma-responsibility-and-results` | Concentric ripples spreading across still water beside a stone pond edge | `exec-ac81aaab-ae45-4ad2-9ab0-9a8efde2c7bd.png` | 23,999 / 50,324 | 63,963 / 132,246 |

The prompts used realistic, quiet natural scenes with muted greens, stone and earth tones, ample 16:9 composition, and exclusion of lettering, logos, people and graphic material. The footpath suggests a choice, the snail gives the protection of small life a concrete subject, and the pond ripples accompany a discussion of effects. Browser images prefer AVIF with WebP fallback. The full-width social images are WebP with explicit 1600×900 dimensions.

## Precept expansion • licensed photographs

| Chapter | Source and rights | Production treatment |
| --- | --- | --- |
| Second | Лапоть, [Weighing scales and weights – Goritsky monastery, Pereslavl museum](https://commons.wikimedia.org/wiki/File:Weighing_scales_and_weights_-_Goritsky_monastery,_Pereslavl_museum.jpg). Commons lists CC0. | The balance and weights illustrate the honest-measure discussion. A 3639 × 3260 original was cropped around the central display. |
| Third | BVBurton, [Garden Benches at Airlie Gardens Wilmington](https://commons.wikimedia.org/wiki/File:Garden_Benches_at_Airlie_Gardens_Wilmington.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). | The 2644 × 1957 original was cropped toward the seats. All adapted versions retain CC BY-SA 4.0. The chapter credits creator, source, alteration and licence. |

Both sets use the chapter slug in the refined directory, at 1600 × 900 and 800 × 450 in WebP and AVIF. The chapter template declares dimensions, supplies responsive sources, and prioritises the hero. These are photographs of objects and a garden, with no illustrative claims about identifiable people.
