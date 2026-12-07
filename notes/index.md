---
layout: page
title: 公开笔记
permalink: /notes/
---

{% assign groups = site.notes | group_by: 'topic' | sort: 'name' %}
{% for group in groups %}
## {{ group.name | escape }}

{% assign entries = group.items | sort: 'date' | reverse %}
{% include note-list.html entries=entries %}
{% else %}
第一篇公开笔记整理后会出现在这里。
{% endfor %}
