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

## Decisions, constraints & rationale

- Blog articles are prerendered as full static HTML pages at build time (own title, description, canonical URL, body); blog index prerendered listing all articles; trailing-slash URLs redirect to canonical; legacy "crawler" URLs redirect to real pages.
- **Title dedup rule:** title-builder utility strips brand names from Holo-provided titles before appending the brand suffix once, applied to prerendered and social/OG titles.
- "Refresh the saved copy" = upgrading Holo fallback pages to full prerendered pages from the database; required after each Holo batch. Total articles now 25 (latest batch: Dec 22, 24, 26).
- Holo webhook fallback verified: unknown slugs serve a neutral page; client-side fill-in enables indexing. Sitemap lists new Holo articles automatically.
- **Sitemap serving fix:** sitemap is built as a proper sitemap file at publish time (not plain text), so Google can read it.
- **Structured data policy:** aggregate-rating markup removed from homepage (Google's "multiple aggregate ratings" error); stars should come from the Google Business Profile. Homepage retains address, phone, hours, Q&A, property-listing structured data; testimonials visible without markup.
- Missing assets restored from live site previously; older articles and buyer's guide updated to reference new filenames.

## Open questions & assumptions

- **Published (user confirmed).** Outstanding user steps: remove/resubmit `sitemap.xml` in Search Console; inspect `https://www.primerealestatedr.com/` to confirm "URL is on Google"; Request indexing for the 3 new articles. Live-page verification after publish still outstanding.
- **Duplicate-content risk:** Holo published two very similar CONFOTUR articles (Dec 8 and Dec 22); user advised to instruct Holo to avoid repeating topics — not yet confirmed done. Google may index only one of the two.
- Earlier pending Search Console actions (indexing requests for Santo Domingo Investment Guide + Dec articles; Rich Results Test rerun) may be superseded by the sitemap resubmission — confirm after publish.
- Missing assets recurred multiple times; root cause unknown — may need an asset audit; whether other pages still reference old filenames is unverified.
- Holo webhook data shape/image handling not fully audited; assumed compatible with fallback rendering.
- Other pages not audited for self-serving review markup.