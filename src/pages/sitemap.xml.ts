// Sitemap for search engines. One page today; add paths here as the site grows.
import type { APIRoute } from 'astro';

const paths = ['/'];

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://franzmozar.com');
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = paths
    .map((p) => `  <url>\n    <loc>${new URL(p, base).href}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`)
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
