---
layout: home
title: about
permalink: /
name_zh: 李喆
subtitle: Ph.D. Student · <a href='https://cbe.princeton.edu/'>Chemical and Biological Engineering</a> · Princeton University
---

<div class="home-intro" markdown="1">

<div class="portrait-block">
<label class="portrait">
<input type="checkbox" class="portrait-toggle" aria-label="Show the original photo">
<img class="portrait-dither" src="{{ '/assets/pixel/portrait-dither.png' | relative_url | bust_file_cache }}" width="200" height="250" alt="Portrait of Zhe Li">
<img class="portrait-photo" src="{{ '/assets/pixel/portrait-photo.webp' | relative_url | bust_file_cache }}" width="200" height="250" alt="">
</label>
{%- comment -%} The theme titles each icon after its setting's name ("Github username"); show the site's name instead. {%- endcomment -%}
{%- capture social_icons %}{% social_links %}{% endcapture -%}
<div class="social"><div class="contact-icons">{{ social_icons | replace: "title='Scholar userid'", "title='Google Scholar'" | replace: "title='Github username'", "title='GitHub'" | replace: "title='Linkedin username'", "title='LinkedIn'" }}</div></div>
</div>

<div class="home-text" markdown="1">

I am a Ph.D. student in [Chemical and Biological Engineering](https://cbe.princeton.edu/) at Princeton University, advised by [Prof. Christos Maravelias](https://cbe.princeton.edu/people/christos-maravelias). My research lies at the intersection of **machine learning**, **large-scale optimization**, and **model-based control**, with the goal of building adaptive decision-making tools for complex process systems under uncertainty.

Before Princeton, I received an M.Sc. in Data Science for Chemical Engineering from the University of Minnesota and a B.Eng. in Chemical Engineering and Management from East China University of Science and Technology.

</div>

</div>

<section class="home-questions" id="questions" aria-labelledby="questions-title">
<div class="questions-head">
<h2 id="questions-title"><svg class="pixel-mark" viewBox="0 0 6 7" width="18" height="21" aria-hidden="true"><path d="M1 0h4v1H1zM0 1h2v1H0zM4 1h2v2H4zM3 3h2v1H3zM2 4h2v1H2zM2 6h2v1H2z"/></svg>Questions I asked LLMs for fun</h2>
<p>“Knowledge builds up, like compound interest.” — Warren Buffett</p>
</div>
<ul class="model-list">
{%- assign sorted_questions = site.questions | sort: "date" | reverse -%}
{%- for q in sorted_questions %}
<li class="model-row">
<a href="{{ q.url | relative_url }}">{{ q.title }}</a>
<time datetime="{{ q.date | date: "%Y-%m-%d" }}">{{ q.date | date: "%b %-d, %Y" }}</time>
<p>{{ q.description }}</p>
</li>
{%- endfor %}
</ul>
</section>

<div class="terrain" aria-hidden="true"><canvas id="terrain"></canvas></div>
<script defer src="{{ '/assets/js/terrain.js' | relative_url | bust_file_cache }}"></script>
