const BRAND = 'RE/MAX Next Door';
const TRAILING_BRANDS = /(\s*[|\-–—]\s*(RE\/MAX Next Door|Prime Real Estate DR))+\s*$/i;

export function articleTitle(post: { meta_title?: string | null; title: string }): string {
  const base = (post.meta_title || post.title).replace(TRAILING_BRANDS, '').trim() || post.title;
  return `${base} | ${BRAND}`;
}
