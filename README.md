# taihuali.com

Personal website, anonymized architecture case studies, field notes, and AI/ML micro-projects of **Taihua (Ray) Li** — built with [Astro](https://astro.build/) in a traditional Chinese Xuan-paper & sumi-ink (`宣纸信笺`) aesthetic.

## Local Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # Static output in ./dist
npm run preview  # Preview production build locally
```

## 2-Minute Publishing Workflow

### Add a New Short Writing (Field Note)
Create a new `.md` file in `src/content/notes/`, e.g. `src/content/notes/my-new-note.md`:

```markdown
---
title: "Your Concise Title"
summary: "1–2 sentence takeaway shown on the homepage, Notes index, and RSS feed."
pubDate: 2026-12-26
category: "Agentic AI" # Agentic AI | AIOps & MLOps | Architecture | Platform-Agnostic
tags: ["Gemini", "Antigravity"]
readingTime: "3 min read"
featured: true
status: "published" # published | living-note
---

Write your note in clean Markdown here.
```

### Add a New Micro-Project (Lab)
Create a new `.md` file in `src/content/lab/`, e.g. `src/content/lab/my-experiment.md`:

```markdown
---
title: "Micro-Project Title"
summary: "What this experiment explores and why it matters."
date: 2026-12-26
category: "Gemini & Antigravity" # Gemini & Antigravity | Platform-Agnostic | ML Foundations
stack: ["Gemini", "Python"]
status: "Active Experiment" # Live Interactive | Blueprint | Active Experiment
widget: "none" # none | gradient-descent | agentic-workflow | aiops-readiness
repoUrl: "https://github.com/TaihuaLi/your-repo"
featured: true
---

Short write-up, architecture notes, or takeaways.
```

### Add or Update an Anonymized Case Study
Add/edit Markdown files in `src/content/work/`. Keep `clientLabel` strictly anonymized by industry/scale.

### Update CV / Publications
Edit `src/data/cv.ts` — changes automatically sync across both `/cv` and `/notes`.

## Deployment (GitHub Pages)
Push to `master` to trigger `.github/workflows/deploy.yml`. Make sure **Settings → Pages → Source** is set to **GitHub Actions** (`public/CNAME` preserves `taihuali.com`).
