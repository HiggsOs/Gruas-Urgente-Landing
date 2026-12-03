/**
 * Servidor de producción (EasyPanel / Docker). Sin dependencias.
 *  - Sirve dist/ desde memoria, con brotli/gzip precalculados y ETag.
 *  - Cabeceras de caché y seguridad (antes en public/_headers de Cloudflare).
 *  - /api/wa-click: registro de códigos de atribución de WhatsApp en SQLite.
 *
 * Variables de entorno:
 *   PORT              puerto (3000)
 *   DATA_DIR          carpeta persistente para la base de datos (/data) — monta un volumen
 *   MIDDLEWARE_URL    (opcional) se reenvía cada registro al middleware del ERP
 *   MIDDLEWARE_TOKEN  secreto compartido con el middleware (necesario para el GET)
 */
import { createServer } from 'node:http';
import { createHash } from 'node:crypto';
import { extname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { existsSync, mkdirSync, readFileSync, readdirSync } from 'node:fs';
import { brotliCompressSync, constants, gzipSync } from 'node:zlib';
import { DatabaseSync } from 'node:sqlite';
import { COMPRIMIBLE } from './precomprimir.mjs';

const PORT = Number(process.env.PORT ?? 3000);
const DIST = process.env.DIST_DIR ?? fileURLToPath(new URL('../dist', import.meta.url));
const DATA_DIR = process.env.DATA_DIR ?? '/data';
const { MIDDLEWARE_URL, MIDDLEWARE_TOKEN } = process.env;

/* ---------------- archivos estáticos ---------------- */

const TIPOS = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.webmanifest': 'application/manifest+json',
};
const IGNORAR = new Set(['/_headers', '/_redirects']);

/** @type {Map<string, {body: Buffer, br?: Buffer, gz?: Buffer, type: string, etag: string}>} */
const archivos = new Map();

function cargar(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const ruta = join(dir, e.name);
    if (e.isDirectory()) {
      cargar(ruta);
      continue;
    }
    const url = '/' + relative(DIST, ruta).split(sep).join('/');
    if (IGNORAR.has(url) || url.endsWith('.br') || url.endsWith('.gz')) continue;
    const ext = extname(e.name).toLowerCase();
    const body = readFileSync(ruta);
    const f = {
      body,
      type: TIPOS[ext] ?? 'application/octet-stream',
      etag: '"' + createHash('sha1').update(body).digest('base64url').slice(0, 20) + '"',
    };
    if (COMPRIMIBLE.has(ext) && body.length > 512) {
      // Precomprimidos en el build (server/precomprimir.mjs); si faltan, compresión rápida al arrancar.
      f.br = existsSync(ruta + '.br')
        ? readFileSync(ruta + '.br')
        : brotliCompressSync(body, { params: { [constants.BROTLI_PARAM_QUALITY]: 5 } });
      f.gz = existsSync(ruta + '.gz') ? readFileSync(ruta + '.gz') : gzipSync(body, { level: 6 });
    }
    archivos.set(url, f);
  }
}
cargar(DIST);

function cabecerasPorRuta(path) {
  const h = {
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'geolocation=(self), camera=(), microphone=()',
    // HTTPS lo termina el proxy de EasyPanel; el navegador recordará usar siempre HTTPS.
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
    'X-Frame-Options': 'SAMEORIGIN',
    'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
  };
  if (path.startsWith('/_astro/') || path.startsWith('/fonts/')) {
    h['Cache-Control'] = 'public, max-age=31536000, immutable';
  } else if (path.endsWith('.html')) {
    h['Cache-Control'] = 'public, max-age=0, must-revalidate';
  } else {
    h['Cache-Control'] = 'public, max-age=86400';
  }
  // Versiones de anuncio: fuera del índice de Google.
  if (path.startsWith('/a/')) h['X-Robots-Tag'] = 'noindex';
  return h;
}

function enviarArchivo(req, res, archivo, ruta, status = 200) {
  const h = { ...cabecerasPorRuta(ruta), 'Content-Type': archivo.type, ETag: archivo.etag };
  if (archivo.br || archivo.gz) h.Vary = 'Accept-Encoding';
  if (status === 200 && req.headers['if-none-match'] === archivo.etag) {
    res.writeHead(304, h).end();
    return;
  }
  const ae = String(req.headers['accept-encoding'] ?? '');
  let body = archivo.body;
  if (archivo.br && /\bbr\b/.test(ae)) {
    body = archivo.br;
    h['Content-Encoding'] = 'br';
  } else if (archivo.gz && /\bgzip\b/.test(ae)) {
    body = archivo.gz;
    h['Content-Encoding'] = 'gzip';
  }
  h['Content-Length'] = body.length;
  res.writeHead(status, h);
  res.end(req.method === 'HEAD' ? undefined : body);
}

/**
 * Páginas de ciudad retiradas (2026-12-03): provincias sin colaboradores. Sus URLs
 * pueden estar indexadas o en campañas: 301 a la portada en vez de 404.
 * El JSON sigue en src/content/paginas/ con "publicada": false.
 */
const RETIRADAS = new Set([
  'grua-albacete',
  'grua-badajoz',
  'grua-burgos',
  'grua-cordoba',
  'grua-donostia',
  'grua-gijon',
  'grua-huelva',
  'grua-jaen',
  'grua-las-palmas-de-gran-canaria',
  'grua-leon',
  'grua-logrono',
  'grua-ourense',
  'grua-oviedo',
  'grua-salamanca',
  'grua-santa-cruz-de-tenerife',
  'grua-santander',
  'grua-tenerife',
  'grua-valladolid',
]);
const RE_RETIRADA = /^\/(?:a\/)?([a-z0-9-]+)\/?$/;

function servirEstatico(req, res, pathname) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  const ruta = pathname.endsWith('/') ? pathname + 'index.html' : pathname;
  const archivo = archivos.get(ruta);
  if (archivo) return enviarArchivo(req, res, archivo, ruta);

  // trailingSlash: 'always' → /grua-madrid  ⇒  301 /grua-madrid/
  if (archivos.has(pathname + '/index.html')) {
    const q = req.url.indexOf('?');
    res.writeHead(301, { Location: pathname + '/' + (q >= 0 ? req.url.slice(q) : '') }).end();
    return;
  }
  const retirada = RE_RETIRADA.exec(pathname);
  if (retirada && RETIRADAS.has(retirada[1])) {
    res.writeHead(301, { Location: '/' }).end();
    return;
  }
  const noEncontrado = archivos.get('/404.html');
  if (noEncontrado) return enviarArchivo(req, res, noEncontrado, '/404.html', 404);
  res.writeHead(404).end();
}

/* ---------------- /api/wa-click ---------------- */

const TREINTA_DIAS_MS = 30 * 24 * 60 * 60 * 1000;
const CODIGO = /^[23456789ABCDEFGHJKMNPQRSTUVWXYZ]{4,6}$/;
const CAMPOS = [
  'gclid', 'gbraid', 'wbraid',
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content',
  'landing_url', 'referrer', 'ts', 'page', 'position', 'clicked_at',
];

mkdirSync(DATA_DIR, { recursive: true });
const db = new DatabaseSync(join(DATA_DIR, 'wa-clicks.db'));
db.exec(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS wa_clicks (
    code TEXT PRIMARY KEY,
    data TEXT NOT NULL,
    expires_at INTEGER NOT NULL
  );
  CREATE INDEX IF NOT EXISTS wa_clicks_expires ON wa_clicks (expires_at);
`);
const qBorrarCaducado = db.prepare('DELETE FROM wa_clicks WHERE code = ? AND expires_at < ?');
const qInsertar = db.prepare('INSERT OR IGNORE INTO wa_clicks (code, data, expires_at) VALUES (?, ?, ?)');
const qLeer = db.prepare('SELECT data FROM wa_clicks WHERE code = ? AND expires_at >= ?');
const qPurgar = db.prepare('DELETE FROM wa_clicks WHERE expires_at < ?');
setInterval(() => qPurgar.run(Date.now()), 60 * 60 * 1000).unref();

const json = (res, data, status = 200) => {
  res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(data));
};

function leerCuerpo(req, limite) {
  return new Promise((resolve, reject) => {
    let total = 0;
    const trozos = [];
    req.on('data', (c) => {
      total += c.length;
      if (total > limite) {
        reject(new Error('too_large'));
        req.destroy();
      } else trozos.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(trozos).toString('utf8')));
    req.on('error', reject);
  });
}

async function waClickPost(req, res) {
  // Solo peticiones desde nuestro propio dominio.
  const origin = req.headers.origin;
  if (origin) {
    let host = '';
    try {
      host = new URL(origin).host;
    } catch {}
    if (host !== req.headers.host) return json(res, { error: 'origin' }, 403);
  }

  let body;
  try {
    body = JSON.parse(await leerCuerpo(req, 4000));
  } catch (e) {
    return e.message === 'too_large' ? json(res, { error: 'too_large' }, 413) : json(res, { error: 'bad_json' }, 400);
  }
  if (!body || typeof body !== 'object') return json(res, { error: 'bad_json' }, 400);

  const code = String(body.code ?? '').toUpperCase();
  if (!CODIGO.test(code)) return json(res, { error: 'bad_code' }, 400);

  const registro = { code, received_at: new Date().toISOString() };
  for (const k of CAMPOS) {
    const v = body[k];
    if (typeof v === 'string' && v) registro[k] = v.slice(0, 500);
  }

  // Único durante 30 días: si ya existe, no se sobrescribe (el primero gana).
  const ahora = Date.now();
  qBorrarCaducado.run(code, ahora);
  const { changes } = qInsertar.run(code, JSON.stringify(registro), ahora + TREINTA_DIAS_MS);
  if (!changes) return json(res, { ok: true, duplicate: true }, 200);

  if (MIDDLEWARE_URL) {
    fetch(MIDDLEWARE_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${MIDDLEWARE_TOKEN ?? ''}` },
      body: JSON.stringify(registro),
      signal: AbortSignal.timeout(10_000),
    }).catch((e) => console.error('[wa-click] reenvío al middleware falló:', e.message));
  }
  return json(res, { ok: true }, 201);
}

/** Consulta del middleware: GET /api/wa-click?code=A7K2Q */
function waClickGet(req, res, url) {
  if (!MIDDLEWARE_TOKEN || req.headers.authorization !== `Bearer ${MIDDLEWARE_TOKEN}`) {
    return json(res, { error: 'unauthorized' }, 401);
  }
  const code = (url.searchParams.get('code') ?? '').replace('#', '').toUpperCase();
  if (!CODIGO.test(code)) return json(res, { error: 'bad_code' }, 400);
  const fila = qLeer.get(code, Date.now());
  if (!fila) return json(res, { error: 'not_found' }, 404);
  res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
  res.end(fila.data);
}

/* ---------------- servidor ---------------- */

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url ?? '/', 'http://localhost');
    let pathname;
    try {
      pathname = decodeURIComponent(url.pathname);
    } catch {
      return json(res, { error: 'bad_path' }, 400);
    }
    if (pathname.includes('\0') || pathname.split('/').includes('..')) return json(res, { error: 'bad_path' }, 400);

    if (pathname === '/healthz') return json(res, { ok: true });

    // www.grua-urgente.es ⇒ 301 grua-urgente.es (una sola versión indexable)
    const host = String(req.headers.host ?? '');
    if (/^www\./i.test(host)) {
      res.writeHead(301, { Location: `https://${host.slice(4)}${req.url ?? '/'}` }).end();
      return;
    }

    if (pathname === '/api/wa-click') {
      if (req.method === 'POST') return await waClickPost(req, res);
      if (req.method === 'GET') return waClickGet(req, res, url);
      res.writeHead(405, { Allow: 'GET, POST' }).end();
      return;
    }
    servirEstatico(req, res, pathname);
  } catch (e) {
    console.error(e);
    if (!res.headersSent) json(res, { error: 'internal' }, 500);
    else res.end();
  }
});

server.listen(PORT, () => console.log(`Grúas Urgente: ${archivos.size} archivos en memoria, escuchando en :${PORT}`));

function apagar() {
  server.close(() => {
    db.close();
    process.exit(0);
  });
  setTimeout(() => process.exit(0), 5000).unref();
}
process.on('SIGTERM', apagar);
process.on('SIGINT', apagar);
