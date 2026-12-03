/**
 * Configuración central de la marca. Todo lo que negocio o marketing tiene que
 * cambiar antes de lanzar vive aquí.
 *
 * PENDIENTE antes de producción (spec "Decisiones pendientes"):
 *  - GTM_ID / GOOGLE_ADS_ID: contenedores reales.
 *  - Formas de pago: confirmar con operaciones.
 */

export const SITE = {
  name: 'Grúas Urgente',
  url: import.meta.env.PUBLIC_SITE_URL ?? 'https://grua-urgente.es',
  locale: 'es_ES',
};

/**
 * Número base de CloudTalk. Se escribe SIEMPRE con este mismo formato en el
 * HTML para que la etiqueta de Google pueda encontrarlo y sustituirlo por el
 * número de desvío (phone_conversion_number = PHONE.display).
 */
export const PHONE = {
  display: '+34 518 80 80 38',
  e164: '+34518808038',
};

/** Número de WhatsApp de la marca, solo dígitos con prefijo para wa.me */
export const WHATSAPP = {
  number: '34643188262',
  display: '+34 643 18 82 62',
  /** Mensaje por defecto; cada página puede definir el suyo. */
  defaultMessage: 'Hola, necesito una grúa.',
  /** Endpoint (server/server.mjs) que registra el código de atribución. */
  endpoint: '/api/wa-click',
};

export const TRACKING = {
  /** Contenedor de Google Tag Manager (web). Vacío = no se carga. */
  gtmId: import.meta.env.PUBLIC_GTM_ID ?? '',
  /** Dominio propio del GTM server-side (p. ej. https://metrics.grua-urgente.es). Vacío = googletagmanager.com */
  gtmServerUrl: import.meta.env.PUBLIC_GTM_SERVER_URL ?? '',
};

/**
 * Perfiles oficiales de la marca (sameAs en el JSON-LD): Perfil de Empresa de
 * Google, redes, directorios. Solo URLs reales y públicas de Grúas Urgente.
 * PENDIENTE: añadirlos según se creen.
 */
export const SAME_AS: string[] = [];

/** Valores por defecto de la portada cuando no llega ciudad en la URL. */
export const DEFAULTS = {
  minutos: 30,
  precioDesde: 100,
};

export const PAGO = {
  // Confirmado por negocio (2026-12-03). Si cambia, actualizar también PAGO_TXT en src/i18n/textos.ts.
  formas: 'tarjeta, Bizum o efectivo',
};

export const LEGAL = {
  razonSocial: 'Autofix Mobility S.L.',
  cif: 'B75551176',
  domicilio: 'Carrer de les Flors, 20, 43894 Camarles (Tarragona)',
  email: 'autofixmobility@gmail.com',
};

/**
 * Freno de lanzamiento: la LSSI (art. 10) obliga a publicar los datos reales
 * del titular. En `astro build` (producción) falla si queda algún «pendiente»;
 * en `astro dev` se deja pasar para poder seguir trabajando.
 */
if (import.meta.env.PROD) {
  const pendientes = Object.entries(LEGAL)
    .filter(([, v]) => /pendiente/i.test(v))
    .map(([k]) => k);
  if (pendientes.length) {
    throw new Error(
      `Datos legales sin rellenar en src/config/site.ts (LEGAL): ${pendientes.join(', ')}. ` +
        'No se publica la web con «pendiente» en el aviso legal ni en el pie.',
    );
  }
}

export const telHref = `tel:${PHONE.e164}`;
