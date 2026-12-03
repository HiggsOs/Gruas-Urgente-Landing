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
