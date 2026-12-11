---
layout: default
title: 首页
---

<section class="hero" aria-labelledby="intro-title">
  <div class="hero-copy">
    <p class="eyebrow">个人博客 · 生活与思考</p>
    <h1 id="intro-title">记录此刻，<br><em>也记录慢慢生长的自己。</em></h1>
    <p class="hero-description">这里是 0671 的洞穴营地，用文字收集日常、愿望与偶然的灵感。</p>
  </div>
  <div class="hero-mark" aria-hidden="true">
    <img src="{{ '/assets/images/pixel-dog.svg' | relative_url }}" alt="">
  </div>
</section>

<section class="post-section" aria-labelledby="latest-title">
  <div class="section-heading">
    <h2 id="latest-title">最新文章</h2>
    <span class="section-line"></span>
  </div>

  <div class="post-list">
  {% assign published_posts = site.posts | where_exp: "post", "post.date <= site.time" %}
  {% if published_posts.size > 0 %}
    {% for post in published_posts %}
      <article class="post-card">
        <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%Y 年 %m 月 %d 日" }}</time>
        <div>
          <h3>
            <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
            {% if post.kind %}
              <span class="post-kind">{{ post.kind | replace: "long-read", "长文" | replace: "essay", "随笔" | replace: "note", "短记" }}</span>
            {% endif %}
          </h3>
          {% if post.excerpt %}
            <p>{{ post.excerpt | strip_html | truncate: 120 }}</p>
          {% endif %}
        </div>
        <a class="post-arrow" href="{{ post.url | relative_url }}" aria-label="阅读 {{ post.title }}">→</a>
      </article>
    {% endfor %}
  {% else %}
    <p class="empty-state">第一篇文章正在酝酿中。</p>
  {% endif %}
  </div>
</section>
