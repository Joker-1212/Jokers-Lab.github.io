---
layout: page
title: 学习与实验
home: true
---

<section class="home-hero" aria-labelledby="home-title">
  <img class="home-hero-image" src="{{ '/assets/matrix-hero.webp' | relative_url }}" alt="" width="1200" height="800" fetchpriority="high">
  <div class="home-hero-content">
    <h1 id="home-title">{{ page.title }}</h1>
    <p>梳理数学与算法基础，公开整理推导与题解，用矩阵乘法实验探索性能优化。</p>
    <a class="hero-button" href="{{ '/math-algorithm-study-plan.html' | relative_url }}">打开十周学习计划 <span aria-hidden="true">→</span></a>
  </div>
</section>

<nav class="home-links" aria-label="站点入口">
  <a class="home-card" href="{{ '/math-algorithm-study-plan.html' | relative_url }}">
    <span class="card-icon" aria-hidden="true">∑</span>
    <span class="card-arrow" aria-hidden="true">↗</span>
    <h2>数学与算法学习计划</h2>
    <p>按周勾选任务、记录学习笔记，随时导出进度。</p>
  </a>
  <a class="home-card" href="{{ '/notes/' | relative_url }}">
    <span class="card-icon card-icon-notes" aria-hidden="true">▤</span>
    <span class="card-arrow" aria-hidden="true">↗</span>
    <h2>公开笔记</h2>
    <p>按主题查阅公开整理的推导、题解和读书笔记。</p>
  </a>
  <a class="home-card" href="{{ '/projects/' | relative_url }}">
    <span class="card-icon card-icon-project" aria-hidden="true">⊞</span>
    <span class="card-arrow" aria-hidden="true">↗</span>
    <h2>矩阵乘法加速</h2>
    <p>查看项目进展、实验计划和公开的实验记录。</p>
  </a>
</nav>
