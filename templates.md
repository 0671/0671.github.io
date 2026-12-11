---
layout: default
title: 写作模板
permalink: /templates/
---

<section class="templates-page">
  <header class="templates-header">
    <p class="eyebrow">写作工具箱</p>
    <h1>从一个小小的提纲开始。</h1>
    <p>复制对应模板到 `_posts/` 下的新 Markdown 文件，填写标题、日期和正文，就可以开始写作。文章类型用 `kind` 标记：`long-read`、`essay` 或 `note`。</p>
  </header>

  <nav class="template-nav" aria-label="模板目录">
    <a href="#long-read">长文</a>
    <a href="#essay">随笔</a>
    <a href="#note">短记</a>
  </nav>

  <article class="template-card" id="long-read">
    <p class="eyebrow">01 · 深入展开</p>
    <h2>长文</h2>
    <p>适合完整讲清一个主题、经验或观点。先提出问题，再分段展开，最后收束到读者可以带走的结论。</p>
    <pre><code>---
layout: post
title: "写下一个清晰具体的标题"
date: YYYY-MM-DD
kind: long-read
---

用一两句话说明：这篇文章要回答什么问题？

## 从这里开始

从一个具体场景、问题或观察切入。

## 展开你的主要观点

### 第一个重点

补充事实、经历或例子。

### 第二个重点

继续解释它为什么重要。

## 回到最初的问题

总结你的发现，或留下一个值得继续思考的问题。</code></pre>
  </article>

  <article class="template-card" id="essay">
    <p class="eyebrow">02 · 记录感受</p>
    <h2>随笔</h2>
    <p>适合从一件小事或一个念头出发，记录当时的感受与联想。不必强行总结，让文字自然停在合适的地方。</p>
    <pre><code>---
layout: post
title: "给此刻的心情起个名字"
date: YYYY-MM-DD
kind: essay
---

今天发生了一件小事。

先写下那个画面：当时在哪里，周围有什么，你注意到了什么？

这让我想起……

我原本以为……后来发现……

写到这里，心里留下的是……</code></pre>
  </article>

  <article class="template-card" id="note">
    <p class="eyebrow">03 · 随手记下</p>
    <h2>短记</h2>
    <p>适合保存一个瞬间、一句话或突然冒出的想法。短一点就好，重点是及时记下来。</p>
    <pre><code>---
layout: post
title: "一句话概括这条短记"
date: YYYY-MM-DD
kind: note
---

今天的一个瞬间 / 想法：

它让我想到：</code></pre>
  </article>
</section>
