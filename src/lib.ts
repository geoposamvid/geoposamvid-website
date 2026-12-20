import { getCollection, type CollectionEntry } from 'astro:content';
import { PUB_TYPES } from './content.config';

export const SITE = {
  name: 'GeoPo Samvid',
  tagline: 'Read the world. Move first',
  // Newsletter signup boxes are hidden until an email service (e.g. Brevo) is connected.
  newsletter: false,
  description: 'Market intelligence with a geopolitical lens. GeoPo Samvid turns what happens around the world into clear foresight for decision-makers.',
};

export async function publishedArticles() {
  const all = await getCollection('articles', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function articleUrl(a: CollectionEntry<'articles'>) {
  return `/publications/${PUB_TYPES[a.data.type].slug}/${a.id}/`;
}

export function readingTime(body = '') {
  const words = body.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatDate(d: Date) {
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function slugify(s: string) {
  return s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function allTopics(articles: CollectionEntry<'articles'>[]) {
  const map = new Map<string, { name: string; count: number }>();
  for (const a of articles) for (const t of a.data.tags) {
    const k = slugify(t); if (!k) continue;
    const e = map.get(k) ?? { name: t, count: 0 }; e.count++; map.set(k, e);
  }
  return [...map.entries()].map(([slug, v]) => ({ slug, ...v })).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}
