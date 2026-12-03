/**
 * Deutsch (Touristen an der Küste). Telefonisch nur auf Spanisch: WhatsApp ist der
 * Hauptbutton, kein Text darf telefonischen Service auf Deutsch versprechen.
 */
import type { Textos } from './textos';

export const de: Textos = {
  htmlLang: 'de',
  ogLocale: 'de_DE',
  nombre: 'Deutsch',
  whatsappPrimero: true,
  saltar: 'Zum Inhalt springen',
  inicioAria: 'Grúas Urgente, Startseite',

  titulares: (m, p, c, ambar) => {
    const g = (s: string) => (m == null ? `${s} ${ambar('24/7')} in ${c}` : `${s} in ${c} ${ambar(`in ca. ${m} Min.`)}`);
    return {
      remolque: g('Abschleppdienst'),
      moto: g('Motorrad-Abschleppdienst'),
      furgoneta: g('Transporter-Abschleppdienst'),
      bateria: `Starthilfe ${ambar('24/7')} in ${c}`,
      rueda: `Reifenwechsel ${ambar('24/7')} in ${c}`,
      electrico: g('E-Auto-Abschleppdienst'),
      tractor: `Traktor-Abschleppdienst ${ambar('24/7')} in ${c}`,
      maquinaria: `Maschinentransport ${ambar('24/7')} in ${c}`,
      sinseguro: `Abschleppen ohne Versicherung ${ambar(`ab ${p} €`)} in ${c}`,
    };
  },
  condicionesAria: 'Servicebedingungen',
  h24_365: '24/7 · 365 Tage',
  desdePrecio: (p) => `Ab ${p} €`,
  precioCerrado: 'Festpreis',
  subtitulo: {
    fuerte: 'Ohne Versicherung, ohne Warten, Festpreis vor der Abfahrt.',
    conTiempo: ' Richtwert: Schreiben Sie uns auf WhatsApp auf Deutsch für genaue Zeit und Preis.',
    sinTiempo: ' Schreiben Sie uns auf WhatsApp auf Deutsch: Preis und Ankunftszeit erfahren Sie in Ihrer Sprache.',
  },

  botones: {
    llamar: 'Anrufen',
    llamarAhora: 'Anrufen (auf Spanisch)',
    escribirWhatsApp: 'WhatsApp auf Deutsch',
    preguntarWhatsApp: 'Per WhatsApp fragen',
    whatsapp: 'WhatsApp',
    enviarUbicacion: 'Standort senden',
  },
  altFotoHero: 'Abschleppwagen mit Plattform und einem schwarzen Auto, bereit zur Abfahrt',

  confianza: {
    titulo: 'Echte Abschleppwagen. Ein klarer Preis ab der ersten Nachricht.',
    puntos: [
      { fuerte: 'Festpreis vor der Abfahrt.', texto: 'Sie erfahren ihn per WhatsApp. Der genannte Preis ist der Preis, den Sie zahlen.' },
      { fuerte: 'Warten Sie nicht auf Ihre Versicherung.', texto: 'Wir fahren los, sobald Sie bestätigen, und geben Ihnen eine Rechnung, um die Kosten erstattet zu bekommen, wenn Ihre Police das abdeckt.' },
      { fuerte: '24 Stunden, 365 Tage.', texto: 'Nachts, am Wochenende und an Feiertagen, auch im August an der Küste.' },
    ],
    resenasEnGoogle: (n) => `${n} Google-Bewertungen`,
    verResenas: 'Unsere Google-Bewertungen ansehen',
    estrellas: (n) => `${n} von 5 Sternen`,
    fotosAria: 'Fotos von Einsätzen',
  },
  galeria: [
    { alt: 'Sportcabrio auf einem Abschleppwagen mit Plattform', pie: 'Sportwagentransport' },
    { alt: 'Kleiner Transporter auf einem Abschleppwagen mit Plattform', pie: 'Transporter mit Panne' },
    { alt: 'Schwarzer Van auf einem Abschleppwagen mit Leitkegeln', pie: 'Van in die Werkstatt' },
    { alt: 'Wohnmobil auf einem Abschleppwagen mit Plattform', pie: 'Wohnmobil' },
    { alt: 'Roter Kleinwagen auf der Plattform des Abschleppwagens', pie: 'Kleinwagen mit Panne' },
  ],

  serviciosTitulo: (c) => `Was wir in <span data-ciudad-txt>${c}</span> für Sie erledigen`,
  enCiudad: (c) => ` in ${c}`,
  servicios: {
    remolque: {
      titulo: 'Abschleppen und Transport',
      texto: 'Panne oder Unfall: Wir laden das Auto auf die Plattform und bringen es in Ihre Werkstatt, nach Hause oder zum Abstellplatz.',
      alt: 'Abschleppwagen mit Plattform und aufgeladenem Auto auf der Straße',
      msg: (en) => `Hallo, ich brauche einen Abschleppdienst für mein Auto${en}.`,
    },
    bateria: {
      titulo: 'Starthilfe',
      texto: 'Springt der Wagen nicht an, versuchen wir es vor Ort mit einem Booster. Liegt es nicht an der Batterie, schleppen wir ihn ab.',
      alt: 'Starthilfekabel an einer Autobatterie',
      msg: (en) => `Hallo, mein Auto springt nicht an (Batterie)${en}.`,
    },
    rueda: {
      titulo: 'Reifenwechsel',
      texto: 'Reifenpanne oder geplatzter Reifen: Wir montieren das Ersatzrad oder bringen das Auto in die Werkstatt.',
      alt: 'Auto auf einem Wagenheber zum Wechseln eines platten Reifens',
      msg: (en) => `Hallo, ich habe einen Platten und muss das Rad wechseln${en}.`,
    },
    moto: {
      titulo: 'Motorrad-Abschleppdienst',
      texto: 'Roller, Enduros und große Maschinen, gesichert mit Gurten und Radkeil.',
      alt: 'Motorradfahrer telefoniert neben seinem liegengebliebenen Motorrad',
      msg: (en) => `Hallo, ich brauche einen Abschleppdienst für ein Motorrad${en}.`,
    },
    furgoneta: {
      titulo: 'Transporter-Abschleppdienst',
      texto: 'Lieferwagen und Campervans. Nennen Sie uns Modell und Beladung und Sie bekommen den Preis.',
      alt: 'Liegengebliebener weißer Transporter auf einem Abschleppwagen mit Plattform',
      msg: (en) => `Hallo, ich brauche einen Abschleppdienst für einen Transporter${en}.`,
    },
    electrico: {
      titulo: 'Elektro- und Hybridautos',
      texto: 'Leere Batterie oder Panne: Wir heben das ganze Auto auf die Plattform, ohne die Räder zu schleppen, wie der Hersteller es verlangt.',
      alt: 'Elektroauto an einer Ladesäule auf der Straße',
      msg: (en) => `Hallo, ich brauche einen Abschleppdienst für ein Elektroauto${en}.`,
    },
    tractor: {
      titulo: 'Traktoren und Landmaschinen',
      texto: 'Traktoren, Mähdrescher und Anbaugeräte, vom Feld in die Werkstatt. Nennen Sie uns Modell und Gewicht und Sie bekommen den Preis.',
      alt: 'Roter Mähdrescher neben einem Maisfeld',
      msg: (en) => `Hallo, ich muss einen Traktor oder eine Landmaschine transportieren${en}.`,
    },
    maquinaria: {
      titulo: 'Gabelstapler und Industriemaschinen',
      texto: 'Gabelstapler, Minibagger sowie Bau- und Lagermaschinen. Nennen Sie uns Modell und Maße und Sie bekommen den Preis.',
      alt: 'Arbeiter mit Helm in der Kabine einer Maschine, in einem Lager mit Paletten',
      msg: (en) => `Hallo, ich muss einen Gabelstapler oder eine Industriemaschine transportieren${en}.`,
    },
  },

  comoFunciona: {
    titulo: "So funktioniert's",
    pasos: [
      { t: 'Schreiben Sie uns auf WhatsApp', d: 'Sagen Sie uns auf Deutsch, wo Sie sind und was passiert ist. Den Standort teilen Sie mit einem Tippen.' },
      { t: 'Sie bekommen einen Festpreis', d: 'Vor der Abfahrt wissen Sie, was es kostet und wann wir da sind. Keine Überraschungen.' },
      { t: 'Wir kommen und lösen das Problem', d: 'Wir geben Starthilfe, wechseln das Rad oder laden das Fahrzeug auf und bringen es, wohin Sie möchten.' },
    ],
  },

  cobertura: {
    tituloCiudad: (c) => `Abschleppdienst in ${c}: Gebiete und Straßen`,
    tituloServicio: 'Wo wir Sie abholen',
    carreteras: 'Straßen und Zufahrten',
    zonas: 'Gebiete',
    otrasCiudades: 'Abschleppdienst in Städten in der Nähe',
    todasCiudades: (n) => `Alle ${n} Städte ansehen`,
    eligeComunidad: 'Wählen Sie eine Region, um ihre Städte zu sehen.',
  },

  faq: {
    titulo: 'Häufige Fragen',
    subtitulo: 'Was uns Fahrer am Straßenrand am häufigsten fragen. Ist Ihre Frage nicht dabei, fragen Sie uns per WhatsApp.',
    noEsta: 'Ihre Frage ist nicht dabei?',
  },
  cierre: { titulo: 'Stehen Sie noch fest?', resalte: 'Wir holen Sie da raus.', texto: 'Festpreis vor der Abfahrt. 24/7, 365 Tage.' },

  pie: {
    ciudades: (n) => `${n} Städte`,
    marcaDe: 'ist eine Marke von',
    legalAria: 'Rechtliche Hinweise',
    avisoLegal: 'Impressum (auf Spanisch)',
    privacidad: 'Datenschutz (auf Spanisch)',
    cookies: 'Cookie-Richtlinie (auf Spanisch)',
    configurarCookies: 'Cookie-Einstellungen',
  },

  mapa: {
    eligeComunidad: 'Region wählen',
    todaEspana: 'Ganz Spanien',
    ciudades: (n) => (n === 1 ? '1 Stadt' : `${n} Städte`),
    enComunidades: (n) => `in ${n} Regionen`,
    llegadaDesde: (m) => `Ankunft ab ${m} Min.`,
    sinTiempoGlobal: 'die genaue Ankunftszeit erfahren Sie bei Kontaktaufnahme',
    precioCerrado: 'Festpreis vor der Abfahrt',
    estasAqui: 'Sie sind hier',
    fueraTitulo: 'Ihr Ort ist nicht dabei?',
    fueraTexto: 'Sagen Sie uns, wo Sie sind, und Sie bekommen sofort Ankunftszeit und Festpreis.',
    comunidades: {
      'Cataluña': 'Katalonien',
      'Comunidad de Madrid': 'Madrid',
      'Andalucía': 'Andalusien',
      'Comunitat Valenciana': 'Valencia',
      'País Vasco': 'Baskenland',
      'Illes Balears': 'Balearen',
      'Canarias': 'Kanarische Inseln',
      'Aragón': 'Aragonien',
      'Castilla y León': 'Kastilien und León',
      'Castilla-La Mancha': 'Kastilien-La Mancha',
      'Región de Murcia': 'Murcia',
      'Galicia': 'Galicien',
      'Principado de Asturias': 'Asturien',
      'Navarra': 'Navarra',
      'Cantabria': 'Kantabrien',
      'La Rioja': 'La Rioja',
      'Extremadura': 'Extremadura',
    },
  },

  cookiesBanner: {
    aria: 'Cookie-Hinweis',
    texto: 'Wir verwenden Cookies, um zu messen, welche Anzeigen funktionieren, und den Service zu verbessern. Die Seite funktioniert genauso, wenn Sie sie ablehnen.',
    ver: 'Cookie-Richtlinie ansehen',
    rechazar: 'Ablehnen',
    aceptar: 'Akzeptieren',
  },

  nombreServicio: {
    moto: 'Motorrad-Abschleppdienst',
    furgoneta: 'Transporter-Abschleppdienst',
    bateria: 'Starthilfe',
    rueda: 'Reifenwechsel',
    remolque: 'Abschleppdienst',
  },
  seo: {
    title: (s, c, marca) => [`${s} in ${c} 24/7, ohne Versicherung | ${marca}`, `${s} in ${c} 24/7 | ${marca}`, `${s} in ${c} 24/7`],
    description: ({ servicio, ciudad, vias, cifras }) =>
      `${servicio} in ${ciudad} rund um die Uhr${vias}.${cifras} Ohne Versicherung, Festpreis vor der Abfahrt. Schreiben Sie uns auf WhatsApp auf Deutsch.`,
    cifras: (m, p) =>
      m != null && p != null ? ` Ankunft in etwa ${m} Min., ab ${p} €.` : m != null ? ` Ankunft in etwa ${m} Min.` : p != null ? ` Ab ${p} €.` : '',
    tambienEn: (v) => `, auch auf der ${v.join(', ')}`,
  },
  inicio: 'Startseite',
  servicioUrgente: (s) => `${s} 24/7`,
  servicioEn: (s, c) => `${s} in ${c}`,

  faqsGenerales: (d) => [
    {
      q: 'Kann ich Sie auf Deutsch kontaktieren?',
      a: 'Ja: Schreiben Sie uns auf WhatsApp auf Deutsch (oder in jeder anderen Sprache), und wir antworten in Ihrer Sprache. Am Telefon sprechen wir nur Spanisch.',
    },
    {
      q: 'Die Pannenhilfe meiner Versicherung oder Autovermietung braucht zu lange. Können Sie helfen?',
      a: 'Ja. Sie können uns direkt beauftragen; Sie bekommen eine Rechnung, um die Kosten bei Ihrer Versicherung einzureichen, wenn Ihre Police das erlaubt. Bei einem Mietwagen klären Sie das bitte zuerst mit dem Vermieter: Manche schreiben ihre eigene Pannenhilfe vor.',
    },
    {
      q: 'Was kostet der Abschleppdienst?',
      a: `Ab ${d.precioDesde} €. Der genaue Preis hängt davon ab, wo Sie sind und wohin das Fahrzeug soll; Sie bekommen per WhatsApp einen Festpreis, der sich bei unserer Ankunft nicht ändert.`,
    },
    {
      q: 'Wie schnell sind Sie da?',
      a: d.minutosConfirmados
        ? `In ${d.ciudadCorta} dauert es meist etwa ${d.minutos} Minuten. Die tatsächliche Zeit nennen wir Ihnen bei Kontaktaufnahme, je nach Standort und Verkehr.`
        : 'Das hängt davon ab, wo Sie sind, und vom Verkehr. Die genaue Ankunftszeit nennen wir Ihnen bei Kontaktaufnahme, vor der Abfahrt, zusammen mit dem Festpreis.',
    },
    {
      q: 'Helfen Sie auch Autos mit ausländischem Kennzeichen?',
      a: 'Ja, genauso wie spanischen Autos, mit Festpreis vor der Abfahrt.',
    },
    {
      q: 'Wie kann ich bezahlen?',
      a: `Nach dem Einsatz, per ${d.pago}. Sie bekommen eine Rechnung.`,
    },
  ],
};
