# Project memory

## Product intent & audience

- Production website for "Prime Real Estate DR" (business: RE/MAX Next Door) with a blog (now 25 articles) plus a buyer's guide.
- Audience reaches the site via search; SEO, indexing, and rich-result compliance are important.
- New articles are published via Holo AI webhooks between manual publishes; each Holo batch requires a manual "refresh the saved copy" pass.
- Canonical address is `www.primerealestatedr.com`; non-www redirects to it and is expected to show "Page with redirect" in Search Console.

## Brand personality & voice

- Production-quality, polished presentation expected (per global instructions in `.bolt/prompt`).

## Visual design & UX direction

- Tech stack: Vite + React, JSX, Tailwind CSS, React hooks, Lucide React icons (per `.bolt/prompt`).
- No additional UI/theme packages unless explicitly requested.
- Logos sourced from Lucide React.

## Decisions, constraints & rationale

- Blog articles are prerendered as full static HTML pages at build time (own title, description, canonical URL, body); blog index prerendered listing all articles; trailing-slash URLs redirect to canonical; legacy "crawler" URLs redirect to real pages.
- **Title dedup rule:** a title-builder utility strips brand names from Holo-provided titles before appending the brand suffix once, applied to prerendered pages and social/OG titles. Rationale: Holo sometimes includes the brand in titles, causing duplicates.
- "Refresh the saved copy" = upgrading Holo fallback pages to full prerendered pages from the database; required after each Holo batch. Dec 26 build picked up 3 new Holo articles (Dec 22, 24, 26); saved copies refreshed; total now 25.
- Holo webhook fallback verified: unknown slugs serve a neutral page (not homepage); client-side fill-in enables indexing. Sitemap lists new Holo articles automatically.
- **Sitemap serving fix (Dec 26):** hosting labeled sitemaps as plain text, causing Search Console "temporary processing error." Sitemap is now built as a proper sitemap file at publish time (lists all 25 URLs). Rationale: wrong content-type could block Google from reading it.
- Missing assets restored from live site previously; older articles and buyer's guide updated to reference new filenames.
- **Structured data policy:** aggregate-rating markup removed from homepage (conflicting ratings caused Google's "multiple aggregate ratings" error); stars should come from the Google Business Profile. Testimonials remain visible without markup. Homepage retains address, phone, hours, Q&A, property-listing structured data.

## Open questions & assumptions

- User diagnosis (Dec 26): site was actually indexed; the "not indexed" URL was non-www, which correctly redirects — no indexing fix needed. Pending user steps: publish; inspect `https://www.primerealestatedr.com/` to confirm "URL is on Google"; remove and resubmit `sitemap.xml` in Search Console; Request indexing for the 3 new articles. Live-page verification after publish still outstanding.
- Earlier pending Search Console actions (indexing request for Santo Domingo Investment Guide + Dec articles; Rich Results Test rerun) may be superseded by the Dec 26 resubmission — confirm after publish.
- Missing assets recurred multiple times; root cause unknown — may need an asset audit.
- Whether content beyond known updated pages still references old image filenames is unverified.
- Holo webhook data shape/image handling not fully audited; assumed compatible with fallback rendering.
- Other pages not audited for self-serving review markup.