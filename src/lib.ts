import { getCollection } from 'astro:content';

export const SITE = {
  name: 'GeoPo Samvid',
  tagline: 'Geopolitics, security and political risk, grounded in data',
  description: 'Analysis of political violence and political risk across India, South Asia and beyond, from the GeoPo Samvid event-data team.',
};

export async function publishedArticles() {
  const all = await getCollection('articles', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function publishedBriefs() {
  const all = await getCollection('briefs', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function readingTime(body = '') {
  const words = body.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatDate(d: Date) {
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
}
