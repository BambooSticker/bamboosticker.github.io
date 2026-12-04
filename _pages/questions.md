---
layout: page
title: questions
permalink: /questions/
description: things I asked AI models out of curiosity
nav: true
nav_order: 6
---

{% assign sorted_questions = site.questions | sort: "date" | reverse %}
{% for q in sorted_questions %}
- [{{ q.title }}]({{ q.url | relative_url }}), {{ q.date | date: "%B %-d, %Y" }}
{% endfor %}
