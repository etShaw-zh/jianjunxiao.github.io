# Direction approval

- Date: 2026-12-04
- Project: jianjunxiao.github.io (academic homepage)
- Task: revise the existing design against a 12-item critique. No new direction was produced.

## Exemption from the three-direction gate

Iteration on the existing, already-chosen editorial direction inside the same
project. The user approved the critique list itself as the scope of work.

## User's words (verbatim)

> 我所有都同意，你帮我都修订一下

## Approved scope (the 12 critique items)

1. Type scale: 27 computed sizes on the homepage, many 0.2–0.5px apart, no system.
2. Micro text below 12px (53% of text elements on the homepage).
3. Section vertical rhythm: 36 / 48 / 37.6 / 41.6px paddings.
4. Heading system across pages (three H1 sizes, five H2 treatments).
5. Same-level titles in different typefaces.
6. Primary CTA set in the smallest type on the page.
7. Mobile tap targets (14–24px tall links, 36px icon buttons).
8. TABLE badge contrast 4.11:1.
9. Mobile first screen without a visual motif; publications section 36% of page height.
10. Project grid orphan (2 + 1) at 768–991px.
11. Long measures (About bio, archive footer note).
12. Visitor map: third-party image with no placeholder.

## Decisions made inside the approved scope

- Item titles (h3: papers, projects, news, 404 links) use Inter 600 at 20px.
  Serif display is reserved for h1/h2. Archive row titles are 16px/600.
- H1: hero 66px on the homepage, 53.6px on every subpage.
  H2: section 42px, compact 30px (contact, featured projects), minor 24px
  (About column headings, The Climbers).
- Mobile: the real orbit map (interactive) is open by default at 240px and sits
  between the hero copy and the metrics, instead of a static image. The toggle
  still collapses it.
- About page sections use the same `--section-pad` token as the homepage.

## Flagged, not changed

- Label sizes drawn inside the orbit map canvas (10px ring text, 11px node
  labels) are set in `assets/js/research-map.js` and need a visual check.
- CJK fallback inside mono labels on Windows needs a real-device check.
