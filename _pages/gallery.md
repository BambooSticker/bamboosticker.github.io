---
layout: page
title: model gallery
permalink: /gallery/
description: mathematical models and interactive explainers from coursework, research, and self-study
nav: true
nav_order: 4
---

Explore interactive explainers and mathematical models. Open one to experiment with an idea or read its derivation and results. The notebooks are also on [GitHub](https://github.com/BambooSticker/Model-Gallery).

{% assign sorted_models = site.models | sort: "importance" %}

<ul class="model-list">
{% for model in sorted_models %}
<li class="model-row">
<a href="{{ model.url | relative_url }}">{{ model.title }}</a>
<p>{{ model.description }}</p>
</li>
{% endfor %}
</ul>
