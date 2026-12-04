# Polish log

## Method

This model has no image input, so every round was checked with computed styles,
box metrics and contrast ratios taken from the local build
(`bundle exec jekyll build`, served from `_site`) at 1440 / 1280 / 1024 / 768 /
390px, light and dark. Screenshots were captured to `/tmp/jj-design-review/`
but not viewed.

## Round 1 — after the token and component pass

| Metric (homepage, 1440px) | Before | After |
|---|---|---|
| Distinct computed font sizes | 27 | 12 |
| Text elements below 12px | 109 of 204 | 1 (the dagger superscript) |
| Section padding (top) | 36 / 48 / 37.6 / 41.6px | 48px |
| Low-contrast elements | TABLE badge 4.11:1 | none |
| H1 sizes across site | 66.4 / 53.6 / 49.6px | 66.4 hero, 53.6 subpages |
| H2 treatments | 5 | 3 roles |
| Mobile tap targets under 32px tall | 40+ | 0 visible |
| Mobile page height | 5855px | 5734px |
| Mobile publications section | 2084px | 1512px |

Regressions found in round 1 and fixed:

1. Metrics label "CITATIONS · GOOGLE SCHOLAR" wrapped at 13px and pushed "175"
   below "24". The label is an uppercase key, so it now uses the 12px step.
2. FIG badge switched to `var(--accent)` became light teal in dark mode
   (2.16:1). It now uses the fixed `#0d7480`.
3. Metrics footnote wrapped to two lines at 13px. It now uses the 12px step.
4. About column headings stayed at weight 400 on Chinese pages while other
   Chinese headings are 600. The generic Chinese heading rule now applies.

## Round 2 — final sweep (11 pages at 1440px and 390px)

- 0 low-contrast elements, 0 horizontal overflow, 0 broken images.
- Distinct sizes per page: `/` 12, `/aboutme/` 7, `/publications/` 5,
  `/projects/` 10 (two are em-based subtitle spans), `/life/` 7, `/404.html` 5.
- Mobile map toggle verified: open, collapsed, open again
  (hero 1350px to 865px and back).
- Desktop unaffected by the mobile-open class: toggle hidden, body visible.

## Not verified

- Visual impression: colour harmony, legibility of the orbit map at 358x240,
  image crops.
- Windows rendering of CJK inside mono labels.
