import { PAGO } from '../config/site';

export interface Faq {
  q: string;
  a: string;
}

/** Preguntas comunes a todas las páginas (sin seguro, precio, tiempos, pago). */
export function faqsGenerales(d: {
  ciudadCorta: string;
  minutos: number | string;
  minutosConfirmados?: boolean;
  precioDesde: number;
}): Faq[] {
  return [
    {
      q: 'No tengo seguro con asistencia. ¿Me atendéis?',
      a: 'Sí. Sin seguro, sin esperas: te decimos el precio cerrado por teléfono antes de salir y pagas solo el servicio.',
    },
    {
      q: '¿Cuánto cuesta la grúa?',
      a: `Desde ${d.precioDesde} €. El precio exacto depende de dónde estás y adónde va el vehículo; te lo damos cerrado al llamar o por WhatsApp y no cambia al llegar.`,
    },
    {
      q: '¿Cuánto tardáis en llegar?',
      a: d.minutosConfirmados
        ? `En ${d.ciudadCorta} el tiempo habitual es de unos ${d.minutos} minutos. Al llamar te decimos el tiempo real según dónde estés y el tráfico.`
        : 'Depende de dónde estés y del tráfico en ese momento. Te decimos el tiempo exacto al llamar, antes de salir, junto con el precio cerrado.',
    },
    {
      q: '¿Cómo puedo pagar?',
      a: `Al terminar el servicio, con ${PAGO.formas}. Te damos factura si la necesitas.`,
    },
    {
      q: 'Mi seguro tarda mucho. ¿Puedo llamaros igualmente?',
      a: 'Sí. Puedes pedirnos la grúa y, si tu póliza lo permite, reclamar después el reembolso a tu aseguradora con nuestra factura.',
    },
  ];
}
