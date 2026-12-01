# Grúas Urgente · imagen para EasyPanel
# Build:  docker build --build-arg PUBLIC_GTM_ID=GTM-XXXX -t gruas-urgente .
# Run:    docker run -p 3000:3000 -v gruas-data:/data gruas-urgente

# ---------- 1) Compilación del sitio estático ----------
FROM node:22-alpine AS build
WORKDIR /app
RUN npm install -g pnpm@10 --no-fund --no-audit

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .

# Las PUBLIC_* se graban en el HTML al compilar: en EasyPanel van como
# "Build Args" (o variables de entorno disponibles en el build), no solo en runtime.
ARG PUBLIC_SITE_URL=https://grua-urgente.es
ARG PUBLIC_GTM_ID=GTM-5FVJB4FT
ARG PUBLIC_GTM_SERVER_URL=
ENV PUBLIC_SITE_URL=$PUBLIC_SITE_URL \
    PUBLIC_GTM_ID=$PUBLIC_GTM_ID \
    PUBLIC_GTM_SERVER_URL=$PUBLIC_GTM_SERVER_URL \
    ASTRO_TELEMETRY_DISABLED=1

RUN pnpm build && node server/precomprimir.mjs dist

# ---------- 2) Servidor ----------
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production \
    PORT=3000 \
    DATA_DIR=/data

COPY --from=build /app/dist ./dist
COPY server ./server
RUN mkdir -p /data && chown node:node /data

USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s \
  CMD wget -qO- http://127.0.0.1:3000/healthz >/dev/null || exit 1

CMD ["node", "--disable-warning=ExperimentalWarning", "server/server.mjs"]
