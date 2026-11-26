// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// PENDIENTE: dominio definitivo de la marca (también en PUBLIC_SITE_URL).
const SITE_URL = process.env.PUBLIC_SITE_URL ?? 'https://www.gruasurgente.es';

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // CSS en línea: elimina una petición bloqueante en móvil 4G.
    inlineStylesheets: 'always',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
