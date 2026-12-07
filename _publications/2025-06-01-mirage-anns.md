---
title: "MIRAGE-ANNS: Mixed Approach Graph-based Indexing for Approximate Nearest Neighbor Search"
collection: publications
category: conferences
permalink: /publication/mirage-anns
date: 2025-06-01
venue: 'SIGMOD 2025'
venue_full: 'Proceedings of the ACM on Management of Data, 3(3), June 2025'
authors: '<strong>Sairaj Voruganti</strong>, M. Tamer Özsu'
excerpt: 'A graph-based vector index that is constructed up to 6x faster than the state of the art while improving search throughput by up to 2x.'
cite_key: mirage-anns
openalex: 'doi:10.1145/3725325'
links:
  - label: Paper
    url: https://doi.org/10.1145/3725325
  - label: Thesis
    url: https://uwspace.uwaterloo.ca/items/1bbb8dde-8b3f-4b8c-92fa-5bb25266895e
bibtex: |
  @article{voruganti2025mirage,
    author  = {Voruganti, Sairaj and {\"O}zsu, M. Tamer},
    title   = {{MIRAGE-ANNS}: Mixed Approach Graph-based Indexing for Approximate Nearest Neighbor Search},
    journal = {Proceedings of the ACM on Management of Data},
    volume  = {3},
    number  = {3},
    year    = {2025},
    doi     = {10.1145/3725325}
  }
---

MIRAGE-ANNS is a graph-based vector index for approximate nearest neighbor search. It is constructed up to 6x faster than the current state-of-the-art solution, while improving search performance (queries per second) by up to 2x. The index is integrated into the FAISS (Facebook AI Similarity Search) library in C++.
