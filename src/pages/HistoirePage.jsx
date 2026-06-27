import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import logoImg from '../assets/images/logo.webp';
import FloatingMenu from '../components/FloatingMenu';
import OptimizedImg from '../components/OptimizedImage';

const HistoirePage = () => {
  return (
    <div className="relative w-full min-h-screen bg-black">
      {/* Floating Menu with Logo */}
      <FloatingMenu />

      {/* Back Button */}
      <Link to="/">
        <motion.button
          className="fixed z-50 flex h-10 w-10 items-center justify-center rounded-full bg-red/90 shadow-2xl backdrop-blur-md sm:h-12 sm:w-12 md:h-14 md:w-14 top-[max(0.5rem,env(safe-area-inset-top))] left-[max(0.5rem,env(safe-area-inset-left))]"
          whileHover={{
            scale: 1.1,
            boxShadow: "0 0 30px rgba(220, 20, 60, 0.6)"
          }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <ArrowLeft className="h-5 w-5 shrink-0 text-white" strokeWidth={2.25} />
        </motion.button>
      </Link>

      {/* Content */}
      <section className="relative px-4 pb-24 pt-24 sm:px-6 sm:pb-32 sm:pt-28 md:py-32">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="h-px w-24 bg-red mx-auto mb-8" />

            <h1 className="text-3xl sm:text-5xl md:text-7xl font-display font-bold text-white mb-6 px-2 text-balance sm:mb-8 sm:px-0">
              Notre Histoire
            </h1>

            <p className="text-2xl text-red mb-12">Passion & Innovation</p>

            {/* Illustration Image */}
            <motion.div
              className="mb-12"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <OptimizedImg
                src="/images/histoire.jpeg"
                alt="Notre Histoire"
                className="w-full max-w-3xl mx-auto rounded-lg shadow-2xl object-cover"
                style={{ maxHeight: '500px' }}
                loading="lazy"
                decoding="async"
                fetchPriority="high"
              />
            </motion.div>

            <div className="space-y-8 text-left">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <p className="text-xl text-white/90 leading-relaxed mb-6">
                  Passionnés de gastronomie, nos fondateurs ont depuis longtemps été insatisfaits de la qualité de la charcuterie disponible au Maroc.
                </p>

                <p className="text-lg text-white/80 leading-relaxed mb-6">
                  En <strong className="text-white">2020</strong>, ils se lancent le défi de produire une charcuterie artisanale HALAL, premium, travaillée de façon traditionnelle, n'utilisant que des produits de qualité.
                </p>

                <p className="text-lg text-white/80 leading-relaxed">
                  Après plusieurs essais et perfectionnements, au bout de <strong className="text-white">4 ans</strong> nos fondateurs ont trouvé l'équilibre parfait pour produire une gamme de charcuterie HALAL premium.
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
            © 2026 Le Bon Palais. Tous droits réservés.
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

export default HistoirePage;


