/**
 * Página de comunidad de Cataluña en cada idioma.
 * Castellano: /grua-cataluna/ · Catalán: /ca/ (la portada catalana es Cataluña).
 *
 * Bases reales (dato de negocio): Terrassa, Abrera, Badalona, L'Hospitalet,
 * Viladecans y Blanes. Teléfono solo en castellano; WhatsApp en cualquier idioma.
 */
import type { PaginaData } from '../components/Landing.astro';
import type { Lang } from '../i18n/textos';

export interface Hub {
  path: string;
  pagina: PaginaData & { valoresProvisionales: boolean };
  description: string;
  /** Nombre en las migas de sus ciudades */
  nombreMigas: string;
  /** Texto del enlace desde sus ciudades */
  enlace: string;
}

const comun = {
  tipo: 'ciudad' as const,
  comunidad: 'Cataluña',
  minutos: 30,
  minutosConfirmados: false,
  valoresProvisionales: true,
  precioDesde: 100,
};

export const HUB_CATALUNA: Partial<Record<Lang, Hub>> = {
  es: {
    path: '/grua-cataluna/',
    nombreMigas: 'Grúa en Cataluña',
    enlace: 'Ver grúa urgente en toda Cataluña →',
    description:
      "Grúa urgente 24 h en Cataluña, sin seguro. Grúas en Terrassa, Abrera, Badalona, L'Hospitalet, Viladecans y Blanes. Precio cerrado antes de salir.",
    pagina: {
      ...comun,
      ciudad: 'Cataluña',
      ciudadCorta: 'Cataluña',
      provincia: 'Cataluña',
      intro:
        "Tenemos grúas en Terrassa, Abrera, Badalona, L'Hospitalet, Viladecans y Blanes. Desde ahí cubrimos Barcelona y su área metropolitana, el Vallès, el Baix Llobregat, el Maresme y la Costa Brava sur, y llegamos también a Girona, Tarragona y Lleida. Te decimos el tiempo exacto y el precio cerrado al llamar, antes de salir.",
      zonas: [
        'Barcelonès',
        'Baix Llobregat',
        'Vallès Occidental',
        'Vallès Oriental',
        'Maresme',
        'Selva (Costa Brava sur)',
        'Gironès y Alt Empordà',
        'Camp de Tarragona',
        'Segrià',
      ],
      vias: ['AP-7', 'A-2', 'C-58', 'C-32', 'C-31', 'C-33', 'B-23', 'Rondas de Barcelona (B-10, B-20)'],
      consejo: {
        titulo: 'Si te paras en la AP-7',
        texto:
          'Es la vía con más camiones de Cataluña. Enciende las luces de emergencia, pon la baliza V-16, sal por el lado del arcén con el chaleco y espera detrás del guardarraíl. Dinos el punto kilométrico y el sentido al llamar.',
      },
      faqs: [
        {
          q: '¿Desde dónde salen las grúas en Cataluña?',
          a: "Desde Terrassa, Abrera, Badalona, L'Hospitalet, Viladecans y Blanes. Sale la grúa que esté más cerca de ti.",
        },
        {
          q: '¿Vais también a Girona, Tarragona y Lleida?',
          a: 'Sí. Al estar más lejos de nuestras grúas, el tiempo de espera es mayor: te lo decimos exacto al llamar, junto con el precio cerrado.',
        },
        {
          q: '¿Puedo escribiros en catalán o en otro idioma?',
          a: 'Sí: por WhatsApp te atendemos en catalán, inglés, francés, alemán o el idioma que prefieras. Por teléfono te atendemos en castellano.',
        },
      ],
      mensajeWhatsApp: 'Hola, necesito una grúa en Cataluña.',
    },
  },
  ca: {
    path: '/ca/',
    nombreMigas: 'Grua a Catalunya',
    enlace: 'Veure grua urgent a tot Catalunya →',
    description:
      "Grua urgent 24 h a Catalunya, sense assegurança. Grues a Terrassa, Abrera, Badalona, l'Hospitalet, Viladecans i Blanes. Preu tancat abans de sortir.",
    pagina: {
      ...comun,
      ciudad: 'Catalunya',
      ciudadCorta: 'Catalunya',
      provincia: 'Catalunya',
      intro:
        "Tenim grues a Terrassa, Abrera, Badalona, l'Hospitalet, Viladecans i Blanes. Des d'allà cobrim Barcelona i la seva àrea metropolitana, el Vallès, el Baix Llobregat, el Maresme i la Costa Brava sud, i arribem també a Girona, Tarragona i Lleida. Et diem el temps exacte i el preu tancat quan truques, abans de sortir.",
      zonas: [
        'Barcelonès',
        'Baix Llobregat',
        'Vallès Occidental',
        'Vallès Oriental',
        'Maresme',
        'Selva (Costa Brava sud)',
        'Gironès i Alt Empordà',
        'Camp de Tarragona',
        'Segrià',
      ],
      vias: ['AP-7', 'A-2', 'C-58', 'C-32', 'C-31', 'C-33', 'B-23', 'Rondes de Barcelona (B-10, B-20)'],
      consejo: {
        titulo: "Si et pares a l'AP-7",
        texto:
          "És la via amb més camions de Catalunya. Encén els llums d'emergència, posa la baliza V-16, surt pel costat del voral amb l'armilla i espera darrere de la tanca. Digues-nos el punt quilomètric i el sentit quan truquis.",
      },
      faqs: [
        {
          q: "D'on surten les grues a Catalunya?",
          a: "De Terrassa, Abrera, Badalona, l'Hospitalet, Viladecans i Blanes. Surt la grua que sigui més a prop teu.",
        },
        {
          q: 'Aneu també a Girona, Tarragona i Lleida?',
          a: "Sí. Com que són més lluny de les nostres grues, el temps d'espera és més llarg: te'l diem exacte quan truques, juntament amb el preu tancat.",
        },
      ],
      mensajeWhatsApp: 'Hola, necessito una grua a Catalunya.',
    },
  },
};
