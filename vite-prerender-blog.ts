import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import type { Plugin } from 'vite';
import { articleTitle } from './src/lib/articleTitle';

const SITE_URL = 'https://www.primerealestatedr.com';
const BRAND = 'RE/MAX Next Door';
const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
// The publish build cannot reach the database, so local builds refresh this copy and publish builds read it.
const SNAPSHOT_PATH = resolve('src/data/blog-posts-snapshot.json');

type Post = {
  slug: string;
  title: string;
  excerpt: string;
  content_html: string;
  meta_title: string | null;
  meta_description: string | null;
  featured_image: string | null;
  published_at: string;
  updated_at: string;
};

type PageMeta = {
  title: string;
  description: string;
  url: string;
  type: 'website' | 'article';
  image: string | null;
  jsonLd: Record<string, unknown>;
  body: string;
};

function esc(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function setMeta(html: string, attr: 'name' | 'property', key: string, value: string): string {
  const re = new RegExp(`<meta ${attr}="${key.replace(/[.:]/g, '\\$&')}" content="[^"]*"\\s*/?>`);
  return html.replace(re, `<meta ${attr}="${key}" content="${esc(value)}" />`);
}

function removeMeta(html: string, attr: 'name' | 'property', key: string): string {
  const re = new RegExp(`\\s*<meta ${attr}="${key.replace(/[.:]/g, '\\$&')}" content="[^"]*"\\s*/?>`, 'g');
  return html.replace(re, '');
}

function renderPage(template: string, page: PageMeta): string {
  let html = template
    .replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '')
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(page.title)}</title>`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${esc(page.url)}" />`);

  html = removeMeta(html, 'name', 'keywords');
  html = setMeta(html, 'name', 'description', page.description);
  html = setMeta(html, 'property', 'og:type', page.type);
  html = setMeta(html, 'property', 'og:url', page.url);
  html = setMeta(html, 'property', 'og:title', page.title);
  html = setMeta(html, 'property', 'og:description', page.description);
  html = setMeta(html, 'name', 'twitter:url', page.url);
  html = setMeta(html, 'name', 'twitter:title', page.title);
  html = setMeta(html, 'name', 'twitter:description', page.description);
  if (page.image) {
    html = setMeta(html, 'property', 'og:image', page.image);
    html = setMeta(html, 'name', 'twitter:image', page.image);
    for (const key of ['og:image:width', 'og:image:height', 'og:image:alt']) html = removeMeta(html, 'property', key);
    html = removeMeta(html, 'name', 'twitter:image:alt');
  }

  const jsonLd = JSON.stringify(page.jsonLd).replace(/</g, '\\u003c');
  html = html.replace('</head>', `  <script type="application/ld+json">${jsonLd}</script>\n  </head>`);

  const rootStart = html.indexOf('<div id="root">');
  const rootEnd = html.indexOf('</div>', rootStart);
  if (rootStart === -1 || rootEnd === -1) throw new Error('prerender-blog: #root not found in built index.html');
  return `${html.slice(0, rootStart)}<div id="root">\n${page.body}\n    </div>${html.slice(rootEnd + '</div>'.length)}`;
}

function nav(): string {
  return `      <nav aria-label="Breadcrumb"><a href="${SITE_URL}/">Home</a> › <a href="${SITE_URL}/blog">Journal</a></nav>`;
}

const FOOTER = `      <footer>
        <p><strong>${BRAND}</strong> — Luxury real estate in Santo Domingo, Punta Cana, Cap Cana and Bayahibe. Phone/WhatsApp: +1-809-426-2269</p>
        <p><a href="${SITE_URL}/#propiedades">View properties for sale</a> · <a href="${SITE_URL}/blog">More articles</a></p>
      </footer>`;

function articlePage(p: Post): PageMeta {
  const url = `${SITE_URL}/blog/${p.slug}`;
  const description = p.meta_description || p.excerpt;
  const date = p.published_at.slice(0, 10);
  return {
    title: articleTitle(p),
    description,
    url,
    type: 'article',
    image: p.featured_image,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BlogPosting',
          headline: p.title,
          description,
          image: p.featured_image ?? undefined,
          datePublished: p.published_at,
          dateModified: p.updated_at,
          mainEntityOfPage: url,
          author: { '@type': 'Person', name: 'Harold', worksFor: { '@type': 'RealEstateAgent', name: BRAND } },
          publisher: { '@type': 'RealEstateAgent', name: BRAND, url: SITE_URL },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
            { '@type': 'ListItem', position: 2, name: 'Journal', item: `${SITE_URL}/blog` },
            { '@type': 'ListItem', position: 3, name: p.title, item: url },
          ],
        },
      ],
    },
    body: `      <article>
${nav()}
        <h1>${esc(p.title)}</h1>
        ${p.excerpt ? `<p>${esc(p.excerpt)}</p>` : ''}
        <p>By Harold, ${BRAND} · <time datetime="${date}">${date}</time></p>
        ${p.featured_image ? `<img src="${esc(p.featured_image)}" alt="${esc(p.title)}" />` : ''}
${p.content_html}
      </article>
${FOOTER}`,
  };
}

// Articles published by webhook after the last publish get this page: no homepage canonical, so the app's own canonical wins once rendered.
function articleShell(template: string, links: { url: string; title: string }[]): string {
  const items = links.map((l) => `          <li><a href="${esc(l.url)}">${esc(l.title)}</a></li>`).join('\n');
  const html = renderPage(template, {
    title: `Journal | ${BRAND}`,
    description: 'Dominican Republic real estate insights from Harold at RE/MAX Next Door.',
    url: `${SITE_URL}/blog`,
    type: 'article',
    image: null,
    jsonLd: { '@context': 'https://schema.org', '@type': 'WebPage', isPartOf: { '@type': 'Blog', url: `${SITE_URL}/blog` } },
    body: `      <main>
${nav()}
        <p>Loading article…</p>
        <h2>More articles</h2>
        <ul>
${items}
        </ul>
      </main>
${FOOTER}`,
  });
  return html
    .replace(/\s*<link rel="canonical" href="[^"]*"\s*\/?>/, '')
    .replace(/\s*<meta (property="og:url"|name="twitter:url") content="[^"]*"\s*\/?>/g, '');
}

function indexPage(links: { url: string; title: string; excerpt: string }[]): PageMeta {
  const url = `${SITE_URL}/blog`;
  const items = links
    .map((l) => `        <li><h2><a href="${esc(l.url)}">${esc(l.title)}</a></h2>${l.excerpt ? `<p>${esc(l.excerpt)}</p>` : ''}</li>`)
    .join('\n');
  return {
    title: `Journal | Dominican Republic Real Estate Insights | ${BRAND}`,
    description: 'Market analysis, neighborhood guides and buying advice for Dominican Republic real estate from Harold at RE/MAX Next Door.',
    url,
    type: 'website',
    image: null,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: `${BRAND} Journal`,
      url,
      publisher: { '@type': 'RealEstateAgent', name: BRAND, url: SITE_URL },
      blogPost: links.map((l) => ({ '@type': 'BlogPosting', headline: l.title, url: l.url })),
    },
    body: `      <main>
        <h1>Market Insights</h1>
        <p>Expert analysis on Dominican Republic real estate trends, neighborhoods, taxes and investment opportunities.</p>
        <ul>
${items}
        </ul>
      </main>
${FOOTER}`,
  };
}

function sitemapXml(posts: Post[], handWrittenSlugs: string[]): string {
  const newest = posts.reduce((max, p) => (p.updated_at > max ? p.updated_at : max), '').slice(0, 10);
  const entry = (path: string, lastmod?: string) =>
    `  <url>\n    <loc>${esc(`${SITE_URL}${path}`)}</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''}\n  </url>`;
  const urls = [
    entry('/', newest),
    entry('/blog', newest),
    ...posts.map((p) => entry(`/blog/${p.slug}`, p.updated_at.slice(0, 10))),
    ...handWrittenSlugs.map((slug) => entry(`/blog/${slug}`)),
    entry('/privacy-policy'),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

function handWrittenArticles(blogDir: string): { slug: string; title: string; excerpt: string }[] {
  if (!existsSync(blogDir)) return [];
  return readdirSync(blogDir)
    .filter((f) => f.endsWith('.html') && f !== 'index.html')
    .map((f) => {
      const html = readFileSync(join(blogDir, f), 'utf8');
      const title = html.match(/<title>([\s\S]*?)<\/title>/)?.[1]?.trim() ?? f;
      const excerpt = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
      return { slug: f.replace(/\.html$/, ''), title, excerpt };
    });
}

async function fetchPosts(supabaseUrl: string, anonKey: string): Promise<Post[]> {
  const columns = 'slug,title,excerpt,content_html,meta_title,meta_description,featured_image,published_at,updated_at';
  const res = await fetch(
    `${supabaseUrl}/rest/v1/blog_posts?select=${columns}&is_published=eq.true&order=published_at.desc`,
    { headers: { apikey: anonKey, Authorization: `Bearer ${anonKey}` } },
  );
  if (!res.ok) throw new Error(`blog_posts request failed with status ${res.status}`);
  const data: unknown = await res.json();
  return validPosts(data);
}

function validPosts(data: unknown): Post[] {
  if (!Array.isArray(data)) throw new Error('blog posts data was not a list');
  return (data as Post[]).filter((p) => typeof p.slug === 'string' && SLUG_RE.test(p.slug) && typeof p.content_html === 'string');
}

async function loadPosts(supabaseUrl: string, anonKey: string): Promise<Post[]> {
  try {
    if (!supabaseUrl || !anonKey) throw new Error('missing Supabase environment variables');
    const posts = await fetchPosts(supabaseUrl, anonKey);
    writeFileSync(SNAPSHOT_PATH, `${JSON.stringify(posts, null, 2)}\n`);
    return posts;
  } catch (err) {
    console.warn(`prerender-blog: using saved article copy (${err instanceof Error ? err.message : String(err)})`);
  }
  if (!existsSync(SNAPSHOT_PATH)) return [];
  return validPosts(JSON.parse(readFileSync(SNAPSHOT_PATH, 'utf8')));
}

export default function prerenderBlog(env: Record<string, string>): Plugin {
  let outDir = 'dist';
  return {
    name: 'prerender-blog',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir;
    },
    async closeBundle() {
      const supabaseUrl = (env.VITE_SUPABASE_URL ?? '').trim();
      const anonKey = (env.VITE_SUPABASE_ANON_KEY ?? '').trim();

      const template = readFileSync(join(outDir, 'index.html'), 'utf8');
      const blogDir = join(outDir, 'blog');
      mkdirSync(blogDir, { recursive: true });

      const handWritten = handWrittenArticles(blogDir);
      const handWrittenSlugs = new Set(handWritten.map((a) => a.slug));
      const posts = (await loadPosts(supabaseUrl, anonKey)).filter((p) => !handWrittenSlugs.has(p.slug));

      for (const post of posts) {
        writeFileSync(join(blogDir, `${post.slug}.html`), renderPage(template, articlePage(post)));
      }

      const links = [
        ...posts.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, title: p.title, excerpt: p.excerpt })),
        ...handWritten.map((a) => ({ url: `${SITE_URL}/blog/${a.slug}`, title: a.title, excerpt: a.excerpt })),
      ];
      // blog.html rather than blog/index.html: a directory index makes the host 301 /blog to /blog/.
      writeFileSync(join(outDir, 'blog.html'), renderPage(template, indexPage(links)));
      writeFileSync(join(outDir, 'blog-article.html'), articleShell(template, links));

      // A static file is served as XML; proxying the sitemap function made the host relabel it as plain text.
      writeFileSync(join(outDir, 'sitemap.xml'), sitemapXml(posts, [...handWrittenSlugs]));

      const redirectsPath = join(outDir, '_redirects');
      const rules = [
        '/blog  /blog.html  200',
        ...posts.map((p) => `/blog/${p.slug}  /blog/${p.slug}.html  200`),
      ].join('\n');
      const redirects = readFileSync(redirectsPath, 'utf8');
      const marker = '# prerendered-blog-pages';
      if (!redirects.includes(marker)) throw new Error(`prerender-blog: "${marker}" line missing from _redirects`);
      writeFileSync(redirectsPath, redirects.replace(marker, rules));

      console.log(`prerender-blog: wrote ${posts.length} article pages and the blog index`);
    },
  };
}
