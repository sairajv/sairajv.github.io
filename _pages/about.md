---
permalink: /
title: "About"
redirect_from: 
  - /about/
  - /about.html
---

<section class="intro">
<div markdown="1">

# Sairaj Voruganti

Ph.D. student in Computer Science, Princeton University
{: .role}

I am a 1st year Ph.D. student in Computer Science at Princeton University, advised by [Prof. Jialin Ding](https://www.cs.princeton.edu/~jd7765). My research is at the intersection of AI and data systems, with a focus on making both more efficient. I have worked on vector search, LLM-powered relational queries, agentic search/adaptive retrieval, and KV cache management for LLM serving.

Previously, I completed my MMath in Computer Science at the University of Waterloo in the Data Systems Group, where I worked with [Prof. M. Tamer Özsu](https://cs.uwaterloo.ca/~tozsu/) on MIRAGE-ANNS, a new graph-based vector index, and was a finalist for the Alumni Gold Medal. I have also spent time at Microsoft Research working with the DiskANN team on retrieval subagents, at NetApp, building a KV cache manager for LLM serving, and at AWS Redshift as a software engineer. I received my B.S. in Computer Science and Statistics from the University of Illinois at Urbana-Champaign.

<p class="links">
  <a href="mailto:{{ site.author.email }}">Email</a>
  <a href="{{ site.author.googlescholar }}">Google Scholar</a>
  <a href="https://www.linkedin.com/in/{{ site.author.linkedin }}">LinkedIn</a>
  <a href="https://github.com/{{ site.author.github }}">GitHub</a>
</p>

</div>
<img src="/images/{{ site.author.avatar }}" alt="Sairaj Voruganti" class="intro-photo">
</section>

## News

* **Aug 2026** Started my Ph.D. at Princeton University
* **Jun 2026** Joined Microsoft Research as a Research Intern with the DiskANN team
* **Sep 2025** *Research Challenges in Relational Database Management Systems for LLM Queries* appeared at AIDB@VLDB
* **Jun 2025** *MIRAGE-ANNS* appeared at SIGMOD
* **May 2025** Completed my MMath at the University of Waterloo and joined NetApp
{: .news}

## Publications

<ul class="entries">
{% for post in site.publications reversed %}{% include pub-entry.html %}{% endfor %}
</ul>

## Awards

* Finalist, Alumni Gold Medal, University of Waterloo (one of three Master's students university-wide)
* Best Intern Project Award, Equinix (2017)

## Teaching

* Introduction to Database Management (CS 348), Teaching Assistant, University of Waterloo
* Programming Principles (CS 137), Teaching Assistant, University of Waterloo
