import { motion } from 'framer-motion';
import { useState } from 'react';

// Components
import AnnouncementBar from '../components/AnnouncementBar';
import Header from '../components/Header';
import FAQHero from '../components/FAQHero';
import FAQCategories from '../components/FAQCategories';
import FAQContact from '../components/FAQContact';
import Footer from '../components/Footer';
import FloatingMenu from '../components/FloatingMenu';

// Translation hook
import { useTranslation } from '../hooks/useTranslation.jsx';

const FAQPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('tous');
  const [openItems, setOpenItems] = useState([]);
  const { t } = useTranslation();

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleToggleItem = (itemId) => {
    setOpenItems(prev =>
      prev.includes(itemId)
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  // FAQ Data with translations
  const faqs = [
    // Première question : Comment acheter
    {
      id: 'q0',
      category: 'produit',
      question: t('faq.product.q0.question') || 'Comment acheter le produit ?',
      answer: t('faq.product.q0.answer') || 'En nous contactant. Vous pouvez nous joindre par téléphone, par email ou via la page Contact pour passer commande.',
      preview: t('faq.product.q0.preview') || 'En nous contactant — téléphone, email ou page Contact.',
      tags: [
        t('faq.tags.contact') || 'Contact',
        t('faq.tags.order') || 'Commande'
      ]
    },
    // FAQ Produit
    {
      id: 'q1',
      category: 'produit',
      question: t('faq.product.q1.question') || 'Qu\'est-ce qui rend votre charcuterie halal si spéciale ?',
      answer: t('faq.product.q1.answer') || 'Affinage long (12 à 18 mois) inspiré des méthodes européennes, sans nitrites ni conservateurs. Texture fondante, goût profond — une exigence premium.',
      preview: t('faq.product.q1.preview') || 'Affinage long, sans nitrites, goût profond.',
      tags: [
        t('faq.tags.halalCertified') || 'Halal Certifié',
        t('faq.tags.nitritesFree') || 'Sans Nitrites',
        t('faq.tags.caveAging') || 'Affinage Cave'
      ]
    },
    {
      id: 'q2',
      category: 'produit',
      question: t('faq.product.q2.question') || 'Comment garantissez-vous la certification halal ?',
      answer: t('faq.product.q2.answer') || 'Nous travaillons avec des organismes reconnus et respectons toutes les étapes de la chaîne halal — de l\'abattage à la commercialisation — avec traçabilité documentée.',
      preview: t('faq.product.q2.preview') || 'Organismes reconnus, traçabilité complète.',
      tags: [
        t('faq.tags.halalCertified') || 'Halal Certifié',
        t('faq.tags.traceability') || 'Traçabilité'
      ]
    },
    {
      id: 'q3',
      category: 'produit',
      question: t('faq.product.q3.question') || 'Quelle est la durée de conservation ?',
      answer: t('faq.product.q3.answer') || 'Sous vide: plusieurs mois selon la DLC. Après ouverture: 30 jours au réfrigérateur (2–5 °C), bien refermé.',
      preview: t('faq.product.q3.preview') || 'Sous vide: plusieurs mois. Ouvert: 30j au frais.',
      tags: [
        t('faq.tags.vacuumPacked') || 'Sous Vide',
        t('faq.tags.refrigeration') || 'Réfrigération'
      ]
    },
    // FAQ Commande B2B
    {
      id: 'q4',
      category: 'b2b',
      question: t('faq.b2b.q4.question') || 'Quels sont vos minimums de commande pour les professionnels ?',
      answer: t('faq.b2b.q4.answer') || 'À partir de 5 kg pour restaurants et 10 kg pour grossistes. Conditions préférentielles selon volumes.',
      preview: t('faq.b2b.q4.preview') || '5 kg restau / 10 kg grossistes.',
      tags: [
        t('faq.tags.professional') || 'Pro',
        t('faq.tags.minimumOrder') || 'Commande Minimum'
      ]
    },
    {
      id: 'q5',
      category: 'b2b',
      question: t('faq.b2b.q5.question') || 'Proposez-vous des dégustations gratuites ?',
      answer: t('faq.b2b.q5.answer') || 'Oui — échantillons gratuits pour les professionnels, afin de tester nos produits avant commande.',
      preview: t('faq.b2b.q5.preview') || 'Échantillons gratuits pros.',
      tags: [
        t('faq.tags.freeSamples') || 'Échantillons Gratuits',
        t('faq.tags.professional') || 'Pro'
      ]
    },
    {
      id: 'q6',
      category: 'b2b',
      question: t('faq.b2b.q6.question') || 'Quels sont vos délais d\'expédition/livraison ?',
      answer: t('faq.b2b.q6.answer') || '48–72h pour les produits en stock. Sur commande: délai variable selon la demande; nous confirmons une fenêtre ferme à la validation.',
      preview: t('faq.b2b.q6.preview') || '48–72h en stock; sur commande: variable.',
      tags: [
        t('faq.tags.delivery') || 'Livraison',
        t('faq.tags.inStock') || 'En Stock'
      ]
    },
    // FAQ Utilisation
    {
      id: 'q7',
      category: 'utilisation',
      question: t('faq.usage.q7.question') || 'Comment bien découper votre charcuterie ?',
      answer: t('faq.usage.q7.answer') || 'Couteau bien aiguisé. 2–3 mm pour tapas/carpaccio; 5–8 mm pour sandwichs. Servir à température ambiante pour déployer les arômes.',
      preview: t('faq.usage.q7.preview') || '2–3 mm tapas; 5–8 mm sandwichs.',
      tags: [
        t('faq.tags.cutting') || 'Découpe',
        t('faq.tags.tapas') || 'Tapas',
        t('faq.tags.sandwiches') || 'Sandwichs'
      ]
    },
    {
      id: 'q8',
      category: 'utilisation',
      question: t('faq.usage.q8.question') || 'Avec quoi accompagner votre charcuterie ?',
      answer: t('faq.usage.q8.answer') || 'Fromages halal, fruits secs (dattes/figues/noix), huile d\'olive, herbes fraîches; parfait aussi en recettes fusion orientales-méditerranéennes.',
      preview: t('faq.usage.q8.preview') || 'Fromages halal, fruits secs, huile d\'olive.',
      tags: [
        t('faq.tags.pairings') || 'Accords',
        t('faq.tags.halalCheese') || 'Fromage Halal',
        t('faq.tags.fusion') || 'Fusion'
      ]
    },
    // FAQ Sans Nitrite / Sans Additifs
    {
      id: 'q8b',
      category: 'produit',
      question: t('faq.product.q8b.question') || 'Y a-t-il des nitrites, des colorants ou des conservateurs dans vos produits ?',
      answer: t('faq.product.q8b.answer') || 'Nos produits sont 100 % naturels : sans nitrites, sans conservateurs artificiels, sans colorants. Nous utilisons uniquement des ingrédients naturels (sel marin, épices, herbes aromatiques) et notre processus d\'affinage traditionnel assure une conservation naturelle.',
      preview: t('faq.product.q8b.preview') || '100 % naturel : sans nitrites, sans conservateurs, sans colorants.',
      tags: [
        t('faq.tags.nitritesFree') || 'Sans Nitrites',
        t('faq.tags.noPreservatives') || 'Sans Conservateurs',
        t('faq.tags.noColorants') || 'Sans Colorants',
        t('faq.tags.natural') || '100 % Naturel'
      ]
    },
    {
      id: 'q9',
      category: 'produit',
      question: t('faq.product.q9.question') || 'Pourquoi vos produits sont-ils sans nitrite ?',
      answer: t('faq.product.q9.answer') || 'Nous privilégions une fabrication 100% naturelle. Les nitrites sont des additifs chimiques que nous évitons pour préserver l\'authenticité et la qualité de nos produits. Notre processus d\'affinage traditionnel garantit une conservation naturelle sans compromettre la sécurité alimentaire.',
      preview: t('faq.product.q9.preview') || 'Fabrication 100% naturelle, affinage traditionnel.',
      tags: [
        t('faq.tags.nitritesFree') || 'Sans Nitrites',
        t('faq.tags.natural') || '100% Naturel',
        t('faq.tags.traditional') || 'Traditionnel'
      ]
    },
    {
      id: 'q10',
      category: 'produit',
      question: t('faq.product.q10.question') || 'Vos produits contiennent-ils des conservateurs ou des colorants ?',
      answer: t('faq.product.q10.answer') || 'Tous nos produits sont 100 % naturels : sans nitrites, sans conservateurs artificiels, sans colorants. Nous utilisons uniquement des ingrédients naturels (sel marin, épices, herbes aromatiques) et notre processus d\'affinage traditionnel assure la conservation naturelle.',
      preview: t('faq.product.q10.preview') || '100% naturel : sans nitrites, conservateurs, colorants.',
      tags: [
        t('faq.tags.nitritesFree') || 'Sans Nitrites',
        t('faq.tags.noPreservatives') || 'Sans Conservateurs',
        t('faq.tags.noColorants') || 'Sans Colorants',
        t('faq.tags.natural') || '100% Naturel'
      ]
    },
    {
      id: 'q11',
      category: 'produit',
      question: t('faq.product.q11.question') || 'Comment conservez-vous vos produits sans nitrites ni conservateurs ?',
      answer: t('faq.product.q11.answer') || 'Notre méthode de conservation repose sur trois piliers : le salage au sel marin naturel, le fumage à froid au bois de hêtre, et l\'affinage prolongé en cave (2 à 3 mois minimum). Cette combinaison de techniques traditionnelles garantit une conservation naturelle et une qualité premium.',
      preview: t('faq.product.q11.preview') || 'Salage naturel, fumage à froid, affinage prolongé.',
      tags: [
        t('faq.tags.nitritesFree') || 'Sans Nitrites',
        t('faq.tags.caveAging') || 'Affinage Cave',
        t('faq.tags.traditional') || 'Traditionnel',
        t('faq.tags.coldSmoking') || 'Fumage à Froid'
      ]
    },
    // FAQ Qualité et Fabrication
    {
      id: 'q12',
      category: 'produit',
      question: t('faq.product.q12.question') || 'Quelle est la différence entre vos produits et les charcuteries industrielles ?',
      answer: t('faq.product.q12.answer') || 'Nos produits sont 100% artisanaux : viande entière de qualité premium, fabrication à la main, affinage traditionnel en cave, et surtout 100% naturel (sans nitrites, sans conservateurs, sans colorants). Les produits industriels utilisent souvent des additifs chimiques et des méthodes accélérées qui altèrent le goût authentique.',
      preview: t('faq.product.q12.preview') || 'Artisanal, 100% naturel, affinage traditionnel.',
      tags: [
        t('faq.tags.artisanal') || 'Artisanal',
        t('faq.tags.natural') || '100% Naturel',
        t('faq.tags.premium') || 'Premium'
      ]
    },
    {
      id: 'q13',
      category: 'produit',
      question: t('faq.product.q13.question') || 'Quels types de viande utilisez-vous ?',
      answer: t('faq.product.q13.answer') || 'Nous utilisons exclusivement des pièces entières de bœuf halal premium : Filet, Faux Filet, Rond de Gîte. Toutes nos viandes proviennent d\'éleveurs sélectionnés selon un cahier des charges rigoureux, garantissant une qualité exceptionnelle.',
      preview: t('faq.product.q13.preview') || 'Pièces entières de bœuf halal premium.',
      tags: [
        t('faq.tags.halalCertified') || 'Halal Certifié',
        t('faq.tags.premium') || 'Premium',
        t('faq.tags.quality') || 'Qualité'
      ]
    },
    {
      id: 'q14',
      category: 'produit',
      question: t('faq.product.q14.question') || 'Vos produits sont-ils certifiés ONSSA ?',
      answer: t('faq.product.q14.answer') || 'Oui. Nous disposons de la certification ONSSA et respectons toutes les normes sanitaires et de qualité exigées par l\'Office National de Sécurité Sanitaire des produits Alimentaires du Maroc. Nos produits font l\'objet d\'analyses microbiologiques et physico-chimiques en laboratoire.',
      preview: t('faq.product.q14.preview') || 'Certification ONSSA, analyses en laboratoire.',
      tags: [
        t('faq.tags.onssa') || 'ONSSA',
        t('faq.tags.certified') || 'Certifié',
        t('faq.tags.quality') || 'Qualité'
      ]
    },
    // FAQ Livraison et Commande
    {
      id: 'q15',
      category: 'b2b',
      question: t('faq.b2b.q15.question') || 'Livrez-vous partout au Maroc ?',
      answer: t('faq.b2b.q15.answer') || 'Nous livrons actuellement sur l\'axe Rabat - Casablanca. Si vous êtes sur d\'autres régions, nous vous prions de prendre contact avec nous pour étudier les possibilités de livraisons.',
      preview: t('faq.b2b.q15.preview') || 'Rabat - Casablanca, autres régions sur demande.',
      tags: [
        t('faq.tags.delivery') || 'Livraison',
        t('faq.tags.rabatCasablanca') || 'Rabat-Casablanca'
      ]
    },
    {
      id: 'q16',
      category: 'b2b',
      question: t('faq.b2b.q16.question') || 'Proposez-vous des tarifs dégressifs pour les commandes importantes ?',
      answer: t('faq.b2b.q16.answer') || 'Oui, nous proposons des conditions tarifaires avantageuses pour les commandes en volume. Contactez-nous avec vos besoins et nous vous établirons un devis personnalisé.',
      preview: t('faq.b2b.q16.preview') || 'Tarifs dégressifs selon volumes.',
      tags: [
        t('faq.tags.professional') || 'Pro',
        t('faq.tags.volumeDiscount') || 'Tarifs Dégressifs'
      ]
    },
    // FAQ Utilisation et Conservation
    {
      id: 'q17',
      category: 'utilisation',
      question: t('faq.usage.q17.question') || 'Comment conserver vos produits après ouverture ?',
      answer: t('faq.usage.q17.answer') || 'Après ouverture, conservez au réfrigérateur entre 2 et 5°C, dans un film alimentaire ou un récipient hermétique. Consommez dans les 5 jours pour une qualité optimale. Ne jamais congeler après ouverture.',
      preview: t('faq.usage.q17.preview') || 'Réfrigérateur 2-5°C, consommer sous 5 jours.',
      tags: [
        t('faq.tags.refrigeration') || 'Réfrigération',
        t('faq.tags.storage') || 'Conservation'
      ]
    },
    {
      id: 'q18',
      category: 'utilisation',
      question: t('faq.usage.q18.question') || 'Puis-je congeler vos produits ?',
      answer: t('faq.usage.q18.answer') || 'Oui, nos produits peuvent être congelés avant ouverture, dans leur emballage sous vide. Une fois décongelé, consommez rapidement et ne recongelez jamais. Après ouverture, ne pas congeler.',
      preview: t('faq.usage.q18.preview') || 'Congélation possible avant ouverture uniquement.',
      tags: [
        t('faq.tags.freezing') || 'Congélation',
        t('faq.tags.storage') || 'Conservation'
      ]
    },
    {
      id: 'q19',
      category: 'utilisation',
      question: t('faq.usage.q19.question') || 'À quelle température servir vos produits ?',
      answer: t('faq.usage.q19.answer') || 'Pour une expérience gustative optimale, sortez vos produits 15 à 30 minutes avant dégustation pour qu\'ils atteignent la température ambiante. Cela permet de libérer tous les arômes et d\'apprécier pleinement la texture fondante.',
      preview: t('faq.usage.q19.preview') || 'Température ambiante, sortir 15-30 min avant.',
      tags: [
        t('faq.tags.serving') || 'Service',
        t('faq.tags.temperature') || 'Température'
      ]
    },
    // FAQ Allergènes et Régimes
    {
      id: 'q20',
      category: 'produit',
      question: t('faq.product.q20.question') || 'Vos produits contiennent-ils du gluten ou du lactose ?',
      answer: t('faq.product.q20.answer') || 'Non, nos produits sont sans gluten et sans lactose. Nous utilisons uniquement de la viande halal, du sel marin, des épices et des herbes aromatiques naturelles. Aucun allergène majeur n\'est présent dans nos produits.',
      preview: t('faq.product.q20.preview') || 'Sans gluten, sans lactose, sans allergènes majeurs.',
      tags: [
        t('faq.tags.glutenFree') || 'Sans Gluten',
        t('faq.tags.lactoseFree') || 'Sans Lactose',
        t('faq.tags.allergenFree') || 'Sans Allergènes'
      ]
    },
    {
      id: 'q21',
      category: 'produit',
      question: t('faq.product.q21.question') || 'Vos produits conviennent-ils à un régime cétogène ou paléo ?',
      answer: t('faq.product.q21.answer') || 'Oui, nos produits sont parfaits pour ces régimes. 100% naturels, sans additifs, riches en protéines et faibles en glucides. Ils sont également sans gluten et sans lactose, ce qui les rend adaptés à de nombreux régimes alimentaires spécifiques.',
      preview: t('faq.product.q21.preview') || 'Adaptés régimes cétogène et paléo.',
      tags: [
        t('faq.tags.keto') || 'Cétogène',
        t('faq.tags.paleo') || 'Paléo',
        t('faq.tags.natural') || '100% Naturel'
      ]
    },
    // FAQ Sans Nitrites, Conservateurs et Colorants
    {
      id: 'q22',
      category: 'produit',
      question: t('faq.product.q22.question') || 'Pourquoi choisir des produits sans nitrites, sans conservateurs et sans colorants ?',
      answer: t('faq.product.q22.answer') || 'Les produits sans nitrites, sans conservateurs artificiels et sans colorants sont meilleurs pour votre santé. Les nitrites peuvent former des composés nocifs, les conservateurs artificiels peuvent causer des intolérances, et les colorants sont souvent synthétiques. Nos produits 100% naturels préservent le goût authentique tout en étant plus sains.',
      preview: t('faq.product.q22.preview') || 'Meilleur pour la santé, goût authentique préservé.',
      tags: [
        t('faq.tags.nitritesFree') || 'Sans Nitrites',
        t('faq.tags.noPreservatives') || 'Sans Conservateurs',
        t('faq.tags.noColorants') || 'Sans Colorants',
        t('faq.tags.health') || 'Santé'
      ]
    },
    {
      id: 'q23',
      category: 'produit',
      question: t('faq.product.q23.question') || 'Vos produits sans nitrites sont-ils aussi sûrs que ceux avec nitrites ?',
      answer: t('faq.product.q23.answer') || 'Absolument. Nos méthodes traditionnelles d\'affinage et de conservation (salage au sel marin, fumage à froid, affinage prolongé) garantissent une sécurité alimentaire optimale sans avoir besoin de nitrites. Nous respectons strictement les normes sanitaires et notre processus est validé par des experts.',
      preview: t('faq.product.q23.preview') || 'Sécurité garantie par méthodes traditionnelles.',
      tags: [
        t('faq.tags.nitritesFree') || 'Sans Nitrites',
        t('faq.tags.safety') || 'Sécurité',
        t('faq.tags.traditional') || 'Traditionnel'
      ]
    },
    {
      id: 'q24',
      category: 'produit',
      question: t('faq.product.q24.question') || 'Comment vos produits restent-ils frais sans conservateurs ?',
      answer: t('faq.product.q24.answer') || 'Notre processus d\'affinage traditionnel (2 à 3 mois minimum) déshydrate naturellement la viande, créant un environnement hostile aux bactéries. Le salage au sel marin et le fumage à froid au bois de hêtre complètent cette conservation naturelle. L\'emballage sous vide maintient la fraîcheur après affinage.',
      preview: t('faq.product.q24.preview') || 'Affinage traditionnel, salage naturel, fumage à froid.',
      tags: [
        t('faq.tags.noPreservatives') || 'Sans Conservateurs',
        t('faq.tags.caveAging') || 'Affinage Cave',
        t('faq.tags.natural') || '100% Naturel'
      ]
    },
    {
      id: 'q25',
      category: 'produit',
      question: t('faq.product.q25.question') || 'Les colorants sont-ils vraiment nécessaires dans la charcuterie ?',
      answer: t('faq.product.q25.answer') || 'Non, absolument pas. Les colorants sont utilisés par l\'industrie pour donner une apparence uniforme et attrayante, mais ils n\'apportent aucune valeur nutritionnelle. Nos produits sans colorants ont une couleur naturelle qui reflète leur authenticité et leur qualité premium.',
      preview: t('faq.product.q25.preview') || 'Couleur naturelle, authenticité préservée.',
      tags: [
        t('faq.tags.noColorants') || 'Sans Colorants',
        t('faq.tags.natural') || '100% Naturel',
        t('faq.tags.authentic') || 'Authentique'
      ]
    },
    {
      id: 'q26',
      category: 'produit',
      question: t('faq.product.q26.question') || 'Quels sont les avantages pour la santé des produits sans nitrites, conservateurs et colorants ?',
      answer: t('faq.product.q26.answer') || 'Les avantages sont nombreux : réduction des risques liés aux nitrites (composés nitrosés), moins d\'intolérances alimentaires, pas d\'exposition aux colorants synthétiques, et une meilleure digestibilité. Nos produits sont également plus riches en saveurs naturelles et respectent mieux votre organisme.',
      preview: t('faq.product.q26.preview') || 'Moins de risques, meilleure digestibilité, saveurs naturelles.',
      tags: [
        t('faq.tags.nitritesFree') || 'Sans Nitrites',
        t('faq.tags.noPreservatives') || 'Sans Conservateurs',
        t('faq.tags.noColorants') || 'Sans Colorants',
        t('faq.tags.health') || 'Santé'
      ]
    },
    // FAQ Qualité et Goût
    {
      id: 'q27',
      category: 'produit',
      question: t('faq.product.q27.question') || 'Le goût est-il différent sans nitrites et conservateurs ?',
      answer: t('faq.product.q27.answer') || 'Oui, et c\'est une différence positive ! Sans additifs chimiques, le goût authentique de la viande et des épices naturelles ressort davantage. Nos produits ont une saveur plus profonde, plus complexe et plus naturelle. L\'affinage traditionnel développe des arômes uniques que les produits industriels ne peuvent pas reproduire.',
      preview: t('faq.product.q27.preview') || 'Goût authentique, saveurs naturelles renforcées.',
      tags: [
        t('faq.tags.nitritesFree') || 'Sans Nitrites',
        t('faq.tags.taste') || 'Goût',
        t('faq.tags.authentic') || 'Authentique'
      ]
    },
    {
      id: 'q28',
      category: 'produit',
      question: t('faq.product.q28.question') || 'Vos produits sont-ils adaptés aux enfants ?',
      answer: t('faq.product.q28.answer') || 'Oui, nos produits 100% naturels sans nitrites, sans conservateurs et sans colorants sont particulièrement adaptés aux enfants. Ils sont plus sains, plus digestes et permettent aux enfants de découvrir le vrai goût de la charcuterie artisanale. Nous recommandons de commencer par de petites portions pour les plus jeunes.',
      preview: t('faq.product.q28.preview') || 'Adaptés aux enfants, plus sains et digestes.',
      tags: [
        t('faq.tags.nitritesFree') || 'Sans Nitrites',
        t('faq.tags.noPreservatives') || 'Sans Conservateurs',
        t('faq.tags.children') || 'Enfants',
        t('faq.tags.health') || 'Santé'
      ]
    },
    // FAQ Conservation et Stockage
    {
      id: 'q29',
      category: 'utilisation',
      question: t('faq.usage.q29.question') || 'Combien de temps puis-je conserver vos produits sous vide ?',
      answer: t('faq.usage.q29.answer') || 'Nos produits sous vide se conservent plusieurs mois (selon la DLC indiquée sur l\'emballage) dans un endroit frais et sec, idéalement au réfrigérateur entre 2 et 5°C. L\'emballage sous vide préserve la qualité et la fraîcheur sans avoir besoin de conservateurs.',
      preview: t('faq.usage.q29.preview') || 'Plusieurs mois sous vide, réfrigérateur 2-5°C.',
      tags: [
        t('faq.tags.vacuumPacked') || 'Sous Vide',
        t('faq.tags.storage') || 'Conservation',
        t('faq.tags.refrigeration') || 'Réfrigération'
      ]
    },
    {
      id: 'q30',
      category: 'utilisation',
      question: t('faq.usage.q30.question') || 'Comment reconnaître si un produit est encore bon après ouverture ?',
      answer: t('faq.usage.q30.answer') || 'Un produit de qualité se reconnaît à son odeur agréable et naturelle, sa couleur uniforme (sans taches), et sa texture ferme. Si vous remarquez une odeur désagréable, une couleur anormale ou une texture visqueuse, ne consommez pas le produit. Nos produits naturels ont une durée de conservation de 5 jours après ouverture au réfrigérateur.',
      preview: t('faq.usage.q30.preview') || 'Odeur agréable, couleur uniforme, texture ferme.',
      tags: [
        t('faq.tags.storage') || 'Conservation',
        t('faq.tags.quality') || 'Qualité',
        t('faq.tags.safety') || 'Sécurité'
      ]
    }
  ];

  const searchResults = searchQuery
    ? faqs.filter(faq =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    ).length
    : faqs.length;

  return (
    <div className="FAQPage">
      {/* Floating Menu with Logo */}
      <FloatingMenu />

      {/* Announcement Bar */}
      <AnnouncementBar />

      {/* Header */}
      <Header />

      {/* Main Content */}
      <main>
        {/* FAQ Hero Section */}
        <FAQHero
          onSearch={handleSearch}
          searchQuery={searchQuery}
          searchResults={searchResults}
        />

        {/* FAQ Categories Section */}
        <FAQCategories
          faqs={faqs}
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          onCategorySelect={setSelectedCategory}
          openItems={openItems}
          onToggleItem={handleToggleItem}
        />

        {/* FAQ Contact Section */}
        <FAQContact />
      </main>

      {/* Footer */}
      <Footer />


      {/* Floating premium elements */}
      <motion.div
        className="fixed top-1/3 right-8 w-1 h-1 bg-laiton/40 rounded-full z-20 hidden lg:block"
        animate={{
          scale: [1, 1.8, 1],
          opacity: [0.4, 0.8, 0.4]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="fixed bottom-1/4 left-12 w-2 h-2 border border-champagne/30 rounded-full z-20 hidden lg:block"
        animate={{ rotate: 360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
};

export default FAQPage;
