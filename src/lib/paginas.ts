import { getCollection, type CollectionEntry } from 'astro:content';
import { LEGAL, PHONE, SAME_AS, SITE, WHATSAPP } from '../config/site';
import type { CiudadEnlace, PaginaData } from '../components/Landing.astro';
import resenas from '../data/resenas.json';

export type Pagina = CollectionEntry<'paginas'>;

let avisado = false;

export async function getPaginasPublicadas(): Promise<Pagina[]> {
  const todas = await getCollection('paginas', ({ data }) => data.publicada);
  const provisionales = todas.filter((p) => p.data.valoresProvisionales).map((p) => p.id);
  if (provisionales.length && import.meta.env.PROD && !avisado) {
    avisado = true;
    console.warn(
      `\n⚠  ${provisionales.length} páginas con minutos/precio PROVISIONALES (pendiente de negocio): ${provisionales.join(', ')}\n`,
    );
  }
  return todas.sort((a, b) => a.data.orden - b.data.orden);
}

/** Páginas de comunidad (hub): sus ciudades enlazan a ellas y las llevan en las migas. */
export const HUBS: Record<string, { path: string; name: string; texto: string }> = {
  Cataluña: { path: '/grua-cataluna/', name: 'Grúa en Cataluña', texto: 'Ver grúa urgente en toda Cataluña →' },
};

/** Datos de la plantilla: los minutos solo se prometen si negocio los ha confirmado. */
export function datosLanding(p: Pagina): PaginaData {
  return { ...p.data, minutosConfirmados: !p.data.valoresProvisionales };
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

const NOMBRE_SERVICIO: Record<string, string> = {
  moto: 'Grúa para moto',
  furgoneta: 'Grúa para furgoneta',
  bateria: 'Arranque de batería',
  rueda: 'Cambio de rueda',
  remolque: 'Grúa',
};

/** Recorta en la última palabra completa sin pasar de `max` caracteres. */
function recortar(texto: string, max: number) {
  if (texto.length <= max) return texto;
  return texto.slice(0, texto.lastIndexOf(' ', max)).replace(/[\s,.;:·–-]+$/, '') + '.';
}

export function seo(d: PaginaData & { seo?: { title?: string; description?: string }; valoresProvisionales?: boolean }) {
  const servicio = NOMBRE_SERVICIO[d.servicio ?? 'remolque'];
  const candidatos = [
    `${servicio} en ${d.ciudadCorta} 24 h, sin seguro | ${SITE.name}`,
    `${servicio} en ${d.ciudadCorta} 24 h | ${SITE.name}`,
    `${servicio} en ${d.ciudadCorta} 24 h`,
  ];
  const title = d.seo?.title ?? candidatos.find((t) => t.length <= 60) ?? candidatos[2];
  // Minutos y precio solo en la descripción cuando negocio los ha confirmado.
  const cifras = d.valoresProvisionales === false ? ` Llegamos en unos ${d.minutos} min, desde ${d.precioDesde} €.` : '';
  // Coma y no «y»: algunas vías ya traen «y» dentro («N-II y A-2»).
  const vias = d.vias?.length ? `, también en ${d.vias.slice(0, 2).join(', ')}` : '';
  const description =
    d.seo?.description ??
    recortar(
      `${servicio} urgente en ${d.ciudadCorta} las 24 h${vias}.${cifras} Sin seguro y con precio cerrado antes de salir. Llama o WhatsApp.`,
      155,
    );
  return { title, description };
}

/**
 * Datos estructurados: WebSite + AutomotiveBusiness + Service (+ BreadcrumbList) + FAQPage.
 * Negocio de área de servicio: sin `geo` ni dirección de local (no hay local al público).
 * Precio solo cuando negocio lo ha confirmado (`valoresProvisionales: false`).
 */
export function jsonLd(opts: {
  path: string;
  pagina: PaginaData & { valoresProvisionales?: boolean };
  faqs: { q: string; a: string }[];
  /** Municipios atendidos (solo ciudades, nunca barrios). */
  areas: string[];
  /** La página es de una comunidad (p. ej. Cataluña), no de un municipio. */
  region?: boolean;
  /** Página intermedia en las migas (p. ej. la comunidad). */
  padre?: { name: string; path: string };
}) {
  const url = new URL(opts.path, SITE.url).href;
  const esPortada = opts.path === '/';
  const precioConfirmado = opts.pagina.valoresProvisionales === false;

  const web = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE.url}/#web`,
    url: `${SITE.url}/`,
    name: SITE.name,
    inLanguage: 'es-ES',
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
    areaServed: opts.areas.map((a) => ({ '@type': 'City', name: a })),
    contactPoint: [
      { '@type': 'ContactPoint', telephone: PHONE.e164, contactType: 'emergency', areaServed: 'ES', availableLanguage: ['es', 'ca'] },
      { '@type': 'ContactPoint', url: `https://wa.me/${WHATSAPP.number}`, contactType: 'customer service', areaServed: 'ES' },
    ],
  };
  if (SAME_AS.length) negocio.sameAs = SAME_AS;
  // Valoración agregada solo si las reseñas reales están en la página.
  if (resenas.items.length && resenas.valoracion && resenas.total) {
    negocio.aggregateRating = { '@type': 'AggregateRating', ratingValue: resenas.valoracion, reviewCount: resenas.total };
  }

  const servicio: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: NOMBRE_SERVICIO[opts.pagina.servicio ?? 'remolque'] + ' urgente 24 h',
    name: `${NOMBRE_SERVICIO[opts.pagina.servicio ?? 'remolque']} en ${opts.pagina.ciudad}`,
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

  const migas = esPortada
    ? null
    : {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { name: 'Inicio', item: `${SITE.url}/` },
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
