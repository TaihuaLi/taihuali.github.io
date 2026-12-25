---
title: "Real-Time Sports Telematics & Explainable Shot Analytics"
clientLabel: "North American Major Professional Ice Hockey League"
employer: "Amazon Web Services"
year: "2023"
domain: "Agentic AI & AIOps"
headlineMetric: "Commercialized league-wide broadcast analytics from live player & puck telematics"
summary: "Designed an end-to-end spatial telematics and explainable ML pipeline that quantifies the live factors behind every scoring opportunity for broadcast viewers."
stack: ["Spatial Telematics", "Explainable AI", "Cloud ML Pipelines", "Low-Latency Inference", "Python"]
order: 1
featured: true
---

## Business Context

A major North American professional ice hockey league sought to elevate live game broadcasts by giving viewers clear, real-time explanations of *why* a given shot became a high-danger scoring opportunity — moving beyond simple shot counts into interpretable, on-ice storytelling.

## Technical Challenge

- **Noisy high-frequency sensor streams**: Raw coordinate streams from shoulder-pad player trackers and embedded puck sensors required spatial smoothing and frame-level synchronization.
- **Interpretable live outputs**: Broadcast producers needed human-readable contributing factors (player proximity, puck movement trajectories, game intensity) rather than opaque black-box probabilities.
- **Production latency**: Insights had to be computed reliably at live broadcast pace across an entire season.

## Architecture & Approach

1. **Spatial Feature Engineering Layer**: Constructed real-time representations of player coordinates, relative defender proximity, skating velocity vectors, puck travel patterns, and situational game intensity.
2. **Explainable Scoring-Factor Modeling**: Trained predictive shot-outcome models paired with feature-attribution layers so each play surfaced the ranked on-ice drivers behind the opportunity.
3. **Production Broadcast Pipeline**: Packaged the end-to-end pipeline on cloud ML infrastructure for seamless integration with live production graphics.

## Outcome

Successfully commercialized into live league broadcast storytelling in 2023, establishing a repeatable blueprint for explainable, sensor-driven sports analytics.
