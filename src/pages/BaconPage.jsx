import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { ArrowLeft, Award, Clock, MapPin, Thermometer, Package, ChefHat } from 'lucide-react';
import { Link } from 'react-router-dom';
import logoImg from '../assets/images/logo.png';

const BaconPage = () => {
  const containerRef = useRef(null);
  const [videosSwapped, setVideosSwapped] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 1.1]);

  const specs = [
    { icon: Clock, label: 'Affinage', value: '1 mois' },
    { icon: MapPin, label: 'Origine', value: 'Tradition Française' },
    { icon: Thermometer, label: 'Conservation', value: '2-5°C' },
    { icon: Package, label: 'Poids disponibles', value: '200g · 500g · 1kg' },
    { icon: Award, label: 'Certification', value: 'Halal · 100% Naturel' },
    { icon: ChefHat, label: 'Type de viande', value: 'POITRINNE DE BOEUF' }
  ];

  const sensoryProfile = {
    appearance: 'Rouge profond avec des stries de gras blanc crémeux',
    aroma: 'Arômes fumés délicats avec des notes de bois et d\'épices',
    texture: 'Texture ferme et juteuse, fondante en bouche',
    flavor: 'Saveur riche et fumée, équilibrée avec une pointe de douceur naturelle'
  };

  const pairings = [
    { category: 'Accompagnements', items: ['Œufs', 'Pommes de terre', 'Avocat', 'Pain artisanal'] },
    { category: 'Fromages', items: ['Fromage de chèvre', 'Mozzarella', 'Cheddar affiné'] },
    { category: 'Suggestions', items: ['Petit-déjeuner gourmet', 'Sandwich premium', 'Salade composée'] }
  ];

  return (
    <div ref={containerRef} className="BaconPage relative w-full overflow-x-hidden bg-black">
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

      {/* Hero Section - The Reveal */}
      <section 
        className="relative h-screen flex items-center justify-center overflow-hidden cursor-pointer"
        onClick={() => setVideosSwapped(!videosSwapped)}
      >
        {/* Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
          key={videosSwapped ? 'marketing' : 'luxury'}
        >
          <source src={videosSwapped ? "/videos/products/bacon/bacon_marketing_8s.mp4" : "/videos/products/bacon/bacon_luxury_8s.mp4"} type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-black/50" />

        {/* Hero Content */}
        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="relative z-10 text-center"
        >
          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Bacon
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-white/80 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Gourmet Premium · Tradition Artisanale
          </motion.p>

          <motion.div
            className="w-32 h-px bg-red mx-auto"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
          />
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <p className="text-white/60 text-sm mb-2">Découvrir</p>
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center">
            <motion.div
              className="w-1.5 h-3 bg-red rounded-full mt-2"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Story Section - The Journey */}
      <section className="relative bg-black py-24 border-t border-red/20">
        <div className="container mx-auto px-6 md:px-12 max-w-6xl">
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Video */}
            <div 
              className="relative aspect-[4/3] rounded-lg overflow-hidden bg-black cursor-pointer"
              onClick={() => setVideosSwapped(!videosSwapped)}
            >
              <video
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="w-full h-full object-cover"
                key={videosSwapped ? 'luxury' : 'marketing'}
              >
                <source src={videosSwapped ? "/videos/products/bacon/bacon_luxury_8s.mp4" : "/videos/products/bacon/bacon_marketing_8s.mp4"} type="video/mp4" />
              </video>
              <div className="absolute inset-0 border-2 border-red/30 rounded-lg" />
            </div>

            {/* Story Text */}
            <div>
              <motion.div
                className="mb-8"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                  L'Art du Bacon Gourmet
                </h2>
                <div className="w-24 h-1 bg-red" />
              </motion.div>

              <motion.div
                className="space-y-6 text-white/70 leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <p className="text-lg">
                  Notre Bacon de Boeuf est préparé à partir de <strong className="text-white">POITRINNE DE BOEUF</strong> afin de respecter la tradition Française.
                </p>
                <p>
                  Nous utilisons un mélange d'épices et de condimments élaboré après 2 ans de tests afin d'obtenir le meilleur résultat.
                </p>
                <p>
                  Ensuite nous fumons plusieurs fois notre produit à froid au bois de hêtre afin de lui donner un goût unique.
                </p>
                <p>
                  Finalement, nous affinons notre produit pendant 1 mois pour garantir une qualité gustative à la hauteur de vos attentes.
                </p>

                <div className="pt-4">
                  <div className="inline-flex items-center space-x-2 text-red">
                    <Award size={20} />
                    <span className="font-semibold">Certifié Halal · 100% Naturel · Sans Nitrites</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Fiche Technique - The Specifications */}
      <section className="relative bg-black py-24 border-t border-red/20">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              Fiche Technique
            </h2>
            <p className="text-lg text-white/70">Spécifications détaillées</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {specs.map((spec, index) => (
              <motion.div
                key={index}
                className="relative group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <div className="bg-gradient-to-br from-black-light to-black border border-red/30 rounded-lg p-6 h-full">
                  <spec.icon className="w-10 h-10 text-red mb-4" />
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {spec.label}
                  </h3>
                  <p className="text-white/70">
                    {spec.value}
                  </p>

                  <motion.div
                    className="absolute inset-0 border-2 border-transparent rounded-lg"
                    whileHover={{ borderColor: 'rgba(220, 20, 60, 0.6)' }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Ingredients Section */}
          <motion.div
            className="mt-16 max-w-4xl mx-auto bg-gradient-to-br from-black-light to-black border border-red/30 rounded-lg p-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-display font-bold text-white mb-6">Ingrédients</h3>
            <p className="text-white/70 text-lg leading-relaxed">
              Viande de bœuf halal premium (98%), sel marin, épices naturelles, fumage au bois de hêtre.
            </p>
            <div className="mt-6 pt-6 border-t border-red/20">
              <p className="text-sm text-white/50">
                <strong className="text-red">Sans:</strong> Nitrites · Conservateurs artificiels · Colorants · Gluten · Lactose
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sensory Experience - The Tasting */}
      <section className="relative bg-black py-24 border-t border-red/20">
        <div className="container mx-auto px-6 md:px-12 max-w-6xl">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              Profil Sensoriel
            </h2>
            <p className="text-lg text-white/70">L'expérience de dégustation</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: 'Apparence', content: sensoryProfile.appearance },
              { title: 'Arôme', content: sensoryProfile.aroma },
              { title: 'Texture', content: sensoryProfile.texture },
              { title: 'Saveur', content: sensoryProfile.flavor }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="relative group"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="bg-gradient-to-br from-black-light to-black border border-red/30 rounded-lg p-8">
                  <h3 className="text-2xl font-display font-bold text-red mb-4">
                    {item.title}
                  </h3>
                  <p className="text-white/70 leading-relaxed">
                    {item.content}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pairing Suggestions - The Art of Serving */}
      <section className="relative bg-black py-24 border-t border-red/20">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              Accords & Suggestions
            </h2>
            <p className="text-lg text-white/70">Comment savourer notre Bacon</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {pairings.map((pairing, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-black-light to-black border border-red/30 rounded-lg p-8"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ borderColor: 'rgba(220, 20, 60, 0.6)' }}
              >
                <h3 className="text-2xl font-display font-bold text-red mb-4">
                  {pairing.category}
                </h3>
                <ul className="space-y-2">
                  {pairing.items.map((item, i) => (
                    <li key={i} className="text-white/70 flex items-center">
                      <span className="w-2 h-2 bg-red rounded-full mr-3" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative bg-black py-24 border-t border-red/20">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-8">
              Intéressé par notre Bacon ?
            </h2>

            <Link to="/#contact">
              <motion.button
                className="bg-red hover:bg-red-dark text-white px-12 py-4 rounded-sm font-semibold text-lg transition-all duration-300"
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 10px 40px rgba(220, 20, 60, 0.4)"
                }}
                whileTap={{ scale: 0.98 }}
              >
                Nous Contacter
              </motion.button>
            </Link>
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
    </div>
  );
};

export default BaconPage;

