import type { APIRoute } from 'astro';
import { SITE } from '../config/site';
import { getPaginasPublicadas } from '../lib/paginas';

export const GET: APIRoute = async () => {
  const paginas = await getPaginasPublicadas();
  const hoy = new Date().toISOString().slice(0, 10);
  const urls = ['/', ...paginas.map((p) => `/${p.id}/`)];
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((u) => `  <url><loc>${new URL(u, SITE.url).href}</loc><lastmod>${hoy}</lastmod></url>`).join('\n') +
    '\n</urlset>\n';
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
