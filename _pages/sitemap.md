---
layout: archive
title: "Sitemap"
permalink: /sitemap/
author_profile: true
description: "Sitemap of Haolin Guo's site — all pages and publications."
sitemap: false
---

{% include base_path %}

A list of all the pages and publications on this site. For crawlers, there is an [XML version]({{ base_path }}/sitemap.xml) available as well.
<h2>Pages</h2>
<ul class="sitemap-list">
{% for page in site.pages %}{% if page.title and page.sitemap != false and page.url != "/cv-json/" %}<li><a href="{{ page.url }}">{{ page.title }}</a></li>{% endif %}{% endfor %}
</ul>
{% for collection in site.collections %}{% if collection.output and collection.docs.size > 0 %}
<h2>{{ collection.label | capitalize }}</h2>
<ul class="sitemap-list">
{% for doc in collection.docs %}<li><a href="{{ doc.url }}">{{ doc.title | strip_html }}</a></li>{% endfor %}
</ul>
{% endif %}{% endfor %}
