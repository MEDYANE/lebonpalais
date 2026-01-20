import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import logoImg from '../assets/images/logo.png';

const QuestionsPage = () => {
  const faqs = [
    { 
      q: 'Vos produits sont-ils Halal ?', 
      a: 'Oui, tous nos produits sont Halal. Nous respectons toutes les étapes de la chaîne Halal avec une traçabilité complète.' 
    },
    { 
      q: 'Quelle est la durée de conservation ?', 
      a: 'Plusieurs mois sous-vide (voir DLC). Une fois ouverts, nous recommandons de consommer nos produits dans les 5 jours, à conserver au réfrigérateur (2 à 5°C) après ouverture.' 
    },
    { 
      q: 'Livrez-vous partout au Maroc ?', 
      a: 'Non, nous livrons actuellement sur l\'axe Rabat - Casablanca. Si vous êtes sur d\'autres régions, nous vous prions de prendre contact avec nous pour étudier les possibilités de livraisons.' 
    },
    { 
      q: 'Proposez-vous des commandes pour les professionnels ?', 
      a: 'Oui, nous travaillons avec hôtels, restaurants et traiteurs. Nous vous invitons à prendre contact avec nous pour vous proposer des conditions avantageuses.' 
    }
  ];

  return (
    <div className="relative w-full min-h-screen bg-black">
      {/* Back Button */}
      <Link to="/">
        <motion.button
          className="fixed top-8 left-8 z-50 w-14 h-14 bg-red/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-2xl"
          whileHover={{ 
            scale: 1.1,
            boxShadow: "0 0 30px rgba(220, 20, 60, 0.6)"
          }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <ArrowLeft size={24} className="text-white" />
        </motion.button>
      </Link>

      {/* Content */}
      <section className="relative py-32 px-6">
        <div className="container mx-auto max-w-3xl">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="h-px w-24 bg-red mx-auto mb-8" />
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-4">
              FAQ
            </h1>
            <p className="text-xl text-white/60">Questions fréquentes</p>
          </motion.div>

          <div className="space-y-10">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                className="border-l-2 border-red/30 pl-6"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              >
                <h3 className="text-2xl font-semibold text-white mb-3">{faq.q}</h3>
                <p className="text-lg text-white/70 leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-black border-t border-red/20 py-12">
        <div className="container mx-auto px-6 text-center">
          <motion.img
            src={logoImg}
            alt="Le Bon Palais"
            className="h-16 mx-auto mb-6 opacity-50"
            whileHover={{ opacity: 1 }}
          />
          <p className="text-white/50 text-sm">
            © 2024 Le Bon Palais. Tous droits réservés.
          </p>
        </div>
      </footer>

      {/* Grain Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-20 mix-blend-overlay z-50">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' /%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' /%3E%3C/svg%3E")',
            backgroundRepeat: 'repeat',
            backgroundSize: '200px 200px'
          }}
        />
      </div>
    </div>
  );
};

export default QuestionsPage;

