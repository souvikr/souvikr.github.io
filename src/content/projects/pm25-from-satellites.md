---
title: Estimating air pollution from satellites
summary: Master's research at IIT Gandhinagar on estimating ground-level PM2.5 across India from satellite and weather data. Published at ACM CODS-COMAD 2020.
kind: Research
context: IIT Gandhinagar, Sustainability Lab
period: 2018 – 2020
date: 2020-01-05
stack: [Python, scikit-learn, Random forests, Flask, Leaflet.js]
metrics:
  - { value: "r = 0.75", label: "correlation with ground truth, up from 0.008" }
  - { value: "45", label: "stations across 6 cities" }
repo: https://github.com/souvikr/AQ-satellite
order: 9
---

## The problem

India has far too few ground sensors to know what people are breathing. Satellites see the whole country every day, but what they measure is not the same thing as pollution at street level.

## What I did

- **Built the dataset.** Python pipelines joined OpenAQ ground readings, NASA satellite data and ERA5 weather data into what we believe was the first public dataset for satellite-based air-quality estimation in India: 45 stations in 6 cities, from 2016 to 2019.
- **Built the model.** Adding weather data to the satellite signal and using random forests raised the correlation with ground truth from r = 0.008 to r = 0.75 and cut RMSE from 72.99 to 60.34 µg/m³.
- **Validated it properly.** Five-fold and time-series cross-validation, plus a US EPA benchmark of 85 stations (r = 0.69).

## On campus

I also built a live air-quality dashboard for 5 campus sensors in Flask, JavaScript and Leaflet.js, and calibrated low-cost sensors against reference equipment.

The paper, *Estimation of PM2.5 using satellite and meteorological data*, was published at ACM CODS-COMAD 2020.
