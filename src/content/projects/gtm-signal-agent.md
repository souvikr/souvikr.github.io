---
title: GTM signal-to-outbound agent
summary: A pipeline that finds buying signals on Hacker News, scores them against an ideal customer profile, drafts outreach and queues it for a human to approve.
kind: Open source
context: Scale Intelligence
period: "2026"
date: 2026-07-20
stack: [Python, MCP server, GPT-4o, GPT-4o-mini, Structured outputs]
metrics:
  - { value: "0", label: "messages sent without human review" }
repo: https://github.com/souvikr/gtm-first-build
order: 6
---

## The flow

Signal, score, enrich, draft, review queue.

1. **Fetch signals** from Hacker News: new Show HN launches and hiring posts that mention go-to-market roles.
2. **Score each one** from 0 to 100 against the ideal customer profile, using GPT-4o-mini with JSON mode.
3. **Enrich** the contact.
4. **Draft outreach** in a defined voice with GPT-4o.
5. **Queue the best leads** in a review file.
6. **Log outcomes** for closed-loop learning.

Nothing is sent automatically. A person approves every message.

## As an agent

The pipeline also ships as an MCP server, so any MCP client such as Claude Desktop or Cursor can run the whole flow as an agent.
