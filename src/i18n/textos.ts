/**
 * Textos de la plantilla por idioma. El castellano es el idioma base (sin prefijo
 * en la URL); el resto vive en /<lang>/.
 *
 * Atención: por teléfono solo se atiende en castellano; por WhatsApp, en cualquier
 * idioma (con traductor). Ningún texto puede prometer atención telefónica en otro idioma.
 */

import { PAGO } from '../config/site';
import { en } from './en';
import { fr } from './fr';
import { de } from './de';

export const IDIOMAS = ['es', 'ca', 'en', 'fr', 'de'] as const;
export type Lang = (typeof IDIOMAS)[number];
export const IDIOMA_BASE: Lang = 'es';

export type ServicioId =
  | 'remolque'
  | 'bateria'
  | 'rueda'
  | 'moto'
  | 'furgoneta'
  | 'electrico'
  | 'tractor'
  | 'maquinaria'
  | 'sinseguro';

type Ambar = (t: string) => string;

export interface Textos {
  /** Código BCP 47 para <html lang> e inLanguage */
  htmlLang: string;
  ogLocale: string;
  /** Nombre del idioma en su propio idioma (selector) */
  nombre: string;
  saltar: string;
  inicioAria: string;
  /**
   * WhatsApp como botón principal (idiomas sin atención telefónica: el teléfono
   * solo atiende en castellano). El botón de llamar queda en segundo plano.
   */
  whatsappPrimero: boolean;

  /** Titulares de ciudad. `m` = minutos confirmados o null (no se promete tiempo). */
  titulares: (m: string | number | null, precio: string | number, ciudad: string, ambar: Ambar) => Record<ServicioId, string>;
  condicionesAria: string;
  h24_365: string;
  desdePrecio: (p: string | number) => string;
  precioCerrado: string;
  subtitulo: { fuerte: string; conTiempo: string; sinTiempo: string };

  botones: {
    llamar: string;
    llamarAhora: string;
    escribirWhatsApp: string;
    preguntarWhatsApp: string;
    whatsapp: string;
    enviarUbicacion: string;
  };
  altFotoHero: string;

  confianza: {
    titulo: string;
    puntos: { fuerte: string; texto: string }[];
    resenasEnGoogle: (n: number) => string;
    verResenas: string;
    estrellas: (n: number) => string;
    fotosAria: string;
  };
  galeria: { alt: string; pie: string }[];

  /** HTML del título de servicios; la ciudad va en <span data-ciudad-txt>. */
  serviciosTitulo: (ciudad: string) => string;
  /** " en Barcelona" (o vacío) para los mensajes de WhatsApp */
  enCiudad: (ciudad: string) => string;
  /** `altAlterna`: texto de la segunda foto, la que se pinta en la fila del servicio de su propia página (la principal ya va arriba). */
  servicios: Record<Exclude<ServicioId, 'sinseguro'>, { titulo: string; texto: string; alt: string; altAlterna?: string; msg: (enCiudad: string) => string }>;

  comoFunciona: { titulo: string; pasos: { t: string; d: string }[] };

  cobertura: {
    tituloCiudad: (ciudad: string) => string;
    tituloServicio: string;
    carreteras: string;
    zonas: string;
    otrasCiudades: string;
    eligeComunidad: string;
  };

  faq: { titulo: string; subtitulo: string; noEsta: string };
  cierre: { titulo: string; resalte: string; texto: string };

  pie: { ciudades: (n: number) => string; marcaDe: string; legalAria: string; avisoLegal: string; privacidad: string; cookies: string; configurarCookies: string };

  mapa: {
    eligeComunidad: string;
    todaEspana: string;
    ciudades: (n: number) => string;
    enComunidades: (n: number) => string;
    llegadaDesde: (m: number) => string;
    sinTiempoGlobal: string;
    precioCerrado: string;
    estasAqui: string;
    fueraTitulo: string;
    fueraTexto: string;
    /** Nombres de comunidad traducidos (si no están, se usa el castellano) */
    comunidades?: Record<string, string>;
  };

  cookiesBanner: { aria: string; texto: string; ver: string; rechazar: string; aceptar: string };

  /** Nombres de servicio para títulos, schema y migas */
  nombreServicio: Record<'remolque' | 'moto' | 'furgoneta' | 'bateria' | 'rueda', string>;
  seo: {
    title: (servicio: string, ciudad: string, marca: string) => string[];
    description: (o: { servicio: string; ciudad: string; vias: string; cifras: string }) => string;
    /** Cifras confirmadas para la description: `null` = sin confirmar (no se menciona). */
    cifras: (m: number | string | null, p: number | null) => string;
    tambienEn: (vias: string[]) => string;
  };
  inicio: string;
  servicioUrgente: (s: string) => string;
  servicioEn: (s: string, ciudad: string) => string;

  faqsGenerales: (d: { ciudadCorta: string; minutos: number | string; minutosConfirmados?: boolean; precioDesde: number; pago: string }) => { q: string; a: string }[];
}

const es: Textos = {
  htmlLang: 'es',
  ogLocale: 'es_ES',
  nombre: 'Castellano',
  whatsappPrimero: false,
  saltar: 'Saltar al contenido',
  inicioAria: 'Grúas Urgente, inicio',

  titulares: (m, p, c, ambar) => {
    const en = (s: string) => (m == null ? `${s} urgente ${ambar('24 h')} en ${c}` : `${s} en ${c} en ${ambar(`unos ${m} min`)}`);
    return {
      remolque: en('Grúa'),
      moto: en('Grúa para moto'),
      furgoneta: en('Grúa para furgoneta'),
      bateria: m == null ? `Arranque de batería ${ambar('24 h')} en ${c}` : en('Arranque de batería'),
      rueda: m == null ? `Cambio de rueda ${ambar('24 h')} en ${c}` : en('Cambio de rueda'),
      electrico: en('Grúa para eléctricos'),
      tractor: `Grúa para tractores ${ambar('24 h')} en ${c}`,
      maquinaria: `Traslado de maquinaria ${ambar('24 h')} en ${c}`,
      sinseguro: `Grúa sin seguro ${ambar(`desde ${p} €`)} en ${c}`,
    };
  },
  condicionesAria: 'Condiciones del servicio',
  h24_365: '24 h · 365 días',
  desdePrecio: (p) => `Desde ${p} €`,
  precioCerrado: 'Precio cerrado',
  subtitulo: {
    fuerte: 'Sin seguro, sin esperas, precio cerrado antes de salir.',
    conTiempo: ' Tiempo orientativo: al llamar te damos el real y el precio cerrado, que no cambia.',
    sinTiempo: ' Te decimos el tiempo exacto al llamar, y el precio, que no cambia.',
  },

  botones: {
    llamar: 'Llamar',
    llamarAhora: 'Llamar ahora',
    escribirWhatsApp: 'Escribir por WhatsApp',
    preguntarWhatsApp: 'Preguntar por WhatsApp',
    whatsapp: 'WhatsApp',
    enviarUbicacion: 'Enviar mi ubicación',
  },
  altFotoHero: 'Grúa de plataforma con un turismo negro cargado, lista para salir',

  confianza: {
    titulo: 'Grúas reales. Precio claro desde la primera llamada.',
    puntos: [
      { fuerte: 'Precio cerrado antes de salir.', texto: 'Te lo decimos por teléfono o WhatsApp. Lo que te decimos es lo que pagas.' },
      { fuerte: 'Con o sin seguro.', texto: 'No esperas a que la aseguradora abra expediente: salimos en cuanto confirmas.' },
      { fuerte: '24 horas, 365 días.', texto: 'Noches, fines de semana y festivos. Te decimos el tiempo de llegada real al llamar.' },
    ],
    resenasEnGoogle: (n) => `${n} reseñas en Google`,
    verResenas: 'Ver nuestras reseñas en Google',
    estrellas: (n) => `${n} de 5 estrellas`,
    fotosAria: 'Fotos de servicios realizados',
  },
  galeria: [
    { alt: 'Deportivo descapotable cargado en grúa de plataforma', pie: 'Traslado de deportivo' },
    { alt: 'Furgoneta pequeña cargada en grúa de plataforma', pie: 'Furgoneta averiada' },
    { alt: 'Monovolumen negro cargado en grúa con conos de seguridad', pie: 'Monovolumen al taller' },
    { alt: 'Autocaravana sobre grúa de plataforma', pie: 'Autocaravana' },
    { alt: 'Utilitario rojo sobre la plataforma de la grúa', pie: 'Utilitario averiado' },
  ],

  serviciosTitulo: (c) => `Qué te solucionamos en <span data-ciudad-txt>${c}</span>`,
  enCiudad: (c) => ` en ${c}`,
  servicios: {
    remolque: {
      titulo: 'Remolque y traslado',
      texto: 'Avería o accidente: cargamos el coche en plataforma y lo llevamos a tu taller, a casa o al depósito.',
      alt: 'Grúa de plataforma con un coche cargado en la calle',
      msg: (en) => `Hola, necesito una grúa para remolcar mi coche${en}.`,
    },
    bateria: {
      titulo: 'Arranque de batería',
      texto: 'Si no arranca, lo intentamos en el sitio con arrancador. Si no es la batería, lo remolcamos.',
      alt: 'Pinzas de arranque conectadas a la batería de un coche',
      msg: (en) => `Hola, mi coche no arranca (batería)${en}.`,
    },
    rueda: {
      titulo: 'Cambio de rueda',
      texto: 'Pinchazo o reventón: cambiamos la rueda por tu repuesto o llevamos el coche al taller.',
      alt: 'Coche levantado con un gato para cambiar una rueda pinchada',
      msg: (en) => `Hola, tengo un pinchazo y necesito cambiar la rueda${en}.`,
    },
    moto: {
      titulo: 'Grúa para motos',
      texto: 'Scooters, trail y motos grandes, sujetas con cinchas y calzo de rueda.',
      alt: 'Moto deportiva negra sujeta con cinchas sobre la plataforma de una grúa',
      altAlterna: 'Motorista llamando por teléfono junto a su moto averiada en la carretera',
      msg: (en) => `Hola, necesito una grúa para moto${en}.`,
    },
    furgoneta: {
      titulo: 'Grúa para furgonetas',
      texto: 'Furgonetas de reparto y camperizadas. Dinos modelo y carga y te damos el precio.',
      alt: 'Furgoneta blanca averiada cargada en una grúa de plataforma',
      altAlterna: 'Furgoneta blanca cargada en una grúa amarilla, en carretera',
      msg: (en) => `Hola, necesito una grúa para furgoneta${en}.`,
    },
    electrico: {
      titulo: 'Coches eléctricos e híbridos',
      texto: 'Sin batería o con avería: lo subimos entero a la plataforma, sin arrastrar las ruedas, como pide el fabricante.',
      alt: 'Coche eléctrico conectado a un cargador en la calle',
      msg: (en) => `Hola, necesito una grúa para un coche eléctrico${en}.`,
    },
    tractor: {
      titulo: 'Tractores y maquinaria agrícola',
      texto: 'Tractores, cosechadoras y aperos, del campo al taller o a otra finca. Dinos modelo y peso y te damos el precio.',
      alt: 'Cosechadora roja junto a un campo de maíz',
      msg: (en) => `Hola, necesito trasladar un tractor o maquinaria agrícola${en}.`,
    },
    maquinaria: {
      titulo: 'Toros y maquinaria industrial',
      texto: 'Carretillas elevadoras (toros), miniexcavadoras y maquinaria de obra o de almacén. Dinos modelo y medidas y te damos el precio.',
      alt: 'Operario con casco en la cabina de una máquina de obra, en un almacén con palés',
      msg: (en) => `Hola, necesito trasladar una carretilla elevadora o maquinaria industrial${en}.`,
    },
  },

  comoFunciona: {
    titulo: 'Cómo funciona',
    pasos: [
      { t: 'Llamas o escribes', d: 'Nos dices dónde estás y qué le pasa al vehículo. Si quieres, compartes tu ubicación por WhatsApp.' },
      { t: 'Te damos precio cerrado', d: 'Antes de salir sabes cuánto cuesta y cuándo llegamos. Sin sorpresas al final.' },
      { t: 'Llegamos y lo resolvemos', d: 'Arrancamos, cambiamos la rueda o cargamos el vehículo y lo llevamos adonde nos digas.' },
    ],
  },

  cobertura: {
    tituloCiudad: (c) => `Grúa en ${c}: zonas y vías`,
    tituloServicio: 'Dónde te recogemos',
    carreteras: 'Carreteras y accesos',
    zonas: 'Zonas',
    otrasCiudades: 'Grúa urgente en otras ciudades',
    eligeComunidad: 'Elige tu comunidad y te enseñamos sus ciudades.',
  },

  faq: {
    titulo: 'Preguntas frecuentes',
    subtitulo: 'Lo que más nos preguntan desde la carretera. Si la tuya no está, te la respondemos al teléfono.',
    noEsta: '¿No está tu pregunta?',
  },
  cierre: { titulo: '¿Sigues parado?', resalte: 'Te sacamos de ahí.', texto: 'Precio cerrado antes de salir. 24 h, 365 días.' },

  pie: {
    ciudades: (n) => `${n} ciudades`,
    marcaDe: 'es una marca de',
    legalAria: 'Información legal',
    avisoLegal: 'Aviso legal',
    privacidad: 'Política de privacidad',
    cookies: 'Política de cookies',
    configurarCookies: 'Configurar cookies',
  },

  mapa: {
    eligeComunidad: 'Elige tu comunidad',
    todaEspana: 'Toda España',
    ciudades: (n) => (n === 1 ? '1 ciudad' : `${n} ciudades`),
    enComunidades: (n) => `en ${n} comunidades`,
    llegadaDesde: (m) => `llegada desde ${m} min`,
    sinTiempoGlobal: 'te decimos el tiempo exacto al llamar',
    precioCerrado: 'precio cerrado antes de salir',
    estasAqui: 'Estás aquí',
    fueraTitulo: '¿Tu pueblo no sale?',
    fueraTexto: 'Dinos dónde estás y te damos al momento la hora de llegada y el precio cerrado.',
  },

  cookiesBanner: {
    aria: 'Aviso de cookies',
    texto: 'Usamos cookies para medir qué anuncios funcionan y mejorar el servicio. La página funciona igual si las rechazas.',
    ver: 'Ver política de cookies',
    rechazar: 'Rechazar',
    aceptar: 'Aceptar',
  },

  nombreServicio: {
    moto: 'Grúa para moto',
    furgoneta: 'Grúa para furgoneta',
    bateria: 'Arranque de batería',
    rueda: 'Cambio de rueda',
    remolque: 'Grúa',
  },
  seo: {
    title: (s, c, marca) => [`${s} en ${c} 24 h, sin seguro | ${marca}`, `${s} en ${c} 24 h | ${marca}`, `${s} en ${c} 24 h`],
    description: ({ servicio, ciudad, vias, cifras }) =>
      `${servicio} urgente en ${ciudad} las 24 h${vias}.${cifras} Sin seguro y con precio cerrado antes de salir. Llama o WhatsApp.`,
    cifras: (m, p) =>
      m != null && p != null ? ` Llegamos en unos ${m} min, desde ${p} €.` : m != null ? ` Llegamos en unos ${m} min.` : p != null ? ` Desde ${p} €.` : '',
    tambienEn: (v) => `, también en ${v.join(', ')}`,
  },
  inicio: 'Inicio',
  servicioUrgente: (s) => `${s} urgente 24 h`,
  servicioEn: (s, c) => `${s} en ${c}`,

  faqsGenerales: (d) => [
    {
      q: 'No tengo seguro con asistencia. ¿Me atendéis?',
      a: 'Sí. Sin seguro, sin esperas: te decimos el precio cerrado por teléfono antes de salir y pagas solo el servicio.',
    },
    {
      q: '¿Cuánto cuesta la grúa?',
      a: `Desde ${d.precioDesde} €. El precio exacto depende de dónde estás y adónde va el vehículo; te lo damos cerrado al llamar o por WhatsApp y no cambia al llegar.`,
    },
    {
      q: '¿Cuánto tardáis en llegar?',
      a: d.minutosConfirmados
        ? `En ${d.ciudadCorta} el tiempo habitual es de unos ${d.minutos} minutos. Al llamar te decimos el tiempo real según dónde estés y el tráfico.`
        : 'Depende de dónde estés y del tráfico en ese momento. Te decimos el tiempo exacto al llamar, antes de salir, junto con el precio cerrado.',
    },
    {
      q: '¿Cómo puedo pagar?',
      a: `Al terminar el servicio, con ${d.pago}. Te damos factura si la necesitas.`,
    },
    {
      q: 'Mi seguro tarda mucho. ¿Puedo llamaros igualmente?',
      a: 'Sí. Puedes pedirnos la grúa y, si tu póliza lo permite, reclamar después el reembolso a tu aseguradora con nuestra factura.',
    },
  ],
};

/** Preposició «a» amb contracció: «a Terrassa», «al Prat». */
const a = (c: string) => (/^el /i.test(c) ? `al ${c.slice(3)}` : `a ${c}`);
/** A principi de frase. */
const A = (c: string) => (/^el /i.test(c) ? `Al ${c.slice(3)}` : `A ${c}`);

const ca: Textos = {
  htmlLang: 'ca',
  ogLocale: 'ca_ES',
  nombre: 'Català',
  whatsappPrimero: false,
  saltar: 'Salta al contingut',
  inicioAria: 'Grúas Urgente, inici',

  titulares: (m, p, c, ambar) => {
    const ac = a(c);
    const g = (s: string) => (m == null ? `${s} urgent ${ambar('24 h')} ${ac}` : `${s} ${ac} en ${ambar(`uns ${m} min`)}`);
    return {
      remolque: g('Grua'),
      moto: g('Grua per a moto'),
      furgoneta: g('Grua per a furgoneta'),
      bateria: m == null ? `Arrencada de bateria ${ambar('24 h')} ${ac}` : g('Arrencada de bateria'),
      rueda: m == null ? `Canvi de roda ${ambar('24 h')} ${ac}` : g('Canvi de roda'),
      electrico: g('Grua per a elèctrics'),
      tractor: `Grua per a tractors ${ambar('24 h')} ${ac}`,
      maquinaria: `Trasllat de maquinària ${ambar('24 h')} ${ac}`,
      sinseguro: `Grua sense assegurança ${ambar(`des de ${p} €`)} ${ac}`,
    };
  },
  condicionesAria: 'Condicions del servei',
  h24_365: '24 h · 365 dies',
  desdePrecio: (p) => `Des de ${p} €`,
  precioCerrado: 'Preu tancat',
  subtitulo: {
    fuerte: 'Sense assegurança, sense esperes, preu tancat abans de sortir.',
    conTiempo: ' Temps orientatiu: quan truques et donem el real i el preu tancat, que no canvia.',
    sinTiempo: " Et diem el temps exacte quan truques, i el preu, que no canvia.",
  },

  botones: {
    llamar: 'Trucar',
    llamarAhora: 'Truca ara',
    escribirWhatsApp: 'Escriu per WhatsApp',
    preguntarWhatsApp: 'Pregunta per WhatsApp',
    whatsapp: 'WhatsApp',
    enviarUbicacion: 'Envia la meva ubicació',
  },
  altFotoHero: 'Grua de plataforma amb un turisme negre carregat, a punt per sortir',

  confianza: {
    titulo: 'Grues reals. Preu clar des de la primera trucada.',
    puntos: [
      { fuerte: 'Preu tancat abans de sortir.', texto: "T'ho diem per telèfon o per WhatsApp. El que et diem és el que pagues." },
      { fuerte: 'Amb assegurança o sense.', texto: "No has d'esperar que l'asseguradora obri l'expedient: sortim tan bon punt confirmes." },
      { fuerte: '24 hores, 365 dies.', texto: "Nits, caps de setmana i festius. Et diem el temps d'arribada real quan truques." },
    ],
    resenasEnGoogle: (n) => `${n} ressenyes a Google`,
    verResenas: 'Veure les nostres ressenyes a Google',
    estrellas: (n) => `${n} de 5 estrelles`,
    fotosAria: 'Fotos de serveis fets',
  },
  galeria: [
    { alt: 'Esportiu descapotable carregat en una grua de plataforma', pie: "Trasllat d'esportiu" },
    { alt: 'Furgoneta petita carregada en una grua de plataforma', pie: 'Furgoneta avariada' },
    { alt: 'Monovolum negre carregat en una grua amb cons de seguretat', pie: 'Monovolum al taller' },
    { alt: 'Autocaravana sobre una grua de plataforma', pie: 'Autocaravana' },
    { alt: 'Utilitari vermell sobre la plataforma de la grua', pie: 'Utilitari avariat' },
  ],

  serviciosTitulo: (c) =>
    c.startsWith('el ')
      ? `Què et solucionem al <span data-ciudad-txt>${c.slice(3)}</span>`
      : `Què et solucionem a <span data-ciudad-txt>${c}</span>`,
  enCiudad: (c) => ` ${a(c)}`,
  servicios: {
    remolque: {
      titulo: 'Remolc i trasllat',
      texto: "Avaria o accident: carreguem el cotxe a la plataforma i el portem al teu taller, a casa o al dipòsit.",
      alt: 'Grua de plataforma amb un cotxe carregat al carrer',
      msg: (en) => `Hola, necessito una grua per remolcar el meu cotxe${en}.`,
    },
    bateria: {
      titulo: 'Arrencada de bateria',
      texto: "Si no arrenca, ho provem al lloc amb arrencador. Si no és la bateria, el remolquem.",
      alt: "Pinces d'arrencada connectades a la bateria d'un cotxe",
      msg: (en) => `Hola, el meu cotxe no arrenca (bateria)${en}.`,
    },
    rueda: {
      titulo: 'Canvi de roda',
      texto: 'Punxada o rebentada: canviem la roda per la de recanvi o portem el cotxe al taller.',
      alt: 'Cotxe aixecat amb un gat per canviar una roda punxada',
      msg: (en) => `Hola, tinc una punxada i necessito canviar la roda${en}.`,
    },
    moto: {
      titulo: 'Grua per a motos',
      texto: 'Escúters, trail i motos grans, subjectes amb cintes i falca de roda.',
      alt: "Moto esportiva negra subjectada amb cingles sobre la plataforma d'una grua",
      altAlterna: 'Motorista trucant per telèfon al costat de la seva moto avariada a la carretera',
      msg: (en) => `Hola, necessito una grua per a moto${en}.`,
    },
    furgoneta: {
      titulo: 'Grua per a furgonetes',
      texto: 'Furgonetes de repartiment i camperitzades. Digues-nos model i càrrega i et donem el preu.',
      alt: 'Furgoneta blanca avariada carregada en una grua de plataforma',
      altAlterna: 'Furgoneta blanca carregada en una grua groga, a la carretera',
      msg: (en) => `Hola, necessito una grua per a furgoneta${en}.`,
    },
    electrico: {
      titulo: 'Cotxes elèctrics i híbrids',
      texto: "Sense bateria o amb avaria: el pugem sencer a la plataforma, sense arrossegar les rodes, com demana el fabricant.",
      alt: 'Cotxe elèctric connectat a un carregador al carrer',
      msg: (en) => `Hola, necessito una grua per a un cotxe elèctric${en}.`,
    },
    tractor: {
      titulo: 'Tractors i maquinària agrícola',
      texto: "Tractors, cosetxadores i apers, del camp al taller o a una altra finca. Digues-nos model i pes i et donem el preu.",
      alt: 'Cosetxadora vermella al costat d\'un camp de blat de moro',
      msg: (en) => `Hola, necessito traslladar un tractor o maquinària agrícola${en}.`,
    },
    maquinaria: {
      titulo: 'Toros i maquinària industrial',
      texto: "Carretons elevadors (toros), miniexcavadores i maquinària d'obra o de magatzem. Digues-nos model i mides i et donem el preu.",
      alt: "Operari amb casc a la cabina d'una màquina d'obra, en un magatzem amb palets",
      msg: (en) => `Hola, necessito traslladar un carretó elevador o maquinària industrial${en}.`,
    },
  },

  comoFunciona: {
    titulo: 'Com funciona',
    pasos: [
      { t: 'Truques o escrius', d: "Ens dius on ets i què li passa al vehicle. Si vols, comparteixes la teva ubicació per WhatsApp." },
      { t: 'Et donem preu tancat', d: 'Abans de sortir saps quant costa i quan arribem. Sense sorpreses al final.' },
      { t: 'Arribem i ho resolem', d: "Arrenquem, canviem la roda o carreguem el vehicle i el portem on ens diguis." },
    ],
  },

  cobertura: {
    tituloCiudad: (c) => `Grua ${a(c)}: zones i vies`,
    tituloServicio: "On et recollim",
    carreteras: 'Carreteres i accessos',
    zonas: 'Zones',
    otrasCiudades: 'Grua urgent en altres ciutats',
    eligeComunidad: 'Tria la teva comunitat i et mostrem les seves ciutats.',
  },

  faq: {
    titulo: 'Preguntes freqüents',
    subtitulo: "El que més ens pregunten des de la carretera. Si la teva no hi és, escriu-nos per WhatsApp.",
    noEsta: 'No hi és, la teva pregunta?',
  },
  cierre: { titulo: 'Encara estàs aturat?', resalte: "Et traiem d'aquí.", texto: 'Preu tancat abans de sortir. 24 h, 365 dies.' },

  pie: {
    ciudades: (n) => `${n} ciutats`,
    marcaDe: 'és una marca de',
    legalAria: 'Informació legal',
    avisoLegal: 'Avís legal (castellà)',
    privacidad: 'Política de privacitat (castellà)',
    cookies: 'Política de galetes (castellà)',
    configurarCookies: 'Configura les galetes',
  },

  mapa: {
    eligeComunidad: 'Tria la teva comunitat',
    todaEspana: 'Tot Espanya',
    ciudades: (n) => (n === 1 ? '1 ciutat' : `${n} ciutats`),
    enComunidades: (n) => `en ${n} comunitats`,
    llegadaDesde: (m) => `arribada des de ${m} min`,
    sinTiempoGlobal: 'et diem el temps exacte quan truques',
    precioCerrado: 'preu tancat abans de sortir',
    estasAqui: 'Ets aquí',
    fueraTitulo: 'No hi surt el teu poble?',
    fueraTexto: "Digues-nos on ets i et donem a l'instant l'hora d'arribada i el preu tancat.",
    comunidades: {
      'Cataluña': 'Catalunya',
      'Comunidad de Madrid': 'Comunitat de Madrid',
      'Andalucía': 'Andalusia',
      'Comunitat Valenciana': 'Comunitat Valenciana',
      'País Vasco': 'País Basc',
      'Illes Balears': 'Illes Balears',
      'Canarias': 'Canàries',
      'Aragón': 'Aragó',
      'Castilla y León': 'Castella i Lleó',
      'Castilla-La Mancha': 'Castella-la Manxa',
      'Región de Murcia': 'Regió de Múrcia',
      'Galicia': 'Galícia',
      'Principado de Asturias': "Principat d'Astúries",
      'Navarra': 'Navarra',
      'Cantabria': 'Cantàbria',
      'La Rioja': 'La Rioja',
      'Extremadura': 'Extremadura',
    },
  },

  cookiesBanner: {
    aria: 'Avís de galetes',
    texto: 'Fem servir galetes per mesurar quins anuncis funcionen i millorar el servei. La pàgina funciona igual si les rebutges.',
    ver: 'Veure la política de galetes',
    rechazar: 'Rebutjar',
    aceptar: 'Acceptar',
  },

  nombreServicio: {
    moto: 'Grua per a moto',
    furgoneta: 'Grua per a furgoneta',
    bateria: 'Arrencada de bateria',
    rueda: 'Canvi de roda',
    remolque: 'Grua',
  },
  seo: {
    title: (s, c, marca) => [`${s} ${a(c)} 24 h, sense assegurança | ${marca}`, `${s} ${a(c)} 24 h | ${marca}`, `${s} ${a(c)} 24 h`],
    description: ({ servicio, ciudad, vias, cifras }) =>
      `${servicio} urgent ${a(ciudad)} les 24 h${vias}.${cifras} Sense assegurança i amb preu tancat abans de sortir. Truca o WhatsApp.`,
    cifras: (m, p) =>
      m != null && p != null ? ` Arribem en uns ${m} min, des de ${p} €.` : m != null ? ` Arribem en uns ${m} min.` : p != null ? ` Des de ${p} €.` : '',
    tambienEn: (v) => `, també a ${v.join(', ')}`,
  },
  inicio: 'Inici',
  servicioUrgente: (s) => `${s} urgent 24 h`,
  servicioEn: (s, c) => `${s} ${a(c)}`,

  faqsGenerales: (d) => [
    {
      q: "No tinc assegurança amb assistència. M'atendreu?",
      a: "Sí. Sense assegurança, sense esperes: et diem el preu tancat per telèfon abans de sortir i pagues només el servei.",
    },
    {
      q: 'Quant costa la grua?',
      a: `Des de ${d.precioDesde} €. El preu exacte depèn d'on ets i d'on va el vehicle; te'l donem tancat quan truques o per WhatsApp i no canvia quan arribem.`,
    },
    {
      q: 'Quant trigueu a arribar?',
      a: d.minutosConfirmados
        ? `${A(d.ciudadCorta)} el temps habitual és d'uns ${d.minutos} minuts. Quan truques et diem el temps real segons on siguis i el trànsit.`
        : "Depèn d'on siguis i del trànsit en aquell moment. Et diem el temps exacte quan truques, abans de sortir, juntament amb el preu tancat.",
    },
    {
      q: 'Com puc pagar?',
      a: `En acabar el servei, amb ${d.pago}. Et fem factura si la necessites.`,
    },
    {
      q: 'En quin idioma m\'atendreu?',
      a: "Per WhatsApp t'atenem en català o en l'idioma que prefereixis. Per telèfon t'atenem en castellà.",
    },
    {
      q: "La meva assegurança triga molt. Us puc trucar igualment?",
      a: "Sí. Pots demanar-nos la grua i, si la pòlissa ho permet, reclamar després el reemborsament a l'asseguradora amb la nostra factura.",
    },
  ],
};

export const TEXTOS: Record<Lang, Textos> = { es, ca, en, fr, de };

/** Formas de pago por idioma (el castellano sale de config/site.ts → PAGO). */
export const PAGO_TXT: Record<Lang, string> = {
  es: PAGO.formas,
  ca: 'targeta, Bizum o efectiu',
  en: 'card, Bizum or cash',
  fr: 'carte bancaire, Bizum ou espèces',
  de: 'Karte, Bizum oder bar',
};

/** Ruta de una página en un idioma: '/grua-x/' → '/ca/grua-x/'. */
export function rutaEn(lang: Lang, path: string) {
  return lang === IDIOMA_BASE ? path : `/${lang}${path}`;
}
