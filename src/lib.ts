import { getCollection } from 'astro:content';

export const SITE = {
  name: 'GeoPo Samvid',
  tagline: 'Read the world. Move first',
  description: 'Market intelligence built on structured event data. GeoPo Samvid turns what happens around the world into clear foresight for decision-makers, starting with geopolitics.',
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
