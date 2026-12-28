# Project memory

## Product intent & audience

- Production website for "Prime Real Estate DR" (business: RE/MAX Next Door) with a blog plus a buyer's guide.
- Audience reaches the site via search; SEO, indexing, and rich-result compliance are important.
- New articles are published via Holo AI webhooks between manual publishes; each Holo batch requires a manual "refresh the saved copy" pass.
- Canonical address is `www.primerealestatedr.com`; non-www redirects to it.

## Brand personality & voice

- Production-quality, polished presentation expected (per global instructions in `.bolt/prompt`).

## Visual design & UX direction

- Tech stack: Vite + React, JSX, Tailwind CSS, React hooks, Lucide React icons (per `.bolt/prompt`).
- No additional UI/theme packages unless explicitly requested.
- Logos sourced from Lucide React.
- Blog posts have a "Share this article" row at the bottom, above "Keep Reading"/"You Might Also Like": Facebook share dialog, WhatsApp prefilled with title + link, Instagram (native share sheet on mobile; copy link + paste hint on desktop), and a copy-link button with confirmation.

## Decisions, constraints & rationale

- Blog articles are prerendered as full static HTML pages at build time (own title, description, canonical URL, body); blog index prerendered listing all articles; trailing-slash URLs redirect to canonical; legacy "crawler" URLs redirect to real pages.
- **Title dedup rule:** title-builder utility strips brand names from Holo-provided titles before appending the brand suffix once, applied to prerendered and social/OG titles.
- "Refresh the saved copy" = upgrading Holo fallback pages to full prerendered pages from the database; required after each Holo batch. Total articles now 25 (latest batch: Dec 22, 24, 26).
- Holo webhook fallback verified: unknown slugs serve a neutral page; client-side fill-in enables indexing. Sitemap lists new Holo articles automatically.
- **Sitemap serving fix:** sitemap is built as a proper sitemap file at publish time (not plain text), so Google can read it.
- **Structured data policy:** aggregate-rating markup removed from homepage (Google's "multiple aggregate ratings" error); stars should come from the Google Business Profile. Homepage retains address, phone, hours, Q&A, property-listing structured data; testimonials visible without markup.
- Missing assets restored from live site previously; older articles and buyer's guide updated to reference new filenames.
- **Social sharing:** added to all 25 articles including 3 older hand-written ones; Holo articles get buttons automatically. Shares intentionally excluded from existing "contact" event tracking to keep lead numbers accurate. Instagram has no direct web share, so mobile uses the native share sheet; desktop copies link with a paste hint.

## Open questions & assumptions

- **All pages now indexed (user confirmed).** SEO focus shifts to ranking/visibility; advised weeks for long-tail, 3–6 months for meaningful ranking, 6+ months for competitive phrases; track /blog impressions in Search Console; promote via Google Business Profile/social and backlinks.
- **Duplicate-content risk:** two very similar CONFOTUR articles (Dec 8 and Dec 22) compete with each other; user to instruct Holo to avoid repeating topics — not confirmed done.
- Missing assets recurred multiple times; root cause unknown — may need an asset audit; other pages referencing old filenames unverified.
- **Social share buttons not yet click-tested by the user on a phone** — pending real-device verification of the WhatsApp/Instagram flows.
- Holo webhook data shape/image handling not fully audited; assumed compatible with fallback rendering.
- Other pages not audited for self-serving review markup.