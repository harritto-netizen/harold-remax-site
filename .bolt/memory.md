# Project memory

## Product intent & audience

- Production website for "Prime Real Estate DR" (business: RE/MAX Next Door) with a blog (19 articles) plus a buyer's guide.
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

- Blog articles are prerendered as full static HTML pages at build time; each serves its own title, description, canonical URL, and full body; blog index prerendered and lists all articles; trailing-slash URLs redirect to canonical; legacy "crawler" URLs redirect to real pages.
- **Article title dedup rule:** a single title-builder utility strips any brand name already present in Holo-provided titles before appending the brand suffix once. Applied to both prerendered pages and social/OG titles; verified all 19 articles end with the brand exactly once. Rationale: Holo occasionally includes the brand in its titles, causing duplicates.
- "Refresh the saved copy" = upgrading Holo fallback pages to full prerendered pages from the database; manual step followed by republish — required after each Holo batch. Latest refresh (Dec 17): Luxury Rental Income Owner's Guide, Foreign Property Ownership Guide, Off-Plan Property Buyer's Guide — total now 19.
- Holo AI webhook fallback verified live: unknown article slugs serve a neutral page (not the homepage); client fills in real title/URL/content for indexing.
- Sitemap lists new Holo articles automatically.
- Missing assets (images, video, logo) were restored from the live site and renamed; older articles and the buyer's guide updated to reference new filenames.
- **Structured data policy:** all aggregate-rating (Review Snippet) markup removed from homepage (three conflicting ratings caused Google's "multiple aggregate ratings" error). Rationale: Google's self-serving reviews policy — stars should come from the Google Business Profile. Testimonials remain visible on-page without markup.
- Homepage retains other structured data (address, phone, opening hours, Q&A, property listings).

## Open questions & assumptions

- Missing assets recurred multiple times; root cause unknown — may need a permanent fix or asset audit.
- Whether legacy content beyond the 3 older articles and buyer's guide still references old image filenames is unverified.
- Holo AI webhook data shape/image handling not fully audited — assumed compatible with fallback rendering.
- Pending user action: publish the title fix, then URL Inspection + "Request indexing" in Search Console for the Santo Domingo Investment Guide and the 3 new Dec articles; rerun Rich Results Test on homepage to confirm rating errors gone.
- Other pages have not been audited for self-serving review markup.