import { notFound } from "next/navigation";

import type { GalleryCategory } from "./gallery";

export type Locale = "it" | "es" | "en";

export type Weekday =
  | "Sunday"
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday";

export const locales: Locale[] = ["it", "es", "en"];

export const localeLabels: Record<Locale, string> = {
  it: "Italiano",
  es: "Español",
  en: "English",
};

export const pagePaths = {
  home: "",
  menu: "menu",
  lunch: "pranzo-di-lavoro",
  dinners: "cene-aziendali",
  gallery: "gallery",
  festa: "festa-in-cascina",
  staff: "staff",
  contact: "contact",
  christmas: "pranzo-di-natale",
} as const;

type PageKey = keyof typeof pagePaths;

export const translations: Record<Locale, {
  brand: { name: string; tagline: string };
  // Meta description per page, plus:
  meta: Record<PageKey, string> & {
    imageAlt: string;
    // <title> per page, written for search results: what the page offers and where. The brand name is appended.
    titles: Record<PageKey, string>;
  };
  nav: Record<PageKey, string>;
  hero: { title: string; description: string; button: string };
  about: { heading: string; description: string };
  specialties: { heading: string; items: string[] };
  menu: { heading: string; sections: { title: string; items: { name: string; description: string; price: string }[] }[] };
  staff: { heading: string; intro: string; members: { name: string; role: string; bio: string; photo: string }[] };
  contact: {
    heading: string;
    description: string;
    addressLabel: string;
    address: string;
    phoneLabel: string;
    whatsappLabel: string;
    whatsappHint: string;
    whatsappMessage: string;
    hoursLabel: string;
    days: Record<Weekday, string>;
    closedLabel: string;
    mapTitle: string;
    footer: string;
    vatLabel: string;
  };
  notFound: { title: string; description: string; button: string };
  business: { eyebrow: string; heading: string; more: string; whenHeading: string; invoice: { title: string; text: string } };
  lunch: {
    heading: string;
    intro: string;
    teaser: string;
    price: string;
    mealVouchers: string;
    features: { title: string; text: string }[];
    ctaHeading: string;
    ctaText: string;
    cta: string;
    whatsappMessage: string;
    dinnersLink: string;
  };
  dinners: {
    heading: string;
    intro: string;
    teaser: string;
    occasionsHeading: string;
    occasions: string[];
    featuresHeading: string;
    features: { title: string; text: string }[];
    stepsHeading: string;
    steps: { title: string; text: string }[];
    eveningsNote: string;
    christmasLink: string;
    maxGuests: string;
    ctaHeading: string;
    ctaText: string;
    cta: string;
    whatsappMessage: string;
  };
  gallery: {
    heading: string;
    intro: string;
    all: string;
    categories: Record<GalleryCategory, string>;
    close: string;
    previous: string;
    next: string;
    cta: string;
  };
  reviews: { eyebrow: string; heading: string; count: string; outOf: string; readOn: string };
  christmas: {
    eyebrow: string;
    heading: string;
    intro: string;
    teaser: string;
    dateHeading: string;
    features: { title: string; text: string }[];
    ctaHeading: string;
    ctaText: string;
    cta: string;
    whatsappMessage: string;
    dinnersLink: string;
  };
  festa: {
    heading: string;
    intro: string;
    edition: string;
    editionNumber: string;
    dateTba: string;
    freeEntry: string;
    flyer: string;
    programHeading: string;
    scheduleHeading: string;
    photosHeading: string;
    pastHeading: string;
    cta: string;
    whatsappMessage: string;
  };
}> = {
  it: {
    brand: { name: "Hostaria Germoglio", tagline: "Cucina italiana a Verdello" },
    meta: {
      home: "Ristorante italo-peruviano a Verdello (BG): cucina bergamasca, pizze napoletane e sapori del Perù in un'atmosfera famigliare.",
      menu: "Il menu dell'Hostaria Germoglio a Verdello: casoncelli, risotto, lomo saltado, ají de gallina e dolci della casa.",
      lunch: "Pranzo di lavoro a Verdello (BG) a €13 con acqua e caffè: servizio rapido nei giorni feriali, cucina bergamasca e peruviana, fattura per l'azienda. Chiedi il menu del giorno su WhatsApp.",
      dinners: "Cene aziendali e cene di Natale a Verdello (BG): menu su misura tra Italia e Perù, fino a 60 persone, in una cascina con gli animali. Richiedi un preventivo su WhatsApp.",
      gallery: "Foto dei piatti, della sala e della cucina dell'Hostaria Germoglio a Verdello: sapori italiani e peruviani.",
      festa: "Cascina Germoglio in festa, la festa dell'Hostaria Germoglio a Verdello: ogni anno tre giorni di festa tra cucina, musica, spettacoli equestri e animali della fattoria.",
      staff: "Conosci Zoila, Jorge, Renato e Martina: la famiglia italo-peruviana e il team dell'Hostaria Germoglio.",
      contact: "Indirizzo, telefono e orari dell'Hostaria Germoglio, Via Solferino 53, Verdello (BG). Prenota su WhatsApp.",
      christmas: "Pranzo di Natale a Verdello (BG) all'Hostaria Germoglio: il 25 dicembre cucina bergamasca e peruviana, in famiglia, in una cascina con gli animali. Chiedi menu e prezzo su WhatsApp.",
      imageAlt: "La sala dell'Hostaria Germoglio a Verdello, con la chef Zoila",
      titles: {
        home: "Ristorante Italo-Peruviano a Verdello (BG)",
        menu: "Menu: cucina bergamasca e peruviana",
        lunch: "Pranzo di lavoro a Verdello (BG)",
        dinners: "Cene aziendali e di Natale a Verdello (BG)",
        gallery: "Foto del ristorante a Verdello",
        festa: "Cascina Germoglio in festa a Verdello (BG)",
        staff: "Il nostro team: una famiglia italo-peruviana",
        contact: "Contatti e orari, Via Solferino 53, Verdello",
        christmas: "Pranzo di Natale a Verdello (BG)",
      },
    },
    nav: { home: "Home", menu: "Menu", lunch: "Pranzo di lavoro", dinners: "Cene aziendali", gallery: "Galleria", festa: "Festa in cascina", staff: "Staff", contact: "Contatti", christmas: "Pranzo di Natale" },
    hero: {
      title: "Sapori autentici, atmosfera accogliente",
      description: "Scopri piatti regionali preparati con ingredienti freschi e un servizio famigliare nel cuore di Verdello.",
      button: "Prenota un tavolo",
    },
    about: {
      heading: "Benvenuti a Hostaria Germoglio",
      description: "Nata nel 2012 con la cucina tipica bergamasca e le nostre pizze napoletane, dal 2019 l'Hostaria è gestita da una famiglia italo-peruviana che ha arricchito il menu con i sapori del Perù. Vi accogliamo in un'atmosfera calda e familiare, circondati da una fattoria dove è possibile visitare gli animali.",
    },
    specialties: {
      heading: "Specialità della casa",
      items: ["Risotto ai funghi porcini", "Casoncelli del Germoglio", "Lomo Saltado", "Tiramisù della casa"],
    },
    menu: {
      heading: "Il nostro menu",
      sections: [
        {
          title: "Antipasti",
          items: [
            { name: "Bruschette miste", description: "Pane tostato con pomodorini, basilico e olio d'oliva.", price: "€10" },
            { name: "Carpaccio di manzo", description: "Carne marinata con rucola e scaglie di parmigiano.", price: "€14" },
          ],
        },
        {
          title: "Primi",
          items: [
            { name: "Casoncelli del Germoglio", description: "Pasta ripiena bergamasca fatta in casa, servita con burro fuso, salvia e pancetta croccante.", price: "€18" },
            { name: "Risotto ai funghi", description: "Risotto cremoso con funghi porcini e parmigiano.", price: "€17" },
          ],
        },
        {
          title: "Secondi",
          items: [
            { name: "Lomo Saltado", description: "Straccetti di manzo saltati al wok con cipolla rossa, pomodoro e coriandolo, serviti con riso e patatine fritte.", price: "€19" },
            { name: "Ají de Gallina", description: "Pollo sfilacciato in una cremosa salsa di aji amarillo e noci, gratinato al parmigiano, con riso e patate.", price: "€17" },
            { name: "Causa Rellena", description: "Rotolo di patata gialla peruviana ripieno, guarnito con olive e maionese al lime.", price: "€14" },
            { name: "Arroz con Mariscos", description: "Riso allo zafferano con gamberi, cozze e vongole, profumato al coriandolo.", price: "€22" },
          ],
        },
        {
          title: "Dolci",
          items: [
            { name: "Tiramisù della casa", description: "Dessert classico con caffè e crema al mascarpone.", price: "€8" },
            { name: "Panna cotta ai frutti di bosco", description: "Panna cotta delicata con coulis di frutti di bosco.", price: "€8" },
          ],
        },
      ],
    },
    staff: {
      heading: "Il nostro team",
      intro: "La famiglia italo-peruviana e il team che rendono ogni serata all'Hostaria Germoglio speciale.",
      members: [
        { name: "Zoila", role: "Chef e Titolare", bio: "Guida la cucina dell'Hostaria portando in tavola i sapori del suo Perù natale insieme alla tradizione italiana della casa.", photo: "/images/staff-zoila.jpg" },
        { name: "Jorge", role: "PR e Barman", bio: "Accoglie ogni ospite con il sorriso e cura la sala e il bar, rendendo ogni serata un'esperienza calorosa.", photo: "/images/staff-jorge.jpg" },
        { name: "Renato", role: "Cameriere", bio: "Segue i tavoli con attenzione e precisione, sempre pronto a consigliare i piatti del giorno.", photo: "/images/staff-renato.jpg" },
        { name: "Martina", role: "Cameriera", bio: "Con energia ed entusiasmo, si assicura che ogni ospite si senta a casa dal primo all'ultimo piatto.", photo: "/images/staff-martina.jpg" },
      ],
    },
    contact: {
      heading: "Contatti",
      description: "Siamo a Verdello in Via Solferino 53. Scrivici o chiamaci per prenotare il tuo tavolo.",
      addressLabel: "Indirizzo",
      address: "Via Solferino 53, Verdello (BG)",
      phoneLabel: "Telefono",
      whatsappLabel: "Prenota su WhatsApp",
      whatsappHint: "Scrivici su WhatsApp con giorno, orario e numero di persone: ti confermiamo il tavolo il prima possibile.",
      whatsappMessage: "Ciao! Vorrei prenotare un tavolo all'Hostaria Germoglio.\nGiorno: \nOrario: \nNumero di persone: \nNome: ",
      hoursLabel: "Orari",
      days: {
        Sunday: "Domenica",
        Monday: "Lunedì",
        Tuesday: "Martedì",
        Wednesday: "Mercoledì",
        Thursday: "Giovedì",
        Friday: "Venerdì",
        Saturday: "Sabato",
      },
      closedLabel: "Chiuso",
      mapTitle: "Dove ci trovi",
      footer: "Ti aspettiamo a Hostaria Germoglio.",
      vatLabel: "Partita IVA",
    },
    business: {
      eyebrow: "Per le aziende",
      heading: "Pranzi di lavoro e cene aziendali",
      more: "Scopri di più",
      whenHeading: "Quando",
      invoice: { title: "Fattura per l'azienda", text: "Su richiesta emettiamo fattura intestata alla tua azienda." },
    },
    lunch: {
      heading: "Pranzo di lavoro",
      intro: "La pausa pranzo a Verdello che non sa di mensa: piatti cucinati dalla nostra cucina, servizio rapido e un ambiente tranquillo per staccare davvero, da soli, con i colleghi o con un cliente.",
      teaser: "Servizio rapido a pranzo nei giorni feriali, per te e per i tuoi colleghi.",
      price: "Menu a {price}, acqua e caffè inclusi",
      mealVouchers: "Accettiamo i buoni pasto",
      features: [
        { title: "Servizio rapido", text: "Sappiamo che la pausa è breve: ti serviamo in fretta, così mangi con calma e rientri in orario." },
        { title: "Cucina di casa", text: "Piatti della tradizione bergamasca e sapori del Perù, preparati dalla chef Zoila e dalla sua cucina." },
        { title: "Per il tuo team", text: "Venite in gruppo? Scrivici prima: vi prepariamo il tavolo e vi facciamo trovare tutto pronto." },
      ],
      ctaHeading: "Cosa c'è oggi?",
      ctaText: "Scrivici su WhatsApp: ti mandiamo il menu del giorno e ti teniamo il tavolo.",
      cta: "Chiedi il menu del giorno",
      whatsappMessage: "Ciao! Vorrei sapere il menu del pranzo di lavoro di oggi.\nNumero di persone: \nOrario: \nNome: ",
      dinnersLink: "Organizzi una serata con il tuo team? Scopri le cene aziendali",
    },
    reviews: {
      eyebrow: "Recensioni",
      heading: "Cosa dicono di noi",
      count: "{n} recensioni",
      outOf: "{rating} su 5",
      readOn: "Leggi le recensioni su {source}",
    },
    christmas: {
      eyebrow: "Natale all'Hostaria",
      heading: "Pranzo di Natale",
      intro: "Il 25 dicembre festeggia il Natale con noi: un pranzo in famiglia all'Hostaria Germoglio, con la cucina bergamasca e i sapori del Perù, in un ambiente caldo e accogliente nel cuore di Verdello.",
      teaser: "Il 25 dicembre a pranzo, in famiglia, con la cucina della casa tra Italia e Perù. Prenota su WhatsApp.",
      dateHeading: "Quando",
      features: [
        { title: "Tra Italia e Perù", text: "La tradizione bergamasca della casa e i sapori del Perù della chef Zoila, per un pranzo delle feste diverso dal solito." },
        { title: "Per tutta la famiglia", text: "Un ambiente caldo e familiare, circondato dalla cascina con gli animali che i bambini possono andare a trovare." },
        { title: "Menu e prezzo su richiesta", text: "Scrivici su WhatsApp: ti mandiamo il menu di Natale con il prezzo e ti teniamo il tavolo." },
      ],
      ctaHeading: "Prenota il tuo tavolo",
      ctaText: "I posti per il pranzo di Natale sono limitati: scrivici su WhatsApp per menu, prezzo e prenotazione.",
      cta: "Chiedi menu e prezzo",
      whatsappMessage: "Ciao! Vorrei informazioni sul pranzo di Natale del 25 dicembre (menu e prezzo).\nNumero di persone: \nNome: ",
      dinnersLink: "Organizzi la cena di Natale con i colleghi? Scopri le cene aziendali",
    },
    dinners: {
      heading: "Cene aziendali",
      intro: "Cena di Natale, serata di fine anno, team building o cena con i clienti: all'Hostaria Germoglio organizziamo la vostra serata in un ambiente caldo e familiare, con un menu su misura tra Italia e Perù.",
      teaser: "Cene di Natale, serate con il team e con i clienti, con un menu su misura tra Italia e Perù.",
      occasionsHeading: "Per ogni occasione",
      occasions: ["Cene di Natale e di fine anno", "Team building e serate di squadra", "Cene con clienti e fornitori", "Pensionamenti, promozioni e anniversari"],
      featuresHeading: "Perché sceglierci",
      features: [
        { title: "Una cena di cui si parla", text: "Accanto ai classici bergamaschi, i piatti peruviani della chef Zoila: ceviche, lomo saltado, causa rellena. Tutt'altro che la solita cena aziendale." },
        { title: "Menu su misura", text: "Ti proponiamo un menu completo in base al budget e ai gusti del gruppo, tenendo conto di allergie e intolleranze." },
        { title: "Una cascina con gli animali", text: "L'Hostaria è circondata da una fattoria: un posto accogliente e diverso dal solito ristorante." },
        { title: "Un brindisi come si deve", text: "I cocktail della casa preparati da Jorge al bancone e i vini per accompagnare la serata." },
      ],
      stepsHeading: "Come funziona",
      steps: [
        { title: "Scrivici", text: "Raccontaci data, numero di persone e budget a persona." },
        { title: "Ti proponiamo il menu", text: "Prepariamo una proposta su misura e la definiamo insieme." },
        { title: "Pensiamo a tutto noi", text: "La sera della cena trovate il tavolo pronto: dovete solo godervi la serata." },
      ],
      eveningsNote: "Ti serve un'altra data o un pranzo aziendale? Scrivici e vediamo insieme cosa si può fare.",
      christmasLink: "Il 25 dicembre a pranzo con la famiglia? Scopri il pranzo di Natale",
      maxGuests: "Fino a {n} persone",
      ctaHeading: "Organizziamo la vostra serata",
      ctaText: "Ti rispondiamo con una proposta di menu e un preventivo. Per le cene di dicembre ti consigliamo di scriverci con anticipo.",
      cta: "Richiedi un preventivo su WhatsApp",
      whatsappMessage: "Ciao! Vorrei un preventivo per una cena aziendale all'Hostaria Germoglio.\nAzienda: \nData: \nNumero di persone: \nBudget a persona: \nPreferenze (italiano, peruviano, misto): \nNome: ",
    },
    notFound: {
      title: "Pagina non trovata",
      description: "La pagina che cerchi non esiste o è stata spostata.",
      button: "Torna alla home",
    },
    gallery: {
      heading: "Galleria",
      intro: "Uno sguardo ai nostri piatti, alla sala e a quello che succede in cucina.",
      all: "Tutte",
      categories: { food: "Piatti e drink", restaurant: "La sala", kitchen: "Dietro le quinte" },
      close: "Chiudi",
      previous: "Foto precedente",
      next: "Foto successiva",
      cta: "Ti è venuta fame?",
    },
    festa: {
      heading: "Cascina Germoglio in festa",
      intro: "Una volta all'anno la cascina che circonda l'Hostaria si riempie di amici, famiglie e bambini: tre giorni di festa all'aria aperta tra buona cucina, musica, spettacoli equestri e gli animali della fattoria.",
      edition: "Edizione {year}",
      editionNumber: "{n}ª edizione",
      dateTba: "Data in arrivo",
      freeEntry: "Ingresso gratuito",
      flyer: "Il volantino",
      programHeading: "Cosa ti aspetta",
      scheduleHeading: "Il programma",
      photosHeading: "Le foto",
      pastHeading: "Le edizioni passate",
      cta: "Info sulla prossima edizione su WhatsApp",
      whatsappMessage: "Ciao! Vorrei informazioni sulla prossima edizione di Cascina Germoglio in festa.\nNome: ",
    },
  },
  es: {
    brand: { name: "Hostaria Germoglio", tagline: "Cocina italiana en Verdello" },
    meta: {
      home: "Restaurante ítalo-peruano en Verdello (BG): cocina bergamasca, pizzas napolitanas y sabores de Perú en un ambiente familiar.",
      menu: "El menú de la Hostaria Germoglio en Verdello: casoncelli, risotto, lomo saltado, ají de gallina y postres de la casa.",
      lunch: "Almuerzo de trabajo en Verdello (BG) por €13 con agua y café: servicio rápido entre semana, cocina de Bérgamo y peruana, factura para tu empresa. Pide el menú del día por WhatsApp.",
      dinners: "Cenas de empresa y de Navidad en Verdello (BG): menú a medida entre Italia y Perú, hasta 60 personas, en una granja con animales. Pide un presupuesto por WhatsApp.",
      gallery: "Fotos de los platos, el comedor y la cocina de la Hostaria Germoglio en Verdello: sabores italianos y peruanos.",
      festa: "Cascina Germoglio in festa, la fiesta de la Hostaria Germoglio en Verdello: cada año tres días de fiesta con comida, música, espectáculos ecuestres y los animales de la granja.",
      staff: "Conoce a Zoila, Jorge, Renato y Martina: la familia ítalo-peruana y el equipo de la Hostaria Germoglio.",
      contact: "Dirección, teléfono y horario de la Hostaria Germoglio, Via Solferino 53, Verdello (BG). Reserva por WhatsApp.",
      christmas: "Almuerzo de Navidad en Verdello (BG) en la Hostaria Germoglio: el 25 de diciembre, cocina de Bérgamo y peruana, en familia, en una granja con animales. Pide el menú y el precio por WhatsApp.",
      imageAlt: "El comedor de la Hostaria Germoglio en Verdello, con la chef Zoila",
      titles: {
        home: "Restaurante ítalo-peruano en Verdello (BG)",
        menu: "Menú: cocina de Bérgamo y peruana",
        lunch: "Almuerzo de trabajo en Verdello (BG)",
        dinners: "Cenas de empresa y de Navidad en Verdello (BG)",
        gallery: "Fotos del restaurante en Verdello",
        festa: "Cascina Germoglio in festa en Verdello (BG)",
        staff: "Nuestro equipo: una familia ítalo-peruana",
        contact: "Contacto y horario, Via Solferino 53, Verdello",
        christmas: "Almuerzo de Navidad en Verdello (BG)",
      },
    },
    nav: { home: "Inicio", menu: "Menú", lunch: "Almuerzo de trabajo", dinners: "Cenas de empresa", gallery: "Galería", festa: "Festa in cascina", staff: "Equipo", contact: "Contacto", christmas: "Almuerzo de Navidad" },
    hero: {
      title: "Sabores auténticos, ambiente acogedor",
      description: "Descubre platos regionales elaborados con ingredientes frescos y un servicio familiar en el corazón de Verdello.",
      button: "Reserva una mesa",
    },
    about: {
      heading: "Bienvenidos a Hostaria Germoglio",
      description: "Fundada en 2012 con la cocina típica de Bérgamo y nuestras pizzas napolitanas, desde 2019 la Hostaria está gestionada por una familia ítalo-peruana que ha enriquecido el menú con los sabores de Perú. Te recibimos en un ambiente cálido y familiar, rodeado de una granja donde se pueden visitar los animales.",
    },
    specialties: {
      heading: "Especialidades de la casa",
      items: ["Risotto con setas porcini", "Casoncelli del Germoglio", "Lomo Saltado", "Tiramisú de la casa"],
    },
    menu: {
      heading: "Nuestro menú",
      sections: [
        {
          title: "Entrantes",
          items: [
            { name: "Bruschettas mixtas", description: "Pan tostado con tomates cherry, albahaca y aceite de oliva.", price: "€10" },
            { name: "Carpaccio de ternera", description: "Carne marinada con rúcula y lascas de parmesano.", price: "€14" },
          ],
        },
        {
          title: "Primeros",
          items: [
            { name: "Casoncelli del Germoglio", description: "Pasta rellena bergamasca casera, servida con mantequilla fundida, salvia y panceta crujiente.", price: "€18" },
            { name: "Risotto con setas", description: "Risotto cremoso con setas porcini y parmesano.", price: "€17" },
          ],
        },
        {
          title: "Segundos",
          items: [
            { name: "Lomo Saltado", description: "Tiras de lomo salteadas al wok con cebolla roja, tomate y cilantro, servidas con arroz y papas fritas.", price: "€19" },
            { name: "Ají de Gallina", description: "Pollo deshilachado en una cremosa salsa de ají amarillo y nueces, gratinado con parmesano, con arroz y papas.", price: "€17" },
            { name: "Causa Rellena", description: "Rollo de papa amarilla peruana relleno, decorado con aceitunas y mayonesa de lima.", price: "€14" },
            { name: "Arroz con Mariscos", description: "Arroz al azafrán con langostinos, mejillones y almejas, perfumado con cilantro.", price: "€22" },
          ],
        },
        {
          title: "Postres",
          items: [
            { name: "Tiramisú de la casa", description: "Postre clásico con café y crema de mascarpone.", price: "€8" },
            { name: "Panna cotta con frutos rojos", description: "Panna cotta delicada con coulis de frutos rojos.", price: "€8" },
          ],
        },
      ],
    },
    staff: {
      heading: "Nuestro equipo",
      intro: "La familia ítalo-peruana y el equipo que hacen especial cada velada en la Hostaria Germoglio.",
      members: [
        { name: "Zoila", role: "Chef y Propietaria", bio: "Dirige la cocina de la Hostaria llevando a la mesa los sabores de su Perú natal junto con la tradición italiana de la casa.", photo: "/images/staff-zoila.jpg" },
        { name: "Jorge", role: "RRPP y Barman", bio: "Recibe a cada huésped con una sonrisa y cuida la sala y la barra, haciendo de cada noche una experiencia cálida.", photo: "/images/staff-jorge.jpg" },
        { name: "Renato", role: "Camarero", bio: "Atiende las mesas con atención y precisión, siempre listo para recomendar los platos del día.", photo: "/images/staff-renato.jpg" },
        { name: "Martina", role: "Camarera", bio: "Con energía y entusiasmo, se asegura de que cada huésped se sienta como en casa del primer al último plato.", photo: "/images/staff-martina.jpg" },
      ],
    },
    contact: {
      heading: "Contacto",
      description: "Estamos en Verdello en Via Solferino 53. Escríbenos o llámanos para reservar tu mesa.",
      addressLabel: "Dirección",
      address: "Via Solferino 53, Verdello (BG)",
      phoneLabel: "Teléfono",
      whatsappLabel: "Reserva por WhatsApp",
      whatsappHint: "Escríbenos por WhatsApp con el día, la hora y el número de personas: te confirmamos la mesa lo antes posible.",
      whatsappMessage: "¡Hola! Quisiera reservar una mesa en la Hostaria Germoglio.\nDía: \nHora: \nNúmero de personas: \nNombre: ",
      hoursLabel: "Horario",
      days: {
        Sunday: "Domingo",
        Monday: "Lunes",
        Tuesday: "Martes",
        Wednesday: "Miércoles",
        Thursday: "Jueves",
        Friday: "Viernes",
        Saturday: "Sábado",
      },
      closedLabel: "Cerrado",
      mapTitle: "Dónde encontrarnos",
      footer: "Te esperamos en Hostaria Germoglio.",
      vatLabel: "P. IVA",
    },
    business: {
      eyebrow: "Para empresas",
      heading: "Almuerzos de trabajo y cenas de empresa",
      more: "Más información",
      whenHeading: "Cuándo",
      invoice: { title: "Factura para tu empresa", text: "Si lo pides, emitimos factura a nombre de tu empresa." },
    },
    lunch: {
      heading: "Almuerzo de trabajo",
      intro: "Una pausa para comer en Verdello que no sabe a comedor de empresa: platos de nuestra cocina, servicio rápido y un ambiente tranquilo para desconectar de verdad, solo, con tus compañeros o con un cliente.",
      teaser: "Servicio rápido al mediodía entre semana, para ti y tus compañeros.",
      price: "Menú por {price}, agua y café incluidos",
      mealVouchers: "Aceptamos tickets restaurante",
      features: [
        { title: "Servicio rápido", text: "Sabemos que la pausa es corta: te servimos rápido para que comas con calma y vuelvas a tiempo." },
        { title: "Cocina casera", text: "Platos de la tradición de Bérgamo y sabores de Perú, preparados por la chef Zoila y su cocina." },
        { title: "Para tu equipo", text: "¿Venís en grupo? Escríbenos antes: os preparamos la mesa y lo tendremos todo listo." },
      ],
      ctaHeading: "¿Qué hay hoy?",
      ctaText: "Escríbenos por WhatsApp: te mandamos el menú del día y te guardamos la mesa.",
      cta: "Pide el menú del día",
      whatsappMessage: "¡Hola! Quisiera saber el menú del almuerzo de trabajo de hoy.\nNúmero de personas: \nHora: \nNombre: ",
      dinnersLink: "¿Organizas una cena con tu equipo? Descubre las cenas de empresa",
    },
    reviews: {
      eyebrow: "Opiniones",
      heading: "Lo que dicen de nosotros",
      count: "{n} opiniones",
      outOf: "{rating} de 5",
      readOn: "Lee las opiniones en {source}",
    },
    christmas: {
      eyebrow: "Navidad en la Hostaria",
      heading: "Almuerzo de Navidad",
      intro: "El 25 de diciembre celebra la Navidad con nosotros: un almuerzo en familia en la Hostaria Germoglio, con la cocina de Bérgamo y los sabores de Perú, en un ambiente cálido y acogedor en el corazón de Verdello.",
      teaser: "El 25 de diciembre al mediodía, en familia, con la cocina de la casa entre Italia y Perú. Reserva por WhatsApp.",
      dateHeading: "Cuándo",
      features: [
        { title: "Entre Italia y Perú", text: "La tradición bergamasca de la casa y los sabores peruanos de la chef Zoila, para un almuerzo de fiesta diferente." },
        { title: "Para toda la familia", text: "Un ambiente cálido y familiar, rodeado por la granja con los animales que los niños pueden visitar." },
        { title: "Menú y precio a petición", text: "Escríbenos por WhatsApp: te enviamos el menú de Navidad con el precio y te guardamos la mesa." },
      ],
      ctaHeading: "Reserva tu mesa",
      ctaText: "Las plazas para el almuerzo de Navidad son limitadas: escríbenos por WhatsApp para el menú, el precio y la reserva.",
      cta: "Pide menú y precio",
      whatsappMessage: "¡Hola! Quisiera información sobre el almuerzo de Navidad del 25 de diciembre (menú y precio).\nNúmero de personas: \nNombre: ",
      dinnersLink: "¿Organizas la cena de Navidad con tus compañeros? Descubre las cenas de empresa",
    },
    dinners: {
      heading: "Cenas de empresa",
      intro: "Cena de Navidad, fiesta de fin de año, team building o cena con clientes: en la Hostaria Germoglio organizamos vuestra velada en un ambiente cálido y familiar, con un menú a medida entre Italia y Perú.",
      teaser: "Cenas de Navidad, con el equipo o con clientes, con un menú a medida entre Italia y Perú.",
      occasionsHeading: "Para cada ocasión",
      occasions: ["Cenas de Navidad y de fin de año", "Team building y noches de equipo", "Cenas con clientes y proveedores", "Jubilaciones, ascensos y aniversarios"],
      featuresHeading: "Por qué elegirnos",
      features: [
        { title: "Una cena de la que se habla", text: "Junto a los clásicos de Bérgamo, los platos peruanos de la chef Zoila: ceviche, lomo saltado, causa rellena. Nada que ver con la típica cena de empresa." },
        { title: "Menú a medida", text: "Te proponemos un menú completo según el presupuesto y los gustos del grupo, teniendo en cuenta alergias e intolerancias." },
        { title: "Una granja con animales", text: "La Hostaria está rodeada de una granja: un lugar acogedor y distinto del restaurante de siempre." },
        { title: "Un buen brindis", text: "Los cócteles de la casa que prepara Jorge en la barra y vinos para acompañar la velada." },
      ],
      stepsHeading: "Cómo funciona",
      steps: [
        { title: "Escríbenos", text: "Cuéntanos la fecha, el número de personas y el presupuesto por persona." },
        { title: "Te proponemos el menú", text: "Preparamos una propuesta a medida y la definimos juntos." },
        { title: "Nosotros nos encargamos", text: "La noche de la cena tendréis la mesa lista: solo tenéis que disfrutar." },
      ],
      eveningsNote: "¿Necesitas otra fecha o un almuerzo de empresa? Escríbenos y vemos juntos qué se puede hacer.",
      christmasLink: "¿El 25 de diciembre al mediodía en familia? Descubre el almuerzo de Navidad",
      maxGuests: "Hasta {n} personas",
      ctaHeading: "Organizamos vuestra velada",
      ctaText: "Te respondemos con una propuesta de menú y un presupuesto. Para las cenas de diciembre, te recomendamos escribirnos con antelación.",
      cta: "Pide un presupuesto por WhatsApp",
      whatsappMessage: "¡Hola! Quisiera un presupuesto para una cena de empresa en la Hostaria Germoglio.\nEmpresa: \nFecha: \nNúmero de personas: \nPresupuesto por persona: \nPreferencias (italiano, peruano, mixto): \nNombre: ",
    },
    notFound: {
      title: "Página no encontrada",
      description: "La página que buscas no existe o se ha movido.",
      button: "Volver al inicio",
    },
    gallery: {
      heading: "Galería",
      intro: "Un vistazo a nuestros platos, al comedor y a lo que pasa en la cocina.",
      all: "Todas",
      categories: { food: "Platos y bebidas", restaurant: "El local", kitchen: "Detrás de escena" },
      close: "Cerrar",
      previous: "Foto anterior",
      next: "Foto siguiente",
      cta: "¿Se te abrió el apetito?",
    },
    festa: {
      heading: "Cascina Germoglio in festa",
      intro: "Una vez al año la granja que rodea la Hostaria se llena de amigos, familias y niños: tres días de fiesta al aire libre con buena comida, música, espectáculos ecuestres y los animales de la granja.",
      edition: "Edición {year}",
      editionNumber: "{n}.ª edición",
      dateTba: "Fecha por confirmar",
      freeEntry: "Entrada gratuita",
      flyer: "El cartel",
      programHeading: "Qué te espera",
      scheduleHeading: "El programa",
      photosHeading: "Las fotos",
      pastHeading: "Ediciones anteriores",
      cta: "Info sobre la próxima edición por WhatsApp",
      whatsappMessage: "¡Hola! Quisiera información sobre la próxima edición de Cascina Germoglio in festa.\nNombre: ",
    },
  },
  en: {
    brand: { name: "Hostaria Germoglio", tagline: "Italian dining in Verdello" },
    meta: {
      home: "Italian-Peruvian restaurant in Verdello (BG): Bergamo cuisine, Neapolitan pizzas and the flavors of Peru in a family atmosphere.",
      menu: "The Hostaria Germoglio menu in Verdello: casoncelli, risotto, lomo saltado, ají de gallina and house desserts.",
      lunch: "Business lunch in Verdello (BG) for €13 with water and coffee: quick weekday service, Bergamo and Peruvian food, invoices for your company. Ask for today's menu on WhatsApp.",
      dinners: "Company and Christmas dinners in Verdello (BG): a tailored Italian-Peruvian menu for up to 60 guests, on a farm with animals. Ask for a quote on WhatsApp.",
      gallery: "Photos of the dishes, dining room and kitchen at Hostaria Germoglio in Verdello: Italian and Peruvian flavors.",
      festa: "Cascina Germoglio in festa at Hostaria Germoglio in Verdello: a three-day farm party every year with food, music, horse shows and the farm animals.",
      staff: "Meet Zoila, Jorge, Renato and Martina: the Italian-Peruvian family and team behind Hostaria Germoglio.",
      contact: "Address, phone and opening hours for Hostaria Germoglio, Via Solferino 53, Verdello (BG). Book a table on WhatsApp.",
      christmas: "Christmas lunch in Verdello (BG) at Hostaria Germoglio: on 25 December, Bergamo and Peruvian cooking with the family, on a farm with animals. Ask for the menu and price on WhatsApp.",
      imageAlt: "The dining room at Hostaria Germoglio in Verdello, with chef Zoila",
      titles: {
        home: "Italian-Peruvian restaurant in Verdello (BG)",
        menu: "Menu: Bergamo and Peruvian dishes",
        lunch: "Business lunch in Verdello (BG)",
        dinners: "Company and Christmas dinners in Verdello (BG)",
        gallery: "Restaurant photos in Verdello",
        festa: "Cascina Germoglio in festa, Verdello (BG)",
        staff: "Our team: an Italian-Peruvian family",
        contact: "Contact and opening hours, Verdello (BG)",
        christmas: "Christmas lunch in Verdello (BG)",
      },
    },
    nav: { home: "Home", menu: "Menu", lunch: "Business lunch", dinners: "Company dinners", gallery: "Gallery", festa: "Festa in cascina", staff: "Team", contact: "Contact", christmas: "Christmas lunch" },
    hero: {
      title: "Authentic flavors, warm atmosphere",
      description: "Discover regional dishes made with fresh ingredients and family-style service in the heart of Verdello.",
      button: "Reserve a table",
    },
    about: {
      heading: "Welcome to Hostaria Germoglio",
      description: "Founded in 2012 with traditional Bergamo cuisine and our Neapolitan-style pizzas, since 2019 the Hostaria has been run by an Italian-Peruvian family who enriched the menu with the flavors of Peru. We welcome you in a warm, family atmosphere, surrounded by a farmhouse trattoria where you can visit the animals.",
    },
    specialties: {
      heading: "House specialties",
      items: ["Porcini mushroom risotto", "Casoncelli del Germoglio", "Lomo Saltado", "House tiramisu"],
    },
    menu: {
      heading: "Our menu",
      sections: [
        {
          title: "Starters",
          items: [
            { name: "Mixed bruschette", description: "Toasted bread with cherry tomatoes, basil and olive oil.", price: "€10" },
            { name: "Beef carpaccio", description: "Marinated beef with arugula and Parmesan shavings.", price: "€14" },
          ],
        },
        {
          title: "Pasta",
          items: [
            { name: "Casoncelli del Germoglio", description: "Homemade Bergamo-style stuffed pasta, served with melted butter, sage and crispy pancetta.", price: "€18" },
            { name: "Mushroom risotto", description: "Creamy risotto with porcini mushrooms and Parmesan.", price: "€17" },
          ],
        },
        {
          title: "Mains",
          items: [
            { name: "Lomo Saltado", description: "Stir-fried beef strips with red onion, tomato and cilantro, served with rice and fries.", price: "€19" },
            { name: "Ají de Gallina", description: "Shredded chicken in a creamy ají amarillo and walnut sauce, topped with Parmesan, served with rice and potatoes.", price: "€17" },
            { name: "Causa Rellena", description: "Peruvian yellow potato roll, filled and topped with olives and lime mayonnaise.", price: "€14" },
            { name: "Arroz con Mariscos", description: "Saffron rice with prawns, mussels and clams, finished with cilantro.", price: "€22" },
          ],
        },
        {
          title: "Desserts",
          items: [
            { name: "House tiramisu", description: "Classic dessert with coffee and mascarpone cream.", price: "€8" },
            { name: "Panna cotta with berries", description: "Delicate panna cotta with berry coulis.", price: "€8" },
          ],
        },
      ],
    },
    staff: {
      heading: "Our team",
      intro: "The Italian-Peruvian family and team who make every evening at Hostaria Germoglio special.",
      members: [
        { name: "Zoila", role: "Head Chef & Owner", bio: "Leads the kitchen, bringing the flavors of her native Peru to the table alongside the house's Italian tradition.", photo: "/images/staff-zoila.jpg" },
        { name: "Jorge", role: "PR & Barman", bio: "Greets every guest with a smile and looks after the dining room and bar, making each evening feel warm and welcoming.", photo: "/images/staff-jorge.jpg" },
        { name: "Renato", role: "Waiter", bio: "Attends to tables with care and precision, always ready to recommend the dishes of the day.", photo: "/images/staff-renato.jpg" },
        { name: "Martina", role: "Waiter", bio: "With energy and enthusiasm, she makes sure every guest feels at home from the first course to the last.", photo: "/images/staff-martina.jpg" },
      ],
    },
    contact: {
      heading: "Contact",
      description: "We are in Verdello at Via Solferino 53. Message or call us to reserve your table.",
      addressLabel: "Address",
      address: "Via Solferino 53, Verdello (BG)",
      phoneLabel: "Phone",
      whatsappLabel: "Book on WhatsApp",
      whatsappHint: "Message us on WhatsApp with the day, time and number of guests, and we'll confirm your table as soon as possible.",
      whatsappMessage: "Hi! I'd like to book a table at Hostaria Germoglio.\nDay: \nTime: \nNumber of guests: \nName: ",
      hoursLabel: "Hours",
      days: {
        Sunday: "Sunday",
        Monday: "Monday",
        Tuesday: "Tuesday",
        Wednesday: "Wednesday",
        Thursday: "Thursday",
        Friday: "Friday",
        Saturday: "Saturday",
      },
      closedLabel: "Closed",
      mapTitle: "Find us here",
      footer: "We look forward to welcoming you at Hostaria Germoglio.",
      vatLabel: "VAT no.",
    },
    business: {
      eyebrow: "For companies",
      heading: "Business lunches and company dinners",
      more: "Find out more",
      whenHeading: "When",
      invoice: { title: "Invoices for your company", text: "On request we issue an invoice made out to your company." },
    },
    lunch: {
      heading: "Business lunch",
      intro: "A lunch break in Verdello that doesn't feel like the canteen: dishes from our own kitchen, quick service and a calm room to properly switch off, alone, with colleagues or with a client.",
      teaser: "Quick weekday lunch service for you and your colleagues.",
      price: "Set menu {price}, water and coffee included",
      mealVouchers: "Meal vouchers accepted",
      features: [
        { title: "Quick service", text: "We know the break is short: we serve you quickly, so you can eat calmly and be back on time." },
        { title: "Home cooking", text: "Bergamo classics and the flavors of Peru, made by chef Zoila and her kitchen." },
        { title: "For your team", text: "Coming as a group? Message us first and we'll have your table ready when you arrive." },
      ],
      ctaHeading: "What's on today?",
      ctaText: "Message us on WhatsApp: we'll send you today's menu and hold your table.",
      cta: "Ask for today's menu",
      whatsappMessage: "Hi! I'd like to know today's business lunch menu.\nNumber of guests: \nTime: \nName: ",
      dinnersLink: "Planning an evening with your team? See our company dinners",
    },
    reviews: {
      eyebrow: "Reviews",
      heading: "What our guests say",
      count: "{n} reviews",
      outOf: "{rating} out of 5",
      readOn: "Read the reviews on {source}",
    },
    christmas: {
      eyebrow: "Christmas at the Hostaria",
      heading: "Christmas lunch",
      intro: "Celebrate Christmas Day with us: a family lunch at Hostaria Germoglio on 25 December, with Bergamo cooking and the flavors of Peru, in a warm, welcoming setting in the heart of Verdello.",
      teaser: "Lunch with the family on 25 December, with our Italian-Peruvian home cooking. Book on WhatsApp.",
      dateHeading: "When",
      features: [
        { title: "Italy meets Peru", text: "The house's Bergamo traditions and chef Zoila's Peruvian flavors, for a holiday lunch that's a little different." },
        { title: "For the whole family", text: "A warm, family atmosphere, surrounded by the farm and its animals that children can visit." },
        { title: "Menu and price on request", text: "Message us on WhatsApp: we'll send you the Christmas menu and price and hold your table." },
      ],
      ctaHeading: "Book your table",
      ctaText: "Seats for Christmas lunch are limited: message us on WhatsApp for the menu, the price and to book.",
      cta: "Ask for the menu and price",
      whatsappMessage: "Hi! I'd like information about Christmas lunch on 25 December (menu and price).\nNumber of people: \nName: ",
      dinnersLink: "Planning a Christmas dinner with your team? See our company dinners",
    },
    dinners: {
      heading: "Company dinners",
      intro: "Christmas dinner, end-of-year party, team building or dinner with clients: at Hostaria Germoglio we organize your evening in a warm, family atmosphere, with a tailored menu that brings together Italy and Peru.",
      teaser: "Christmas dinners, team nights and client dinners with a tailored Italian-Peruvian menu.",
      occasionsHeading: "For every occasion",
      occasions: ["Christmas and end-of-year dinners", "Team building and team nights", "Dinners with clients and suppliers", "Retirements, promotions and anniversaries"],
      featuresHeading: "Why choose us",
      features: [
        { title: "A dinner people talk about", text: "Alongside Bergamo classics, chef Zoila's Peruvian dishes: ceviche, lomo saltado, causa rellena. Anything but the usual company dinner." },
        { title: "A menu made for you", text: "We suggest a full menu based on your budget and the group's tastes, taking allergies and intolerances into account." },
        { title: "A farm with animals", text: "The Hostaria is surrounded by a working farm: a welcoming place that's different from the usual restaurant." },
        { title: "A proper toast", text: "House cocktails made by Jorge at the bar, and wines to go with the evening." },
      ],
      stepsHeading: "How it works",
      steps: [
        { title: "Message us", text: "Tell us the date, the number of guests and your budget per person." },
        { title: "We suggest a menu", text: "We put together a tailored proposal and finalize it with you." },
        { title: "We take care of the rest", text: "On the night, your table is ready: all you have to do is enjoy the evening." },
      ],
      eveningsNote: "Need another date or a company lunch? Message us and we'll see what we can do.",
      christmasLink: "Lunch with the family on 25 December? See our Christmas lunch",
      maxGuests: "Up to {n} guests",
      ctaHeading: "Let's plan your evening",
      ctaText: "We'll reply with a menu proposal and a quote. For December dinners, we recommend getting in touch early.",
      cta: "Ask for a quote on WhatsApp",
      whatsappMessage: "Hi! I'd like a quote for a company dinner at Hostaria Germoglio.\nCompany: \nDate: \nNumber of guests: \nBudget per person: \nPreferences (Italian, Peruvian, mixed): \nName: ",
    },
    notFound: {
      title: "Page not found",
      description: "The page you're looking for doesn't exist or has moved.",
      button: "Back to home",
    },
    gallery: {
      heading: "Gallery",
      intro: "A look at our dishes, our dining room and what goes on in the kitchen.",
      all: "All",
      categories: { food: "Food & drink", restaurant: "The restaurant", kitchen: "Behind the scenes" },
      close: "Close",
      previous: "Previous photo",
      next: "Next photo",
      cta: "Feeling hungry?",
    },
    festa: {
      heading: "Cascina Germoglio in festa",
      intro: "Once a year the farm around the Hostaria fills up with friends, families and children: a three-day outdoor party with good food, music, horse shows and the farm animals.",
      edition: "{year} edition",
      editionNumber: "Edition no. {n}",
      dateTba: "Date coming soon",
      freeEntry: "Free entry",
      flyer: "The flyer",
      programHeading: "What to expect",
      scheduleHeading: "Programme",
      photosHeading: "Photos",
      pastHeading: "Past editions",
      cta: "Info on the next edition via WhatsApp",
      whatsappMessage: "Hi! I'd like some information about the next Cascina Germoglio in festa.\nName: ",
    },
  },
};

// For pages: the URL's locale, or a 404 for any other value (e.g. /fr/menu).
export function requireLocale(value: string): Locale {
  if (!(locales as readonly string[]).includes(value)) notFound();
  return value as Locale;
}

export function getLocale(value: string | string[] | undefined): Locale {
  if (typeof value !== "string") return "it";
  if (value === "es" || value === "en" || value === "it") return value;
  return "it";
}
