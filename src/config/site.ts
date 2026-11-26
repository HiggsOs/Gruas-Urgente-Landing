/**
 * Configuración central de la marca. Todo lo que negocio o marketing tiene que
 * cambiar antes de lanzar vive aquí.
 *
 * PENDIENTE antes de producción (spec "Decisiones pendientes"):
 *  - SITE_URL: dominio definitivo de la marca.
 *  - GTM_ID / GOOGLE_ADS_ID: contenedores reales.
 *  - LEGAL: datos de la sociedad para el aviso legal.
 *  - Formas de pago: confirmar con operaciones.
 */

export const SITE = {
  name: 'Grúas Urgente',
  url: import.meta.env.PUBLIC_SITE_URL ?? 'https://www.gruasurgente.es',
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
  /** Endpoint del Worker que registra el código de atribución. */
  endpoint: '/api/wa-click',
};

export const TRACKING = {
  /** Contenedor de Google Tag Manager (web). Vacío = no se carga. */
  gtmId: import.meta.env.PUBLIC_GTM_ID ?? '',
  /** Dominio propio del GTM server-side (p. ej. https://metrics.gruasurgente.es). Vacío = googletagmanager.com */
  gtmServerUrl: import.meta.env.PUBLIC_GTM_SERVER_URL ?? '',
};

/** Valores por defecto de la portada cuando no llega ciudad en la URL. */
export const DEFAULTS = {
  minutos: 30,
  precioDesde: 100,
};

export const PAGO = {
  // PENDIENTE: confirmar con operaciones antes de lanzar.
  formas: 'tarjeta, Bizum o efectivo',
};

export const LEGAL = {
  // PENDIENTE: datos reales de la sociedad titular de la marca.
  razonSocial: '[Razón social pendiente]',
  cif: '[CIF pendiente]',
  domicilio: '[Domicilio social pendiente]',
  email: '[email de contacto pendiente]',
};

export const telHref = `tel:${PHONE.e164}`;
