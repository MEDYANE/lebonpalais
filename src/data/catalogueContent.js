/**
 * Contenu du catalogue natif — textes Collection 2026.
 * Images : chemins publics sous /images/products/…
 */

export const CATALOGUE_PDF_URL = '/catalogue/LeBonPalais_Collection2026.pdf';
export const CATALOGUE_PDF_NAME = 'LeBonPalais_Collection2026.pdf';

/** Page de garde */
export const coverContent = {
  tagline: "L'art de l'affinage au naturel",
  line1: 'Premier atelier de charcuterie artisanale halal au Maroc depuis 2020',
  line2:
    'Sélection rigoureuse · Affinage artisanal millimétré · Geste précis façonnant l’unique',
  highlights: '100% NATUREL · SANS NITRITES · SANS CONSERVATEURS ARTIFICIELS',
  footerGold: 'Production limitée — disponibilité selon affinage',
  footerFine:
    'Excellence Marocaine · Halal · Sans Additifs · Collection 2026',
};

/**
 * Pages éditoriales — même mise en page que les fiches produit.
 */
export const editorialPages = [
  {
    id: 'founders',
    categoryLine: 'Benslimane · 2025',
    intro: '',
    title: 'Le mot des fondateurs',
    titleUppercase: false,
    titleItalic: '',
    leadQuote:
      '« Nous n’avons pas juste lancé un produit. Nous avons créé une pièce d’orfèvrerie gastronomique. »',
    body: [
      'En ouvrant le premier atelier de charcuterie artisanale au Maroc en 2020, notre ambition était de briser les codes. Nous avons porté la conviction que le bœuf, travaillé avec patience et une pureté absolue, pouvait égaler les plus grandes pièces d’exception mondiales. Chacune de nos pièces est unique, façonnée à la main et affinée selon ses propres besoins. Nous refusons les standards de masse pour privilégier une approche sur mesure : un salage millimétré, un temps de repos dicté par la matière et une sélection de coupes rares. Cette rareté est notre signature, votre garantie d’une expérience inégalée.',
    ],
    footerQuote:
      'Nous ne transformons pas la viande. Nous la laissons révéler ce qu’elle a toujours été.',
    image: '/images/catalogue/mot-des-fondateurs.png',
    imageCaption: 'Ali BADRE WADGHIRI | Bilal BENMOUSSA',
    imageAlt: '',
    imageGrayscale: false,
    /** Photo entière visible, sans rognage (object-contain) */
    imageContain: true,
  },
  {
    id: 'atelier',
    categoryLine: 'L’exigence du vrai, pièce par pièce',
    intro: '',
    title: 'L’atelier',
    titleUppercase: true,
    titleItalic: '',
    leadQuote: '',
    body:
      'Au cœur de nos ateliers à Benslimane, nous avons banni la précipitation au profit de la précision. Ici, rien n’est automatisé. Chaque pièce de bœuf est sélectionnée pour son grain unique, puis travaillée selon une méthode sur mesure. Nous suivons le rythme du sel de mer et de l’air pur, sans jamais forcer le temps. Nos maîtres-affineurs veillent sur chaque pièce comme sur un cru d’exception, garantissant une pureté absolue : sans nitrites, sans conservateurs, sans raccourcis.',
    footerQuote: 'Là où le temps sublime la matière pour créer l’unique.',
    image: '/images/catalogue/atelier.png',
    imageCaption: '',
    imageAlt: 'L’atelier — ambiance charcuterie artisanale',
    imageGrayscale: false,
  },
];

/**
 * Fiches produit catalogue — ordre : Bresaola, Viande des Grisons, Cecina, Jambon Parme, Jambon Serrano, Bacon, Saucisson, Chorizo.
 */
export const catalogueProducts = [
  {
    id: 'bresaola',
    path: '/produit/bresaola',
    categoryLine: 'Spécialité italienne · pièce signature',
    intro: 'Issue des pièces les plus nobles du bœuf · Affinée au sel de mer',
    title: 'Bresaola de bœuf',
    titleItalic: 'Artisanale',
    essence:
      'Salée au sel de mer et affinée selon des méthodes ancestrales, notre Bresaola développe une robe pourpre profonde et une texture d’une finesse incomparable. Zéro additif — le goût originel de la viande dans sa pureté absolue.',
    profil:
      'Texture fondante et maigre. Notes subtiles de viande maturée, légèrement musquées. Finale longue et soyeuse.',
    accord:
      'Filet d’huile d’olive extra-vierge, quelques gouttes de citron de Marrakech, copeaux de Grana Padano et roquette poivrée.',
    priceMain: '75,00 Dh',
    priceUnit: '/ 100 gr',
    image: '/images/products/bresaola/bresaola_2_plated_4K.png',
  },
  {
    id: 'viande-grisons',
    path: '/produit/viande-grisons',
    categoryLine: 'Spécialité suisse',
    intro: 'L’épure des sommets · L’excellence de l’Atlas',
    title: 'Viande des Grisons',
    titleItalic: 'De bœuf — herbacée',
    essence:
      'Inspirée des Alpes suisses, sélectionnée dans les muscles les plus maigres de la cuisse. Frottée à la main avec un mélange d’herbes de montagne et de sel de mer, séchée lentement à l’air pur. Densité aromatique rare — 100% naturelle, sans nitrites.',
    profil:
      'Robe bordeaux profond, signe d’un séchage parfaitement maîtrisé. Texture ferme, mâche noble. Équilibre puissance du bœuf / fraîcheur herbacée.',
    accord:
      'Tradition : cornichons fins, petits oignons blancs, pain de seigle artisanal. Audace : tranches de poire fraîche et copeau de brebis vieux.',
    priceMain: '75,00 Dh',
    priceUnit: '/ 100 gr',
    image: '/images/products/viande_grisons/viande_grisons_2_plated_4k.png',
  },
  {
    id: 'cecina',
    path: '/produit/cecina',
    categoryLine: 'Spécialité espagnole · affinage long',
    intro: 'Le joyau des terres ibériques · Affiné sous le soleil de l’Atlas',
    title: 'Cecina de bœuf',
    titleItalic: 'Fumée',
    essence:
      'Considérée comme le « Jambon de Bœuf » par excellence, notre Cecina est issue des pièces les plus denses et persillées. Salaison lente au sel de mer, affinage prolongé en cave sèche — couleur rubis sombre, goût d’une profondeur rare.',
    profil:
      'Ferme à la coupe, souple en bouche. Parfum boisé et légèrement fumé. Notes de noisette et de viande maturée.',
    accord:
      'Quelques amandes grillées salées et une huile d’olive vierge au caractère affirmé. Se déguste sur une assiette légèrement tiédie.',
    priceMain: '75,00 Dh',
    priceUnit: '/ 100 gr',
    image: '/images/products/cecina/cecina_1_hero_4K.png',
  },
  {
    id: 'jambon-parme',
    path: '/produit/jambon-parme',
    categoryLine: 'Spécialité italienne',
    intro: 'L’élégance de l’Émilie-Romagne · Le savoir-faire marocain',
    title: 'Jambon de bœuf',
    titleItalic: 'Façon Parme',
    essence:
      'Inspiré des méthodes traditionnelles de Parme, ce jambon sélectionne les pièces les plus tendres pour une texture soyeuse que l’on dresse en chiffonnade « poids plume ». Affinage long et naturel — digestibilité optimale.',
    profil:
      'Souplesse incomparable. Goût finement salé avec des notes de noisette et une finale suave et beurrée.',
    accord:
      'Incontournable avec un melon de saison bien frais ou des figues charnues. Sur burrata crémeuse avec un trait de vinaigre balsamique de Modène vieilli.',
    priceMain: '85,00 Dh',
    priceUnit: '/ 100 gr',
    image: '/images/products/jambon_parme/jambon_parme_jambon_parme_luxury_italian.png',
  },
  {
    id: 'jambon-serrano',
    path: '/produit/jambon-serrano',
    categoryLine: 'Spécialité espagnole',
    intro: 'L’âme des sierras · La noblesse du temps',
    title: 'Jambon de bœuf',
    titleItalic: 'Façon Serrano',
    essence:
      'Fruit d’un affinage lent et rigoureux, chaque pièce est sélectionnée pour son équilibre parfait entre muscle et persillé. 100% naturel, sans nitrites, sans additif artificiel.',
    profil:
      'Chair ferme mais onctueuse. Notes de noisettes grillées, pointe saline équilibrée par le sel de mer. Finale intense et persistante.',
    accord:
      'Pan con tomate (pain frotté à la tomate fraîche et à l’ail, huile d’olive vierge). Quelques olives et pimientos de Padrón grillés.',
    priceMain: '85,00 Dh',
    priceUnit: '/ 100 gr',
    image: '/images/products/jambon_serrano/jambon_serrano_1_hero_4k.png',
  },
  {
    id: 'bacon',
    path: '/produit/bacon',
    categoryLine: 'Spécialité anglo-saxonne',
    intro: 'L’équilibre subtil du feu et du temps',
    title: 'Bacon de bœuf',
    titleItalic: 'Nature ou fumé',
    essence:
      'Fumage à froid artisanal lent aux bois nobles. Signature aromatique complexe, boisée, sans masquer la viande. Élaboré sans nitrite ni conservateur — dimension umami irrésistible pour vos créations culinaires.',
    profil:
      'Parfum boisé délicat qui s’intensifie à la cuisson. Équilibre fondant du gras / tenue de la fibre. Attaque franche, fumée douce en finale.',
    accord:
      'Saisi à sec 30 secondes de chaque côté. Œufs pochés et pointes d’asperges. En lamelles sur velouté de châtaignes ou risotto aux cèpes.',
    priceMain: '65,00 Dh',
    priceUnit: '/ 100 gr',
    image: '/images/products/bacondeboeuf.jpeg',
  },
  {
    id: 'saucisson-sec',
    path: '/produit/saucisson-sec',
    categoryLine: 'Spécialité française',
    intro: 'L’authenticité d’un grand cru · L’esprit du terroir',
    title: 'Saucisson sec de bœuf',
    titleItalic: 'Nature ou fumé',
    essence:
      'Embossé dans un boyau naturel ou modelé à la main, affiné lentement en cave. La « fleur » naturelle qui se développe en surface est la signature d’un produit vivant et authentique. Viandes rigoureusement sélectionnées pour leur persillage.',
    profil:
      'Coupe franche, grain généreux. Équilibre puissance du bœuf / sel de mer / épices douces. Sans les additifs industriels.',
    accord:
      'Tranches fines sur pain de campagne au levain, beurre demi-sel, radis croquants. Cerneaux de noix ou raisins frais pour équilibrer la structure.',
    priceMain: '65,00 Dh',
    priceUnit: '/ 100 gr',
    image: '/images/products/saussison_secdebeouf.jpeg',
  },
  {
    id: 'chorizo',
    path: '/produit/chorizo',
    categoryLine: 'Spécialité espagnole',
    intro: 'La température ibérique sublimée par les épices marocaines',
    title: 'Chorizo de bœuf',
    titleItalic: 'Doux ou épicé',
    essence:
      'Couleur rubis éclatante issue du Pimentón de la Vera, épice précieuse conférant son arôme fumé si caractéristique. 100% naturel, sans nitrites — une puissance aromatique maîtrisée qui ne sature jamais le palais.',
    profil:
      'Grain parfaitement structuré, mâche ferme et fondante. Attaque épicée élégante, notes de poivron fumé, sel de mer délicat en finale.',
    accord:
      'Tapas : tranches fines, Manchego vieux, pignons de pin. Gastronomique : relève une poêlée de Saint-Jacques ou un ragoût de lentilles Beluga.',
    priceMain: '65,00 Dh',
    priceUnit: '/ 100 gr',
    image: '/images/products/chorizo/chorizo_6_tapas_4K.png',
  },
];

/** Avant-dernière page : grille « Notre collection » + tarifs */
export const collectionPriceGrid = {
  title: 'NOTRE COLLECTION',
  year: '2026',
  disclaimer:
    'Tous nos produits sont élaborés sans nitrites, sans colorants, sans conservateurs et 100% naturellement.',
  columns: [
    [
      {
        name: 'Bresaola Artisanale',
        specialty: 'Spécialité Italienne',
        price: '75,00',
        unit: '/ 100 gr',
      },
      {
        name: 'Cecina',
        specialty: 'Spécialité Espagnole',
        price: '75,00',
        unit: '/ 100 gr',
      },
      {
        name: 'Jambon Façon Serrano',
        specialty: 'Spécialité Espagnole',
        price: '85,00',
        unit: '/ 100 gr',
      },
      {
        name: 'Saucisson Sec de Bœuf',
        specialty: 'Spécialité Française',
        price: '65,00',
        unit: '/ 100 gr',
      },
    ],
    [
      {
        name: 'Viande des Grisons',
        specialty: 'Spécialité Suisse',
        price: '75,00',
        unit: '/ 100 gr',
      },
      {
        name: 'Jambon Façon Parme',
        specialty: 'Spécialité Italienne',
        price: '85,00',
        unit: '/ 100 gr',
      },
      {
        name: 'Bacon de Bœuf Fumé',
        specialty: 'Spécialité Anglo-Saxonne',
        price: '65,00',
        unit: '/ 100 gr',
      },
      {
        name: 'Chorizo de Bœuf',
        specialty: 'Spécialité Espagnole',
        price: '65,00',
        unit: '/ 100 gr',
      },
    ],
  ],
};

/** Adresse atelier (affichée Contact, footer, catalogue) */
export const SITE_ADDRESS = 'A4-13 Zone industrielle de Benslimane';

/** WhatsApp Click to Chat — chiffres uniquement, indicatif pays sans + */
export const WHATSAPP_PHONE_DIGITS = '212661464588';

export function whatsappChatUrl(prefilledText) {
  const base = `https://wa.me/${WHATSAPP_PHONE_DIGITS}`;
  if (prefilledText == null || prefilledText === '') return base;
  return `${base}?text=${encodeURIComponent(prefilledText)}`;
}

/** Dernière page catalogue : coordonnées */
export const catalogueContactClosing = {
  title: 'NOUS CONTACTER',
  blocks: [
    {
      id: 'address',
      label: 'ADRESSE',
      value: SITE_ADDRESS,
    },
    {
      id: 'email',
      label: 'E-MAIL',
      value: 'contact@lebonpalais.com',
      href: 'mailto:contact@lebonpalais.com',
    },
    {
      id: 'whatsapp',
      label: 'WHATSAPP',
      value: '+212 6 61 46 45 88',
      href: whatsappChatUrl('Bonjour, je vous contacte depuis le site Le Bon Palais.'),
    },
    {
      id: 'tel',
      label: 'TÉLÉPHONE',
      value: '0661 13 28 24 / 0661 70 37 85',
      href: 'tel:+212661132824',
    },
    {
      id: 'instagram',
      label: 'INSTAGRAM',
      value: '@lebonpalais_charcuterie',
      href: 'https://www.instagram.com/lebonpalais_charcuterie/',
    },
  ],
};
