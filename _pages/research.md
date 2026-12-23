---
layout: page
permalink: /research/
title: Research
academic: true
nav: true
nav_order: 1
description: I study how models learn from noisy data and how the physics of a system can guide generation and control.
---

<nav class="research-index" aria-label="Research directions">
  {% for topic in site.data.research %}
    <a href="#{{ topic.id }}">{{ topic.title }}</a>
  {% endfor %}
</nav>
{% for topic in site.data.research %}
<section class="research-topic" id="{{ topic.id }}" aria-labelledby="{{ topic.id }}-heading">
  <h2 id="{{ topic.id }}-heading"><i class="ti ti-{{ topic.icon }}" aria-hidden="true"></i>{{ topic.title }}</h2>
  <p><strong>{{ topic.question }}</strong> {{ topic.overview }}</p>
  <ul class="topic-reading" aria-label="Related papers">
    {% for paper in topic.reading %}
      <li><a href="{{ '/publications/' | relative_url }}#{{ paper.key }}">{{ paper.label }}</a></li>
    {% endfor %}
  </ul>
</section>
{% endfor %}
