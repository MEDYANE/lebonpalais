import { motion, useScroll, useTransform } from 'framer-motion';
import { useState, useRef } from 'react';
import { ArrowLeft, Award, Clock, MapPin, Thermometer, Package, ChefHat, Microscope, FlaskConical } from 'lucide-react';
import { Link } from 'react-router-dom';
import FloatingMenu from '../components/FloatingMenu';
import OptimizedImg from '../components/OptimizedImage';

const CecinaPage = () => {
  const [activeSection, setActiveSection] = useState('story');
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 1.1]);

  const specs = [
    { icon: Clock, label: 'Affinage', value: '3 mois' },
    { icon: MapPin, label: 'Origine', value: 'Tradition Espagnole → Produit marocain' },
    { icon: Thermometer, label: 'Conservation', value: '2-5°C' },
    { icon: Package, label: 'Poids disponibles', value: 'des sachets de 100g ou piece entiere' },
    { icon: Award, label: 'Certification', value: 'ONSSA' },
    { icon: Microscope, label: 'Analyses microbiologiques', value: 'En laboratoire' },
    { icon: FlaskConical, label: 'Analyses physico-chimiques', value: 'En laboratoire' },
    { icon: ChefHat, label: 'Type de viande', value: 'RUMSTEAK' }
  ];

  const sensoryProfile = {
    appearance: 'Rouge rubis intense avec texture fibreuse caractéristique',
    aroma: 'Notes fumées subtiles, légèrement poivrées avec touches de paprika',
    texture: 'Ferme mais tendre, se délite délicatement en bouche',
    flavor: 'Saveur intense et fumée, équilibrée avec des notes épicées'
  };

  const pairings = [
    { category: 'Fromages', items: ['Manchego', 'Idiazábal', 'Mahón'] },
    { category: 'Accompagnements', items: ['Pain rustique', 'Tomates séchées', 'Olives vertes', 'Huile d\'olive fumée', 'Fruits exotiques', 'Burrata'] },
    { category: 'Boissons', items: ['Jus de fruits', 'Thés', 'Eau minérale'] },
    { category: 'Suggestions', items: ['Tapas variées', 'Salade espagnole', 'Montaditos', 'Sandwich', 'Raclette'] }
  ];

  // Ordre identique à la page d'accueil
  const allProductsOrder = [
    { id: 'bresaola', name: 'Bresaola', image: '/images/products/bresaola/bresaola_1_hero_4K.png', path: '/produit/bresaola' },
    { id: 'cecina', name: 'Cecina', image: '/images/products/cecina/cecina_1_hero_4K.png', path: '/produit/cecina' },
    { id: 'viande-grisons', name: 'Viande des Grisons', image: '/images/products/viande_grisons/viande_grisons_2_plated_4k.png', path: '/produit/viande-grisons' },
    { id: 'jambon-serrano', name: 'Jambon Serrano', image: '/images/products/jambon_serrano/jambon_serrano_1_hero_4k.png', path: '/produit/jambon-serrano' },
    { id: 'jambon-parme', name: 'Jambon de Parme', image: '/images/products/jambon_parme/jambon_parme_jambon_parme_luxury_italian.png', path: '/produit/jambon-parme' },
    { id: 'chorizo', name: 'Chorizo', image: '/images/products/chorizo/chorizo_2_sliced_4K.png', path: '/produit/chorizo' },
    { id: 'saucisson-sec', name: 'Saucisson Sec', image: '/images/products/saucisson_sec/saucisson_sec_saucisson_sec_luxury_french.png', path: '/produit/saucisson-sec' },
    { id: 'bacon', name: 'Bacon', image: '/images/products/bacondeboeuf.jpeg', path: '/produit/bacon' }
  ];
  const allProducts = allProductsOrder.filter((p) => p.id !== 'cecina');

  return (
    <div ref={containerRef} className="CecinaPage relative w-full overflow-x-hidden bg-black">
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

      {/* Hero Section - The Reveal */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/products/cecina/cecina_hero.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-black/50" />

        {/* Hero Content */}
        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="relative z-10 text-center"
        >
          <motion.h1
            className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white mb-4 sm:mb-6 px-2 text-balance sm:px-0"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Cecina
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-white/80 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Tradition de León → Produit marocain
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

        {/* Grain texture */}
        <div className="absolute inset-0 pointer-events-none opacity-20 mix-blend-overlay">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' /%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' /%3E%3C/svg%3E")',
              backgroundRepeat: 'repeat',
              backgroundSize: '200px 200px'
            }}
          />
        </div>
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
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              >
                <source src="/videos/products/cecina/cecina_story.mp4" type="video/mp4" />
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
                <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-bold text-white mb-4 px-1 text-balance sm:px-0">
                  L'Héritage de la Cecina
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
                  Notre Jambon de Boeuf Fumé façon Cecina est préparé à partir de <strong className="text-white">RUMSTEAK</strong> afin de respecter la tradition espagnole.
                </p>
                <p>
                  Nous utilisons un mélange d'épices et de condimments élaboré après 2 ans de tests afin d'obtenir le meilleur résultat.
                </p>
                <p>
                  Ensuite nous fumons plusieurs fois notre produit à froid au bois de hêtre afin de lui donner un goût unique.
                </p>
                <p>
                  Finalement, nous affinons notre produit pendant 3 mois pour garantir une qualité gustative à la hauteur de vos attentes.
                </p>

                <div className="pt-4">
                  <div className="inline-flex items-center space-x-2 text-red">
                    <Award size={20} />
                    <span className="font-semibold">100% naturel sans nitrite . sans conservateur . sans colorants</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sizzling Video Section - The Experience */}
      <section className="relative bg-black py-24 border-t border-red/20">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-bold text-white mb-4 px-1 text-balance sm:px-0">
              L'Expérience Culinaire
            </h2>
            <p className="text-lg text-white/70">Découvrez la finesse de notre Cecina</p>
          </motion.div>

          <motion.div
            className="max-w-5xl mx-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative aspect-video rounded-lg overflow-hidden">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              >
                <source src="/videos/products/cecina/cecina_culinary.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 border-2 border-red/30 rounded-lg" />
            </div>
            <p className="text-center text-white/60 mt-6 text-sm">
              Découvrez l'art de la dégustation de notre Cecina
            </p>
          </motion.div>
        </div>
      </section>

      {/* Sizzling Section - Special for Cecina */}
      <section className="relative bg-black py-24 border-t border-red/20 overflow-hidden">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div
            className="max-w-5xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="text-center mt-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <p className="text-2xl md:text-3xl font-display font-bold text-red">
                L'Art du Fumage Traditionnel
              </p>
              <p className="text-white/70 mt-2">
                Un savoir-faire espagnol authentique
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Photo Gallery Section */}
      <section className="relative bg-black py-24 border-t border-red/20">
        <div className="container mx-auto px-6 md:px-12 max-w-6xl">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-bold text-white mb-4 px-1 text-balance sm:px-0">
              Galerie
            </h2>
            <p className="text-lg text-white/70">Découvrez notre Cecina sous tous les angles</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              '/images/products/cecina/cecina_1_hero_4K.png',
              '/images/products/cecina/cecina_2_plated_4K.png',
              '/images/products/cecina/cecina_6_garnish_4K.png',
              '/images/products/cecina/cecina_8_rolled_4K.png'
            ].map((image, index) => (
              <motion.div
                key={index}
                className="relative aspect-[4/3] overflow-hidden rounded-lg group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                <OptimizedImg
                  src={image}
                  alt={`Cecina ${index + 1}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-red/60 rounded-lg transition-colors duration-300" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </div>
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
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-bold text-white mb-4 px-1 text-balance sm:px-0">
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
                    className="absolute inset-0 border-2 border-red/0 group-hover:border-red/60 rounded-lg transition-colors duration-300"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sensory Profile */}
      <section className="relative bg-black py-24 border-t border-red/20">
        <div className="container mx-auto px-6 md:px-12 max-w-5xl">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-bold text-white mb-4 px-1 text-balance sm:px-0">
              Profil Sensoriel
            </h2>
            <p className="text-lg text-white/70">Une expérience gustative unique</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {Object.entries(sensoryProfile).map(([key, value], index) => (
              <motion.div
                key={key}
                className="bg-gradient-to-br from-black-light to-black border border-red/30 rounded-lg p-6"
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <h3 className="text-xl font-semibold text-red mb-3 capitalize">
                  {key === 'appearance' ? 'Apparence' :
                    key === 'aroma' ? 'Arôme' :
                      key === 'texture' ? 'Texture' : 'Saveur'}
                </h3>
                <p className="text-white/70 leading-relaxed">
                  {value}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pairing Suggestions */}
      <section className="relative bg-black py-24 border-t border-red/20">
        <div className="container mx-auto px-6 md:px-12 max-w-5xl">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-bold text-white mb-4 px-1 text-balance sm:px-0">
              Suggestions d'Accompagnement
            </h2>
            <p className="text-lg text-white/70">Sublimez votre Cecina</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {pairings.map((pairing, index) => (
              <motion.div
                key={pairing.category}
                className="bg-gradient-to-br from-black-light to-black border border-red/30 rounded-lg p-6"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <h3 className="text-xl font-semibold text-red mb-4">
                  {pairing.category}
                </h3>
                <ul className="space-y-2">
                  {pairing.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="text-white/70 flex items-start">
                      <span className="text-red mr-2">•</span>
                      <span>{item}</span>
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
        <div className="container mx-auto px-6 md:px-12 text-center">
          <motion.div
            className="max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
              Prêt à découvrir la Cecina ?
            </h2>
            <p className="text-lg text-white/70 mb-8">
              Commandez dès maintenant et laissez-vous séduire par cette spécialité espagnole d'exception.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/nous-contacter">
                <motion.button
                  className="px-8 py-4 bg-red text-white font-semibold uppercase tracking-wider hover:bg-red-dark transition-colors duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Commander Maintenant
                </motion.button>
              </Link>
              <Link to="/">
                <motion.button
                  className="px-8 py-4 bg-transparent border-2 border-red text-red font-semibold uppercase tracking-wider hover:bg-red hover:text-white transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Retour à l'accueil
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Related Products Mosaic */}
      <section className="relative bg-black py-24 border-t border-red/20">
        <div className="container mx-auto px-6 md:px-12">
          <motion.p
            className="text-white/50 text-sm mb-8 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Découvrez aussi
          </motion.p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
            {allProducts.map((product, index) => (
              <Link key={product.id} to={product.path} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                <motion.div
                  className="relative aspect-square overflow-hidden rounded-lg group cursor-pointer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <OptimizedImg
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-red/60 rounded-lg transition-colors duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <p className="text-white font-semibold text-sm">{product.name}</p>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CecinaPage;

