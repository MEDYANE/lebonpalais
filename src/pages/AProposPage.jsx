import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import logoImg from '../assets/images/logo.png';

const AProposPage = () => {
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
        <div className="container mx-auto max-w-4xl">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="h-px w-24 bg-red mx-auto mb-8" />
            
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-8">
              À Propos
            </h1>
            
            <div className="space-y-8 text-left">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <p className="text-xl text-white/90 leading-relaxed mb-6">
                  <strong className="text-red">LE BON PALAIS</strong> est une entreprise marocaine dédiée à la production et à la commercialisation de produits de charcuterie affinés ou cuits.
                </p>
                
                <p className="text-lg text-white/80 leading-relaxed mb-6">
                  Nos méthodes de production sont basées sur le savoir-faire des maîtres-artisans charcutiers européens.
                </p>
                
                <p className="text-lg text-white/80 leading-relaxed mb-6">
                  Tous nos produits sont <strong className="text-white">100% naturels et HALAL</strong>, sans nitrites, sans colorants ni conservateurs artificiels et sans additifs chimiques.
                </p>
                
                <p className="text-lg text-white/80 leading-relaxed">
                  Les matières premières que nous utilisons sont sélectionnées avec soin, en nous basant sur un cahier de charges qualités très strict.
                </p>
              </motion.div>
            </div>
            
            <div className="h-px w-24 bg-red mx-auto mt-12" />
          </motion.div>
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

export default AProposPage;



