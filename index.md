---
layout: default
title: 首页
---

{% assign published_posts = site.posts | where_exp: "post", "post.date <= site.time" %}

<section class="hero" aria-labelledby="intro-title">
  <div class="hero-copy">
    <p class="eyebrow">营地日志 · NO. 0671</p>
    <h1 id="intro-title">记录此刻，<br><em>也记录慢慢生长的自己。</em></h1>
    <p class="hero-description">这里是 0671 的小小营地，收集日常、愿望与偶然的灵感。</p>
    <div class="camp-hud" aria-label="营地状态">
      <span class="hud-status"><span class="campfire-light" aria-hidden="true"></span>营火已点亮</span>
      <span>日志存档 <strong>{{ published_posts.size }}</strong></span>
      <span class="hud-coordinate">CAMP · 0671</span>
      <span class="hud-doodle" data-daily-decoration aria-live="polite">
        <span class="hud-doodle-icon" data-decoration-icon aria-hidden="true">✦</span>
        <span class="visually-hidden" data-decoration-kicker>今日营地装饰</span>
        <strong data-decoration-title>正在装点今日营地</strong>
        <span class="visually-hidden" data-decoration-meta>每日更新</span>
      </span>
    </div>
  </div>
  <div class="hero-mark" aria-hidden="true">
    <img
      src="{{ '/assets/images/camp-scene.svg' | relative_url }}"
      data-theme-image
      data-dark-src="{{ '/assets/images/camp-scene.svg' | relative_url }}"
      data-light-src="{{ '/assets/images/camp-scene-day.svg' | relative_url }}"
      alt="">
    <img
      class="hero-doodle-art"
      data-doodle-image
      data-doodle-base="{{ '/assets/images/doodles/' | relative_url }}"
      src="{{ '/assets/images/doodles/winter.svg' | relative_url }}"
      alt="">
    <img
      class="hero-doodle-art hero-doodle-art-secondary"
      data-secondary-doodle-image
      data-doodle-base="{{ '/assets/images/doodles/' | relative_url }}"
      hidden
      alt="">
  </div>
</section>

<section class="post-section" aria-labelledby="latest-title">
  <div class="section-heading">
    <h2 id="latest-title">最新文章</h2>
    <span class="section-line"></span>
  </div>

  <div class="post-list">
  {% include post-list.html posts=published_posts empty_message="第一篇文章正在酝酿中。" %}
  </div>
</section>
