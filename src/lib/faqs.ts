import { PAGO_TXT, TEXTOS, type Lang } from '../i18n/textos';

export interface Faq {
  q: string;
  a: string;
}

/** Preguntas comunes a todas las páginas (sin seguro, precio, tiempos, pago), en el idioma de la página. */
export function faqsGenerales(
  d: {
    ciudadCorta: string;
    minutos: number | string;
    minutosConfirmados?: boolean;
    precioDesde: number;
  },
  lang: Lang = 'es',
): Faq[] {
  return TEXTOS[lang].faqsGenerales({ ...d, pago: PAGO_TXT[lang] });
}

/**
 * Fuera de Cataluña el servicio lo hace una grúa colaboradora (dato de negocio,
 * 2026-12-03): se dice claro quién va y que el precio cerrado lo damos nosotros.
 * Solo en castellano: estas páginas no tienen traducción.
 */
export function faqRed(d: { ciudadCorta: string; comunidad: string }): Faq[] {
  if (d.comunidad === 'Cataluña') return [];
  return [
    {
      q: `¿Quién viene a recogerme en ${d.ciudadCorta}?`,
      a: 'Una grúa de nuestra red de colaboradores en la zona. Tú tratas con nosotros: te damos el precio cerrado al llamar y es el que pagas, aunque el servicio lo haga un colaborador.',
    },
  ];
}
