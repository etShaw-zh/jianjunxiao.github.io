---
layout: page
title: Jianjun Xiao
subtitle: Ph.D. Candidate @ Beijing Normal University
share-title: "Jianjun Xiao (肖建军) | Learning Analytics & AI in Education, BNU"
share-description: "Ph.D. candidate at Beijing Normal University studying collaborative knowledge building with learning analytics and complex networks in cMOOCs and human–AI settings."
language: en
alternate-url: /zh/
alternate-label: 中文
full-width: true
hide-page-heading: true
show-avatar: false
js:
  - "/assets/js/research-map.js"
---

{% assign orcid_work_stats = site.data.orcid_work_stats %}
{% assign work_total = orcid_work_stats.total | default: 24 %}
{% assign journal_articles = orcid_work_stats.journal_articles | default: 14 %}
{% assign conference_outputs = orcid_work_stats.conference_outputs | default: 6 %}
{% assign orcid_peer_reviews = site.data.orcid_peer_reviews %}
{% assign paper_citations = site.data.paper_citations %}
{% assign total_citations = paper_citations.total_citations | default: 171 %}
{% assign paper_count = paper_citations.paper_count | default: 19 %}
{% assign citation_sync = paper_citations.last_synced_at | default: orcid_work_stats.last_synced_at %}
{% assign selected_count = site.data.selected_publications.items | size %}

<div class="homepage-shell">
  <section class="homepage-hero homepage-hero--map" id="map">
    <div class="homepage-hero__copy">
      <p class="homepage-eyebrow">Ph.D. Candidate, Faculty of Education, Beijing Normal University</p>
      <h1>Jianjun Xiao<span>肖建军</span></h1>
      <p class="homepage-hero__question">How do learners build knowledge together in online discussions?</p>
      <p class="homepage-hero__lead">I use <strong>learning analytics</strong> and <strong>complex network analysis</strong> to study what sustains discussion and how AI can support collaboration. Since 2019, I’ve led the development of a <a href="#projects">cMOOC platform</a> serving over 16,000 learners.</p>

      <div class="homepage-social-bar" aria-label="Academic profiles and contact">
        <a class="homepage-icon-btn" href="https://scholar.google.com/citations?hl=en&user=FaqCcFoAAAAJ" target="_blank" rel="noopener" title="Google Scholar" aria-label="Google Scholar">
          {% include icon.html name="scholar" %}
        </a>
        <a class="homepage-icon-btn" href="https://orcid.org/0000-0003-0000-9630" target="_blank" rel="noopener" title="ORCID" aria-label="ORCID">
          {% include icon.html name="orcid" %}
        </a>
        <a class="homepage-icon-btn" href="https://github.com/etShaw-zh" target="_blank" rel="noopener" title="GitHub" aria-label="GitHub">
          {% include icon.html name="github" %}
        </a>
        <a class="homepage-icon-btn" href="https://www.linkedin.com/in/%E5%BB%BA%E5%86%9B-%E8%82%96-2947a6380" target="_blank" rel="noopener" title="LinkedIn" aria-label="LinkedIn">
          {% include icon.html name="linkedin" %}
        </a>
        <a class="homepage-icon-btn" href="mailto:jianjun.xiao@mail.bnu.edu.cn" title="Email" aria-label="Email">
          {% include icon.html name="email" %}
        </a>
        <a class="homepage-button" href="/assets/pdf/Xiao_Jianjun_Resume_EN.pdf"><span><span class="hero-cv-label">Download </span>CV</span></a>
      </div>
    </div>

    <div class="homepage-hero__map">
      {% include research-map.html language=page.language %}
    </div>

    <div class="homepage-metrics">
      <dl class="homepage-metrics__grid">
        <div class="homepage-metrics__item">
          <dt class="homepage-metrics__label">Citations</dt>
          <dd class="homepage-metrics__value">{{ total_citations }}</dd>
          <dd class="homepage-metrics__breakdown">{{ paper_count }} papers in the map</dd>
        </div>
        <div class="homepage-metrics__item">
          <dt class="homepage-metrics__label">ORCID outputs</dt>
          <dd class="homepage-metrics__value">{{ work_total }}</dd>
          <dd class="homepage-metrics__breakdown">{{ journal_articles }} journal &middot; {{ conference_outputs }} conference</dd>
        </div>
      </dl>
      <div class="homepage-metrics__footer">
        <a href="#publications">Read {{ selected_count }} selected papers</a>
        {% include research-counts.html language=page.language %}
      </div>
    </div>
  </section>

  <section class="homepage-section" id="publications">
    <div class="homepage-section__header">
      <div>
        <h2>Selected Publications</h2>
      </div>
      <a class="homepage-section__link" href="/publications/">All publications</a>
    </div>

    {% include selected-publications.html language=page.language %}
  </section>

  <section class="homepage-section" id="projects">
    <div class="homepage-section__header">
      <div>
        <h2>Systems &amp; Tools</h2>
      </div>
      <a class="homepage-section__link" href="/projects/">All software</a>
    </div>

    {% assign home_projects = site.data.projects.items | where_exp: "p", "p.home_order" | sort: "home_order" %}
    <div class="project-grid">
      {% for p in home_projects %}
        <article class="project-card">
          <img class="project-card__media" src="{{ p.media.src | split: '.' | first }}-800.jpg" loading="lazy" decoding="async" alt="{% if page.language == 'zh' %}{{ p.media.alt_zh | default: p.title_zh }}{% else %}{{ p.media.alt_en | default: p.title_en }}{% endif %}">
          <div class="project-card__body">
            <h3>{% if page.language == 'zh' %}{{ p.title_zh }}{% else %}{{ p.title_en }}{% endif %}{% if p.subtitle_en %} ({{ p.subtitle_en }}){% endif %}</h3>
            <p>{% if page.language == 'zh' %}{{ p.home_blurb_zh }}{% else %}{{ p.home_blurb_en }}{% endif %}</p>
            <div class="project-card__links">
              {% for link in p.links %}
                <a href="{{ link.url }}"{% if link.url contains "://" %} target="_blank" rel="noopener"{% endif %}>{% if page.language == 'zh' %}{{ link.label_zh | default: link.label_en }}{% else %}{{ link.label_en }}{% endif %}</a>
              {% endfor %}
              {% if p.home_paper_id %}
                <a href="#selected-{{ p.home_paper_id }}">Related study</a>
              {% endif %}
            </div>
          </div>
        </article>
      {% endfor %}
    </div>
  </section>

  <section class="homepage-section" id="news">
    <div class="homepage-section__header">
      <div>
        <h2>Latest News</h2>
      </div>
      <a class="homepage-section__link" href="/life/">All news</a>
    </div>
    <ul class="news-list">
      {% include news-feed.html language=page.language limit=3 %}
    </ul>
  </section>

  {% if orcid_peer_reviews and orcid_peer_reviews.journals.size > 0 %}
    <aside class="service-ribbon" id="service" aria-label="Journal peer review">
      <details>
        <summary>Peer review for {{ orcid_peer_reviews.journals.size }} journals ({{ orcid_peer_reviews.review_count }} reviews)</summary>
        <ul class="service-ribbon__list">
          {% for journal in orcid_peer_reviews.journals %}
            <li><a class="chip service-pill" href="{{ journal.url }}" target="_blank" rel="noopener">{{ journal.title }} <span class="chip__count">{{ journal.review_count }}</span></a></li>
          {% endfor %}
        </ul>
      </details>
    </aside>
  {% endif %}

  <section class="homepage-section homepage-contact" id="contact">
    <div class="contact-grid">
      <div class="contact-intro">
        <h2>Get in Touch</h2>
        <p class="contact-intro__desc">I welcome collaborations on online discussion, collaborative problem solving, and AI in education, as well as invitations to speak or review.</p>

        <a class="contact-email" href="mailto:jianjun.xiao@mail.bnu.edu.cn">jianjun.xiao@mail.bnu.edu.cn</a>
        <div class="contact-cv-links">
          <a class="homepage-button" href="/assets/pdf/Xiao_Jianjun_Resume_EN.pdf">CV (English)</a>
          <a class="homepage-button homepage-button--secondary" href="/assets/pdf/Xiao_Jianjun_Resume_CN.pdf">CV (中文)</a>
        </div>
      </div>

      <div class="contact-links">
        <a class="contact-chip" href="https://scholar.google.com/citations?hl=en&user=FaqCcFoAAAAJ" target="_blank" rel="noopener"><span class="contact-chip__k">Google Scholar</span><span class="contact-chip__v">Jianjun Xiao</span></a>
        <a class="contact-chip" href="https://orcid.org/0000-0003-0000-9630" target="_blank" rel="noopener"><span class="contact-chip__k">ORCID</span><span class="contact-chip__v">0000-0003-0000-9630</span></a>
        <a class="contact-chip" href="https://github.com/etShaw-zh" target="_blank" rel="noopener"><span class="contact-chip__k">GitHub</span><span class="contact-chip__v">@etShaw-zh</span></a>
        <a class="contact-chip" href="https://www.linkedin.com/in/%E5%BB%BA%E5%86%9B-%E8%82%96-2947a6380" target="_blank" rel="noopener"><span class="contact-chip__k">LinkedIn</span><span class="contact-chip__v">Jianjun Xiao</span></a>
        <a class="contact-chip" href="https://rcde.bnu.edu.cn/" target="_blank" rel="noopener"><span class="contact-chip__k">Center</span><span class="contact-chip__v">Distance Education, BNU</span></a>
      </div>
    </div>
  </section>
</div>
