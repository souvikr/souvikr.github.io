---
title: Automating transaction reporting across 7 regimes
summary: Four years embedded in Morgan Stanley's Transaction Reporting team, replacing manual checks with Python automation, data-quality rules and executive dashboards.
kind: Case study
context: Morgan Stanley, via eClerx
period: 2020 – 2024
date: 2024-11-01
stack: [Python, SQL, Alteryx, Power BI, GLEIF]
metrics:
  - { value: "500+", label: "reporting breaks resolved a month" }
  - { value: "95%", label: "less manual testing effort" }
  - { value: "150+ hrs", label: "saved every month" }
  - { value: "100+", label: "automated data-quality rules" }
featured: true
order: 8
---

## The setting

Banks must report trades to regulators under several regimes at once, each with its own rules. When a report is wrong or missing, that is a break, and each one has to be found, explained and fixed. I was one of six consultants embedded in a team of about 20 in London and Glasgow, working inside the client's systems and hours.

## What I built

- **Break resolution.** Python automation that joined trade and derivatives reports with GLEIF legal-entity data, resolving more than 500 breaks a month across MiFID II, EMIR, SFTR, CFTC, SEC, HKMA and BOI.
- **Testing.** Cyclical and diagnostic regulatory testing automated in Python and Alteryx, cutting manual effort by 95% and saving more than 150 engineering hours a month.
- **Data quality.** More than 100 automated rules for real-time checks, moved onto an internal SQL-based rule engine.
- **Reporting to leadership.** Six executive Power BI dashboards, designed with the Executive Director, who used them to brief Managing Directors.

## Leaving the team stronger

I turned four major testing scripts from Jupyter notebooks into version-controlled Python in production, and coached two engineers on Python and version control so the work would outlast me.
