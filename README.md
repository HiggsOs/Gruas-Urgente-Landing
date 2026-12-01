# Grúas Urgente · Landing de emergencias

Astro 7 (estático) + Tailwind 4. Un único JS propio (`src/scripts/contacto.ts`, ~2 KB gzip).

```sh
pnpm install
pnpm dev        # o: astro dev --background
pnpm build      # genera dist/ (portada + páginas por ciudad/servicio + sitemap)
```

## Dónde se cambia cada cosa

| Qué | Archivo |
|---|---|
| Teléfono base (CloudTalk), WhatsApp, dominio, GTM, datos legales, formas de pago | `src/config/site.ts` (+ variables `PUBLIC_SITE_URL`, `PUBLIC_GTM_ID`, `PUBLIC_GTM_SERVER_URL`) |
| Páginas por ciudad/servicio (minutos, precio, zonas, vías, FAQ locales) | `src/content/paginas/<slug>.json` — el nombre del archivo es la URL |
| Reseñas reales de Google | `src/data/resenas.json` (vacío = bloque oculto y sin AggregateRating) |
| Plantilla | `src/components/Landing.astro` |
| Versión de anuncio no listada (`/a/<slug>/`, URL final de Google Ads) | `src/pages/a/[slug].astro` — mismo JSON que la orgánica; noindex, fuera del sitemap, sin enlaces a otras páginas, `landing_tipo: "anuncio"` en el dataLayer |
| Registro de clics de WhatsApp | `server/server.mjs` (`/api/wa-click`, SQLite en `/data/wa-clicks.db`) |
| Cabeceras de caché/seguridad, redirecciones, 404 | `server/server.mjs` |

Para añadir una ciudad: copia un JSON de `src/content/paginas/`, cambia el nombre del archivo (`grua-<ciudad>.json`) y escribe contenido **propio** (intro, zonas, vías, consejo, FAQ). Pon `"valoresProvisionales": false` cuando negocio confirme minutos y precio; el build avisa de las que siguen provisionales. `"publicada": false` la excluye (p. ej. Valencia hasta confirmar cobertura).

## Despliegue (EasyPanel)

Imagen Docker propia (`Dockerfile`): compila con pnpm y sirve `dist/` con un servidor Node sin dependencias (`server/server.mjs`) que también atiende `/api/wa-click`.

En EasyPanel → App → *Source*: repositorio Git, *Build*: **Dockerfile**.

| Dónde | Qué |
|---|---|
| Build Args | `PUBLIC_GTM_ID`, `PUBLIC_GTM_SERVER_URL`, `PUBLIC_SITE_URL` (se graban en el HTML al compilar: cambiarlas exige redesplegar) |
| Environment | `MIDDLEWARE_TOKEN` (obligatorio para el `GET` del middleware), `MIDDLEWARE_URL` (opcional) |
| Mounts | Volumen en `/data` (si no, los códigos de WhatsApp se pierden en cada despliegue) |
| Domains | `grua-urgente.es` y `www` → puerto **3000**, HTTPS activado |

DNS en Hostinger: registros `A` de `@` y `www` a la IP del servidor de EasyPanel.

Prueba local: `docker build -t gruas-urgente . && docker run -p 3000:3000 -v gruas-data:/data gruas-urgente`.

## Medición

- **Consent Mode v2 avanzado**: todo denegado por defecto en `<head>`; el banner (`ConsentBanner.astro`) es provisional hasta integrar la CMP certificada.
- **Atribución**: con consentimiento de publicidad, `gclid/gbraid/wbraid/utm_*` + `landing_url` + `referrer` se guardan en la cookie propia `gu_attr` (90 días, gana el último clic).
- **WhatsApp**: con consentimiento se añade `Ref: #XXXXX` (5 caracteres sin 0/O/1/I/L), se registra por `sendBeacon` en `/api/wa-click` y se abre `wa.me` sin esperar. El middleware consulta `GET /api/wa-click?code=XXXXX` con `Authorization: Bearer <MIDDLEWARE_TOKEN>`.
- **Número de desvío de Google**: el número base aparece siempre como `+34 518 80 80 38`. En GTM, etiqueta de conversión de llamadas con `phone_conversion_number: "+34 518 80 80 38"`.
- **Eventos dataLayer**: `call_click`, `whatsapp_click` (con `wa_code`), `location_shared`, `consent_update`; todos con `button_position` y `page_path`.
- **Titular según anuncio**: `?kw=` o `utm_term` (moto, furgoneta, batería, rueda, sin seguro) y, en la portada, `?ciudad=<slug-sin-grua->` (p. ej. `?ciudad=madrid`).

## Pendiente antes de lanzar

Dominio, ID de GTM y Google Ads, CMP certificada, datos legales de la sociedad, formas de pago, minutos/precio por ciudad, reseñas reales, revisión legal de textos y banner.
