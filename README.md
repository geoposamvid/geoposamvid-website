# GeoPo Samvid website

Article site for www.geoposamvid.in. Built with [Astro](https://astro.build), edited with [Pages CMS](https://pagescms.org), hosted on Hostinger.

## Writing an article
1. Go to https://app.pagescms.org and sign in with GitHub.
2. Open this repository, then **Analysis articles > Add an entry**.
3. Fill in headline, summary, theme and regions, write the article, and keep **Draft** ticked until it's ready.
4. Untick **Draft** and save. The site rebuilds and goes live in about 2 minutes.

## Sections
- `/analysis/` all articles, filterable by `/themes/<theme>/` and `/regions/<region>/`
- `/briefs/` short weekly notes
- `/authors/`, `/about/`, `/methodology/`, `/contact/`
- `/rss.xml` feed, `/sitemap-index.xml` for search engines

Themes and regions are defined in `src/content.config.ts` (and mirrored in `.pages.yml`).

## Running locally
    npm install
    npm run dev     # http://localhost:4321

## Deploying
`.github/workflows/deploy.yml` builds and uploads `dist/` to Hostinger's `public_html` on every push to `main`. It needs three repository secrets: `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`.
