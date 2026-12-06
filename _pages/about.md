---
permalink: /
title: "About"
description: "Sairaj Voruganti is a Ph.D. student in Computer Science at Princeton University, working on data systems and AI."
redirect_from: 
  - /about/
  - /about.html
---

<section class="hero">
<div class="hero-text" markdown="1">

# Sairaj Voruganti

Ph.D. student in Computer Science, Princeton University
{: .role}

I am a 1st year Ph.D. student in Computer Science at Princeton University, advised by [Prof. Jialin Ding](https://www.cs.princeton.edu/~jd7765). My research is at the intersection of AI and data systems, with a focus on making both more efficient. I have worked on vector search, LLM-powered relational queries, agentic search/adaptive retrieval, and KV cache management for LLM serving.

Previously, I completed my MMath in Computer Science at the University of Waterloo in the Data Systems Group, where I worked with [Prof. M. Tamer Özsu](https://cs.uwaterloo.ca/~tozsu/) on MIRAGE-ANNS, a new graph-based vector index, and was a finalist for the Alumni Gold Medal. I have also spent time at Microsoft Research working with the DiskANN team on retrieval subagents, at NetApp, building a KV cache manager for LLM serving, and at AWS Redshift as a software engineer. I received my B.S. in Computer Science and Statistics from the University of Illinois at Urbana-Champaign.

<ul class="links">
  <li><a href="mailto:{{ site.author.email }}">Email</a></li>
  <li><a href="{{ site.author.googlescholar }}">Google Scholar<span aria-hidden="true"> &nearr;</span></a></li>
  <li><a href="https://github.com/{{ site.author.github }}">GitHub<span aria-hidden="true"> &nearr;</span></a></li>
  <li><a href="https://www.linkedin.com/in/{{ site.author.linkedin }}">LinkedIn<span aria-hidden="true"> &nearr;</span></a></li>
</ul>

</div>
<img src="/images/{{ site.author.avatar }}" alt="Portrait of Sairaj Voruganti" class="hero-photo" width="644" height="644">
</section>

<section id="news" class="section" markdown="1">

## News

* **Aug 2026** Started my Ph.D. at Princeton University
* **Jun 2026** Joined Microsoft Research as a Research Intern with the DiskANN team
* **Sep 2025** *Research Challenges in Relational Database Management Systems for LLM Queries* appeared at AIDB@VLDB
* **Jun 2025** *MIRAGE-ANNS* appeared at SIGMOD
* **May 2025** Completed my MMath at the University of Waterloo and joined NetApp
{: .rows}

</section>

<section id="publications" class="section">
<h2>Publications</h2>
<ul class="pubs">
{% for post in site.publications reversed %}{% include pub-entry.html %}{% endfor %}
</ul>
</section>

<section id="awards" class="section" markdown="1">

## Awards

* **Waterloo** Finalist, Alumni Gold Medal (one of three Master's students university-wide)
* **Equinix** Best Intern Project Award, 2017
{: .rows}

</section>

<section id="teaching" class="section" markdown="1">

## Teaching

* **CS 348** Introduction to Database Management. Teaching Assistant, University of Waterloo
* **CS 137** Programming Principles. Teaching Assistant, University of Waterloo
{: .rows}

</section>
