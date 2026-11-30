---
title: An agentic toolkit 25 bank engineers use every day
summary: Custom agents, Claude Skills and MCP servers that carry a ticket from a Confluence requirement to design, code, tests and tracking, inside a regulated bank.
kind: Case study
context: Standard Chartered
period: 2024 – now
date: 2026-11-01
stack: [Claude, Claude Skills, Custom agents, MCP servers, Python, Azure DevOps, Confluence, GitHub Copilot agent mode]
metrics:
  - { value: "2 → 5", label: "tickets per developer, per sprint" }
  - { value: "3×", label: "faster design turnaround" }
  - { value: "80%+", label: "of drafts accepted after light edits" }
  - { value: "< 1 hr", label: "pull-request review, down from 2 days" }
featured: true
order: 1
---

## The starting point

The team maintains the platform that distributes market and reference data across the bank. Much of it runs on a proprietary platform with its own formula language, which general-purpose AI models know little about. Design, development and review were done by hand.

## What I built

I introduced AI into the team's repository in three steps.

1. **Manual to retrieval.** A RAG set-up, so answers were grounded in the team's own material instead of the model's guesses.
2. **Retrieval to skills.** Ten Claude Skills and a set of Python MCP servers that teach Claude the bank's proprietary platform.
3. **Skills to agents.** Four custom agents chained end to end. A requirement in Confluence becomes a draft design, then code, then tests, then tracked work items in Azure DevOps. A separate review agent, built on the Azure DevOps MCP server, handles the first pass on pull requests.

People stay in charge of every hand-off. Agents draft; engineers approve.

## Getting it adopted

A toolkit nobody uses is a demo. I run four training sessions a month for developers, QA engineers and business analysts, so the whole delivery chain learns the workflow.

## Results

- All **25 engineers** on the team use the toolkit daily.
- Output rose from **2 to 5 tickets** per developer per sprint.
- Design turnaround is **3× faster**.
- **100+ tickets** have been turned into draft designs and change requests, with more than **80% accepted** after light edits.
- Pull-request review dropped from **2 days to under an hour**.

The bank's code is proprietary, so none of it appears here. For an open example of the same spec-first, multi-agent way of working, see the [PDaC starter kit](/projects/pdac-starter-kit/).
