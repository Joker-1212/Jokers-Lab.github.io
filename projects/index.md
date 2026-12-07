---
layout: page
title: 项目
permalink: /projects/
---

## 矩阵乘法加速

<p class="project-status">项目状态 <strong>{{ site.data.matmul.status | escape }}</strong></p>

计划以朴素矩阵乘法为基线，比较循环重排和分块实现，观察矩阵形状与数据复用对运行时间的影响。每组实验将记录提交版本、矩阵形状、数据类型、硬件、编译选项和对照实现。

{% assign repo = site.data.matmul.repository | default: '' | strip %}
{% if repo != '' %}
<div class="project-repository">
  <p><a href="https://github.com/{{ repo | escape }}">源代码与复现说明</a> · <a href="https://github.com/{{ repo | escape }}/commits">提交记录</a></p>
  <p id="matmul-activity" data-repository="{{ repo | escape }}" aria-live="polite">打开提交记录可查看最近提交。</p>
</div>
<script defer src="{{ '/assets/matmul.js' | relative_url }}"></script>
{% endif %}

{% assign experiments = site.notes | where: 'project', 'matmul' | sort: 'date' | reverse %}
{% if experiments.size > 0 %}
## 实验笔记

{% include note-list.html entries=experiments %}
{% endif %}
