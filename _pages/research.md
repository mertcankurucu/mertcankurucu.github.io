---
layout: page
permalink: /research/
title: Research
academic: true
nav: true
nav_order: 1
description: >-
  My research focuses on generative modeling and learning under imperfect supervision.
  I study how models generalize from limited or unreliable data and how physical principles
  can guide learning. I apply these ideas to problems ranging from the control of dynamical
  systems to molecular modeling in the life sciences.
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
