# GeoPo Samvid website

Article site for www.geoposamvid.in. Built with [Astro](https://astro.build), edited with [Pages CMS](https://pagescms.org), hosted on Hostinger.

## Writing an article
1. Go to https://app.pagescms.org and sign in with GitHub.
2. Open this repository, then **Publications > Add an entry**.
3. Fill in headline, summary, publication type, centre and regions, write the article, and keep **Draft** ticked until it's ready.
4. Untick **Draft** and save. The site rebuilds and goes live in about 2 minutes.

## Sections
- `/centres/` six research centres, each at `/centres/<centre>/`
- `/publications/` all research, with `/publications/analysis/`, `/publications/reports/`, `/publications/papers/`
- `/insights/` placeholder for live data from the GeoPo Samvid CMS
- `/services/` consulting, advisory, risk assessment
- `/about/`, `/methodology/`, `/authors/`, `/contact/`
- `/rss.xml` feed, `/sitemap-index.xml` for search engines

Centres, publication types and regions are defined in `src/content.config.ts` (and mirrored in `.pages.yml`).

## Running locally
    npm install
    npm run dev     # http://localhost:4321

## Deploying
`.github/workflows/deploy.yml` builds and uploads `dist/` to Hostinger's `public_html` on every push to `main`. It needs three repository secrets: `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`.

## Search
Site search is built by [Pagefind](https://pagefind.app) after each build (`npm run build`). It indexes article and page text, so new articles are searchable as soon as they are published.
