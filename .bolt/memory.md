# Project memory

## Product intent & audience

- Production website with a blog featuring 13 articles (10 newer, 3 older) plus a buyer's guide.
- Audience reaches the site via search; SEO and proper indexing are important.
- Site is deployed/published through a hosting flow that serves built output.

## Brand personality & voice

- Production-quality, polished presentation expected (per global instructions in `.bolt/prompt`).

## Visual design & UX direction

- Tech stack: Vite + React, JSX, Tailwind CSS, React hooks, Lucide React icons (per `.bolt/prompt`).
- No additional UI/theme packages unless explicitly requested.
- Logos sourced from Lucide React.

## Decisions, constraints & rationale

- Blog articles are prerendered as full static HTML pages at build time so hosting serves real pages (not plain text / not copies of the homepage).
- Each generated article page includes its own title, description, preview image, article body, and canonical URL.
- The blog index page is also prerendered and links to all 13 articles.
- Build step writes one HTML file per article and one for the blog index.
- A new article only gets its own static page on the next publish; republishing is required after adding posts.
- Image/video assets and logo had gone missing from the repo multiple times; they were restored from the live site and renamed. Older articles and the buyer's guide were updated to reference the new image filenames.

## Open questions & assumptions

- Missing assets recur (images, video, logo vanish from project). Root cause unknown; may need a permanent fix or asset audit.
- Whether any other legacy content still references old image filenames beyond the 3 older articles and buyer's guide is unverified.
- Live-site verification of the prerender fix is pending until the user publishes.