---
title: Moving 200+ scheduler jobs to Airflow
summary: Migrating a bank's reference-data workflows from Control-M to Airflow, with reusable, fault-tolerant DAG patterns now used across the vertical.
kind: Case study
context: Standard Chartered
period: 2024 – now
date: 2025-06-01
stack: [Apache Airflow, Control-M, Python, Asset Control, Azure DevOps]
metrics:
  - { value: "200+", label: "Control-M jobs migrated" }
  - { value: "120", label: "Airflow DAGs" }
  - { value: "99%", label: "uptime SLA" }
order: 7
---

## The work

Reference-data workflows at the bank ran as more than 200 Control-M jobs with long, implicit dependency chains. I am leading their move to Airflow, redesigning the chains as 120 DAGs so that failures are visible, isolated and recoverable.

## What made it reusable

Instead of translating jobs one by one, I wrote a small set of fault-tolerant Python DAG patterns covering the shapes that kept recurring. Those patterns are now used across the vertical, beyond the original migration.

## Alongside it

The same platform carries pipelines I built for more than 8 million bond-rating records feeding 3 downstream systems, serving compliance, trading and liquidity teams.
