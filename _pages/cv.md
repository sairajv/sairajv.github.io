---
layout: archive
title: "CV"
permalink: /cv/
author_profile: true
redirect_from:
  - /resume
---

{% include base_path %}

Education
======
* **Ph.D. in Computer Science**, Princeton University, Aug 2026 – Aug 2030 (expected)
  * Working at the intersection of AI and systems, advised by [Prof. Jialin Ding](https://www.cs.princeton.edu/~jd7765)
  * Coursework: Foundational Papers in Networks and Operating Systems, Information Theory and Applications
* **MMath in Computer Science**, University of Waterloo, Sept 2023 – May 2025
  * Thesis: MIRAGE-ANNS: Mixed Approach Graph-based Indexing for Approximate Nearest Neighbor Search
  * Coursework: Disaggregated and Heterogeneous Computing Platforms, Software Engineering for Big Data and AI, Model Serving Systems for AI, Trust Modeling, Explainability and Online Social Networks
* **B.S. in Computer Science and Statistics**, University of Illinois at Urbana-Champaign, Sept 2016 – May 2021
  * Coursework: Data Structures, Databases, Computer Architecture, Software Design, Systems Programming, Numerical Methods, Statistical Analysis

Experience
======
* **Research Assistant**, Princeton University, Princeton, NJ (June 2026 – Aug 2026)
  * Worked with [Prof. Jialin Ding](https://www.cs.princeton.edu/~jd7765) on problems in data systems and AI.

* **Research Intern**, Microsoft Research, Remote (June 2026 – Aug 2026)
  * Worked with the DiskANN team on retrieval subagents, identifying ideal context management strategies and methods to maximize final answer accuracy.
  * Investigated a new method in total-recall search, outperforming existing static retrievers on queries requiring *all* relevant results, not just the top-*k*.

* **Research Assistant**, University of Waterloo, Waterloo, ON (Feb 2023 – May 2026)
  * Developed a novel graph-based vector index that is constructed up to 6x faster than the current state-of-the-art solution, while improving search performance (queries per second) by up to 2x (SIGMOD 2025).
  * Integrated the index into the popular FAISS (Facebook AI Similarity Search) library using C++.
  * Identified LLM inference bottlenecks in AI SQL queries, where an LLM call can be invoked inside a SQL statement (published in the AIDB@VLDB workshop).

* **Software Engineer (Research Focused)**, NetApp, San Jose, CA (May 2025 – Aug 2025)
  * First engineer designing and building NetApp's KV Cache Manager to offload KV cache efficiently onto SSD.
  * Patent pending based on the RAG optimizations implemented.
  * Led bi-weekly meetings with the Nvidia Dynamo team on NetApp's behalf to collaborate on the KV cache offloading scenario.
  * Implemented session-based prefetching for multi-turn chat scenarios, helping to reduce cold start times in LLM serving.
  * Implemented RAG-specific optimizations to improve storage efficiency.
  * Tools used: vLLM, LMCache

* **Software Engineer**, AWS Redshift, East Palo Alto, CA (Aug 2021 – Dec 2022)
  * Owned Restartless Resume, a project that reduced AWS Redshift cluster resume times from minutes to seconds, by writing storage layer code in C and working with other teams within Redshift.
  * Owned and developed an offline tool to dump internal storage contents, making it easier for developers to debug fleet issues.
  * Fixed memory leaks in existing CppUnit tests and helped kick-start the migration of tests to the GUnit framework, making unit tests easier to write.
  * Participated solo in many on-calls, helping debug customer issues in the fleet and deploy the Redshift product in the AWS cloud.

* **Software Engineering Intern**, Equinix, Sunnyvale, CA (Jun 2019 – Aug 2019)
  * Developed an identity management blockchain proof of concept in Python using Hyperledger Fabric.
  * Outlined use cases for Equinix to use identity management in data centers to improve security and easily onboard customers.

* **Software Engineering Intern**, Equinix, Sunnyvale, CA (Jun 2018 – Aug 2018)
  * Developed the Equinix Timing Service, which provides a software-based time synchronization solution for Linux servers.
  * Worked extensively with device drivers in C, mostly for hardware time-stamping using NICs.
  * Research based on this project was presented at the ISTF conference.

* **Software Engineering Intern**, Equinix, Redwood City, CA (Jun 2017 – Aug 2017)
  * Created a visualization tool to show new markets for the company to build data centers in, based on latency requirements from emerging technologies such as autonomous driving and 5G.
  * Used scikit-learn to create a machine learning model to predict employee attrition.
  * Won the best intern project award for my work during this summer.

Publications
======
  <ul>{% for post in site.publications reversed %}
    {% include archive-single-cv.html %}
  {% endfor %}</ul>

Awards
======
* Finalist, Alumni Gold Medal, University of Waterloo (one of three Master's students university-wide)
* Best Intern Project Award, Equinix (2017)

Technologies
======
* **Languages:** C++, C, Java, Python, SQL
* **Technologies:** AWS, Linux, Git
