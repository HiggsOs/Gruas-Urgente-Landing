// Foto del bloque principal (LCP en móvil y escritorio). Compartida entre Landing.astro
// (<Picture>) y Layout.astro (<link rel="preload">) para que ambos pidan las mismas URL.
import FOTO_HERO from '../assets/fotos/grua-urgente-coche-cargado-plataforma.webp';

export { FOTO_HERO };
export const FOTO_HERO_ANCHOS = [480, 760, 1100, 1400, 1600, 2048];
