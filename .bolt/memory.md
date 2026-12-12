# Project memory

## Product intent & audience

- Production website for "Prime Real Estate DR" with a blog (16 articles: 13 newer, 3 older) plus a buyer's guide.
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

- Blog articles are prerendered as full static HTML pages at build time; **live-verified after publish**: all articles serve their own title, description, canonical URL, and full body; blog index prerendered and lists all articles; trailing-slash URLs redirect to canonical; legacy "crawler" URLs redirect to real pages; homepage and privacy policy intact.
- "Refresh the saved copy" = upgrading Holo fallback pages to full prerendered pages from the database; a manual step followed by republish — required after each weekly Holo batch. Latest refresh (3 Dec articles: Santo Domingo Investment Guide, Punta Cana Luxury Villas, CONFOTUR Guide) brings the total to 16.
- Holo AI webhook fallback verified live: unknown article slugs serve a neutral page (not the homepage); client fills in real title/URL/content for indexing.
- Sitemap lists new Holo articles automatically; no extra discovery step needed.
- Missing assets (images, video, logo) were restored from the live site and renamed; older articles and the buyer's guide updated to reference new filenames.

## Open questions & assumptions

- Missing assets recurred multiple times; root cause unknown — may need a permanent fix or asset audit.
- Whether legacy content beyond the 3 older articles and buyer's guide still references old image filenames is unverified.
- Holo AI webhook data shape/image handling not fully audited — assumed compatible with fallback rendering.
- Post-publish SEO steps handed to user: resubmit sitemap in Search Console, URL Inspection + "Request indexing" for blog page and new articles, "Validate fix" on canonical/duplicate reports; expect Google update within days to two weeks. Latest 3 articles pending publish + live verification by user.