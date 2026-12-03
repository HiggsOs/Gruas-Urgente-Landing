import { getCollection, type CollectionEntry } from 'astro:content';
import { LEGAL, PHONE, SAME_AS, SITE, WHATSAPP } from '../config/site';
import type { CiudadEnlace, PaginaData } from '../components/Landing.astro';
import resenas from '../data/resenas.json';
import { IDIOMAS, TEXTOS, type Lang } from '../i18n/textos';
import { HUB_CATALUNA } from '../data/hubCataluna';

export type Pagina = CollectionEntry<'paginas'>;

let avisado = false;

export async function getPaginasPublicadas(): Promise<Pagina[]> {
  const todas = await getCollection('paginas', ({ data }) => data.publicada);
  const provisionales = todas.filter((p) => p.data.valoresProvisionales).map((p) => p.id);
  if (provisionales.length && import.meta.env.PROD && !avisado) {
    avisado = true;
    console.warn(
      `\n⚠  ${provisionales.length} páginas con minutos PROVISIONALES (pendiente de negocio): ${provisionales.join(', ')}\n`,
    );
  }
  return todas.sort((a, b) => a.data.orden - b.data.orden);
}

/** Páginas de comunidad (hub): sus ciudades enlazan a ellas y las llevan en las migas. */
export const HUBS: Record<string, { path: string; name: string; texto: string }> = {
  Cataluña: { path: HUB_CATALUNA.es!.path, name: HUB_CATALUNA.es!.nombreMigas, texto: HUB_CATALUNA.es!.enlace },
};

/** Datos de la plantilla: los minutos solo se prometen si negocio los ha confirmado. */
export function datosLanding(p: Pagina): PaginaData {
  return { ...p.data, minutosConfirmados: !p.data.valoresProvisionales };
}

/* ---------------- Idiomas ---------------- */

export type Traduccion = CollectionEntry<'traducciones'>['data'];

/** Traducciones de un idioma, por slug de la página castellana. */
export async function getTraducciones(lang: Lang): Promise<Map<string, Traduccion>> {
  if (lang === 'es') return new Map();
  const tr = await getCollection('traducciones', (e) => e.id.startsWith(`${lang}/`));
  return new Map(tr.map((e) => [e.id.slice(lang.length + 1), e.data]));
}

/** Todas las traducciones: slug → idiomas en los que existe (sin el castellano). */
export async function idiomasPorSlug(): Promise<Map<string, Lang[]>> {
  const tr = await getCollection('traducciones');
  const m = new Map<string, Lang[]>();
  for (const e of tr) {
    const [lang, slug] = e.id.split('/') as [Lang, string];
    m.set(slug, [...(m.get(slug) ?? []), lang]);
  }
  return m;
}

/** Datos de la plantilla en otro idioma: textos de la traducción, cifras de la castellana. */
export function datosTraducidos(p: Pagina, tr: Traduccion): PaginaData & { valoresProvisionales: boolean; precioConfirmado: boolean } {
  return { ...datosLanding(p), ...tr, detalle: tr.detalle, valoresProvisionales: p.data.valoresProvisionales, precioConfirmado: p.data.precioConfirmado };
}

export function enlaces(paginas: Pagina[]): CiudadEnlace[] {
  return paginas.map((p) => ({
    slug: p.id,
    ciudad: p.data.ciudad,
    ciudadCorta: p.data.ciudadCorta,
    provincia: p.data.provincia,
    comunidad: p.data.comunidad,
    tipo: p.data.tipo,
    servicio: p.data.servicio,
    minutos: p.data.minutos,
    minutosConfirmados: !p.data.valoresProvisionales,
    precioDesde: p.data.precioDesde,
    geo: p.data.geo,
  }));
}

/** Recorta en la última palabra completa sin pasar de `max` caracteres. */
/** Recorta a `max` caracteres: primero por frase completa; si no queda bastante texto, por palabra. */
function recortar(texto: string, max: number) {
  if (texto.length <= max) return texto;
  const fin = texto.slice(0, max + 1).lastIndexOf('. ');
  if (fin >= 100) return texto.slice(0, fin + 1);
  return texto.slice(0, texto.lastIndexOf(' ', max - 1)).replace(/[\s,.;:·–-]+$/, '') + '.';
}

export function seo(
  d: PaginaData & { seo?: { title?: string; description?: string }; valoresProvisionales?: boolean; precioConfirmado?: boolean },
  lang: Lang = 'es',
) {
  const t = TEXTOS[lang];
  const servicio = t.nombreServicio[d.servicio ?? 'remolque'];
  const candidatos = t.seo.title(servicio, d.ciudadCorta, SITE.name);
  const title = d.seo?.title ?? candidatos.find((t) => t.length <= 60) ?? candidatos[2];
  // Minutos y precio en la descripción solo cuando negocio confirma cada uno.
  const cifras = t.seo.cifras(d.valoresProvisionales === false ? d.minutos : null, d.precioConfirmado ? d.precioDesde : null);
  // Coma y no «y»: algunas vías ya traen «y» dentro («N-II y A-2»).
  // Con dos vías, una o ninguna: la primera que quepa entera; si ninguna cabe, se recorta.
  const candidatas = [2, 1, 0].map((n) =>
    t.seo.description({ servicio, ciudad: d.ciudadCorta, vias: n && d.vias?.length ? t.seo.tambienEn(d.vias.slice(0, n)) : '', cifras }),
  );
  const description = d.seo?.description ?? candidatas.find((c) => c.length <= 155) ?? recortar(candidatas[0], 155);
  return { title, description };
}

/** WebSite + negocio (AutomotiveBusiness/EmergencyService), comunes a todas las páginas. */
function nodosBase(areaServed: unknown): [Record<string, unknown>, Record<string, unknown>] {
  const web = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE.url}/#web`,
    url: `${SITE.url}/`,
    name: SITE.name,
    alternateName: ['Grúa Urgente', 'grua-urgente.es'],
    inLanguage: IDIOMAS.map((l) => TEXTOS[l].htmlLang),
    publisher: { '@id': `${SITE.url}/#negocio` },
  };

  const negocio: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': ['AutomotiveBusiness', 'EmergencyService'],
    '@id': `${SITE.url}/#negocio`,
    name: SITE.name,
    legalName: LEGAL.razonSocial,
    taxID: LEGAL.cif,
    url: `${SITE.url}/`,
    logo: `${SITE.url}/icon-512.png`,
    image: `${SITE.url}/og-gruas-urgente.jpg`,
    telephone: PHONE.e164,
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59:59',
    },
    areaServed,
    contactPoint: [
      { '@type': 'ContactPoint', telephone: PHONE.e164, contactType: 'emergency', areaServed: 'ES', availableLanguage: ['es'] },
      { '@type': 'ContactPoint', url: `https://wa.me/${WHATSAPP.number}`, contactType: 'customer service', areaServed: 'ES' },
    ],
  };
  if (SAME_AS.length) negocio.sameAs = SAME_AS;
  // Valoración agregada solo si las reseñas reales están en la página.
  if (resenas.items.length && resenas.valoracion && resenas.total) {
    negocio.aggregateRating = { '@type': 'AggregateRating', ratingValue: resenas.valoracion, reviewCount: resenas.total };
  }
  return [web, negocio];
}

/**
 * Datos estructurados: WebSite + AutomotiveBusiness + Service (+ BreadcrumbList) + FAQPage.
 * Negocio de área de servicio: sin `geo` ni dirección de local (no hay local al público).
 * Precio (Offer) solo cuando negocio lo ha confirmado (`precioConfirmado: true`).
 */
export function jsonLd(opts: {
  path: string;
  pagina: PaginaData & { valoresProvisionales?: boolean; precioConfirmado?: boolean };
  faqs: { q: string; a: string }[];
  /** Municipios atendidos (solo ciudades, nunca barrios). */
  areas: string[];
  /** La página es de una comunidad (p. ej. Cataluña), no de un municipio. */
  region?: boolean;
  /** Las áreas son regiones (isla, comarca), no municipios. */
  areasRegion?: boolean;
  /** Página intermedia en las migas (p. ej. la comunidad). */
  padre?: { name: string; path: string };
  lang?: Lang;
  /** Portada en el idioma de la página (migas). */
  inicio?: string;
}) {
  const t = TEXTOS[opts.lang ?? 'es'];
  const nombre = t.nombreServicio[opts.pagina.servicio ?? 'remolque'];
  const url = new URL(opts.path, SITE.url).href;
  const esPortada = opts.path === '/';
  const precioConfirmado = opts.pagina.precioConfirmado === true;

  const [web, negocio] = nodosBase(opts.areas.map((a) => ({ '@type': opts.areasRegion ? 'AdministrativeArea' : 'City', name: a })));

  const servicio: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: t.servicioUrgente(nombre),
    name: t.servicioEn(nombre, opts.pagina.ciudad),
    url,
    provider: { '@id': `${SITE.url}/#negocio` },
    areaServed: esPortada
      ? { '@type': 'Country', name: 'España' }
      : opts.region
      ? { '@type': 'AdministrativeArea', name: opts.pagina.ciudad }
      : {
          '@type': 'City',
          name: opts.pagina.ciudad,
          containedInPlace: { '@type': 'AdministrativeArea', name: opts.pagina.provincia },
        },
  };
  if (precioConfirmado) {
    servicio.offers = {
      '@type': 'Offer',
      priceSpecification: { '@type': 'PriceSpecification', minPrice: opts.pagina.precioDesde, priceCurrency: 'EUR' },
    };
  }

  const migas = esPortada || opts.path === opts.inicio
    ? null
    : {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { name: t.inicio, item: new URL(opts.inicio ?? '/', SITE.url).href },
          ...(opts.padre ? [{ name: opts.padre.name, item: new URL(opts.padre.path, SITE.url).href }] : []),
          { name: servicio.name as string, item: url },
        ].map((m, i) => ({ '@type': 'ListItem', position: i + 1, ...m })),
      };

  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: opts.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return [web, negocio, servicio, ...(migas ? [migas] : []), faq];
}

/**
 * Datos estructurados de una guía (/precio-grua/, /grua-sin-seguro/):
 * WebSite + negocio + Service con precio mínimo confirmado + migas + FAQPage.
 */
export function jsonLdGuia(opts: {
  path: string;
  nombre: string;
  servicio: string;
  /** Precio mínimo confirmado para toda el área; sin él no hay Offer. */
  precioDesde?: number;
  faqs: { q: string; a: string }[];
}) {
  const url = new URL(opts.path, SITE.url).href;
  const espana = { '@type': 'Country', name: 'España' };
  const [web, negocio] = nodosBase(espana);
  const servicio: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: opts.servicio,
    name: opts.nombre,
    url,
    provider: { '@id': `${SITE.url}/#negocio` },
    areaServed: espana,
  };
  if (opts.precioDesde != null) {
    servicio.offers = {
      '@type': 'Offer',
      priceSpecification: { '@type': 'PriceSpecification', minPrice: opts.precioDesde, priceCurrency: 'EUR' },
    };
  }
  const migas = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { name: 'Inicio', item: `${SITE.url}/` },
      { name: opts.nombre, item: url },
    ].map((m, i) => ({ '@type': 'ListItem', position: i + 1, ...m })),
  };
  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: opts.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  return [web, negocio, servicio, migas, faq];
}

/** Datos estructurados de /quienes-somos/: AboutPage sobre el negocio + migas + FAQPage. */
export function jsonLdQuienes(opts: { path: string; nombre: string; faqs: { q: string; a: string }[] }) {
  const url = new URL(opts.path, SITE.url).href;
  const [web, negocio] = nodosBase({ '@type': 'Country', name: 'España' });
  const pagina = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    url,
    name: opts.nombre,
    inLanguage: 'es-ES',
    isPartOf: { '@id': `${SITE.url}/#web` },
    about: { '@id': `${SITE.url}/#negocio` },
  };
  const migas = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { name: 'Inicio', item: `${SITE.url}/` },
      { name: opts.nombre, item: url },
    ].map((m, i) => ({ '@type': 'ListItem', position: i + 1, ...m })),
  };
  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: opts.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  return [web, negocio, pagina, migas, faq];
}
