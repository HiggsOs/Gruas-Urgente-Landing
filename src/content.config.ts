import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Una entrada = una página /grua-[ciudad]/ o /grua-[servicio]-[ciudad]/.
 * El nombre del archivo es el slug de la URL.
 */
const paginas = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/paginas' }),
  schema: z.object({
    tipo: z.enum(['ciudad', 'servicio']),
    /** Solo en páginas de servicio */
    servicio: z.enum(['moto', 'furgoneta', 'bateria', 'rueda', 'remolque']).optional(),
    publicada: z.boolean().default(true),
    orden: z.number().default(100),

    ciudad: z.string(),
    /** Nombre corto para el titular (cabe en una línea de móvil) */
    ciudadCorta: z.string(),
    provincia: z.string(),
    comunidad: z.string(),
    geo: z.object({ lat: z.number(), lng: z.number() }),
    /** La página es de una isla o comarca, no de un municipio (schema: AdministrativeArea). */
    esRegion: z.boolean().default(false),

    /** Valores que define negocio por ciudad */
    minutos: z.number(),
    precioDesde: z.number(),
    /** true mientras negocio no confirme los MINUTOS de llegada: el build avisa */
    valoresProvisionales: z.boolean().default(true),
    /** true cuando negocio ha confirmado `precioDesde` (schema Offer y cifra en la description) */
    precioConfirmado: z.boolean().default(false),

    /** Opcional: si no se define, se genera a partir de ciudad, minutos y precio */
    seo: z
      .object({
        title: z.string().max(60).optional(),
        description: z.string().max(155).optional(),
      })
      .default({}),

    /** Texto único de la página (no clonar entre ciudades) */
    intro: z.string(),
    /** Párrafos propios de la ciudad (contenido local, no plantilla). */
    detalle: z.array(z.string()).optional(),
    zonas: z.array(z.string()).min(4),
    vias: z.array(z.string()).min(2),
    consejo: z.object({ titulo: z.string(), texto: z.string() }),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).min(2),

    mensajeWhatsApp: z.string(),
  }),
});

/**
 * Traducción de una página de `paginas`: traducciones/<lang>/<slug>.json.
 * Solo los textos; minutos, precio, geo, tipo y orden salen de la página castellana.
 */
const traducciones = defineCollection({
  loader: glob({ pattern: '*/*.json', base: './src/content/traducciones' }),
  schema: z.object({
    ciudad: z.string(),
    ciudadCorta: z.string(),
    intro: z.string(),
    /** Párrafos propios de la ciudad (contenido local, no plantilla). */
    detalle: z.array(z.string()).optional(),
    zonas: z.array(z.string()).min(4),
    vias: z.array(z.string()).min(2),
    consejo: z.object({ titulo: z.string(), texto: z.string() }),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).min(2),
    mensajeWhatsApp: z.string(),
    seo: z
      .object({
        title: z.string().max(60).optional(),
        description: z.string().max(155).optional(),
      })
      .default({}),
  }),
});

export const collections = { paginas, traducciones };
