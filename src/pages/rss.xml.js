import rss from '@astrojs/rss';
import { publishedArticles, articleUrl, SITE } from '../lib';
export async function GET(context) {
  const articles = await publishedArticles();
  return rss({
    title: SITE.name,
    description: SITE.description,
    site: context.site,
    items: articles.map((a) => ({ title: a.data.title, description: a.data.summary, pubDate: a.data.date, link: articleUrl(a) })),
  });
}
