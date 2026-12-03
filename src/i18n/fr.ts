/**
 * Français (touristes sur la côte). Le téléphone ne répond qu'en espagnol :
 * WhatsApp est le bouton principal et aucun texte ne promet un accueil téléphonique en français.
 */
import type { Textos } from './textos';

/** « à Barcelone », mais « en Catalogne » (régions). */
const a = (c: string) => (/^(Catalogne|Espagne)$/.test(c) ? `en ${c}` : `à ${c}`);
const A = (c: string) => (/^(Catalogne|Espagne)$/.test(c) ? `En ${c}` : `À ${c}`);

export const fr: Textos = {
  htmlLang: 'fr',
  ogLocale: 'fr_FR',
  nombre: 'Français',
  whatsappPrimero: true,
  saltar: 'Aller au contenu',
  inicioAria: 'Grúas Urgente, accueil',

  titulares: (m, p, c, ambar) => {
    const g = (s: string) => (m == null ? `${s} ${ambar('24h/24')} ${a(c)}` : `${s} ${a(c)} ${ambar(`en ${m} min environ`)}`);
    return {
      remolque: g('Dépanneuse'),
      moto: g('Dépannage moto'),
      furgoneta: g('Dépannage utilitaire'),
      bateria: `Démarrage batterie ${ambar('24h/24')} ${a(c)}`,
      rueda: `Changement de roue ${ambar('24h/24')} ${a(c)}`,
      electrico: g('Dépannage voiture électrique'),
      tractor: `Remorquage de tracteurs ${ambar('24h/24')} ${a(c)}`,
      maquinaria: `Transport de machines ${ambar('24h/24')} ${a(c)}`,
      sinseguro: `Dépanneuse sans assurance ${ambar(`dès ${p} €`)} ${a(c)}`,
    };
  },
  condicionesAria: 'Conditions du service',
  h24_365: '24h/24 · 365 jours',
  desdePrecio: (p) => `Dès ${p} €`,
  precioCerrado: 'Prix fixe',
  subtitulo: {
    fuerte: "Sans assurance, sans attente, un prix fixe avant le départ.",
    conTiempo: " Délai indicatif : écrivez-nous sur WhatsApp en français pour l'heure exacte et le prix.",
    sinTiempo: " Écrivez-nous sur WhatsApp en français : nous vous donnons le prix et l'heure d'arrivée dans votre langue.",
  },

  botones: {
    llamar: 'Appeler',
    llamarAhora: 'Appeler (en espagnol)',
    escribirWhatsApp: 'WhatsApp en français',
    preguntarWhatsApp: 'Demander sur WhatsApp',
    whatsapp: 'WhatsApp',
    enviarUbicacion: 'Envoyer ma position',
  },
  altFotoHero: 'Dépanneuse plateau avec une voiture noire chargée, prête à partir',

  confianza: {
    titulo: 'De vraies dépanneuses. Un prix clair dès le premier message.',
    puntos: [
      { fuerte: 'Prix fixe avant le départ.', texto: 'Nous vous le donnons sur WhatsApp. Le prix annoncé est le prix payé.' },
      { fuerte: "N'attendez pas votre assurance.", texto: 'Nous partons dès votre confirmation et vous remettons une facture pour demander le remboursement si votre contrat le prévoit.' },
      { fuerte: '24 heures sur 24, 365 jours par an.', texto: "Nuits, week-ends et jours fériés, y compris en août sur la côte." },
    ],
    resenasEnGoogle: (n) => `${n} avis Google`,
    verResenas: 'Voir nos avis Google',
    estrellas: (n) => `${n} étoiles sur 5`,
    fotosAria: "Photos d'interventions",
  },
  galeria: [
    { alt: 'Cabriolet sportif chargé sur une dépanneuse plateau', pie: 'Transport de sportive' },
    { alt: 'Petit utilitaire chargé sur une dépanneuse plateau', pie: 'Utilitaire en panne' },
    { alt: 'Monospace noir sur une dépanneuse avec des cônes de sécurité', pie: 'Monospace vers le garage' },
    { alt: 'Camping-car sur une dépanneuse plateau', pie: 'Camping-car' },
    { alt: 'Petite voiture rouge sur le plateau de la dépanneuse', pie: 'Citadine en panne' },
  ],

  serviciosTitulo: (c) => `Ce que nous réglons ${a(c).split(" ")[0]} <span data-ciudad-txt>${c}</span>`,
  enCiudad: (c) => ` ${a(c)}`,
  servicios: {
    remolque: {
      titulo: 'Remorquage et transport',
      texto: "Panne ou accident : nous chargeons la voiture sur le plateau et l'emmenons à votre garage, chez vous ou à la fourrière.",
      alt: 'Dépanneuse plateau avec une voiture chargée dans la rue',
      msg: (en) => `Bonjour, j'ai besoin d'une dépanneuse pour ma voiture${en}.`,
    },
    bateria: {
      titulo: 'Démarrage batterie',
      texto: "Si elle ne démarre pas, nous essayons sur place avec un booster. Si ce n'est pas la batterie, nous la remorquons.",
      alt: 'Pinces de démarrage branchées sur une batterie de voiture',
      msg: (en) => `Bonjour, ma voiture ne démarre pas (batterie)${en}.`,
    },
    rueda: {
      titulo: 'Changement de roue',
      texto: 'Crevaison ou éclatement : nous montons la roue de secours ou emmenons la voiture au garage.',
      alt: 'Voiture sur cric pour changer une roue crevée',
      msg: (en) => `Bonjour, j'ai crevé et je dois changer la roue${en}.`,
    },
    moto: {
      titulo: 'Dépannage moto',
      texto: 'Scooters, trails et grosses cylindrées, sanglés avec cale de roue.',
      alt: 'Motard au téléphone à côté de sa moto en panne sur la route',
      msg: (en) => `Bonjour, j'ai besoin d'une dépanneuse pour une moto${en}.`,
    },
    furgoneta: {
      titulo: 'Dépannage utilitaire',
      texto: 'Fourgons de livraison et vans aménagés. Indiquez-nous le modèle et la charge et nous vous donnons le prix.',
      alt: 'Fourgon blanc en panne chargé sur une dépanneuse plateau',
      msg: (en) => `Bonjour, j'ai besoin d'une dépanneuse pour un utilitaire${en}.`,
    },
    electrico: {
      titulo: 'Voitures électriques et hybrides',
      texto: 'Batterie vide ou panne : nous la montons entière sur le plateau, sans traîner les roues, comme le demande le constructeur.',
      alt: 'Voiture électrique branchée à une borne dans la rue',
      msg: (en) => `Bonjour, j'ai besoin d'une dépanneuse pour une voiture électrique${en}.`,
    },
    tractor: {
      titulo: 'Tracteurs et machines agricoles',
      texto: "Tracteurs, moissonneuses et outils, du champ à l'atelier. Indiquez-nous le modèle et le poids et nous vous donnons le prix.",
      alt: "Moissonneuse rouge à côté d'un champ de maïs",
      msg: (en) => `Bonjour, je dois transporter un tracteur ou une machine agricole${en}.`,
    },
    maquinaria: {
      titulo: 'Chariots et machines industrielles',
      texto: "Chariots élévateurs, mini-pelles et engins de chantier ou d'entrepôt. Indiquez-nous le modèle et les dimensions et nous vous donnons le prix.",
      alt: "Ouvrier casqué dans la cabine d'un engin, dans un entrepôt avec des palettes",
      msg: (en) => `Bonjour, je dois transporter un chariot élévateur ou une machine industrielle${en}.`,
    },
  },

  comoFunciona: {
    titulo: 'Comment ça marche',
    pasos: [
      { t: 'Écrivez-nous sur WhatsApp', d: "Dites-nous où vous êtes et ce qui s'est passé, en français. Partagez votre position d'un seul geste." },
      { t: 'Nous vous donnons un prix fixe', d: "Avant le départ, vous savez combien ça coûte et quand nous arrivons. Aucune surprise." },
      { t: 'Nous arrivons et réglons le problème', d: "Nous démarrons, changeons la roue ou chargeons le véhicule et l'emmenons où vous voulez." },
    ],
  },

  cobertura: {
    tituloCiudad: (c) => `Dépanneuse ${a(c)} : quartiers et routes`,
    tituloServicio: 'Où nous intervenons',
    carreteras: 'Routes et accès',
    zonas: 'Quartiers',
    otrasCiudades: 'Dépanneuse dans les villes proches',
    todasCiudades: (n) => `Voir les ${n} villes`,
    eligeComunidad: 'Choisissez une région pour voir ses villes.',
  },

  faq: {
    titulo: 'Questions fréquentes',
    subtitulo: "Ce qu'on nous demande le plus depuis le bord de la route. Si votre question n'y est pas, posez-la sur WhatsApp.",
    noEsta: "Votre question n'y est pas ?",
  },
  cierre: { titulo: 'Toujours en panne ?', resalte: 'On vient vous chercher.', texto: 'Prix fixe avant le départ. 24h/24, 365 jours par an.' },

  pie: {
    ciudades: (n) => `${n} villes`,
    marcaDe: 'est une marque de',
    legalAria: 'Informations légales',
    avisoLegal: 'Mentions légales (en espagnol)',
    privacidad: 'Politique de confidentialité (en espagnol)',
    cookies: 'Politique de cookies (en espagnol)',
    configurarCookies: 'Paramètres des cookies',
  },

  mapa: {
    eligeComunidad: 'Choisissez une région',
    todaEspana: "Toute l'Espagne",
    ciudades: (n) => (n === 1 ? '1 ville' : `${n} villes`),
    enComunidades: (n) => `dans ${n} régions`,
    llegadaDesde: (m) => `arrivée dès ${m} min`,
    sinTiempoGlobal: "nous vous donnons l'heure exacte quand vous nous contactez",
    precioCerrado: 'prix fixe avant le départ',
    estasAqui: 'Vous êtes ici',
    fueraTitulo: "Votre ville n'apparaît pas ?",
    fueraTexto: "Dites-nous où vous êtes et nous vous donnons tout de suite l'heure d'arrivée et un prix fixe.",
    comunidades: {
      'Cataluña': 'Catalogne',
      'Comunidad de Madrid': 'Communauté de Madrid',
      'Andalucía': 'Andalousie',
      'Comunitat Valenciana': 'Communauté valencienne',
      'País Vasco': 'Pays basque',
      'Illes Balears': 'Îles Baléares',
      'Canarias': 'Îles Canaries',
      'Aragón': 'Aragon',
      'Castilla y León': 'Castille-et-León',
      'Castilla-La Mancha': 'Castille-La Manche',
      'Región de Murcia': 'Région de Murcie',
      'Galicia': 'Galice',
      'Principado de Asturias': 'Asturies',
      'Navarra': 'Navarre',
      'Cantabria': 'Cantabrie',
      'La Rioja': 'La Rioja',
      'Extremadura': 'Estrémadure',
    },
  },

  cookiesBanner: {
    aria: 'Avis sur les cookies',
    texto: "Nous utilisons des cookies pour mesurer l'efficacité de nos annonces et améliorer le service. La page fonctionne de la même façon si vous les refusez.",
    ver: 'Voir la politique de cookies',
    rechazar: 'Refuser',
    aceptar: 'Accepter',
  },

  nombreServicio: {
    moto: 'Dépannage moto',
    furgoneta: 'Dépannage utilitaire',
    bateria: 'Démarrage batterie',
    rueda: 'Changement de roue',
    remolque: 'Dépanneuse',
  },
  seo: {
    title: (s, c, marca) => [`${s} ${a(c)} 24h/24, sans assurance | ${marca}`, `${s} ${a(c)} 24h/24 | ${marca}`, `${s} ${a(c)} 24h/24`],
    description: ({ servicio, ciudad, vias, cifras }) =>
      `${servicio} ${a(ciudad)} 24h/24${vias}.${cifras} Sans assurance, prix fixe avant le départ. Écrivez-nous sur WhatsApp en français.`,
    cifras: (m, p) =>
      m != null && p != null ? ` Arrivée en ${m} min environ, dès ${p} €.` : m != null ? ` Arrivée en ${m} min environ.` : p != null ? ` Dès ${p} €.` : '',
    tambienEn: (v) => `, aussi sur ${v.join(', ')}`,
  },
  inicio: 'Accueil',
  servicioUrgente: (s) => `${s} 24h/24`,
  servicioEn: (s, c) => `${s} ${a(c)}`,

  faqsGenerales: (d) => [
    {
      q: 'Puis-je vous contacter en français ?',
      a: "Oui : écrivez-nous sur WhatsApp en français (ou dans n'importe quelle langue) et nous répondons dans votre langue. Au téléphone, nous répondons uniquement en espagnol.",
    },
    {
      q: "L'assistance de mon assurance ou de mon loueur tarde trop. Pouvez-vous m'aider ?",
      a: "Oui. Vous pouvez faire appel à nous directement : nous vous remettons une facture pour demander le remboursement à votre assurance, si votre contrat le permet. Avec une voiture de location, vérifiez d'abord auprès du loueur : certains imposent leur propre assistance.",
    },
    {
      q: 'Combien coûte la dépanneuse ?',
      a: `Dès ${d.precioDesde} €. Le prix exact dépend de l'endroit où vous êtes et de la destination du véhicule ; nous vous donnons un prix fixe sur WhatsApp, qui ne change pas à notre arrivée.`,
    },
    {
      q: 'Combien de temps mettez-vous à arriver ?',
      a: d.minutosConfirmados
        ? `${A(d.ciudadCorta)}, il faut en général environ ${d.minutos} minutes. Nous vous donnons le temps réel quand vous nous contactez, selon votre position et la circulation.`
        : "Cela dépend de l'endroit où vous êtes et de la circulation. Nous vous donnons l'heure exacte quand vous nous contactez, avant de partir, avec le prix fixe.",
    },
    {
      q: 'Intervenez-vous sur les voitures immatriculées à l’étranger ?',
      a: 'Oui, exactement comme pour les voitures espagnoles, avec un prix fixe avant le départ.',
    },
    {
      q: 'Comment puis-je payer ?',
      a: `À la fin de l'intervention, par ${d.pago}. Nous vous remettons une facture.`,
    },
  ],
};
