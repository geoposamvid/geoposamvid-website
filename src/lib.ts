import { getCollection, type CollectionEntry } from 'astro:content';
import { PUB_TYPES } from './content.config';

export const SITE = {
  name: 'GeoPo Samvid',
  tagline: 'Read the world. Move first',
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
