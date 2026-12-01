# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro 7 (generación estática) + Tailwind CSS 4. Islas mínimas de JS (WhatsApp, consentimiento). Hosting: EasyPanel (Docker, servidor Node propio que también registra los clics de WhatsApp). GTM web + GTM server-side en la UE.

## Users

Conductor parado en la carretera o en la calle en España, con el coche, moto o furgoneta averiado o accidentado, móvil en mano, a menudo al sol o de noche, con prisa y nervioso. Llega desde una búsqueda de Google Ads ("grúa barcelona", "grúa urgente", "grúa moto"). Muchos no tienen seguro con asistencia o su seguro tarda. Quiere llamar o escribir en un toque y saber cuánto le va a costar.

## Product Purpose

Grúas Urgente es la nueva marca de grúas de urgencia. La landing convierte búsquedas de Google en llamadas y WhatsApp, y guarda de qué anuncio vino cada contacto (gclid, UTM, código de WhatsApp) para que el ERP devuelva a Google los servicios realizados. Éxito: llamadas y WhatsApp atribuidos, Core Web Vitals en verde.

## Positioning

Grúa de urgencia para particulares sin depender del seguro: precio cerrado por teléfono antes de salir, 24 h / 365 días, llegada en minutos en la ciudad del anuncio.

## Operating Context

- Contacto solo por teléfono (número base CloudTalk +34 518 80 80 38, sustituido por número de desvío de Google a quien llega desde anuncio) y WhatsApp (+34 643 18 82 62) con código de atribución.
- Sin formularios en la versión de emergencias.
- Consent Mode v2 avanzado; sin consentimiento de publicidad la página funciona igual sin atribución.
- Páginas por ciudad y servicio generadas desde una colección de contenido.

## Capabilities and Constraints

- Servicios: remolque, arranque de batería, cambio de rueda, motos, furgonetas.
- JS propio < 50 KB comprimido; página < 500 KB primera carga; LCP < 2,5 s móvil.
- Barra fija inferior Llamar/WhatsApp en móvil, nunca tapada (tampoco por el banner de cookies).
- PENDIENTE de negocio: tiempo de llegada y precio "desde" por ciudad (valores provisionales marcados en la colección); dominio definitivo; CMP certificada (Cookiebot/Usercentrics/iubenda); proveedor GTM server-side; datos legales de la sociedad.

## Brand Commitments

- Nombre: Grúas Urgente. Logo: `src/assets/Logo-GruaUrgente.png` (monograma GU en asfalto con remate ámbar).
- Guía de marca V1 (nov 2026): Ámbar Baliza #FFB800 (marca y botón Llamar, siempre con texto Asfalto), Asfalto #16181D, Blanco Línea #FFFFFF, Azul Autopista #0B4F9C, Ámbar Texto #8A5A00, Gris Arcén #5B616B, Niebla #EEF0F2 / borde #DDE0E4, Verde WhatsApp #25D366 (solo botón WhatsApp, texto Asfalto). Proporción 60 blanco / 30 asfalto / 10 ámbar.
- Tipografía: Barlow Condensed 600/700/800 para titulares, botones y cifras; fuente del sistema 400/600 para texto.
- Voz: directa, sin relleno, "Sin seguro, sin esperas, precio cerrado antes de salir".

## Evidence on Hand

- Fotos reales de grúas con vehículos cargados: `src/assets/sitio/WhatsApp-Image-*.webp` y otras (heredadas de la empresa matriz).
- Reseñas de Google: el usuario facilitó un enlace del Perfil de Empresa, no legible automáticamente. NO hay reseñas ni valoración en el repositorio: no inventar ninguna; el bloque se activa cuando se carguen reales en `src/data/resenas.json`.
- Sin cifras de servicios realizados confirmadas: no inventar contadores.

## Product Principles

1. Un toque para contactar: llamar o escribir nunca está a más de un pulgar.
2. Medir sin bloquear: la atribución nunca retrasa ni impide el contacto.
3. Precio y tiempo claros antes que adjetivos.
4. Cada página dice exactamente lo que se buscó, con contenido local único.
5. Solo pruebas reales: fotos, reseñas y cifras verificables.

## Accessibility & Inclusion

WCAG AA: contraste AA, botones ≥ 48 px de alto, textos legibles por lector de pantalla, legible al sol.
