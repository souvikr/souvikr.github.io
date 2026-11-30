---
title: mlx-flight-lab
summary: A four-hour, hands-on course in LoRA fine-tuning that runs fully offline on an 8 GB MacBook Air. Written to be done on a plane.
kind: Course
period: "2026"
date: 2026-10-30
stack: [MLX, mlx-lm, LoRA, QLoRA, Python, SmolLM2]
metrics:
  - { value: "0% → 70%", label: "exact match after 3 minutes of training" }
  - { value: "8", label: "hands-on labs" }
  - { value: "8 GB", label: "of RAM is enough" }
repo: https://github.com/souvikr/mlx-flight-lab
featured: true
order: 3
---

## The idea

Most fine-tuning tutorials assume a cloud GPU and a patient afternoon. This one assumes a base-model MacBook Air and a flight with no Wi-Fi. It uses a deliberately tiny model, SmolLM2-135M, so every experiment finishes in minutes and the time goes on understanding what changed.

## What you build

You teach the model a skill it does not have: turning a messy flight request into clean JSON.

```text
"Heading home to Nairobi from London on December 24. 3 adults, coach is fine."
  -> {"from": "London", "to": "Nairobi", "date": "December 24", "passengers": 3, "cabin": "economy"}
```

Before training the model gets none of these right. After about three minutes of LoRA training it gets about 70% exactly right on cities it has never seen. The later labs dig into why it is not 100%.

## The labs

0. MLX in ten minutes
1. Meet the model
2. Your first LoRA fine-tune
3. Experiments, where the real learning is
4. WikiSQL, the official example
5. Quantise, QLoRA, fuse and serve
6. LoRA from scratch
7. Build your own dataset

## How it was tested

On a MacBook Air M1 with 8 GB of RAM, in Low Power Mode, with networking blocked at the operating-system level. Every command in the README was run exactly as written. A pre-flight script checks the whole set-up before you leave the ground.
