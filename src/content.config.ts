import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    pubDate: z.coerce.date(),
    category: z.enum(['Agentic AI', 'AIOps & MLOps', 'Architecture', 'Platform-Agnostic']),
    tags: z.array(z.string()).default([]),
    readingTime: z.string().default('4 min read'),
    featured: z.boolean().default(false),
    status: z.enum(['published', 'living-note']).default('published'),
  }),
});

const lab = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lab' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    category: z.enum(['Gemini & Antigravity', 'Platform-Agnostic', 'ML Foundations']),
    stack: z.array(z.string()).default([]),
    status: z.enum(['Live Interactive', 'Blueprint', 'Active Experiment']).default('Active Experiment'),
    widget: z.enum(['none', 'gradient-descent', 'agentic-workflow', 'aiops-readiness']).default('none'),
    repoUrl: z.string().url().optional(),
    demoUrl: z.string().url().optional(),
    featured: z.boolean().default(false),
  }),
});

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    clientLabel: z.string(), // Always anonymized industry/scale label
    employer: z.string(),
    year: z.string(),
    domain: z.enum(['Agentic AI & AIOps', 'Computer Vision', 'Recommender Systems', 'NLP & Document AI', 'Optimization & Risk']),
    headlineMetric: z.string(),
    summary: z.string(),
    stack: z.array(z.string()).default([]),
    order: z.number().default(10),
    featured: z.boolean().default(false),
    publicLinkLabel: z.string().optional(),
    publicLinkUrl: z.string().url().optional(),
  }),
});

export const collections = { notes, lab, work };
