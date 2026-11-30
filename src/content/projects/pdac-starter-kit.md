---
title: PDaC starter kit
summary: Product Definition as Code. A drop-in, spec-first multi-agent workflow for GitHub Copilot, built for brownfield data-engineering repos and locked-down corporate laptops.
kind: Open source
period: "2026"
date: 2026-11-30
stack: [GitHub Copilot, Claude, Custom agents, Agent skills, Hooks, Python, Markdown]
metrics:
  - { value: "6", label: "custom agents with separate roles" }
  - { value: "0", label: "packages to install" }
repo: https://github.com/souvikr/pdac-starter-kit
featured: true
order: 2
---

## Why it exists

AI has made writing code cheap. The expensive mistakes now happen earlier, when intent is unclear, scattered across tickets or held in one person's head. This kit keeps product knowledge in the repository as a versioned, validated graph of small Markdown artifacts, so agents work from deterministic context instead of guessing and people keep control of what the system should do.

## How it works

Every behaviour change starts as a reviewable Product Change before any code is written. Six custom agents then take it through delivery:

| Agent | Job |
|---|---|
| Product analyst | Turns a request, or legacy code, into a Product Change proposal |
| Planner | Splits an approved change into small, verifiable slices with handoff files |
| Implementer | Builds one slice, with tests that cite the rule IDs they cover |
| Reviewer | Reviews read-only against the handoff |
| Retro | Turns lessons into new change proposals and agent improvements |
| Delivery lead | Orchestrates the others as sub-agents and stops at every human gate |

## Design choices

- **A script decides, not a model.** One Python file using only the standard library validates the graph and the traceability from code to rules.
- **Guardrails are enforced twice.** Copilot hooks stop agents from editing the canonical model, approving their own changes or force-pushing. CODEOWNERS enforces the same on pull requests.
- **Nothing to install.** Plain Markdown and one script, with no external services, so it works on a locked-down corporate laptop.
- **One-way authority, two-way learning.** Agents implement from the definition and report contradictions back. They never silently rewrite it.

The worked example is from a reference-data domain: adding LEI validation.
