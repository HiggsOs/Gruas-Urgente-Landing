---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/[slug].astro","src/components/Landing.astro"]
---

# Landing de emergencias Grúas Urgente (portada + plantilla ciudad/servicio)

Scope: `src/pages/index.astro` y `src/pages/[slug].astro` (misma plantilla `src/components/Landing.astro`). Mode: Persuade.

Audiencia: conductor parado con el móvil, desde Google Ads. Acción: llamar (primaria) o WhatsApp. Prueba: fotos reales de grúas, precio cerrado, 24 h; reseñas solo cuando sean reales. Restricciones: spec técnica (CWV, <50 KB JS, barra fija, consentimiento, atribución).

## Direction contract

THESIS: La página es una señal de carretera a la que se puede llamar: una promesa gigante y medible (minutos, ciudad, precio) rotulada como un cartel de autovía sobre asfalto. Rechaza el hero genérico de servicios (foto a sangre con degradado y titular blando).

OWN-WORLD: Campos de Asfalto #16181D y Blanco Línea; Ámbar Baliza solo para lo accionable y la promesa; Barlow Condensed en mayúsculas como rotulación vial; divisores de línea discontinua (marca vial); cifras en placas tipo cartel; botones de canto firme, radio 6px, 56–64px de alto; Verde WhatsApp solo en su botón.

STORY: Entiende en 3 s que hay grúa cerca, cuánto tarda y desde cuánto cuesta; cree porque ve grúas reales y precio cerrado; llama o escribe desde cualquier punto con la barra inferior.

FIRST VIEWPORT: Móvil: cabecera asfalto 56px (logo claro izq., botón Llamar ámbar dcha.). Bloque asfalto: H1 800 40/44 "GRÚA EN 30 MIN EN BARCELONA" con "30 MIN" en ámbar; placas 24 h · 365 días · desde 69 €; línea sin seguro; botones LLAMAR (ámbar, ancho completo) y WHATSAPP (verde); "Enviar mi ubicación". Barra fija inferior. Escritorio (≥1024px, aprobado nov 2026): foto real de grúa a sangre ocupando el primer viewport, velo Asfalto a la izquierda y abajo; titular 6rem, placas opacas de condiciones debajo, línea sin seguro y consola de contacto a todo el ancho (Llamar 1.6fr ámbar · WhatsApp · Enviar mi ubicación). Aviso de cookies como franja baja que no tapa la consola.

FORM: Cartel vial / señalética, ordenado 1 de 1. seed: none (pinned) — "de diseño quiero que uses este … Guía de marca color y tipografía.pdf" y la spec: "Cabecera: logo de la marca y botón Llamar. Bloque principal: titular con la promesa de llegada (\"Grúa en [X] min en [ciudad]\"), 24 h / 365 días, precio \"desde [X] €\" y los botones Llamar y WhatsApp."

Signature interaction: destello de baliza (barrido de luz CSS una sola vez al cargar sobre el botón ámbar LLAMAR AHORA del bloque principal; desactivado con reduced-motion). El titular va rotulado como placa de cartel (panel asfalto con filete blanco interior) con las condiciones como subpaneles.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
