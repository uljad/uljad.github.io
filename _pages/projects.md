---
layout: page
title: Projects
permalink: /projects/
description: These are some projects I have worked on.
nav: true
nav_order: 4
display_categories: [Engineering]
horizontal: false
---

<!-- pages/projects.md -->

<!-- Check my [undergraduate portfolio](https://uljad.com/first_react_portfolio/) for older ones. -->

<div class="projects">
{% if site.enable_project_categories and page.display_categories %}
  <!-- Display categorized projects -->
  {% for category in page.display_categories %}
  <a id="{{ category }}" href=".#{{ category }}">
    <h2 class="category">{{ category }}</h2>
  </a>
  {% assign categorized_projects = site.projects | where: "category", category %}
  {% assign sorted_projects = categorized_projects | sort: "importance" %}
  <!-- Generate cards for each project -->
  {% if page.horizontal %}
  <div class="container">
    <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>
  {% else %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
  {% endfor %}

{% else %}

<!-- Display projects without categories -->

{% assign sorted_projects = site.projects | sort: "importance" %}

  <!-- Generate cards for each project -->

{% if page.horizontal %}

  <div class="container">
    <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>
  {% else %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
{% endif %}
</div>

<div class="portfolio-link-section" style="text-align: center; margin-top: 3rem; padding: 2rem; background-color: var(--global-card-bg-color); border-radius: 8px; border: 1px solid var(--global-divider-color);">
  <h3 style="color: var(--global-text-color); margin-bottom: 1rem;">Previous Portfolio</h3>
  <p style="color: var(--global-text-color-light); margin-bottom: 1.5rem;">Check out my undergraduate portfolio with additional projects and detailed work.</p>
  <a href="https://uljad.com/first_react_portfolio/" target="_blank" rel="noopener noreferrer" 
     style="display: inline-block; padding: 0.75rem 1.5rem; background-color: var(--global-theme-color); color: white; text-decoration: none; border-radius: 6px; font-weight: 500; transition: all 0.2s ease;">
    View Old Portfolio
  </a>
</div>
