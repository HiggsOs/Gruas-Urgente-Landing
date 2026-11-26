/**
 * Mapa esquemático de España para la sección de cobertura.
 * Silueta simplificada (lon, lat) proyectada en equirectangular con corrección
 * de coseno a 40° N. Canarias va en un recuadro al suroeste, como en los mapas
 * oficiales. Es una ilustración, no cartografía: basta con que se reconozca.
 */

type LonLat = [number, number];

export const MAPA_W = 560;
export const MAPA_H = 482;

const LON0 = -10.2;
const LAT1 = 44.2;
const K = 50;
const COS = Math.cos((40 * Math.PI) / 180);

/** Canarias: recuadro al suroeste de la península. */
const enRecuadro = ([lon, lat]: LonLat): LonLat => [-10 + (lon + 18.3) * 0.75, 34.75 + (lat - 27.55) * 0.75];
const esCanarias = ([, lat]: LonLat) => lat < 30.5;

export function proyecta(p: LonLat): [number, number] {
  const [lon, lat] = esCanarias(p) ? enRecuadro(p) : p;
  return [+((lon - LON0) * K * COS).toFixed(1), +((LAT1 - lat) * K).toFixed(1)];
}

const PENINSULA: LonLat[] = [
  [-8.88, 41.87], [-8.9, 42.1], [-8.85, 42.45], [-9.05, 42.75], [-9.3, 42.92], [-9.2, 43.18], [-8.95, 43.3],
  [-8.4, 43.37], [-8.2, 43.55], [-7.85, 43.76], [-7.4, 43.62], [-7.05, 43.55], [-6.25, 43.57], [-5.85, 43.66],
  [-5.4, 43.55], [-4.5, 43.4], [-3.8, 43.47], [-3.1, 43.37], [-2.7, 43.42], [-1.8, 43.38], [-1.4, 43.27],
  [-0.75, 42.95], [0.1, 42.7], [0.7, 42.85], [1.45, 42.6], [1.95, 42.45], [2.65, 42.35], [3.17, 42.43],
  [3.3, 42.32], [3.12, 42.1], [3.2, 41.9], [2.8, 41.65], [2.2, 41.38], [1.6, 41.2], [1.0, 41.05], [0.85, 40.7],
  [0.35, 40.2], [-0.05, 39.9], [-0.33, 39.45], [-0.2, 39.0], [0.2, 38.75], [-0.4, 38.35], [-0.7, 37.95],
  [-0.7, 37.63], [-1.0, 37.55], [-1.65, 37.35], [-1.9, 36.95], [-2.2, 36.72], [-2.5, 36.83], [-3.3, 36.73],
  [-4.4, 36.72], [-4.9, 36.5], [-5.35, 36.15], [-5.6, 36.02], [-6.05, 36.3], [-6.3, 36.55], [-6.4, 36.8],
  [-6.95, 37.15], [-7.4, 37.18], [-7.5, 37.55], [-7.25, 38.0], [-7.1, 38.2], [-7.3, 38.45], [-7.05, 38.85],
  [-7.25, 39.2], [-7.5, 39.65], [-7.0, 39.68], [-6.85, 40.25], [-6.8, 40.85], [-6.9, 41.0], [-6.2, 41.6],
  [-6.55, 41.7], [-6.7, 41.95], [-7.2, 41.88], [-7.7, 41.88], [-8.15, 41.82], [-8.2, 42.0], [-8.65, 42.05],
];

const ISLAS: LonLat[][] = [
  // Baleares
  [[2.35, 39.58], [2.7, 39.95], [3.15, 39.95], [3.45, 39.72], [3.25, 39.35], [2.95, 39.37], [2.72, 39.5]],
  [[3.82, 40.0], [4.3, 39.88], [4.1, 39.82], [3.8, 39.93]],
  [[1.2, 38.9], [1.45, 39.1], [1.6, 39.03], [1.4, 38.85]],
  // Canarias
  [[-13.85, 28.85], [-13.55, 29.05], [-13.42, 29.22], [-13.47, 29.12], [-13.62, 28.93], [-13.82, 28.85]],
  [[-14.5, 28.05], [-14.2, 28.2], [-14.0, 28.4], [-13.82, 28.73], [-13.92, 28.75], [-14.05, 28.55], [-14.25, 28.28], [-14.5, 28.1]],
  [[-15.83, 28.0], [-15.65, 28.17], [-15.4, 28.05], [-15.38, 27.85], [-15.58, 27.74], [-15.8, 27.83]],
  [[-16.92, 28.35], [-16.5, 28.42], [-16.12, 28.57], [-16.3, 28.4], [-16.5, 28.1], [-16.75, 28.02], [-16.92, 28.2]],
  [[-17.35, 28.1], [-17.2, 28.2], [-17.1, 28.1], [-17.25, 28.02]],
  [[-17.95, 28.8], [-17.75, 28.85], [-17.75, 28.55], [-17.85, 28.48], [-17.95, 28.65]],
  [[-18.15, 27.75], [-17.95, 27.82], [-17.88, 27.72], [-18.05, 27.7]],
];

const camino = (pts: LonLat[]) => 'M' + pts.map((p) => proyecta(p).join(' ')).join('L') + 'Z';

export const SILUETA = [PENINSULA, ...ISLAS].map(camino).join('');

/** Marco del recuadro de Canarias. */
const [rx0, ry0] = proyecta([-18.45, 29.45]);
const [rx1, ry1] = proyecta([-13.15, 27.45]);
export const RECUADRO = { x: rx0, y: ry0, w: +(rx1 - rx0).toFixed(1), h: +(ry1 - ry0).toFixed(1) };

/** Transformación CSS que encuadra un conjunto de puntos (zoom a una comunidad). */
export function encuadre(puntos: [number, number][], maxEscala = 3) {
  const xs = puntos.map((p) => p[0]);
  const ys = puntos.map((p) => p[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const margen = 70;
  const s = Math.min(MAPA_W / (x1 - x0 + margen * 2), MAPA_H / (y1 - y0 + margen * 2), maxEscala);
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2;
  const tx = MAPA_W / 2 - s * cx;
  const ty = MAPA_H / 2 - s * cy;
  return { s: +s.toFixed(3), transform: `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${s.toFixed(3)})` };
}
