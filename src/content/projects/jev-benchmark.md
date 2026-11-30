---
title: Benchmarking a decision model against frontier LLMs
summary: A Python eval harness comparing a small structured decision model with GPT-5.6 Terra and Claude Opus 5 on accuracy, latency and cost.
kind: Open source
period: "2026"
date: 2026-09-19
stack: [Python, OpenRouter, LLM evals, JSON schemas, Confidence routing]
metrics:
  - { value: "23 / 23", label: "checks passed" }
  - { value: "3–7.5×", label: "faster than the frontier models" }
  - { value: "35–190×", label: "cheaper per decision" }
repo: https://github.com/souvikr/jev-test
featured: true
order: 4
---

## The question

Many production LLM calls are not writing tasks. They are decisions: is this a refund request, which team should take this ticket, how urgent is it. Jev, TypeSafe's structured decision model, is built only for that. It does not generate text. You send it a state and a set of typed questions, and it returns typed answers with calibrated probabilities.

I wanted to know whether a model like that could replace a frontier LLM for routing and classification, and what it would cost to find out properly.

## The harness

- A thin client for OpenRouter's Decisions API.
- 17 test cases with 23 checks across the three question types: yes/no probability, single choice and score.
- A runner that checks expectations and prints a confidence band and the total cost.
- A benchmark that runs the same cases on general-purpose LLMs using JSON schemas, then compares latency, tokens, cost and accuracy.

## What came out

Jev passed **23 of 23** checks while running **3 to 7.5 times faster** and **35 to 190 times cheaper** than GPT-5.6 Terra and Claude Opus 5 on the same cases.

The practical pattern is confidence routing: let the small model decide when it is sure, and send only the uncertain cases to a larger model or a person.
