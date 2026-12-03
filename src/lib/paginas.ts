import { getCollection, type CollectionEntry } from 'astro:content';
import { PHONE, SITE, WHATSAPP } from '../config/site';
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

export function seo(d: PaginaData & { seo?: { title?: string; description?: string } }) {
  const servicio = NOMBRE_SERVICIO[d.servicio ?? 'remolque'];
  const candidatos = [
    `${servicio} en ${d.ciudadCorta} 24 h · Precio cerrado | ${SITE.name}`,
    `${servicio} en ${d.ciudadCorta} 24 h | ${SITE.name}`,
    `${servicio} en ${d.ciudadCorta} 24 h`,
  ];
  const title = d.seo?.title ?? candidatos.find((t) => t.length <= 60) ?? candidatos[2];
  const description =
    d.seo?.description ??
    `${servicio} urgente en ${d.ciudadCorta} en ${d.minutos} min, 24 h. Desde ${d.precioDesde} €, precio cerrado antes de salir y sin seguro. Llama o escribe por WhatsApp.`.slice(
      0,
      155,
    );
  return { title, description };
}

/** Datos estructurados: AutomotiveBusiness + Service + FAQPage. */
export function jsonLd(opts: {
  path: string;
  pagina: PaginaData;
  faqs: { q: string; a: string }[];
  geo?: { lat: number; lng: number };
  areas: string[];
  /** Solo en la portada: WebSite (nombre del sitio en Google) y Organization (logo). */
  portada?: boolean;
}) {
  const url = new URL(opts.path, SITE.url).href;
  const negocio: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'AutomotiveBusiness',
    '@id': `${SITE.url}/#negocio`,
    name: SITE.name,
    url: SITE.url,
    telephone: PHONE.e164,
    image: `${SITE.url}/og-gruas-urgente.jpg`,
    logo: `${SITE.url}/icon-512.png`,
    priceRange: `Desde ${opts.pagina.precioDesde} €`,
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
    areaServed: opts.areas.map((a) => ({ '@type': 'City', name: a })),
    contactPoint: [
      { '@type': 'ContactPoint', telephone: PHONE.e164, contactType: 'emergency', areaServed: 'ES', availableLanguage: ['es', 'ca'] },
      { '@type': 'ContactPoint', url: `https://wa.me/${WHATSAPP.number}`, contactType: 'customer service', areaServed: 'ES' },
    ],
  };
  if (opts.geo) negocio.geo = { '@type': 'GeoCoordinates', latitude: opts.geo.lat, longitude: opts.geo.lng };
  // Valoración agregada solo si las reseñas reales están en la página.
  if (resenas.items.length && resenas.valoracion && resenas.total) {
    negocio.aggregateRating = { '@type': 'AggregateRating', ratingValue: resenas.valoracion, reviewCount: resenas.total };
  }

  const servicio = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: NOMBRE_SERVICIO[opts.pagina.servicio ?? 'remolque'] + ' urgente 24 h',
    name: `${NOMBRE_SERVICIO[opts.pagina.servicio ?? 'remolque']} en ${opts.pagina.ciudad}`,
    url,
    provider: { '@id': `${SITE.url}/#negocio` },
    areaServed:
      opts.path === '/'
        ? { '@type': 'Country', name: 'España' }
        : { '@type': 'City', name: opts.pagina.ciudad },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'EUR',
      priceSpecification: { '@type': 'PriceSpecification', minPrice: opts.pagina.precioDesde, priceCurrency: 'EUR' },
      availability: 'https://schema.org/InStock',
    },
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

  if (!opts.portada) return [negocio, servicio, faq];

  // Google toma el nombre del sitio (la línea encima de la URL) de WebSite.name en la portada.
  const sitio = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE.url}/#sitio`,
    name: SITE.name,
    alternateName: ['Grúa Urgente', 'grua-urgente.es'],
    url: `${SITE.url}/`,
    inLanguage: 'es-ES',
    publisher: { '@id': `${SITE.url}/#negocio` },
  };
  return [sitio, negocio, servicio, faq];
}
