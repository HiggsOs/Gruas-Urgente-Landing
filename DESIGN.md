---
name: Grúas Urgente
description: Landing de grúa de urgencia rotulada como un cartel de autovía sobre asfalto.
colors:
  ambar: "#ffb800"
  ambar-texto: "#8a5a00"
  asfalto: "#16181d"
  asfalto-2: "#22252c"
  linea: "#ffffff"
  autopista: "#0b4f9c"
  arcen: "#5b616b"
  niebla: "#eef0f2"
  borde: "#dde0e4"
  niebla-osc: "#b9bec7"
  whatsapp: "#25d366"
typography:
  display:
    fontFamily: "Barlow Condensed, Barlow Fallback, system-ui, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 800
    lineHeight: "2.75rem"
    letterSpacing: "0em"
  headline:
    fontFamily: "Barlow Condensed, Barlow Fallback, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: "2rem"
    letterSpacing: "0em"
  title:
    fontFamily: "Barlow Condensed, Barlow Fallback, system-ui, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 700
    lineHeight: "1.75rem"
    letterSpacing: "0em"
  body:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.53
  label:
    fontFamily: "Barlow Condensed, Barlow Fallback, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.02em"
  caption:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: "1.25rem"
rounded:
  chip: "4px"
  boton: "6px"
  placa: "10px"
spacing:
  gutter-movil: "16px"
  gutter-escritorio: "24px"
  seccion-movil: "48px"
  seccion-escritorio: "80px"
  contenedor: "72rem"
components:
  button-llamar:
    backgroundColor: "{colors.ambar}"
    textColor: "{colors.asfalto}"
    typography: "{typography.label}"
    rounded: "{rounded.boton}"
    padding: "0 20px"
    height: "56px"
  button-llamar-hover:
    backgroundColor: "#ffc633"
  button-whatsapp:
    backgroundColor: "{colors.whatsapp}"
    textColor: "{colors.asfalto}"
    typography: "{typography.label}"
    rounded: "{rounded.boton}"
    padding: "0 20px"
    height: "56px"
  button-whatsapp-hover:
    backgroundColor: "#3ee07a"
  button-neutro:
    backgroundColor: "{colors.asfalto}"
    textColor: "{colors.linea}"
    rounded: "{rounded.boton}"
    height: "48px"
  chip-zona:
    backgroundColor: "{colors.niebla}"
    textColor: "{colors.asfalto}"
    rounded: "{rounded.chip}"
    padding: "6px 12px"
  chip-via:
    backgroundColor: "{colors.linea}"
    textColor: "{colors.asfalto}"
    rounded: "{rounded.chip}"
    padding: "4px 10px"
  lista-panel:
    backgroundColor: "{colors.linea}"
    rounded: "{rounded.boton}"
---

# Design System: Grúas Urgente

## Overview

**Creative North Star: "El cartel de autovía al que se puede llamar"**

La interfaz se lee como señalética vial: campos de Asfalto y Blanco Línea, rotulación condensada en mayúsculas, la promesa (minutos, ciudad, precio) escrita a tamaño de cartel y el ámbar de baliza reservado para lo que se pulsa y lo que se promete. El usuario está parado en la calle, nervioso, con el móvil en una mano; el sistema le habla como una señal: corto, alto, inequívoco.

La densidad es baja y vertical: una columna en móvil, dos en escritorio, secciones que alternan Asfalto, Blanco y Niebla como tramos de carretera, separadas en los cambios de tono por la línea vial discontinua ámbar. La profundidad es casi nula: superficies planas, bordes de 1–2px y solo un brillo contenido bajo los botones de acción. Las fotos son de grúas y servicios reales, siempre recortadas a esquina de 6px, nunca a sangre con degradado. Única excepción: el bloque principal en escritorio (≥1024px), ver abajo.

**Key Characteristics:**
- Asfalto (#16181d) como campo de marca para cabecera, bloque principal, "Cómo funciona", cierre, pie y barra inferior.
- Ámbar Baliza solo en acciones de llamada, en la cifra de la promesa y en marcas viales.
- Barlow Condensed 700/800 para todo lo rotulado; system-ui para leer.
- Botones de canto firme (6px), 56–64px de alto, en mayúsculas.
- La placa de cartel (panel Asfalto con filete blanco interior) como firma del titular.
- Contacto siempre a un toque: barra fija inferior Llamar / WhatsApp en móvil.

## Colors

Paleta de carretera: dos campos neutros de alto contraste, un ámbar de baliza escaso, un azul de señal informativa y el verde de WhatsApp acotado a su propio botón.

### Primary
- **Ámbar Baliza** (ambar): fondo del botón Llamar, la cifra de minutos o precio dentro del titular, el precio en las condiciones del titular, los números de "Cómo funciona", las estrellas, el icono de ubicación, la línea vial discontinua y la franja superior de la foto principal. Selección de texto y foco sobre Asfalto. Nunca como texto sobre blanco.
- **Ámbar Texto** (ambar-texto): la versión legible del ámbar sobre blanco o Niebla; solo para iconos de título de servicio y de consejo.

### Secondary
- **Azul Autopista** (autopista): enlaces de texto, iconos informativos de la lista de confianza y el anillo de foco (3px, separación 3px) sobre fondos claros.

### Tertiary
- **Verde WhatsApp** (whatsapp): exclusivamente el fondo del botón WhatsApp y el glifo interior de su icono.

### Neutral
- **Asfalto** (asfalto): texto principal sobre claro y campo de marca oscuro; también `theme-color`.
- **Asfalto Elevado** (asfalto-2): marco exterior de la placa del titular sobre Asfalto.
- **Blanco Línea** (linea): fondo de página, texto sobre Asfalto y filete de la placa.
- **Gris Arcén** (arcen): texto secundario sobre claro (descripciones de servicio, pies de foto, etiquetas de comunidad, chevrón de FAQ).
- **Niebla** (niebla): fondo de secciones alternas (Servicios, FAQ) y de los chips de zona.
- **Borde** (borde): bordes de 1px y divisores de listas y paneles claros; subrayado de reposo de enlaces de ciudad.
- **Niebla Oscura** (niebla-osc): texto secundario sobre Asfalto (9,6:1) y borde hover del botón "Enviar mi ubicación".

### Named Rules
**La Regla de la Baliza.** El ámbar marca lo accionable y la promesa. Si un elemento ámbar no se pulsa ni es la cifra prometida (minutos, precio, paso), es una marca vial (línea discontinua, franja de foto) y nada más.

**La Regla del Verde Acotado.** El verde WhatsApp vive solo dentro del botón WhatsApp. No se usa para estados de éxito, iconos ni acentos.

**La Regla del Ámbar Legible.** Sobre blanco o Niebla, el ámbar como tinta pasa a Ámbar Texto; el Ámbar Baliza como texto solo sobre Asfalto.

## Typography

**Display Font:** Barlow Condensed 700/800, autoalojada (con "Barlow Fallback": Arial Narrow / Roboto Condensed ajustada al 82% para no mover el layout)
**Body Font:** system-ui (con -apple-system, Segoe UI, Roboto)

**Character:** Rotulación de señal de tráfico sobre texto de sistema neutro: la condensada grita la promesa y los verbos, la de sistema explica sin adornos y carga al instante.

### Hierarchy
- **Display** (800, 2.5rem/2.75rem → 3.5rem/3.75rem desde 768px, mayúsculas): solo el titular de la promesa dentro de la placa. El cierre usa el mismo registro a 2.25rem/2.5rem → 3rem/3.25rem.
- **Headline** (700, 1.75rem/2rem → 2.25rem/2.5rem desde 768px, frase normal, `text-wrap: balance`): títulos de sección.
- **Title** (700, 1.625rem/1.75rem, mayúsculas): título de cada servicio; los pasos de "Cómo funciona" a 1.5rem y los subtítulos de bloque (Zonas, Carreteras, ciudades) a 1.25rem, también en mayúsculas.
- **Body** (400, 17px/26px): todo el texto de lectura; medida máxima 60ch en intro, 34ch en la frase de apoyo del bloque principal. Énfasis con semibold 600, no con color.
- **Label** (700, 1.375rem, interletrado 0.02em, mayúsculas): rótulos de botón. Las condiciones del titular usan 1.0625rem → 1.25rem en mayúsculas.
- **Caption** (600, 0.875rem/1.25rem): pies de foto y etiquetas de grupo, en Gris Arcén o Niebla Oscura.
- **Cifra** (800, 3.5rem, interlineado 1): números de paso y valoración, en ámbar sobre Asfalto.

### Named Rules
**La Regla del Rótulo.** Mayúsculas condensadas para lo que se lee de lejos (titular, rótulos de botón, títulos de servicio y paso, condiciones). Los títulos de sección van en frase normal y el cuerpo nunca en condensada.

**La Regla del Número Secundario.** Dentro del botón Llamar, el teléfono va debajo del verbo en system-ui 600 a 0.8125rem, sin mayúsculas ni interletrado.

## Layout

Una columna en móvil con gutter de 16px; desde 768px, contenedor de 72rem centrado con gutter de 24px y rejillas de dos columnas asimétricas (bloque principal 1.05fr/1fr; confianza 1fr/1.4fr; cobertura 1fr/1fr). Las secciones respiran 48px arriba y abajo en móvil y 80px desde 768px. La cabecera es fija arriba (64px, 72px desde 768px) con logo claro a la izquierda y Llamar a la derecha; el número completo aparece en texto desde 1024px.

En móvil una barra fija inferior (Asfalto al 95% con desenfoque) lleva Llamar y WhatsApp en dos columnas iguales; el cuerpo reserva 5.25rem + safe area para que nada quede tapado, y el aviso de cookies se apila por encima de ella. El tope de desplazamiento por ancla es 4.5rem.

La galería de servicios reales es un carril horizontal con snap en móvil (78% de ancho por tarjeta) y una rejilla de 6 columnas desde 768px (dos fotos 4:3 grandes, tres cuadradas). Los objetivos táctiles nunca bajan de 44px (enlaces de lista 44px, botones secundarios 48px, botones principales 56–64px).

### Named Rules
**La Regla del Tramo.** Las secciones alternan campos (Asfalto, Blanco, Niebla) en bloques a todo ancho; el paso de Asfalto a claro se marca con la línea vial ámbar, no con sombras ni curvas.

**La Regla del Toque Siempre a Mano.** En móvil, Llamar y WhatsApp están siempre visibles en la barra inferior; ninguna capa (cookies, menús) puede taparla.

## Elevation & Depth

Sistema plano por defecto. La profundidad se transmite con cambio de campo (Asfalto / Blanco / Niebla), bordes de 1–2px y el filete de la placa. Las únicas sombras son un brillo bajo y coloreado bajo los botones de acción, la sombra difusa de la placa del titular y la del aviso de cookies flotante. La pulsación se expresa hundiendo el botón (1px y escala 0.985), no levantándolo.

### Shadow Vocabulary
- **Brillo de baliza** (`0 1px 0 rgb(0 0 0 / 0.25), 0 6px 18px -6px rgb(255 184 0 / 0.55)`): bajo el botón Llamar.
- **Brillo WhatsApp** (`0 1px 0 rgb(0 0 0 / 0.2), 0 6px 18px -8px rgb(37 211 102 / 0.6)`): bajo el botón WhatsApp.
- **Placa** (`0 10px 30px -12px rgb(0 0 0 / 0.6)`): marco de la placa del titular sobre Asfalto.
- **Flotante** (`0 8px 28px -8px rgb(22 24 29 / 0.45)`): aviso de cookies, la única capa flotante clara.

### Named Rules
**La Regla del Suelo.** Paneles, listas y tarjetas están planos y delimitados por borde. Solo lo que se pulsa para pedir ayuda brilla, y brilla en su propio color.

## Shapes

Cantos firmes y pequeños, como chapa de señal: 4px para chips y miniaturas, 6px para botones, fotos, paneles y listas, 10px solo para el marco exterior de la placa del titular. Los bordes son de 1px (Borde) en paneles claros y de 2px cuando el borde es parte del rótulo (filete de placa, condiciones del titular, chips de vía, panel de consejo en ámbar, botón de ubicación).

**La placa de cartel** es la forma propia del sistema: marco Asfalto Elevado (10px de radio, 6px de relleno) que contiene un panel con filete blanco de 2px (radio 6px); las condiciones del servicio se dividen en subpaneles con filetes de 2px. Los chips de vía repiten el mismo lenguaje en pequeño: doble filete Asfalto con un hueco blanco interior, como una placa de carretera.

**La línea vial** (6px de alto, trazos ámbar de 36px cada 64px) es el divisor de marca; en móvil, una guía discontinua vertical gris une los pasos de "Cómo funciona".

## Components

### Buttons
Táctiles, rotundos, impresos como letreros.
- **Shape:** canto firme (6px), alto mínimo 56px; 64px y rótulo de 1.5rem en el bloque principal y el cierre; 48px en filas de servicio y en la cabecera.
- **Llamar (primario):** fondo Ámbar Baliza, texto Asfalto, icono de teléfono relleno de 24px, rótulo en mayúsculas y, en la variante normal, el número debajo. Variante compacta (cabecera, barra) solo con icono de 20px y "Llamar".
- **WhatsApp:** fondo Verde WhatsApp, texto Asfalto, icono de 24px; mismas medidas que Llamar, siempre a su lado o debajo.
- **Hover / Focus / Active:** hover aclara el fondo (#ffc633 ámbar, #3ee07a verde); activo hunde 1px y escala a 0.985 en 120ms con curva `cubic-bezier(0.16, 1, 0.3, 1)`; foco con anillo de 3px Azul Autopista (ámbar sobre Asfalto). Sin transiciones con reduced-motion.
- **Neutro (cookies):** fondo Asfalto, texto Blanco Línea, 48px; Aceptar y Rechazar tienen exactamente el mismo peso.
- **Contorno sobre Asfalto ("Enviar mi ubicación"):** borde 2px gris oscuro, texto Blanco Línea en system-ui 600, icono de ubicación ámbar; el borde pasa a Niebla Oscura en hover.

### Chips
- **Zona:** fondo Niebla, radio 4px, texto de 0.9375rem; solo informativo.
- **Vía:** placa de carretera en miniatura: fondo blanco, doble filete Asfalto, Barlow Condensed 700 a 1.125rem.

### Cards / Containers
- **Corner Style:** 6px (miniaturas de servicio a 4px).
- **Background:** Blanco Línea sobre secciones Niebla; las listas de servicios y FAQ son un único panel con divisores de 1px, no tarjetas sueltas.
- **Shadow Strategy:** ninguna (ver La Regla del Suelo).
- **Border:** 1px Borde.
- **Internal Padding:** 16px en móvil, 24px desde 768px; reseñas a 20px.
- **Destacado:** el servicio activo de una página de servicio y el panel de consejo usan un tinte ámbar muy claro (#fff8e6); el consejo además lleva borde ámbar de 2px.

### Navigation
- **Cabecera:** barra Asfalto fija, logo claro de 40px de alto, Llamar compacto a la derecha, número completo en Barlow Condensed 700 desde 1024px (hover a ámbar). Sin menú.
- **Enlaces de ciudad:** rejilla de 2–3 columnas, filas de 44px, Azul Autopista con subrayado Borde que pasa a azul en hover; la ciudad actual en semibold sin enlace.
- **Pie:** Asfalto con texto Niebla Oscura, enlaces legales en blanco con subrayado gris oscuro.

### Preguntas frecuentes
Acordeón nativo `details` dentro de un panel blanco: filas de 56px, pregunta en semibold, chevrón Gris Arcén que gira 180° al abrir; la primera abierta por defecto.

### Placa del titular (firma)
El titular de la promesa (Display 800, mayúsculas, la cifra en ámbar) dentro de la placa de cartel, con la franja inferior de tres condiciones (24 h · 365 días / Desde X € en ámbar / Precio cerrado). Al cargar, el botón Llamar del bloque principal recibe un único barrido de luz blanca ("destello de baliza", 1.1s, retraso 0.35s), desactivado con reduced-motion.

### Iconos
Familia propia de SVG en línea, trazo 2px con remates redondeados en lienzo de 24px; teléfono y WhatsApp rellenos. Siempre `currentColor`, nunca fuentes de iconos ni emoji.

## Do's and Don'ts

### Do:
- **Do** reservar Ámbar Baliza (#ffb800) para Llamar, la cifra de la promesa y las marcas viales.
- **Do** poner Llamar y WhatsApp juntos y del mismo tamaño en cada punto de contacto, con Llamar primero.
- **Do** rotular titular, botones y títulos de servicio en Barlow Condensed mayúsculas; leer en system-ui a 17px/26px.
- **Do** usar 6px de radio en botones, fotos y paneles, y 4px en chips y miniaturas.
- **Do** separar el paso de Asfalto a claro con la línea vial discontinua ámbar.
- **Do** mantener objetivos táctiles de 44px o más y los botones de contacto a 56px o más.
- **Do** usar fotos reales de grúas y servicios, recortadas con esquina de 6px y con pie de foto.

### Don't:
- **Don't** usar el ámbar como texto sobre blanco; para eso existe Ámbar Texto (#8a5a00).
- **Don't** usar el verde WhatsApp fuera de su botón.
- **Don't** poner fotos a sangre con degradado y titular blando encima. Excepción aprobada (nov 2026): el bloque principal en escritorio (≥1024px) lleva la foto real a sangre, oscurecida con Asfalto por la izquierda y por abajo, con titular Barlow 800 de 6rem, placas opacas de condiciones debajo y la consola de contacto (Llamar · WhatsApp · Ubicación, piezas unidas, 80px de alto). En móvil la promesa sigue en la placa y la foto debajo.
- **Don't** levantar paneles o tarjetas con sombra; solo brillan los botones de acción.
- **Don't** usar Barlow Condensed para párrafos ni system-ui para el titular o los botones.
- **Don't** tapar la barra inferior de contacto con avisos, banners u otras capas.
- **Don't** dar a Rechazar menos peso visual que a Aceptar en el aviso de cookies.
