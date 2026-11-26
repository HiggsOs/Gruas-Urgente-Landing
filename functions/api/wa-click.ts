/**
 * Cloudflare Pages Function: POST /api/wa-click
 * Registra el código de atribución de WhatsApp junto con el clic del anuncio.
 * El middleware del ERP busca "#CODIGO" en Chatwoot y consulta este registro
 * (GET /api/wa-click?code=XXXXX con cabecera Authorization: Bearer <MIDDLEWARE_TOKEN>).
 *
 * Bindings (wrangler.toml / panel de Cloudflare):
 *   WA_CLICKS        KV namespace
 *   MIDDLEWARE_URL   (opcional) se reenvía cada registro al middleware
 *   MIDDLEWARE_TOKEN secreto compartido con el middleware
 */

interface Env {
  WA_CLICKS: KVNamespace;
  MIDDLEWARE_URL?: string;
  MIDDLEWARE_TOKEN?: string;
}

// Tipos mínimos para no depender de @cloudflare/workers-types en el build de Astro.
interface KVNamespace {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, opts?: { expirationTtl?: number }): Promise<void>;
}
type Ctx = { request: Request; env: Env; waitUntil(p: Promise<unknown>): void };

const TREINTA_DIAS = 30 * 24 * 60 * 60;
const CODIGO = /^[23456789ABCDEFGHJKMNPQRSTUVWXYZ]{4,6}$/;
const CAMPOS = [
  'gclid', 'gbraid', 'wbraid',
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content',
  'landing_url', 'referrer', 'ts', 'page', 'position', 'clicked_at',
] as const;

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json' } });

export async function onRequestPost({ request, env, waitUntil }: Ctx): Promise<Response> {
  // Solo peticiones desde nuestro propio dominio.
  const origin = request.headers.get('origin');
  if (origin && new URL(origin).host !== new URL(request.url).host) return json({ error: 'origin' }, 403);

  let body: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > 4000) return json({ error: 'too_large' }, 413);
    body = JSON.parse(text);
  } catch {
    return json({ error: 'bad_json' }, 400);
  }

  const code = String(body.code ?? '').toUpperCase();
  if (!CODIGO.test(code)) return json({ error: 'bad_code' }, 400);

  const registro: Record<string, string> = { code, received_at: new Date().toISOString() };
  for (const k of CAMPOS) {
    const v = body[k];
    if (typeof v === 'string' && v) registro[k] = v.slice(0, 500);
  }

  const key = `wa:${code}`;
  // Único durante 30 días: si ya existe, no se sobrescribe (el primero gana).
  if (await env.WA_CLICKS.get(key)) return json({ ok: true, duplicate: true }, 200);
  await env.WA_CLICKS.put(key, JSON.stringify(registro), { expirationTtl: TREINTA_DIAS });

  if (env.MIDDLEWARE_URL) {
    waitUntil(
      fetch(env.MIDDLEWARE_URL, {
        method: 'POST',
        headers: { 'content-type': 'application/json', authorization: `Bearer ${env.MIDDLEWARE_TOKEN ?? ''}` },
        body: JSON.stringify(registro),
      }).catch(() => undefined),
    );
  }
  return json({ ok: true }, 201);
}

/** Consulta del middleware: GET /api/wa-click?code=A7K2Q */
export async function onRequestGet({ request, env }: Ctx): Promise<Response> {
  const auth = request.headers.get('authorization');
  if (!env.MIDDLEWARE_TOKEN || auth !== `Bearer ${env.MIDDLEWARE_TOKEN}`) return json({ error: 'unauthorized' }, 401);
  const code = (new URL(request.url).searchParams.get('code') ?? '').replace('#', '').toUpperCase();
  if (!CODIGO.test(code)) return json({ error: 'bad_code' }, 400);
  const v = await env.WA_CLICKS.get(`wa:${code}`);
  return v ? new Response(v, { headers: { 'content-type': 'application/json' } }) : json({ error: 'not_found' }, 404);
}
