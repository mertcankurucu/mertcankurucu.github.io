---
layout: page
permalink: /research/
title: Research
academic: true
nav: true
nav_order: 1
description: I study how models learn from imperfect data and how knowledge of physical systems can guide generation, forecasting, and control.
---

<div class="research-index">
  <nav aria-labelledby="tracks-heading">
    <h2 id="tracks-heading">Research tracks</h2>
    {% for topic in site.data.research %}
      <a href="#{{ topic.id }}">{{ topic.title }}</a>
    {% endfor %}
  </nav>
  <nav aria-labelledby="applications-heading">
    <h2 id="applications-heading">Papers by application</h2>
    {% for topic in site.data.research %}
      {% for paper in topic.reading %}
        {% if paper.application %}
          <a href="{{ '/publications/' | relative_url }}#{{ paper.key }}">{{ paper.application }}</a>
        {% endif %}
      {% endfor %}
    {% endfor %}
  </nav>
</div>
{% for topic in site.data.research %}
<section class="research-topic" id="{{ topic.id }}" aria-labelledby="{{ topic.id }}-heading">
  <h2 id="{{ topic.id }}-heading"><i class="ti ti-{{ topic.icon }}" aria-hidden="true"></i>{{ topic.title }}</h2>
  <p>{{ topic.overview }}</p>
  <p><strong>{{ topic.interest }}</strong></p>
  <ul class="topic-reading" aria-label="Related papers">
    {% for paper in topic.reading %}
      <li><a href="{{ '/publications/' | relative_url }}#{{ paper.key }}">{{ paper.label }}</a></li>
    {% endfor %}
  </ul>
</section>
{% endfor %}
