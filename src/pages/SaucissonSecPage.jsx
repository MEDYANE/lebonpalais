import { motion, useScroll, useTransform } from 'framer-motion';
import { useState, useRef } from 'react';
import { ArrowLeft, Award, Clock, MapPin, Thermometer, Package, ChefHat, Microscope, FlaskConical } from 'lucide-react';
import { Link } from 'react-router-dom';
import logoImg from '../assets/images/logo.webp';
import FloatingMenu from '../components/FloatingMenu';
import OptimizedImg from '../components/OptimizedImage';

const SaucissonSecPage = () => {
  const [activeSection, setActiveSection] = useState('story');
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 1.1]);

  const specs = [
    { icon: Clock, label: 'Affinage', value: '1 mois' },
    { icon: MapPin, label: 'Origine', value: 'Tradition Française → Produit marocain' },
    { icon: Thermometer, label: 'Conservation', value: '2-5°C' },
    { icon: Package, label: 'Poids disponibles', value: 'des sachets de 100g ou piece entiere' },
    { icon: Award, label: 'Certification', value: 'ONSSA' },
    { icon: Microscope, label: 'Analyses microbiologiques', value: 'En laboratoire' },
    { icon: FlaskConical, label: 'Analyses physico-chimiques', value: 'En laboratoire' },
    { icon: ChefHat, label: 'Type de viande', value: '80% viande hachée premium, 20% gras' }
  ];

  const sensoryProfile = {
    appearance: 'Brun avec marbrage de gras blanc caractéristique',
    aroma: 'Notes épicées et fumées, légèrement poivrées',
    texture: 'Ferme et charnue, se découpe facilement',
    flavor: 'Saveur intense, avec des notes de poivre et d\'herbes'
  };

  const pairings = [
    { category: 'Fromages', items: ['Comté', 'Cantal', 'Roquefort'] },
    { category: 'Accompagnements', items: ['Cornichons', 'Moutarde de Dijon', 'Pain de campagne', 'Beurre', 'Œufs', 'Tomates', 'Fruits exotiques', 'Burrata'] },
    { category: 'Boissons', items: ['Jus de fruits', 'Thés', 'Eau minérale'] },
    { category: 'Suggestions', items: ['Planche apéritive', 'Sandwich', 'Salade composée', 'Pizza', 'Fondue', 'Omelette', 'Raclette'] }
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
  const allProducts = allProductsOrder.filter((p) => p.id !== 'saucisson-sec');

  return (
    <div ref={containerRef} className="SaucissonSecPage relative w-full overflow-x-hidden bg-black">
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
          <source src="/videos/products/saucisson_sec/saucisson_sec_luxury_french_8s.mp4" type="video/mp4" />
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
            Saucisson Sec
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-white/80 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Tradition Française → Produit marocain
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
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-black">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
                onCanPlay={() => console.log('Video can play')}
                onError={(e) => {
                  console.error('Video error:', e.target.error);
                  console.error('Video src:', e.target.currentSrc);
                }}
              >
                <source src="/videos/products/saucisson_sec/saucisson_sec_bistro_french_8s.mp4" type="video/mp4" />
                Votre navigateur ne supporte pas la lecture de vidéos.
              </video>
              <div className="absolute inset-0 border-2 border-red/30 rounded-lg pointer-events-none" />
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
                  L'Art du Saucisson Sec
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
                  Notre Saucisson sec est préparé à partir de <strong className="text-white">viande hachée premium</strong> afin de respecter la tradition française.
                </p>
                <p>
                  Nous utilisons un mélange d'épices et de condimments élaboré après 2 ans de tests afin d'obtenir le meilleur résultat.
                </p>
                <p>
                  Nous le fumons à froid avant de le mettre en affinage.
                </p>
                <p>
                  Finalement, nous affinons notre produit pendant 1 mois pour garantir une qualité gustative à la hauteur de vos attentes.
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
            <p className="text-lg text-white/70">Découvrez la tradition de notre Saucisson Sec</p>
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
                <source src="/videos/products/saucisson_sec/saucisson_sec_luxury_french_8s.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 border-2 border-red/30 rounded-lg" />
            </div>
            <p className="text-center text-white/60 mt-6 text-sm">
              Découvrez l'art de la dégustation de notre Saucisson Sec
            </p>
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
            <p className="text-lg text-white/70">Découvrez notre Saucisson Sec sous tous les angles</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              '/images/products/saucisson_sec/saucisson_sec_saucisson_sec_luxury_french.png',
              '/images/products/saucisson_sec/saussionsec.png',
              '/images/products/saucisson_sec/saussionsec3.png',
              '/images/products/saucisson_sec/saussionsec4.png'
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
                  alt={`Saucisson Sec ${index + 1}`}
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
              Viande halal premium, sel marin de Guérande, poivre noir concassé,
              herbes aromatiques (romarin, thym), ail séché.
            </p>
            <p className="mt-4 text-lg font-medium text-red">
              100% naturel sans nitrite . sans conservateur . sans colorants
            </p>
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
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-bold text-white mb-4 px-1 text-balance sm:px-0">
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
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-bold text-white mb-4 px-1 text-balance sm:px-0">
              Accords & Suggestions
            </h2>
            <p className="text-lg text-white/70">Comment savourer notre Saucisson Sec</p>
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
              Intéressé par notre Saucisson Sec ?
            </h2>

            <Link to="/nous-contacter">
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

            {/* Related Products Mosaic */}
            <div className="mt-16">
              <motion.p
                className="text-white/50 text-sm mb-8"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                Découvrez aussi
              </motion.p>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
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
    </div>
  );
};

export default SaucissonSecPage;

