/**
 * English (tourists on the coast). Phone support is Spanish only: WhatsApp is the
 * main button and no text may promise phone support in English.
 */
import type { Textos } from './textos';

export const en: Textos = {
  htmlLang: 'en',
  ogLocale: 'en_GB',
  nombre: 'English',
  whatsappPrimero: true,
  saltar: 'Skip to content',
  inicioAria: 'Grúas Urgente, home',

  titulares: (m, p, c, ambar) => {
    const g = (s: string) => (m == null ? `${s} ${ambar('24/7')} in ${c}` : `${s} in ${c} ${ambar(`in about ${m} min`)}`);
    return {
      remolque: g('Emergency tow truck'),
      moto: g('Motorbike towing'),
      furgoneta: g('Van towing'),
      bateria: `Battery jump start ${ambar('24/7')} in ${c}`,
      rueda: `Tyre change ${ambar('24/7')} in ${c}`,
      electrico: g('EV towing'),
      tractor: `Tractor towing ${ambar('24/7')} in ${c}`,
      maquinaria: `Machinery transport ${ambar('24/7')} in ${c}`,
      sinseguro: `Tow truck without insurance ${ambar(`from €${p}`)} in ${c}`,
    };
  },
  condicionesAria: 'Service terms',
  h24_365: '24/7 · 365 days',
  desdePrecio: (p) => `From €${p}`,
  precioCerrado: 'Fixed price',
  subtitulo: {
    fuerte: 'No insurance needed, no waiting, a fixed price before we set off.',
    conTiempo: ' Typical arrival time: message us on WhatsApp in English for the exact time and price.',
    sinTiempo: ' Message us on WhatsApp in English: we tell you the price and arrival time in your language.',
  },

  botones: {
    llamar: 'Call',
    llamarAhora: 'Call (in Spanish)',
    escribirWhatsApp: 'WhatsApp us in English',
    preguntarWhatsApp: 'Ask on WhatsApp',
    whatsapp: 'WhatsApp',
    enviarUbicacion: 'Send my location',
  },
  altFotoHero: 'Flatbed tow truck carrying a black car, ready to go',

  confianza: {
    titulo: 'Real tow trucks. A clear price from the first message.',
    puntos: [
      { fuerte: 'Fixed price before we set off.', texto: 'We tell you on WhatsApp. The price we give you is the price you pay.' },
      { fuerte: "Don't wait for your insurer.", texto: 'We set off as soon as you confirm, and give you an invoice to claim the cost back if your policy covers it.' },
      { fuerte: '24 hours, 365 days.', texto: 'Nights, weekends and holidays, including August on the coast.' },
    ],
    resenasEnGoogle: (n) => `${n} Google reviews`,
    verResenas: 'See our Google reviews',
    estrellas: (n) => `${n} out of 5 stars`,
    fotosAria: 'Photos of past jobs',
  },
  galeria: [
    { alt: 'Convertible sports car loaded on a flatbed tow truck', pie: 'Sports car transport' },
    { alt: 'Small van loaded on a flatbed tow truck', pie: 'Broken-down van' },
    { alt: 'Black people carrier on a tow truck with safety cones', pie: 'People carrier to the garage' },
    { alt: 'Motorhome on a flatbed tow truck', pie: 'Motorhome' },
    { alt: 'Red small car on the tow truck bed', pie: 'Broken-down small car' },
  ],

  serviciosTitulo: (c) => `What we fix in <span data-ciudad-txt>${c}</span>`,
  enCiudad: (c) => ` in ${c}`,
  servicios: {
    remolque: {
      titulo: 'Towing and transport',
      texto: 'Breakdown or accident: we load the car on the flatbed and take it to your garage, your home or the pound.',
      alt: 'Flatbed tow truck with a car loaded on the street',
      msg: (en) => `Hello, I need a tow truck for my car${en}.`,
    },
    bateria: {
      titulo: 'Battery jump start',
      texto: "If it won't start, we try on the spot with a booster. If it isn't the battery, we tow it.",
      alt: 'Jump leads connected to a car battery',
      msg: (en) => `Hello, my car won't start (battery)${en}.`,
    },
    rueda: {
      titulo: 'Tyre change',
      texto: 'Puncture or blowout: we fit your spare wheel or take the car to a garage.',
      alt: 'Car raised on a jack to change a flat tyre',
      msg: (en) => `Hello, I have a flat tyre and need it changed${en}.`,
    },
    moto: {
      titulo: 'Motorbike towing',
      texto: 'Scooters, trail and big bikes, secured with straps and a wheel chock.',
      alt: 'Rider on the phone next to a broken-down motorbike on the road',
      msg: (en) => `Hello, I need a tow truck for a motorbike${en}.`,
    },
    furgoneta: {
      titulo: 'Van towing',
      texto: 'Delivery vans and campervans. Tell us the model and load and we give you the price.',
      alt: 'Broken-down white van loaded on a flatbed tow truck',
      msg: (en) => `Hello, I need a tow truck for a van${en}.`,
    },
    electrico: {
      titulo: 'Electric and hybrid cars',
      texto: "Flat battery or breakdown: we lift the whole car onto the flatbed, without dragging the wheels, as the manufacturer requires.",
      alt: 'Electric car plugged into a street charger',
      msg: (en) => `Hello, I need a tow truck for an electric car${en}.`,
    },
    tractor: {
      titulo: 'Tractors and farm machinery',
      texto: 'Tractors, harvesters and implements, from the field to the workshop. Tell us model and weight and we give you the price.',
      alt: 'Red combine harvester next to a maize field',
      msg: (en) => `Hello, I need to move a tractor or farm machinery${en}.`,
    },
    maquinaria: {
      titulo: 'Forklifts and industrial machinery',
      texto: 'Forklifts, mini diggers and site or warehouse machinery. Tell us model and size and we give you the price.',
      alt: 'Worker in a hard hat in the cab of a machine, in a warehouse with pallets',
      msg: (en) => `Hello, I need to move a forklift or industrial machinery${en}.`,
    },
  },

  comoFunciona: {
    titulo: 'How it works',
    pasos: [
      { t: 'Message us on WhatsApp', d: 'Tell us where you are and what happened, in English. Share your location with one tap.' },
      { t: 'We give you a fixed price', d: 'Before we set off you know how much it costs and when we arrive. No surprises.' },
      { t: 'We arrive and sort it out', d: 'We jump start, change the tyre or load the vehicle and take it wherever you say.' },
    ],
  },

  cobertura: {
    tituloCiudad: (c) => `Tow truck in ${c}: areas and roads`,
    tituloServicio: 'Where we pick you up',
    carreteras: 'Roads and access',
    zonas: 'Areas',
    otrasCiudades: 'Emergency tow truck in nearby cities',
    todasCiudades: (n) => `See all ${n} cities`,
    eligeComunidad: 'Choose a region to see its cities.',
  },

  faq: {
    titulo: 'Frequently asked questions',
    subtitulo: "What drivers ask us most from the roadside. If yours isn't here, ask us on WhatsApp.",
    noEsta: 'Question not here?',
  },
  cierre: { titulo: 'Still stuck?', resalte: "We'll get you moving.", texto: 'Fixed price before we set off. 24/7, 365 days.' },

  pie: {
    ciudades: (n) => `${n} cities`,
    marcaDe: 'is a brand of',
    legalAria: 'Legal information',
    avisoLegal: 'Legal notice (in Spanish)',
    privacidad: 'Privacy policy (in Spanish)',
    cookies: 'Cookie policy (in Spanish)',
    configurarCookies: 'Cookie settings',
  },

  mapa: {
    eligeComunidad: 'Choose a region',
    todaEspana: 'All of Spain',
    ciudades: (n) => (n === 1 ? '1 city' : `${n} cities`),
    enComunidades: (n) => `in ${n} regions`,
    llegadaDesde: (m) => `arrival from ${m} min`,
    sinTiempoGlobal: 'we tell you the exact time when you contact us',
    precioCerrado: 'fixed price before we set off',
    estasAqui: 'You are here',
    fueraTitulo: "Can't see your town?",
    fueraTexto: 'Tell us where you are and we give you the arrival time and a fixed price straight away.',
    comunidades: {
      'Cataluña': 'Catalonia',
      'Comunidad de Madrid': 'Madrid',
      'Andalucía': 'Andalusia',
      'Comunitat Valenciana': 'Valencia region',
      'País Vasco': 'Basque Country',
      'Illes Balears': 'Balearic Islands',
      'Canarias': 'Canary Islands',
      'Aragón': 'Aragon',
      'Castilla y León': 'Castile and León',
      'Castilla-La Mancha': 'Castile-La Mancha',
      'Región de Murcia': 'Murcia',
      'Galicia': 'Galicia',
      'Principado de Asturias': 'Asturias',
      'Navarra': 'Navarre',
      'Cantabria': 'Cantabria',
      'La Rioja': 'La Rioja',
      'Extremadura': 'Extremadura',
    },
  },

  cookiesBanner: {
    aria: 'Cookie notice',
    texto: 'We use cookies to measure which ads work and improve the service. The page works the same if you reject them.',
    ver: 'See the cookie policy',
    rechazar: 'Reject',
    aceptar: 'Accept',
  },

  nombreServicio: {
    moto: 'Motorbike towing',
    furgoneta: 'Van towing',
    bateria: 'Battery jump start',
    rueda: 'Tyre change',
    remolque: 'Tow truck',
  },
  seo: {
    title: (s, c, marca) => [`${s} in ${c} 24/7, no insurance needed | ${marca}`, `${s} in ${c} 24/7 | ${marca}`, `${s} in ${c} 24/7`],
    description: ({ servicio, ciudad, vias, cifras }) =>
      `${servicio} in ${ciudad} 24/7${vias}.${cifras} No insurance needed, fixed price before we set off. WhatsApp us in English.`,
    cifras: (m, p) =>
      m != null && p != null ? ` Arrival in about ${m} min, from €${p}.` : m != null ? ` Arrival in about ${m} min.` : p != null ? ` From €${p}.` : '',
    tambienEn: (v) => `, also on the ${v.join(', ')}`,
  },
  inicio: 'Home',
  servicioUrgente: (s) => `${s} 24/7`,
  servicioEn: (s, c) => `${s} in ${c}`,

  faqsGenerales: (d) => [
    {
      q: 'Can I contact you in English?',
      a: 'Yes: message us on WhatsApp in English (or any language) and we reply in your language. Phone calls are answered in Spanish only.',
    },
    {
      q: "My insurance or rental company's assistance is taking too long. Can you help?",
      a: "Yes. You can book us directly and we give you an invoice so you can claim the cost back from your insurer, if your policy allows it. With a rental car, check with the rental company first: some require you to use their own assistance.",
    },
    {
      q: 'How much does the tow truck cost?',
      a: `From €${d.precioDesde}. The exact price depends on where you are and where the vehicle is going; we give you a fixed price on WhatsApp and it doesn't change when we arrive.`,
    },
    {
      q: 'How long will you take?',
      a: d.minutosConfirmados
        ? `In ${d.ciudadCorta} it usually takes about ${d.minutos} minutes. We tell you the real time when you contact us, depending on where you are and the traffic.`
        : 'It depends on where you are and the traffic at that moment. We tell you the exact time when you contact us, before we set off, together with the fixed price.',
    },
    {
      q: 'Do you help cars with foreign number plates?',
      a: 'Yes, exactly the same as Spanish cars, with a fixed price before we set off.',
    },
    {
      q: 'How can I pay?',
      a: `When the job is done, by ${d.pago}. We give you an invoice.`,
    },
  ],
};
