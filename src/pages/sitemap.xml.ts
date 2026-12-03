import type { APIRoute } from 'astro';
import { SITE } from '../config/site';
import { getPaginasPublicadas, getTraducciones, HUBS } from '../lib/paginas';
import { PAGINAS_INFO } from '../data/guias';
import { IDIOMAS, rutaEn } from '../i18n/textos';
import { HUB_CATALUNA } from '../data/hubCataluna';

export const GET: APIRoute = async () => {
  const paginas = await getPaginasPublicadas();
  const hoy = new Date().toISOString().slice(0, 10);
  const otros = IDIOMAS.filter((l) => l !== 'es');
  const traducidas = await Promise.all(otros.map(async (l) => [l, [...(await getTraducciones(l)).keys()]] as const));
  const urls = [
    '/',
    ...Object.values(HUBS).map((h) => h.path),
    ...PAGINAS_INFO.map((g) => g.path),
    ...paginas.map((p) => `/${p.id}/`),
    ...otros.filter((l) => HUB_CATALUNA[l]).map((l) => HUB_CATALUNA[l]!.path),
    ...traducidas.flatMap(([l, slugs]) => slugs.filter((s) => paginas.some((p) => p.id === s)).map((s) => rutaEn(l, `/${s}/`))),
  ];
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((u) => `  <url><loc>${new URL(u, SITE.url).href}</loc><lastmod>${hoy}</lastmod></url>`).join('\n') +
    '\n</urlset>\n';
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
