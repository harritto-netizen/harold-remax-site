# Project memory

## Product intent & audience

- Production website for "Prime Real Estate DR" (business: RE/MAX Next Door) with a blog (16 articles: 13 newer, 3 older) plus a buyer's guide.
- Audience reaches the site via search; SEO, proper indexing, and rich-result compliance are important.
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
- "Refresh the saved copy" = upgrading Holo fallback pages to full prerendered pages from the database; manual step followed by republish — required after each weekly Holo batch. Latest refresh (3 Dec articles: Santo Domingo Investment Guide, Punta Cana Luxury Villas, CONFOTUR Guide) brings total to 16.
- Holo AI webhook fallback verified live: unknown article slugs serve a neutral page (not the homepage); client fills in real title/URL/content for indexing.
- Sitemap lists new Holo articles automatically.
- Missing assets (images, video, logo) were restored from the live site and renamed; older articles and the buyer's guide updated to reference new filenames.
- **Structured data policy:** all aggregate-rating (Review Snippet) markup was removed from the homepage (it had three conflicting ratings: 5★/6 reviews, 4.9★/500 reviews, and a client-reviews block with its own rating, causing Google's "multiple aggregate ratings" critical error). Rationale: Google's self-serving reviews policy — a business can't earn stars from reviews on its own site, so the markup only risks warnings. Testimonials remain visible on-page without markup. Star ratings should come from the Google Business Profile instead.
- Homepage retains other structured data (address, phone, opening hours, Q&A, property listings).

## Open questions & assumptions

- Missing assets recurred multiple times; root cause unknown — may need a permanent fix or asset audit.
- Whether legacy content beyond the 3 older articles and buyer's guide still references old image filenames is unverified.
- Holo AI webhook data shape/image handling not fully audited — assumed compatible with fallback rendering.
- Post-publish SEO steps handed to user: resubmit sitemap in Search Console, URL Inspection + "Request indexing" for blog page and new articles, "Validate fix" on canonical/duplicate reports. Latest 3 articles pending publish + live verification by user.
- Pending: user to rerun Rich Results Test on the homepage after publish to confirm rating errors are gone; other pages have not been audited for self-serving review markup.