import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Research centres. Add a new one here (and in .pages.yml) as GeoPo Samvid
// expands, e.g. 'geoeconomics': { name: 'Geoeconomics & Markets', ... }.
export const CENTRES = {
  'conflict': {
    name: 'Conflict & Civil Unrest',
    blurb: 'Armed conflict, insurgency, protest and civil unrest: where instability is rising, who is driving it and what it means for people and business.',
  },
  'defence': {
    name: 'Defence & Wargaming',
    blurb: 'Military capabilities, doctrine and force posture, tested through scenario analysis and wargames.',
  },
  'energy': {
    name: 'Energy Security',
    blurb: 'Oil, gas, power and critical minerals: supply risks, chokepoints and the geopolitics of the energy transition.',
  },
  'ai-cyber': {
    name: 'AI, Cyber & Future Conflict',
    blurb: 'Cyber operations, AI and emerging technologies, and how they are changing competition and warfare.',
  },
  'supply-chain': {
    name: 'Supply Chain & Trade',
    blurb: 'Sanctions, trade routes, maritime security and the disruptions that ripple through global supply chains.',
  },
  'health-security': {
    name: 'Health Security',
    blurb: 'Pandemics, biosecurity and health system resilience as drivers of economic and political risk.',
  },
} as const;
export type CentreKey = keyof typeof CENTRES;

// Publication types, each with its own listing under /publications/<slug>/
export const PUB_TYPES = {
  'analysis': { name: 'Latest Analysis', slug: 'analysis', blurb: 'Timely analysis of the developments that matter.' },
  'report': { name: 'Strategic Reports', slug: 'reports', blurb: 'In-depth reports on long-term risks and strategic shifts.' },
  'paper': { name: 'Research Papers', slug: 'papers', blurb: 'Methodical, evidence-led research from our centres.' },
} as const;
export type PubType = keyof typeof PUB_TYPES;

export const REGIONS = {
  'global': 'Global',
  'indo-pacific': 'Indo-Pacific',
  'south-asia': 'South Asia',
  'india': 'India',
  'middle-east': 'Middle East',
  'europe': 'Europe',
  'africa': 'Africa',
  'americas': 'Americas',
} as const;

const keys = <T extends object>(o: T) => Object.keys(o) as [keyof T & string, ...(keyof T & string)[]];

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(300),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: reference('authors'),
    type: z.enum(keys(PUB_TYPES)).default('analysis'),
    // First centre is the primary one (shown on cards); the article appears in every centre listed.
    centres: z.array(z.enum(keys(CENTRES))).min(1),
    regions: z.array(z.enum(keys(REGIONS))).default([]),
    // Topics, e.g. Terrorism, Sanctions. Each topic gets its own page at /topics/<topic>/.
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    coverCredit: z.string().optional(),     // e.g. "Photo: Jane Doe / Wikimedia Commons, CC BY 4.0"
    coverCreditUrl: z.string().url().optional(),
    pdf: z.string().optional(),
    featured: z.boolean().default(false),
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

export const collections = { articles, authors };
