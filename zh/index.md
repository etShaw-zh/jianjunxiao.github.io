---
layout: page
title: 肖建军
subtitle: 博士研究生 @ 北京师范大学
share-title: "肖建军 | 北京师范大学 学习分析与人工智能教育研究"
share-description: "肖建军，北京师范大学教育学部博士研究生。研究学习分析、复杂网络与 cMOOC 交互，设计人机协同的在线协作学习支持系统，并主导 cMOOC 平台的研发与迭代。"
language: zh
alternate-url: /
alternate-label: EN
show-avatar: false
full-width: true
hide-page-heading: true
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
      <p class="homepage-eyebrow">北京师范大学教育学部博士研究生</p>
      <h1>肖建军<span>Jianjun Xiao</span></h1>
      <p class="homepage-hero__question">在线讨论中，学习者如何共同建构知识？</p>
      <p class="homepage-hero__lead">我用<strong>学习分析</strong>和<strong>复杂网络</strong>研究哪些互动能让讨论持续下去，以及 AI 如何支持小组协作。自 2019 年起，我主导研发的 <a href="#projects">cMOOC 平台</a>已服务逾 1.6 万名学习者。</p>

      <div class="homepage-social-bar" aria-label="学术主页与联系方式">
        <a class="homepage-icon-btn" href="https://scholar.google.com/citations?hl=zh-CN&user=FaqCcFoAAAAJ" target="_blank" rel="noopener" title="Google Scholar" aria-label="Google Scholar">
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
        <a class="homepage-icon-btn" href="mailto:jianjun.xiao@mail.bnu.edu.cn" title="电子邮箱" aria-label="电子邮箱">
          {% include icon.html name="email" %}
        </a>
        <a class="homepage-button" href="/assets/pdf/Xiao_Jianjun_Resume_CN.pdf"><span class="hero-cv-label">下载</span>简历</a>
      </div>
    </div>

    <div class="homepage-hero__map">
      {% include research-map.html language=page.language %}
    </div>

    <div class="homepage-metrics">
      <dl class="homepage-metrics__grid">
        <div class="homepage-metrics__item">
          <dt class="homepage-metrics__label">总被引</dt>
          <dd class="homepage-metrics__value">{{ total_citations }}</dd>
          <dd class="homepage-metrics__breakdown">星图收录 {{ paper_count }} 篇论文</dd>
        </div>
        <div class="homepage-metrics__item">
          <dt class="homepage-metrics__label">ORCID 成果</dt>
          <dd class="homepage-metrics__value">{{ work_total }}</dd>
          <dd class="homepage-metrics__breakdown">{{ journal_articles }} 期刊 &middot; {{ conference_outputs }} 会议</dd>
        </div>
      </dl>
      <div class="homepage-metrics__footer">
        <a href="#publications">查看 {{ selected_count }} 篇代表作</a>
        {% include research-counts.html language=page.language %}
      </div>
    </div>
  </section>

  <section class="homepage-section" id="publications">
    <div class="homepage-section__header">
      <div>
        <h2>精选论文</h2>
      </div>
      <a class="homepage-section__link" href="/zh/publications/">全部论文</a>
    </div>

    {% include selected-publications.html language=page.language %}
  </section>

  <section class="homepage-section" id="projects">
    <div class="homepage-section__header">
      <div>
        <h2>系统与工具</h2>
      </div>
      <a class="homepage-section__link" href="/zh/projects/">全部研发项目</a>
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
                <a href="#selected-{{ p.home_paper_id }}">相关研究</a>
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
        <h2>最新动态</h2>
      </div>
      <a class="homepage-section__link" href="/zh/life/">全部动态</a>
    </div>
    <ul class="news-list">
      {% include news-feed.html language=page.language limit=3 %}
    </ul>
  </section>

  {% if orcid_peer_reviews and orcid_peer_reviews.journals.size > 0 %}
    <aside class="service-ribbon" id="service" aria-label="期刊审稿">
      <details>
        <summary>为 {{ orcid_peer_reviews.journals.size }} 种期刊完成 {{ orcid_peer_reviews.review_count }} 次审稿</summary>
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
        <h2>与我交流</h2>
        <p class="contact-intro__desc">欢迎就在线讨论分析、协作问题解决和 AI 辅助学习开展合作，也欢迎学术报告与审稿邀请。</p>

        <a class="contact-email" href="mailto:jianjun.xiao@mail.bnu.edu.cn">jianjun.xiao@mail.bnu.edu.cn</a>
        <div class="contact-cv-links">
          <a class="homepage-button" href="/assets/pdf/Xiao_Jianjun_Resume_CN.pdf">中文简历</a>
          <a class="homepage-button homepage-button--secondary" href="/assets/pdf/Xiao_Jianjun_Resume_EN.pdf">English CV</a>
        </div>
      </div>

      <div class="contact-links">
        <a class="contact-chip" href="https://scholar.google.com/citations?hl=zh-CN&user=FaqCcFoAAAAJ" target="_blank" rel="noopener"><span class="contact-chip__k">Google Scholar</span><span class="contact-chip__v">肖建军</span></a>
        <a class="contact-chip" href="https://orcid.org/0000-0003-0000-9630" target="_blank" rel="noopener"><span class="contact-chip__k">ORCID</span><span class="contact-chip__v">0000-0003-0000-9630</span></a>
        <a class="contact-chip" href="https://github.com/etShaw-zh" target="_blank" rel="noopener"><span class="contact-chip__k">GitHub</span><span class="contact-chip__v">@etShaw-zh</span></a>
        <a class="contact-chip" href="https://www.linkedin.com/in/%E5%BB%BA%E5%86%9B-%E8%82%96-2947a6380" target="_blank" rel="noopener"><span class="contact-chip__k">LinkedIn</span><span class="contact-chip__v">肖建军</span></a>
        <a class="contact-chip" href="https://rcde.bnu.edu.cn/" target="_blank" rel="noopener"><span class="contact-chip__k">机构</span><span class="contact-chip__v">远程教育研究中心</span></a>
      </div>
    </div>
  </section>
</div>
