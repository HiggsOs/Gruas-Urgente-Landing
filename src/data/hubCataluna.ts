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
  pagina: PaginaData & { valoresProvisionales: boolean; precioConfirmado: boolean };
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
  precioConfirmado: true,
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
  en: {
    path: '/en/',
    nombreMigas: 'Tow truck in Catalonia',
    enlace: 'See emergency tow trucks across Catalonia →',
    description:
      'Tow truck 24/7 in Catalonia, no insurance needed. Barcelona, Costa Brava and Costa Daurada. Fixed price before we set off. WhatsApp us in English.',
    pagina: {
      ...comun,
      ciudad: 'Catalonia',
      ciudadCorta: 'Catalonia',
      provincia: 'Catalonia',
      intro:
        "Broken down on holiday? We have tow trucks in Terrassa, Abrera, Badalona, L'Hospitalet, Viladecans and Blanes. From there we cover Barcelona, the airport, the Costa Brava south (Blanes, Lloret, Tossa) and the Maresme coast, and we also reach Girona, Figueres, Tarragona and Salou. Message us on WhatsApp in English: we give you the exact arrival time and a fixed price before we set off.",
      zonas: [
        'Barcelona',
        'Barcelona Airport (El Prat)',
        'Castelldefels and Gavà beaches',
        'Maresme coast',
        'Costa Brava south (Blanes, Lloret, Tossa)',
        'Girona and Figueres',
        'Costa Daurada (Tarragona, Salou)',
      ],
      vias: ['AP-7', 'A-2', 'C-32', 'C-31', 'N-II', 'Barcelona ring roads (B-10, B-20)'],
      consejo: {
        titulo: 'If you break down on the AP-7',
        texto:
          "It's the busiest motorway in Catalonia, with lots of lorries. Switch on your hazard lights, wear the high-visibility vest, get out on the hard-shoulder side and wait behind the safety barrier. Send us your location on WhatsApp.",
      },
      faqs: [
        {
          q: 'Where do your tow trucks start from?',
          a: "From Terrassa, Abrera, Badalona, L'Hospitalet, Viladecans and Blanes. The truck nearest to you comes.",
        },
        {
          q: 'Do you also go to Girona, Figueres, Tarragona and Salou?',
          a: "Yes. They are further from our tow trucks, so the wait is longer: we tell you the exact time when you contact us, together with the fixed price.",
        },
      ],
      mensajeWhatsApp: 'Hello, I need a tow truck in Catalonia.',
    },
  },
  fr: {
    path: '/fr/',
    nombreMigas: 'Dépanneuse en Catalogne',
    enlace: 'Voir les dépanneuses dans toute la Catalogne →',
    description:
      'Dépanneuse 24h/24 en Catalogne, sans assurance. Barcelone, Costa Brava et Costa Daurada. Prix fixe avant le départ. Écrivez-nous sur WhatsApp en français.',
    pagina: {
      ...comun,
      ciudad: 'Catalogne',
      ciudadCorta: 'Catalogne',
      provincia: 'Catalogne',
      intro:
        "En panne pendant vos vacances ? Nous avons des dépanneuses à Terrassa, Abrera, Badalona, L'Hospitalet, Viladecans et Blanes. De là, nous couvrons Barcelone, l'aéroport, le sud de la Costa Brava (Blanes, Lloret, Tossa) et la côte du Maresme, et nous allons aussi à Gérone, Figueres, Tarragone et Salou. Écrivez-nous sur WhatsApp en français : nous vous donnons l'heure d'arrivée exacte et un prix fixe avant de partir.",
      zonas: [
        'Barcelone',
        'Aéroport de Barcelone (El Prat)',
        'Plages de Castelldefels et Gavà',
        'Côte du Maresme',
        'Sud de la Costa Brava (Blanes, Lloret, Tossa)',
        'Gérone et Figueres',
        'Costa Daurada (Tarragone, Salou)',
      ],
      vias: ['AP-7', 'A-2', 'C-32', 'C-31', 'N-II', 'Périphériques de Barcelone (B-10, B-20)'],
      consejo: {
        titulo: "En panne sur l'AP-7",
        texto:
          "C'est l'autoroute la plus fréquentée de Catalogne, avec beaucoup de poids lourds. Allumez les feux de détresse, mettez le gilet, sortez côté bande d'arrêt d'urgence et attendez derrière la glissière. Envoyez-nous votre position sur WhatsApp.",
      },
      faqs: [
        {
          q: "D'où partent vos dépanneuses ?",
          a: "De Terrassa, Abrera, Badalona, L'Hospitalet, Viladecans et Blanes. C'est la dépanneuse la plus proche de vous qui part.",
        },
        {
          q: 'Allez-vous aussi à Gérone, Figueres, Tarragone et Salou ?',
          a: "Oui. Comme c'est plus loin de nos dépanneuses, l'attente est plus longue : nous vous donnons l'heure exacte quand vous nous contactez, avec le prix fixe.",
        },
      ],
      mensajeWhatsApp: "Bonjour, j'ai besoin d'une dépanneuse en Catalogne.",
    },
  },
  de: {
    path: '/de/',
    nombreMigas: 'Abschleppdienst in Katalonien',
    enlace: 'Abschleppdienst in ganz Katalonien ansehen →',
    description:
      'Abschleppdienst 24/7 in Katalonien, ohne Versicherung. Barcelona, Costa Brava und Costa Daurada. Festpreis vor der Abfahrt. WhatsApp auf Deutsch.',
    pagina: {
      ...comun,
      ciudad: 'Katalonien',
      ciudadCorta: 'Katalonien',
      provincia: 'Katalonien',
      intro:
        "Panne im Urlaub? Wir haben Abschleppwagen in Terrassa, Abrera, Badalona, L'Hospitalet, Viladecans und Blanes. Von dort decken wir Barcelona, den Flughafen, die südliche Costa Brava (Blanes, Lloret, Tossa) und die Küste des Maresme ab und fahren auch nach Girona, Figueres, Tarragona und Salou. Schreiben Sie uns auf WhatsApp auf Deutsch: Sie bekommen die genaue Ankunftszeit und einen Festpreis, bevor wir losfahren.",
      zonas: [
        'Barcelona',
        'Flughafen Barcelona (El Prat)',
        'Strände von Castelldefels und Gavà',
        'Küste des Maresme',
        'Südliche Costa Brava (Blanes, Lloret, Tossa)',
        'Girona und Figueres',
        'Costa Daurada (Tarragona, Salou)',
      ],
      vias: ['AP-7', 'A-2', 'C-32', 'C-31', 'N-II', 'Stadtautobahnen Barcelona (B-10, B-20)'],
      consejo: {
        titulo: 'Panne auf der AP-7',
        texto:
          'Das ist die meistbefahrene Autobahn Kataloniens, mit vielen Lkw. Warnblinker an, Warnweste anziehen, auf der Seite des Seitenstreifens aussteigen und hinter der Leitplanke warten. Schicken Sie uns Ihren Standort per WhatsApp.',
      },
      faqs: [
        {
          q: 'Von wo starten Ihre Abschleppwagen?',
          a: "Von Terrassa, Abrera, Badalona, L'Hospitalet, Viladecans und Blanes. Es kommt der Wagen, der Ihnen am nächsten ist.",
        },
        {
          q: 'Fahren Sie auch nach Girona, Figueres, Tarragona und Salou?',
          a: 'Ja. Das ist weiter von unseren Abschleppwagen entfernt, daher dauert es länger: Die genaue Zeit nennen wir Ihnen bei Kontaktaufnahme, zusammen mit dem Festpreis.',
        },
      ],
      mensajeWhatsApp: 'Hallo, ich brauche einen Abschleppdienst in Katalonien.',
    },
  },
};
