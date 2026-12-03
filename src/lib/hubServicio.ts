import { getPaginasPublicadas } from './paginas';

/**
 * Enlaces a ciudades para las páginas de servicio de toda España: primero la página
 * del servicio en una ciudad concreta (si existe), luego Cataluña y el resto de España.
 */
export async function ciudadesHub(servicio: 'moto' | 'furgoneta' | 'bateria' | 'rueda') {
  const paginas = await getPaginasPublicadas();
  const propias = paginas.filter((p) => p.data.tipo === 'servicio' && p.data.servicio === servicio);
  const ciudades = paginas.filter((p) => p.data.tipo === 'ciudad');
  const item = (p: (typeof paginas)[number]) => ({ path: `/${p.id}/`, nombre: p.data.ciudadCorta });
  const porNombre = (a: { nombre: string }, b: { nombre: string }) => a.nombre.localeCompare(b.nombre, 'es');
  return [
    ...(propias.length ? [{ nombre: 'Con página propia de este servicio', items: propias.map(item) }] : []),
    { nombre: 'Cataluña: nuestras bases', items: ciudades.filter((p) => p.data.comunidad === 'Cataluña').map(item).sort(porNombre) },
    { nombre: 'Resto de España: red de colaboradores', items: ciudades.filter((p) => p.data.comunidad !== 'Cataluña').map(item).sort(porNombre) },
  ];
}
