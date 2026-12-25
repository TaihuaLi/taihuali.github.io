---
title: "Large-Scale Cold-Start Recommender Architecture"
clientLabel: "Global Direct-to-Consumer Streaming Platform"
employer: "Amazon Web Services"
year: "2020"
domain: "Recommender Systems"
headlineMetric: "Launched platform's first recommender across 40% net-new catalog; influenced AWS ML products"
summary: "Led research and architecture for a direct-to-consumer streaming launch featuring a hierarchical RNN and latent demand engine designed for severe catalog cold-start."
stack: ["Deep Learning", "Hierarchical RNN", "Neural Collaborative Filtering", "Amazon SageMaker", "TensorFlow"]
order: 2
featured: true
publicLinkLabel: "Read my related AWS Machine Learning Blog (open dataset walkthrough)"
publicLinkUrl: "https://aws.amazon.com/blogs/machine-learning/building-a-customized-recommender-system-in-amazon-sagemaker/"
---

## Business Context

Ahead of a major direct-to-consumer streaming platform launch, the content team faced a dual challenge: dramatically scaling subscriber engagement while introducing roughly 40% net-new catalog titles that had zero prior viewer interaction history.

## Technical Challenges

1. **Dimensionality & Scale**: Serving personalized rankings across a massive viewer base and rapidly expanding catalog.
2. **Long-Tail & Inter-Genre Discovery**: Surfacing cross-genre interests hidden by sparse viewing logs and segregated household personas.
3. **Cold-Start Catalog Items**: Recommending newly licensed titles with no historical watch signals.
4. **Preference Drift**: Adapting smoothly as viewer interests evolve across sessions and seasons.

## Architecture & Approach

- **Hierarchical Recurrent Neural Network**: Modeled both short-term session intent and long-term viewer affinity with self-updating embeddings.
- **Latent Demand Estimation Engine**: Paired with the primary ranker to intelligently expose cold-start and under-discovered catalog titles.
- **Reusable Cloud Pattern**: Generalized the neural collaborative filtering and training/serving architecture into a public reference walkthrough on Amazon SageMaker.

## Outcome

Powered the platform's inaugural dynamic content discovery experience at launch. The underlying modeling patterns later informed reusable cloud recommender products (including Amazon SageMaker JumpStart and Amazon Personalize recipes) and inspired multiple enterprise personalization deployments across retail, healthcare, and aviation.
