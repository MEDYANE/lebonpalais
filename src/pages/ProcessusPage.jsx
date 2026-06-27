import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import logoImg from '../assets/images/logo.webp';
import FloatingMenu from '../components/FloatingMenu';

const ProcessusPage = () => {
  const steps = [
    { 
      num: '01', 
      title: 'Sélection des meilleures pièces de viande', 
      desc: 'Pour obtenir une charcuterie artisanale premium, la sélection d\'une viande de qualité est primordiale.', 
      detail: 'Pour cela, nos produits sont faits à partir de pièces de bœuf entières telles que le Filet, le Faux Filet, le Rond de Gîte, sélectionnées auprès de fournisseurs et éleveurs répondants à un cahier de charges rigoureux' 
    },
    { 
      num: '02', 
      title: 'Salaisons et assaisonnements à l\'ancienne', 
      desc: 'Afin de respecter notre processus de fabrication artisanale, notre méthode de salaison et notre assaisonnement sont fait sans additifs', 
      detail: 'tels que le sel nitrité, les antioxydants chimiques ou encore les colorants artificiels. Nous utilisons exclusivement des produits naturels, tels que le sel et une variété d\'épices spécialement sélectionnées.' 
    },
    { 
      num: '03', 
      title: 'Fumage à froid', 
      desc: 'Nos fumages sont faits dans des fumoirs en bois massif dédiés.', 
      detail: 'Plusieurs types de bois sont utilisés en fonction du type de produit (cerisier, olivier, pommier …), avec une base commune de sciure de bois de Hêtre' 
    },
    { 
      num: '04', 
      title: 'Affinage traditionnel en cave', 
      desc: 'Nos produits sont mis en affinage dans notre cave, où la température et l\'humidité sont contrôlées.', 
      detail: 'Afin d\'obtenir des charcuteries à la hauteur des meilleurs produits européens. Cette étape est la plus longue avant que le produit ne soit prêt.' 
    },
    { 
      num: '05', 
      title: 'Dégustations pour contrôler la qualité', 
      desc: 'Chaque lot de notre production fait l\'objet d\'un contrôle qualité', 
      detail: 'à travers une dégustation et une analyse sensorielle (odeurs, goûts, textures, visuels)' 
    }
  ];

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
        <div className="container mx-auto max-w-5xl">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="h-px w-24 bg-red mx-auto mb-8" />
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-display font-bold text-white mb-4 px-2 text-balance sm:px-0">
              Notre Processus Artisanal
            </h1>
            <p className="text-xl text-white/60">5 étapes vers l'excellence</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className="text-left"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              >
                <div className="text-6xl font-display font-bold text-red/30 mb-6">{step.num}</div>
                <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">{step.title}</h3>
                <p className="text-lg text-white/80 mb-3 leading-relaxed">{step.desc}</p>
                <p className="text-base text-white/60 leading-relaxed">{step.detail}</p>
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

export default ProcessusPage;

