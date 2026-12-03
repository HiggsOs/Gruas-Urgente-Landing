// Foto del bloque principal (LCP en móvil y escritorio). Compartida entre Landing.astro
// (<Picture>) y Layout.astro (<link rel="preload">) para que ambos pidan las mismas URL.
import type { ImageMetadata } from 'astro';
import FOTO_HERO from '../assets/fotos/grua-urgente-coche-cargado-plataforma.webp';
import fotoMotoPlataforma from '../assets/fotos/grua-moto-plataforma-cinchas.webp';
import fotoFurgonetaPlataforma from '../assets/fotos/grua-furgoneta-plataforma-calle.jpg';
import fotoBateria from '../assets/fotos/arranque-bateria-pinzas.jpg';
import fotoRueda from '../assets/fotos/cambio-rueda-pinchazo.jpg';

export { FOTO_HERO };
export const FOTO_HERO_ANCHOS = [480, 760, 1100, 1400, 1600, 2048];

/**
 * Foto del bloque principal de una landing de servicio: la página de «grúa para moto»
 * enseña una moto en la grúa, no un coche. `encuadre` es el object-position en escritorio,
 * donde la foto va a sangre con el texto a la izquierda.
 */
export const FOTOS_HERO_SERVICIO: Record<string, { foto: ImageMetadata; encuadre: string }> = {
  moto: { foto: fotoMotoPlataforma, encuadre: '50% 62%' },
  furgoneta: { foto: fotoFurgonetaPlataforma, encuadre: '50% 72%' },
  bateria: { foto: fotoBateria, encuadre: '50% 45%' },
  rueda: { foto: fotoRueda, encuadre: '50% 70%' },
};

export function fotoHeroDe(servicio?: string): ImageMetadata {
  return (servicio && FOTOS_HERO_SERVICIO[servicio]?.foto) || FOTO_HERO;
}

/** Anchos del srcset de una foto de bloque principal: nunca más que su original (sin ampliar). */
export function anchosHero(foto: ImageMetadata): number[] {
  return [...new Set([...FOTO_HERO_ANCHOS.filter((w) => w < foto.width), Math.min(foto.width, FOTO_HERO_ANCHOS.at(-1)!)])];
}
