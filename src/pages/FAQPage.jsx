import { motion } from 'framer-motion';
import { useState } from 'react';

// Components
import AnnouncementBar from '../components/AnnouncementBar';
import Header from '../components/Header';
import FAQHero from '../components/FAQHero';
import FAQCategories from '../components/FAQCategories';
import FAQContact from '../components/FAQContact';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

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
        
        {/* CTA Section */}
        <CTASection />
      </main>
      
      {/* Footer */}
      <Footer />

      {/* Golden thread connecting all sections */}
      <motion.div
        className="fixed left-4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-laiton/30 to-transparent z-30 hidden lg:block"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 2, delay: 1, ease: "easeOut" }}
      />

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
