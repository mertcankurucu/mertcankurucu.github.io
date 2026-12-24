---
layout: page
permalink: /research/
title: Research
academic: true
nav: true
nav_order: 1
description: >-
  My research focuses on generative models, particularly flow matching. I study how the quality of training
  data affects generalization and how knowledge of a physical system can guide learning.
---

<div class="research-layout">
  {% include research_index.liquid %}
  <div class="research-content">
    {% for track in site.data.research.tracks %}
      {% assign heading = track.id | append: '-heading' %}
      {% assign heading = track.heading_id | default: heading %}
      <section class="research-topic" id="{{ track.id }}" aria-labelledby="{{ heading }}">
        <h2 id="{{ heading }}"><span class="topic-code">{{ track.code }}</span> {{ track.title }}</h2>
        <p>{{ track.overview }}</p>
        <div class="research-interest">
          <h3>Future directions</h3>
          <p>{{ track.interest }}</p>
        </div>
        {% include research_papers.liquid keys=track.reading %}
      </section>
    {% endfor %}
    <section class="research-applications" aria-labelledby="applications-title">
      <h2 id="applications-title">Applications</h2>
      {% for application in site.data.research.applications %}
        <section id="{{ application.id }}" aria-labelledby="{{ application.id }}-heading">
          <h3 id="{{ application.id }}-heading"><span class="topic-code">{{ application.code }}</span> {{ application.title }}</h3>
          <p>{{ application.overview }}</p>
          {% include research_papers.liquid keys=application.reading %}
        </section>
      {% endfor %}
    </section>
  </div>
</div>
