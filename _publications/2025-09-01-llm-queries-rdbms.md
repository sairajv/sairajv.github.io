---
title: "Research Challenges in Relational Database Management Systems for LLM Queries"
collection: publications
category: workshops
permalink: /publication/llm-queries-rdbms
date: 2025-09-01
venue: 'AIDB @ VLDB 2025'
venue_full: '6th International Workshop on Applied AI for Database Systems and Applications (AIDB), at VLDB 2025'
authors: 'Kerem Akillioglu, Anurag Chakraborty, <strong>Sairaj Voruganti</strong>, M. Tamer Özsu'
excerpt: 'An early look at SQL queries that invoke LLMs, exposing three main issues: enforcing structured outputs, optimizing resource utilization, and improving query planning.'
cite_key: llm-queries-rdbms
openalex: 'doi:10.48550/arXiv.2508.20912'
links:
  - label: arXiv
    url: https://arxiv.org/abs/2508.20912
bibtex: |
  @inproceedings{akillioglu2025llmqueries,
    author    = {Akillioglu, Kerem and Chakraborty, Anurag and Voruganti, Sairaj and {\"O}zsu, M. Tamer},
    title     = {Research Challenges in Relational Database Management Systems for {LLM} Queries},
    booktitle = {6th International Workshop on Applied AI for Database Systems and Applications (AIDB), at VLDB},
    year      = {2025},
    eprint    = {2508.20912},
    archivePrefix = {arXiv}
  }
---

Companies such as Amazon, Databricks, Google, and Snowflake now offer LLM invocation directly within SQL, but open-source solutions have limited functionality and poor performance. This paper is an early exploration of two open-source systems and one enterprise platform, using five representative queries to expose functional, performance, and scalability limits in today's SQL-invoked LLM integrations.

We identify three main issues: enforcing structured outputs, optimizing resource utilization, and improving query planning. Initial solutions show that tighter integration of LLM and DBMS is the key to scalable and efficient processing of LLM queries.
