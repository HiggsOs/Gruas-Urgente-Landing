/**
 * Lógica de contacto y atribución de la landing (único JS propio).
 *  - Consentimiento (Consent Mode v2) y banner.
 *  - Captura de gclid / gbraid / wbraid / UTM en cookie propia de 90 días (solo con consentimiento de publicidad).
 *  - Código de atribución de WhatsApp + registro en /api/wa-click (sin bloquear nunca el contacto).
 *  - Ubicación opcional para el mensaje de WhatsApp.
 *  - Eventos call_click / whatsapp_click / location_shared al dataLayer.
 */

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const WA_ENDPOINT = '/api/wa-click';
const ATTR_COOKIE = 'gu_attr';
const CONSENT_COOKIE = 'gu_consent';
const DIAS_ATRIBUCION = 90;
// Sin caracteres ambiguos: fuera 0/O, 1/I/L.
const ALFABETO = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
const LONGITUD_CODIGO = 5;
const PARAMS = ['gclid', 'gbraid', 'wbraid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const;

window.dataLayer = window.dataLayer || [];
const gtag: (...args: unknown[]) => void =
  window.gtag ??
  function () {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };

/* ---------------- cookies ---------------- */
function leerCookie(nombre: string): string | null {
  const m = document.cookie.match(new RegExp('(?:^|; )' + nombre + '=([^;]*)'));
  return m ? decodeURIComponent(m[1]) : null;
}
function escribirCookie(nombre: string, valor: string, dias: number) {
  const seguro = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${nombre}=${encodeURIComponent(valor)}; Max-Age=${dias * 86400}; Path=/; SameSite=Lax${seguro}`;
}
function borrarCookie(nombre: string) {
  document.cookie = `${nombre}=; Max-Age=0; Path=/; SameSite=Lax`;
}

/* ---------------- consentimiento ---------------- */
const tieneConsentimientoPublicidad = () => leerCookie(CONSENT_COOKIE) === 'all';

function aplicarConsentimiento(eleccion: 'all' | 'none') {
  escribirCookie(CONSENT_COOKIE, eleccion, 180);
  document.documentElement.dataset.consent = eleccion;
  const estado = eleccion === 'all' ? 'granted' : 'denied';
  gtag('consent', 'update', {
    ad_storage: estado,
    ad_user_data: estado,
    ad_personalization: estado,
    analytics_storage: estado,
  });
  window.dataLayer.push({ event: 'consent_update', consent_choice: eleccion });
  if (eleccion === 'all') capturarAtribucion();
  else borrarCookie(ATTR_COOKIE);
}

document.querySelectorAll<HTMLButtonElement>('[data-consent-choice]').forEach((b) =>
  b.addEventListener('click', () => aplicarConsentimiento(b.dataset.consentChoice as 'all' | 'none')),
);
document.querySelectorAll('[data-abrir-cookies]').forEach((b) =>
  b.addEventListener('click', () => {
    document.documentElement.dataset.consent = 'pending';
    document.querySelector<HTMLButtonElement>('[data-consent-choice="all"]')?.focus();
  }),
);

/* ---------------- atribución ---------------- */
type Atribucion = Partial<Record<(typeof PARAMS)[number], string>> & {
  landing_url?: string;
  referrer?: string;
  ts?: string;
};

function capturarAtribucion() {
  if (!tieneConsentimientoPublicidad()) return;
  const q = new URLSearchParams(location.search);
  const datos: Atribucion = {};
  for (const p of PARAMS) {
    const v = q.get(p);
    if (v) datos[p] = v.slice(0, 200);
  }
  // Solo un clic de anuncio (o una campaña con UTM) sobrescribe el origen guardado: gana el último clic.
  if (!datos.gclid && !datos.gbraid && !datos.wbraid && !datos.utm_source) return;
  datos.landing_url = location.origin + location.pathname;
  datos.referrer = document.referrer.slice(0, 300);
  datos.ts = new Date().toISOString();
  escribirCookie(ATTR_COOKIE, JSON.stringify(datos), DIAS_ATRIBUCION);
}

function leerAtribucion(): Atribucion {
  try {
    return JSON.parse(leerCookie(ATTR_COOKIE) || '{}');
  } catch {
    return {};
  }
}

capturarAtribucion();

/* ---------------- eventos ---------------- */
function evento(nombre: string, posicion: string, extra: Record<string, unknown> = {}) {
  window.dataLayer.push({
    event: nombre,
    button_position: posicion,
    page_path: location.pathname,
    ...extra,
  });
}

document.querySelectorAll<HTMLAnchorElement>('[data-call]').forEach((a) =>
  a.addEventListener('click', () => evento('call_click', a.dataset.pos || 'desconocida')),
);

/* ---------------- WhatsApp ---------------- */
let ubicacion: string | null = null;

function generarCodigo(): string {
  const bytes = new Uint8Array(LONGITUD_CODIGO);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => ALFABETO[b % ALFABETO.length]).join('');
}

function registrarClic(codigo: string, posicion: string) {
  const cuerpo = JSON.stringify({
    code: codigo,
    ...leerAtribucion(),
    page: location.pathname,
    position: posicion,
    clicked_at: new Date().toISOString(),
  });
  // sendBeacon sobrevive a la navegación hacia WhatsApp y nunca bloquea.
  try {
    const ok = navigator.sendBeacon?.(WA_ENDPOINT, new Blob([cuerpo], { type: 'application/json' }));
    if (!ok) fetch(WA_ENDPOINT, { method: 'POST', body: cuerpo, keepalive: true, headers: { 'content-type': 'application/json' } }).catch(() => {});
  } catch {
    /* la medición nunca bloquea el contacto */
  }
}

/* Textos de este script según <html lang> (la página ya viene traducida). */
const TXT = {
  es: {
    miUbicacion: 'Mi ubicación',
    sinGeo: 'Tu móvil no permite compartir ubicación. Escríbenos la dirección.',
    buscando: 'Buscando tu ubicación…',
    lista: 'Ubicación lista. Abriendo WhatsApp…',
    error: 'No pudimos obtener tu ubicación. Escríbenos la dirección por WhatsApp.',
  },
  ca: {
    miUbicacion: 'La meva ubicació',
    sinGeo: "El teu mòbil no permet compartir la ubicació. Escriu-nos l'adreça.",
    buscando: 'Buscant la teva ubicació…',
    lista: 'Ubicació llesta. Obrint WhatsApp…',
    error: "No hem pogut obtenir la teva ubicació. Escriu-nos l'adreça per WhatsApp.",
  },
  en: {
    miUbicacion: 'My location',
    sinGeo: "Your phone can't share its location. Please type the address.",
    buscando: 'Finding your location…',
    lista: 'Location ready. Opening WhatsApp…',
    error: "We couldn't get your location. Please send us the address on WhatsApp.",
  },
  fr: {
    miUbicacion: 'Ma position',
    sinGeo: "Votre téléphone ne permet pas de partager la position. Écrivez-nous l'adresse.",
    buscando: 'Recherche de votre position…',
    lista: 'Position prête. Ouverture de WhatsApp…',
    error: "Impossible d'obtenir votre position. Envoyez-nous l'adresse sur WhatsApp.",
  },
  de: {
    miUbicacion: 'Mein Standort',
    sinGeo: 'Ihr Handy kann den Standort nicht teilen. Schreiben Sie uns die Adresse.',
    buscando: 'Standort wird ermittelt…',
    lista: 'Standort bereit. WhatsApp wird geöffnet…',
    error: 'Wir konnten Ihren Standort nicht ermitteln. Schicken Sie uns die Adresse per WhatsApp.',
  },
};
const txt = TXT[document.documentElement.lang as keyof typeof TXT] ?? TXT.es;

function urlWhatsApp(base: string, mensaje: string, posicion: string): string {
  let texto = mensaje;
  let codigo: string | undefined;
  if (tieneConsentimientoPublicidad()) {
    codigo = generarCodigo();
    texto += ` Ref: #${codigo}`;
    registrarClic(codigo, posicion);
  }
  if (ubicacion) texto += `\n${txt.miUbicacion}: ${ubicacion}`;
  evento('whatsapp_click', posicion, codigo ? { wa_code: codigo } : {});
  const url = new URL(base);
  url.searchParams.set('text', texto);
  return url.toString();
}

document.querySelectorAll<HTMLAnchorElement>('[data-wa]').forEach((a) => {
  const base = a.href.split('?')[0];
  a.addEventListener('click', () => {
    // Se reescribe el href antes de que el navegador siga el enlace (sin preventDefault: nunca se bloquea).
    a.href = urlWhatsApp(base, a.dataset.msg || '', a.dataset.pos || 'desconocida');
  });
});

/* ---------------- ubicación ---------------- */
document.querySelectorAll<HTMLButtonElement>('[data-ubicacion]').forEach((btn) => {
  const etiqueta = btn.querySelector('[data-ubicacion-txt]');
  const estado = document.querySelector('[data-ubicacion-estado]');
  const waBase = document.querySelector<HTMLAnchorElement>('[data-wa]')?.href.split('?')[0];
  const decir = (t: string) => {
    if (etiqueta) etiqueta.textContent = t;
    if (estado) estado.textContent = t;
  };

  btn.addEventListener('click', () => {
    if (!('geolocation' in navigator) || !waBase) {
      decir(txt.sinGeo);
      return;
    }
    btn.disabled = true;
    decir(txt.buscando);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        ubicacion = `https://maps.google.com/?q=${latitude.toFixed(6)},${longitude.toFixed(6)}`;
        window.dataLayer.push({ event: 'location_shared', page_path: location.pathname });
        decir(txt.lista);
        location.href = urlWhatsApp(waBase, btn.dataset.msg || '', btn.dataset.pos || 'ubicacion');
        btn.disabled = false;
      },
      () => {
        btn.disabled = false;
        decir(txt.error);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
    );
  });
});

export {};
