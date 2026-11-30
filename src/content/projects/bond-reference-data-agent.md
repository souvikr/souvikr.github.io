---
title: Bond reference-data agent
summary: A LangGraph agent that answers questions about bonds, issuers and credit ratings through three MCP tools, with a guardrail that turns away off-topic queries.
kind: Open source
period: "2025"
date: 2025-12-31
stack: [LangGraph, LangChain, FastMCP, GPT-4o, Gradio, SQLite, Python]
metrics:
  - { value: "3", label: "MCP tools: ISIN, ratings, issuer" }
repo: https://github.com/souvikr/refdatachatbot
featured: true
order: 5
---

## What it does

Reference data is the plumbing of a bank: what a bond is, who issued it, how it is rated. Answering a simple question usually means knowing which system to ask and how. This agent lets someone ask in plain English.

## How it is built

- **Agent.** A LangGraph ReAct agent on GPT-4o that reasons through multi-step queries.
- **Tools over MCP.** A FastMCP server exposes three tools: look up a bond by ISIN, fetch its ratings, and find an issuer by legal name or LEI.
- **Guardrail.** An intent check runs before the agent and rejects questions that are not about finance or reference data.
- **Transparent UI.** A Gradio interface streams the agent's tool calls, arguments and validation steps as they happen, so a user can see how an answer was reached.

## From proof of concept to production

The README sets out what would change for an enterprise deployment: PostgreSQL with pgvector in place of SQLite, MCP over SSE or WebSocket so the agent and tools can run separately, FastAPI services, and a persistent checkpointer for conversation state.
