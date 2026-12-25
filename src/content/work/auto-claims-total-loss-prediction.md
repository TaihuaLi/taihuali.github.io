---
title: "Commercialized Total-Loss Prediction & Auto Claims AI"
clientLabel: "North American Auto Insurance Carrier Network (100+ Carriers)"
employer: "CCC Intelligent Solutions"
year: "2018–2019"
domain: "Computer Vision"
headlineMetric: "False positive rate cut 18% → 10% across 12M+ claims/yr; 60% faster estimate writing"
summary: "Researched, built, and commercialized predictive claims triage, real-time damaged-parts prediction, and patented vehicle damage heatmap alignment."
stack: ["Computer Vision", "Supervised ML", "AWS Data Lake", "Spark", "Airflow", "Docker"]
order: 4
featured: false
---

## Business Context

Traditional auto insurance claim assessment required slow, manual multi-party inspections across adjusters, repair shops, and carriers. Legacy rule-based engines suffered from an **18% false positive rate** when classifying whether a damaged vehicle was a total loss versus repairable — causing unnecessary reimbursement friction for policyholders and excess claims cost for carriers.

## Architecture & Approach

- **Predictive Method of Inspection (FNOL)**: Replaced rigid heuristics with an end-to-end ML triage model that reduced false positives from **18% to 10%**, commercialized into a flagship product processing **12M+ auto claims annually** (~51% of North American auto claims).
- **Smart Estimate & Patented Damage Heatmap**: Enhanced real-time damaged-parts prediction for appraisers (**60% estimate-writing efficiency improvement**) and improved vehicle landmark alignment accuracy (**+6% IoU**) for CCC's patented vehicle damage heatmap technology (US Patent `#9,886,771`).
- **Enterprise Data Lake & Automated MLOps**: Built the AWS data lake (EMR, S3, Glue, Lambda) and automated training/packaging/deployment pipelines (Python, Spark, Luigi, Airflow, Kafka, Docker) wrangling **10TB+ monthly**.

## Outcome

Delivered durable commercial products still running at industry-wide scale across 100+ North American auto insurance carriers.
