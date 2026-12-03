# Project memory

## Product intent & audience

- Production website for "Prime Real Estate DR" with a blog (13 articles: 10 newer, 3 older) plus a buyer's guide.
- Audience reaches the site via search; SEO and proper indexing are important.
- New articles are published directly from Holo AI via webhooks, arriving between manual publishes.
- Site is deployed/published through a hosting flow that serves built output.

## Brand personality & voice

- Production-quality, polished presentation expected (per global instructions in `.bolt/prompt`).

## Visual design & UX direction

- Tech stack: Vite + React, JSX, Tailwind CSS, React hooks, Lucide React icons (per `.bolt/prompt`).
- No additional UI/theme packages unless explicitly requested.
- Logos sourced from Lucide React.

## Decisions, constraints & rationale

- Blog articles are prerendered as full static HTML pages at build time so hosting serves real pages (not plain text / not copies of the homepage). Each page includes its own title, description, preview image, body, and canonical URL; blog index is also prerendered linking to all articles.
- Two-tier handling for articles: (1) articles existing at last publish get complete prerendered pages; (2) Holo AI webhook articles arriving between publishes get a neutral fallback page that does not claim to be the homepage — the client then fills in the article's own title/URL/content, allowing indexing (slower).
- Sitemap already lists new Holo articles automatically; no extra step needed for discovery.
- Refreshing saved article copies (upgrading fallback pages to full prerendered pages) is a manual step followed by republish.
- A new article only gets its own static page on the next publish; republishing is required after adding posts.
- Image/video assets and logo had gone missing from the repo multiple times; they were restored from the live site and renamed. Older articles and the buyer's guide were updated to reference the new image filenames.

## Open questions & assumptions

- Missing assets recur (images, video, logo vanish from project). Root cause unknown; may need a permanent fix or asset audit.
- Whether any other legacy content still references old image filenames beyond the 3 older articles and buyer's guide is unverified.
- How the Holo AI webhook saves articles (data shape, image handling) hasn't been fully audited — assumed compatible with fallback rendering.
- Live-site verification of both the prerender fix and the Holo fallback is pending until the user publishes.
- User workflow: republish after weekly Holo article batches; manual Search Console "Request indexing" used to speed up indexing of fallback pages.