/** Guías indexables en castellano: sitemap y enlaces del pie. */
export const GUIAS = [
  { path: '/precio-grua/', texto: 'Precio de la grúa' },
  { path: '/grua-sin-seguro/', texto: 'Grúa sin seguro' },
  { path: '/averia-en-carretera/', texto: 'Qué hacer si te quedas tirado' },
];

/** Páginas de servicio para toda España, por id de servicio de la landing. */
export const SERVICIOS_HUB = {
  moto: { path: '/grua-moto/', texto: 'Grúa para moto' },
  furgoneta: { path: '/grua-furgoneta/', texto: 'Grúa para furgoneta' },
  bateria: { path: '/arranque-bateria/', texto: 'Arranque de batería' },
  rueda: { path: '/cambio-rueda/', texto: 'Cambio de rueda' },
} as const;

/** Todo lo que va en el pie y en el sitemap. */
export const PAGINAS_INFO = [...GUIAS, ...Object.values(SERVICIOS_HUB), { path: '/quienes-somos/', texto: 'Quiénes somos' }];
