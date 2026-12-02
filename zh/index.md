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

<div class="homepage-shell">
  <section class="homepage-hero homepage-hero--map" id="map">
    <div class="homepage-hero__copy">
      <p class="homepage-eyebrow">博士研究生 &middot; 北京师范大学教育学部</p>
      <h1>肖建军<span>Jianjun Xiao</span></h1>
      <p class="homepage-hero__question">在线讨论如何转化为协作知识？</p>
      <p class="homepage-hero__lead">结合<strong>学习分析</strong>与<strong>复杂网络</strong>刻画群体如何共同建构知识，并设计支持在线协作学习的<strong>人机协同系统</strong>。</p>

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
        <a class="homepage-button" href="/assets/pdf/Xiao_Jianjun_Resume_CN.pdf">下载简历</a>
      </div>

      <div class="homepage-metrics">
        <dl class="homepage-metrics__grid">
          <div class="homepage-metrics__item">
            <dt class="homepage-metrics__label">总被引 &middot; Google Scholar</dt>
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
          <a href="#publications">查看代表研究 &darr;</a>
        </div>
      </div>
    </div>

    <div class="homepage-hero__map">
      {% include research-map.html language=page.language %}
    </div>
  </section>

  {% if orcid_peer_reviews and orcid_peer_reviews.journals and orcid_peer_reviews.journals.size > 0 %}
    <aside class="service-ribbon" id="service" aria-label="期刊审稿列表">
      <div class="service-ribbon__label">
        <span class="service-ribbon__title">期刊审稿</span>
        <span class="service-ribbon__count">{{ orcid_peer_reviews.review_count }} 次 &middot; {{ orcid_peer_reviews.journal_count | default: orcid_peer_reviews.journals.size }} 刊</span>
      </div>
      <ul class="service-ribbon__list">
        {% for journal in orcid_peer_reviews.journals %}
          <li{% if forloop.index > 5 %} class="service-pill--extra"{% endif %}><a class="chip service-pill" href="{{ journal.url }}" target="_blank" rel="noopener"><span class="service-pill__label">{{ journal.title }}</span><span class="chip__count">{{ journal.review_count }}</span></a></li>
        {% endfor %}
          {% if orcid_peer_reviews.journals.size > 5 %}
            <li class="service-more"><button type="button" class="service-more__btn" data-service-more aria-expanded="false">另外 {{ orcid_peer_reviews.journals.size | minus: 5 }} 刊</button></li>
          {% endif %}
      </ul>
    </aside>
    <script>
      (function () {
        var ribbon = document.getElementById('service');
        var btn = ribbon && ribbon.querySelector('[data-service-more]');
        if (!btn) return;
        btn.addEventListener('click', function () {
          var open = ribbon.classList.toggle('is-open');
          btn.setAttribute('aria-expanded', open ? 'true' : 'false');
          btn.textContent = open ? '收起' : '另外 ' + (document.querySelectorAll('.service-pill--extra').length) + ' 刊';
        });
      })();
    </script>
  {% endif %}

  <section class="homepage-section" id="news">
    <div class="homepage-section__header">
      <div>
        <p class="homepage-eyebrow">02 / 学术动态</p>
        <h2>最新动态</h2>
      </div>
      <a class="homepage-section__link" href="/zh/life/">查看全部 &rarr;</a>
    </div>
    <ul class="news-list">
      {% include news-feed.html language=page.language limit=3 %}
    </ul>
  </section>

  {% assign all_works = site.data.publications.items %}
  {% assign academic_works = all_works | where_exp: "w", "w.type != 'software'" %}
  {% assign grant_count = site.data.publications.grants | size %}
  {% assign project_items = site.data.projects.items %}
  <section class="homepage-section" id="publications">
    <div class="homepage-section__header">
      <div>
        <p class="homepage-eyebrow">03 / 学术论文</p>
        <h2>精选论文</h2>
        <p class="homepage-section__meta">期刊 {{ academic_works | where: "type", "journal" | size }} 篇 &middot; 会议 {{ academic_works | where: "type", "conference" | size }} 篇 &middot; 预印本 {{ academic_works | where: "type", "preprint" | size }} 篇 &middot; 基金 {{ grant_count }} 项</p>
      </div>
      <div class="homepage-section__actions">
        <a class="homepage-section__link" href="/zh/publications/">全部论文 &rarr;</a>
        <a class="homepage-section__link" href="https://orcid.org/0000-0003-0000-9630#cy-works" target="_blank" rel="noopener">ORCID &#8599;</a>
        <a class="homepage-section__link" href="https://scholar.google.com/citations?hl=zh-CN&user=FaqCcFoAAAAJ" target="_blank" rel="noopener">Google Scholar &#8599;</a>
      </div>
    </div>

    {% include selected-publications.html language=page.language %}
  </section>

  <section class="homepage-section" id="projects">
    <div class="homepage-section__header">
      <div>
        <p class="homepage-eyebrow">04 / 开源与平台</p>
        <h2>系统与工具</h2>
        <p class="homepage-section__meta">{{ project_items | size }} 项系统与工具 &middot; {{ project_items | map: "category_en" | uniq | size }} 个类别 &middot; 始于 {{ site.data.projects.since }}</p>
      </div>
      <a class="homepage-section__link" href="/zh/projects/">查看全部 &rarr;</a>
    </div>

    {% assign home_projects = site.data.projects.items | where_exp: "p", "p.home_order" | sort: "home_order" %}
    <div class="project-grid">
      {% for p in home_projects %}
        <article class="project-card">
          <img class="project-card__media" src="{{ p.media.src }}" loading="lazy" decoding="async" alt="{% if page.language == 'zh' %}{{ p.media.alt_zh | default: p.title_zh }}{% else %}{{ p.media.alt_en | default: p.title_en }}{% endif %}">
          <div class="project-card__body">
            <div class="project-card__meta">0{{ forloop.index }} &middot; {% if page.language == 'zh' %}{{ p.home_meta_zh }}{% else %}{{ p.home_meta_en }}{% endif %}</div>
            <h3>{% if page.language == 'zh' %}{{ p.title_zh }}{% else %}{{ p.title_en }}{% endif %}{% if p.subtitle_en %} ({{ p.subtitle_en }}){% endif %}</h3>
            <p>{% if page.language == 'zh' %}{{ p.home_blurb_zh }}{% else %}{{ p.home_blurb_en }}{% endif %}</p>
            <div class="project-card__links">
              {% for link in p.links %}
                <a href="{{ link.url }}"{% if link.url contains "://" %} target="_blank" rel="noopener"{% endif %}>{% if page.language == 'zh' %}{{ link.label_zh | default: link.label_en }}{% else %}{{ link.label_en }}{% endif %} <span aria-hidden="true">&#8599;</span></a>
              {% endfor %}
            </div>
          </div>
        </article>
      {% endfor %}
    </div>
  </section>

  <section class="homepage-section homepage-contact" id="contact">
    <div class="contact-grid">
      <div class="contact-intro">
        <p class="homepage-eyebrow">05 / 联系</p>
        <h2>与我交流</h2>
        <p class="contact-intro__desc">欢迎就科研合作、学术报告与期刊审稿与我联系 &middot; 北京师范大学远程教育研究中心。</p>

        <div class="contact-links">
          <a class="contact-chip" href="mailto:jianjun.xiao@mail.bnu.edu.cn"><span class="contact-chip__k">邮箱</span><span class="contact-chip__v">jianjun.xiao@mail.bnu.edu.cn</span></a>
          <a class="contact-chip" href="https://scholar.google.com/citations?hl=zh-CN&user=FaqCcFoAAAAJ" target="_blank" rel="noopener"><span class="contact-chip__k">Scholar</span><span class="contact-chip__v">主页 &#8599;</span></a>
          <a class="contact-chip" href="https://orcid.org/0000-0003-0000-9630" target="_blank" rel="noopener"><span class="contact-chip__k">ORCID</span><span class="contact-chip__v">0000-0003-0000-9630</span></a>
          <a class="contact-chip" href="https://github.com/etShaw-zh" target="_blank" rel="noopener"><span class="contact-chip__k">GitHub</span><span class="contact-chip__v">@etShaw-zh</span></a>
          <a class="contact-chip" href="https://www.linkedin.com/in/%E5%BB%BA%E5%86%9B-%E8%82%96-2947a6380" target="_blank" rel="noopener"><span class="contact-chip__k">LinkedIn</span><span class="contact-chip__v">主页 &#8599;</span></a>
          <a class="contact-chip" href="https://rcde.bnu.edu.cn/" target="_blank" rel="noopener"><span class="contact-chip__k">机构</span><span class="contact-chip__v">远程教育研究中心 &#8599;</span></a>
        </div>

        <div class="contact-cv-links">
          <a class="homepage-button" href="/assets/pdf/Xiao_Jianjun_Resume_CN.pdf">中文简历</a>
          <a class="homepage-button homepage-button--secondary" href="/assets/pdf/Xiao_Jianjun_Resume_EN.pdf">English CV</a>
        </div>
      </div>

      <div class="visitor-map-card" id="visitors">
        <div class="visitor-map-card__head">
          <span class="visitor-map-card__label">访客地图 &middot; Flag Map</span>
          <a class="visitor-map-card__link" href="https://info.flagcounter.com/hnzv" target="_blank" rel="noopener">详情 &#8599;</a>
        </div>
        <a class="visitor-map-card__frame" href="https://info.flagcounter.com/hnzv" target="_blank" rel="noopener">
          <img src="https://s01.flagcounter.com/map/hnzv/size_l/txt_000000/border_CCCCCC/pageviews_1/viewers_3/flags_3/" width="450" height="211" loading="lazy" decoding="async" alt="Flag Counter 访客地图">
        </a>
      </div>
    </div>
  </section>
</div>
