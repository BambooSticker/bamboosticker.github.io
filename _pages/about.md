---
layout: about
title: about
permalink: /
subtitle: Ph.D. Student · <a href='https://cbe.princeton.edu/'>Chemical and Biological Engineering</a> · Princeton University

selected_papers: false # includes a list of papers marked as "selected={true}"
social: false # the icons are placed in the page body, below the portrait

announcements:
  enabled: false # includes a list of news items

latest_posts:
  enabled: false # includes a list of the latest blog posts
---

<div class="home-intro" markdown="1">

<div class="portrait-block">
<label class="portrait">
<input type="checkbox" class="portrait-toggle" aria-label="Show the original photo">
<img class="portrait-dither" src="{{ '/assets/pixel/portrait-dither.png' | relative_url | bust_file_cache }}" width="200" height="250" alt="Portrait of Zhe Li">
<img class="portrait-photo" src="{{ '/assets/pixel/portrait-photo.webp' | relative_url | bust_file_cache }}" width="200" height="250" alt="">
</label>
<div class="portrait-info">
<div class="social"><div class="contact-icons">{% social_links %}</div></div>
<address>
Department of Chemical and Biological Engineering<br>
Princeton University<br>
Princeton, NJ 08544
</address>
</div>
</div>

<div class="home-text" markdown="1">

I am a Ph.D. student in [Chemical and Biological Engineering](https://cbe.princeton.edu/) at Princeton University, advised by [Prof. Christos Maravelias](https://cbe.princeton.edu/people/christos-maravelias). My research lies at the intersection of **machine learning**, **large-scale optimization**, and **model-based control**, with the goal of building adaptive decision-making tools for complex process systems under uncertainty.

Before Princeton, I received an M.Sc. in Data Science for Chemical Engineering from the University of Minnesota and a B.Eng. in Chemical Engineering and Management from East China University of Science and Technology.

</div>

</div>

<div class="terrain" aria-hidden="true"><canvas id="terrain"></canvas></div>
<script defer src="{{ '/assets/js/terrain.js' | relative_url | bust_file_cache }}"></script>
