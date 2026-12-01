/**
 * Genera <archivo>.br y <archivo>.gz junto a cada archivo de texto de dist/.
 * Se ejecuta en el build de la imagen para que el servidor arranque al instante.
 */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { brotliCompressSync, constants, gzipSync } from 'node:zlib';

export const COMPRIMIBLE = new Set(['.html', '.css', '.js', '.mjs', '.json', '.xml', '.txt', '.svg', '.webmanifest']);

function recorrer(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const ruta = join(dir, e.name);
    if (e.isDirectory()) recorrer(ruta);
    else if (COMPRIMIBLE.has(extname(e.name).toLowerCase())) {
      const body = readFileSync(ruta);
      if (body.length <= 512) continue;
      writeFileSync(ruta + '.br', brotliCompressSync(body, { params: { [constants.BROTLI_PARAM_QUALITY]: 11 } }));
      writeFileSync(ruta + '.gz', gzipSync(body, { level: 9 }));
    }
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  recorrer(process.argv[2] ?? 'dist');
}
