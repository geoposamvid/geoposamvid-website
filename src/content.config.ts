import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Themes are the topic areas of the site. Add new ones here (and in .pages.yml)
// as GeoPo Samvid expands beyond geopolitics, e.g. 'markets', 'energy', 'technology'.
export const THEMES = {
  'security': 'Security & conflict',
  'political-risk': 'Political risk',
  'maritime': 'Maritime',
  'sanctions-economy': 'Sanctions & economy',
} as const;

export const REGIONS = {
  'global': 'Global',
  'indo-pacific': 'Indo-Pacific',
  'south-asia': 'South Asia',
  'india': 'India',
  'middle-east': 'Middle East',
} as const;

const themeKeys = Object.keys(THEMES) as [keyof typeof THEMES, ...(keyof typeof THEMES)[]];
const regionKeys = Object.keys(REGIONS) as [keyof typeof REGIONS, ...(keyof typeof REGIONS)[]];

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(300),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: reference('authors'),
    theme: z.enum(themeKeys),
    regions: z.array(z.enum(regionKeys)).default([]),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const briefs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/briefs' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    author: reference('authors'),
    regions: z.array(z.enum(regionKeys)).default([]),
    draft: z.boolean().default(false),
  }),
});

const authors = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/authors' }),
  schema: z.object({
    name: z.string(),
    role: z.string().optional(),
    photo: z.string().optional(),
    twitter: z.string().optional(),
    linkedin: z.string().optional(),
  }),
});

export const collections = { articles, briefs, authors };
