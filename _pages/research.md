---
layout: page
permalink: /research/
title: Research
academic: true
nav: true
nav_order: 1
description: I study how models learn from imperfect data and how knowledge of physical systems can guide generation, forecasting, and control.
---

{% assign research = site.data.research %}

<div class="research-index">
  <nav aria-labelledby="tracks-heading">
    <h2 id="tracks-heading">Research tracks</h2>
    {% for track in research.tracks %}
      <a href="#{{ track.id }}">{{ track.title }}</a>
    {% endfor %}
  </nav>
  <nav aria-labelledby="applications-heading">
    <h2 id="applications-heading">Applications</h2>
    {% for application in research.applications %}
      <a href="#{{ application.id }}">{{ application.title }}</a>
    {% endfor %}
  </nav>
</div>

{% for track in research.tracks %}
{% assign heading = track.id | append: '-heading' %}
{% assign heading = track.heading_id | default: heading %}

<section class="research-topic" id="{{ track.id }}" aria-labelledby="{{ heading }}">
  <h2 id="{{ heading }}"><i class="ti ti-{{ track.icon }}" aria-hidden="true"></i>{{ track.title }}</h2>
  <p>{{ track.overview }}</p>
  <p><strong>{{ track.interest }}</strong></p>
  {% include research_papers.liquid keys=track.reading %}
</section>
{% endfor %}

<section class="research-applications" aria-labelledby="applications-title">
  <h2 id="applications-title">Applications</h2>
  {% for application in research.applications %}
    <section id="{{ application.id }}" aria-labelledby="{{ application.id }}-heading">
      <h3 id="{{ application.id }}-heading">{{ application.title }}</h3>
      <p>{{ application.overview }}</p>
      {% include research_papers.liquid keys=application.reading %}
    </section>
  {% endfor %}
</section>
