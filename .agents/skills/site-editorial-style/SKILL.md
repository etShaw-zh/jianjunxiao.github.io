---
name: site-editorial-style
description: >-
  Bilingual (EN/ZH) editorial, terminology, and anti-redundancy guidelines for
  this academic homepage. Use when adding, editing, translating, polishing, or
  reviewing any site copy in `_data/*.yml`, `*.md`, `zh/*.md`, `_includes/*.html`,
  or `assets/js/research-map.js` (publications, news, talks, projects, about,
  or homepage sections).
---

# Bilingual Academic Site Editorial Style

Use these rules whenever authoring or revising English and Chinese content in this Jekyll site so terminology stays consistent, copy reads naturally to native readers, and information is never awkwardly duplicated.

## 1. Terminology, Degrees & Spelling

- **Degrees**: Always use `Ph.D.`, `M.S.`, and `B.Ed.` in English (never `PhD` or `MSc`).
- **American English by default**: Use US spelling (`synthesize`, `modeling`) in authored prose, **except** official institution names and published paper titles, which must keep their original spelling (e.g., `Research Centre of Distance Education`, `Behaviour` in published titles).
- **Fixed names & banned abbreviations**:
  - Do **not** use the standalone abbreviation `RCDE`; spell out `Research Centre of Distance Education` / `北京师范大学远程教育研究中心` (or `远程教育研究中心`).
  - Use `BNU's historic Furen Campus` / `北师大辅仁校区` (never `Fu Jen Catholic University`).
  - Use `国际学习分析研究学会（SoLAR）执行委员会` in Chinese when first referring to SoLAR EC.
  - Use `WeChat Mini Program` (not `WeChat miniprogram`).
  - Keep `智慧线学习分析系统` exact (do not rewrite to `智慧在线`).
  - Keep navigation/section terminology aligned: `Software` / `研发`, `Systems & Tools` / `系统与工具`, `Research Grants` / `科研项目与基金`.
- **Clean prose**:
  - No decorative or medal emojis (such as `🥉`) in body copy or project blurbs.
  - In prose (such as `_data/news.yml`), write collaborators' full natural names (`Cixiao Wang`), reserving citation format (`Wang, C.`) for structured author lists in `_data/publications.yml`.

## 2. Information Hierarchy & Anti-Redundancy

### Eliminate these redundancies
- **Same-page repetition**: On `aboutme.md` and `zh/aboutme.md`, keep platform scale metrics (course runs, learner count, behavior logs) in the top bio, and focus the experience timeline entry on architectural/engineering responsibilities. Put research methods in the scannable tag chips rather than repeating a full method list in the bio paragraph (ensure no method such as NLP is dropped when trimming prose).
- **Page header stacking**: Assign distinct roles to the three header lines—eyebrow (format or category), H1 (short section name), subtitle (research scope or practical purpose). Avoid repeating synonyms across all three lines, and omit low-value meta counts such as "3 categories".
- **Publication fields (`_data/publications.yml`)**:
  - `venue_en` / `venue_zh`: Journal or conference name, volume/pages, city, and publication status only. For preprints, use the bare identifier (e.g., `arXiv:2603.29285v2`). Never append `(SSCI Q1)`, `(CSSCI)`, `(Best Paper)`, or `(Young Scholar Award)` inside `venue`—this also keeps Schema.org JSON-LD (`_includes/head.html`) clean.
  - `badge` / `badge_zh`: Indexing/quartile (`SSCI Q1`, `SSCI Q1 · A&HCI`, `CSSCI`), authorship (`Sole author` / `独立作者`), awards (`Best Paper` / `优秀论文`, `Young Scholar Award` / `青年学者奖`), or output type (`Preprint` / `预印本`, `Oral Talk` / `口头报告`).
  - `url` / `url_label_*`: Navigation action only (`DOI`, `arXiv`, `Report`).

### Preserve these intentional overlaps
- Homepage highlights vs. full archive pages (preview vs. index).
- The same milestone appearing in News (story), Talks (presentation record), and About (CV summary)—just avoid copy-pasting long paragraphs verbatim.
- Repeated CTAs (CV, email, academic profiles) in hero and contact/footer areas.
- Homepage peer-review ribbon vs. About page full peer-review ledger.
- Personal life details in `/life/` (e.g., Nara, marathons, graduation) that give the site human character.
- SEO `share-description` echoing page topics.

## 3. Bilingual Parity & Localization

- **Localize non-index badges on Chinese pages**: Keep international indexing/domain standards (`SSCI Q1`, `CSSCI`, `A&HCI`, `cMOOC`, `arXiv`, `AI for Science`), but always supply `badge_zh` for descriptive labels (`LAK26 · 长文`, `SSCI Q1 · 独立作者`, `优秀论文`, `青年学者奖`, `口头报告`, `会议论文`, `期刊论文`, `预印本`) and natural Chinese terms in prose (`博士生论坛` instead of bare `Doctoral Consortium`).
- **Avoid opaque pinyin acronyms in English**: Translate Chinese project acronyms (such as `DWZH`) into plain functional English descriptions.
- **Sync facts across EN and ZH**: Verify that key facts (e.g., both oral and poster sessions, exact injury/award details, dates) match in both languages.

## 4. News, Talks & UI Copy

- **Lead with substance**: When a news title already names the host or event, do not repeat the full organizing committee, year, and sub-forum title in the body. Keep only the minimum context needed for the body to stand alone (e.g., keep the forum name rather than a secondary campus name).
- **Restrained, idiomatic English**:
  - Vary opening tone and avoid overusing `I was honored to`, `Delighted to share`, or `a fulfilling week`.
  - Use natural academic phrasing: `oral and poster sessions` (not `oral talk`), `nominated for the student member position on the SoLAR Executive Committee` (not `nominated as a candidate for...`).
- **Accurate UI labels & links**:
  - Link text must match the destination page (e.g., link to `/life/` as `related updates and milestones`, not `release notes`).
  - Expandable labels must match the exact items revealed (e.g., `View M more figures & tables` / `查看另外 M 张图表` for the `M` figures outside the main preview, without repeating a redundant label inside the expanded strip).

## 5. Pre-Finish Verification Checklist

When adding or editing content:

1. Confirm EN and ZH counterparts are both updated (`_data/news.yml`, `_data/publications.yml` including `badge_zh`, `_data/projects.yml`, `_data/talks.yml`, and paired `*.md` / `zh/*.md` pages).
2. Confirm no duplicate quartile/award parentheticals appear in `venue_en` / `venue_zh` and no duplicate `typeText` + `badge` occurs in `assets/js/research-map.js`.
3. Run a local build and check for errors:
   ```sh
   bundle exec jekyll build
   ```
4. If JavaScript was touched, verify syntax:
   ```sh
   node --check assets/js/research-map.js
   ```
5. Check rendered output in `_site/` (e.g., `_site/publications/index.html`, `_site/zh/publications/index.html`, `_site/feed.xml`) to confirm expected text and badges.
