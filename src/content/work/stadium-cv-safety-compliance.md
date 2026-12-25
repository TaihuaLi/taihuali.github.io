---
title: "Real-Time Stadium Computer Vision Safety Compliance"
clientLabel: "Major Professional Football Stadium Operations"
employer: "Amazon Web Services"
year: "2020–2021"
domain: "Computer Vision"
headlineMetric: "Deployed across 340+ live cameras; commercialized into Amazon Rekognition PPE Detection"
summary: "Led a team of scientists to architect a serverless video-ingestion and computer vision compliance pipeline supporting safe stadium reopening."
stack: ["Computer Vision", "Kinesis Video Streams", "ECS Fargate", "Amazon Rekognition", "Serverless MLOps"]
order: 3
featured: true
publicLinkLabel: "Read our co-authored AWS Machine Learning Blog architecture guide"
publicLinkUrl: "https://aws.amazon.com/blogs/machine-learning/accelerating-the-deployment-of-ppe-detection-solution-to-comply-with-safety-guidelines/"
---

## Business Context

During pandemic stadium closures, a major professional football venue needed an automated, privacy-conscious way to monitor mask compliance, physical distancing, and concourse crowd density across hundreds of live cameras to demonstrate readiness for state reopening approval.

## Technical Challenges

- **High camera concurrency**: Ingesting and sampling periodic live feeds from 340+ venue cameras cost-effectively without idle GPU/compute waste.
- **Crowded & small-face frames**: Standard vision APIs cap detections per frame and degrade on distant faces in wide-angle concourse views.
- **Actionable venue ops**: Turning raw detections into clear zone-level metrics (front entrance, seating sections, concourses) for operations teams.

## Architecture & Approach

1. **Serverless Video Ingestion**: Consumed Kinesis Video Streams via on-demand AWS Fargate tasks orchestrated by CloudWatch alarms, Lambda, and DynamoDB checkpointing so processing resumed cleanly without gaps.
2. **Adaptive Tiling & Inference**: Fragmented crowded wide-angle frames into overlapping tiles and applied adaptive interpolation for small faces prior to CV inference.
3. **Operational Analytics Pipeline**: Aggregated compliant, non-compliant, and unknown detection rates by camera and time window into near-real-time operations dashboards.

## Outcome

Deployed across 340+ stadium cameras, supporting regulatory approval for safe spectator reopening. The solution architecture was subsequently commercialized as a managed cloud capability (**Amazon Rekognition PPE Detection**), published on the AWS Machine Learning Blog, and adopted across six additional major North American sports organizations.
