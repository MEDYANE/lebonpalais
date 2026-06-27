import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { Star, Clock, ChefHat, ArrowRight } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation.jsx';
import logoImg from '../assets/images/logo.webp';

// Import product images
import bresaolaImg from '../assets/images/bresaoala.webp';
import viandeGrisonsImg from '../assets/images/viande des grisons.webp';
import jambonParmeImg from '../assets/images/jambondeparme.webp';
import baconImg from '../assets/images/cecina_bacondeboeuf.webp';
import saucissonImg from '../assets/images/saussison_secdebeouf.webp';
import chorizoImg from '../assets/images/chorizo.webp';

const TimelineProductCard = ({ product, index, isHovered, onHover, onSelect }) => {
  const { t } = useTranslation();

  const getFlagEmoji = (country) => {
    const flags = {
      'IT': '🇮🇹', 'CH': '🇨🇭', 'ES': '🇪🇸', 'FR': '🇫🇷'
    };
    return flags[country] || '🌍';
  };

  const getProductImage = (code) => {
    const imageMap = {
      'BRE': bresaolaImg,
      'VIA': viandeGrisonsImg,
      'JAM': jambonParmeImg,
      'BAC': baconImg,
      'SAU': saucissonImg,
      'CHO': chorizoImg
    };
    return imageMap[code];
  };

  const isLeft = index % 2 === 0;
  const image = getProductImage(product.code);

  return (
    <motion.div
      className={`relative flex items-center ${isLeft ? 'flex-row' : 'flex-row-reverse'} mb-32`}
      onHoverStart={() => onHover(index)}
      onHoverEnd={() => onHover(null)}
      onClick={() => onSelect(product)}
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      viewport={{ once: true, margin: "-100px" }}
    >
      {/* Timeline dot */}
      <motion.div
        className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-gradient-to-br from-laiton to-champagne rounded-full border-4 border-white shadow-xl z-10"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
        viewport={{ once: true }}
        animate={{
          boxShadow: isHovered
            ? "0 0 0 12px rgba(220, 20, 60, 0.2), 0 0 30px rgba(220, 20, 60, 0.4)"
            : "0 0 0 0px rgba(220, 20, 60, 0), 0 0 15px rgba(220, 20, 60, 0.2)"
        }}
      />

      {/* Content container */}
      <div className={`w-full ${isLeft ? 'pr-12' : 'pl-12'}`}>
        <motion.div
          className={`relative overflow-hidden group cursor-pointer ${isLeft ? 'ml-auto max-w-2xl' : 'mr-auto max-w-2xl'
            }`}
          animate={{
            scale: isHovered ? 1.02 : 1
          }}
          transition={{ duration: 0.4 }}
        >
          {/* Full image container - no text overlay */}
          <motion.div
            className="relative overflow-hidden"
            animate={{
              scale: isHovered ? 1.05 : 1
            }}
            transition={{ duration: 0.4 }}
          >
            <div className="aspect-[16/10] relative overflow-hidden">
              {image ? (
                <motion.img
                  src={image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  initial={{ scale: 1.1, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.1 + 0.2 }}
                  viewport={{ once: true }}
                  animate={{
                    filter: isHovered ? 'brightness(1.1) saturate(1.1)' : 'brightness(1) saturate(1)'
                  }}
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-tabac/20 via-anthracite/10 to-charcoal/20 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-4xl font-bold mb-2">{product.code}</div>
                    <div className="text-xl">{getFlagEmoji(product.country)}</div>
                  </div>
                </div>
              )}

              {/* Subtle gradient overlay - only at edges */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-charcoal/20"
                animate={{
                  opacity: isHovered ? 0.3 : 0.2
                }}
                transition={{ duration: 0.6 }}
              />

              {/* Shimmer effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{
                  x: isHovered ? ['-100%', '100%'] : '-100%',
                  opacity: isHovered ? [0, 1, 0] : 0
                }}
                transition={{ duration: 2, repeat: isHovered ? Infinity : 0 }}
              />

              {/* Featured badge - floating over image */}
              {product.featured && (
                <motion.div
                  className="absolute top-6 right-6 bg-gradient-to-r from-laiton to-champagne text-white px-4 py-2 rounded-full text-sm font-bold z-20 backdrop-blur-sm"
                  animate={{
                    boxShadow: [
                      "0 0 0 rgba(220, 20, 60, 0.4)",
                      "0 0 25px rgba(220, 20, 60, 0.6)",
                      "0 0 0 rgba(220, 20, 60, 0.4)"
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Star size={14} className="inline mr-1" />
                  {t('product.selector.featured') || 'Vedette'}
                </motion.div>
              )}

              {/* Country flag - floating over image */}
              <motion.div
                className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm rounded-full p-3 text-xl shadow-lg"
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 + 0.4 }}
                viewport={{ once: true }}
                animate={{
                  scale: isHovered ? 1.1 : 1
                }}
              >
                {getFlagEmoji(product.country)}
              </motion.div>

              {/* Floating particles for active state */}
              {isHovered && (
                <motion.div className="absolute inset-0 pointer-events-none">
                  {[...Array(15)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-2 h-2 bg-red/70 rounded-full"
                      style={{
                        left: `${10 + i * 6}%`,
                        top: `${20 + Math.sin(i) * 40}%`
                      }}
                      animate={{
                        y: [0, -40, 0],
                        opacity: [0.4, 1, 0.4],
                        scale: [0.5, 1.3, 0.5]
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        delay: i * 0.15,
                        ease: "easeInOut"
                      }}
                    />
                  ))}
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Content panel - positioned below the image */}
          <motion.div
            className="relative bg-gradient-to-br from-black-light to-black-light border border-pierre/20 rounded-2xl p-8 mt-6 shadow-lg"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: index * 0.1 + 0.3 }}
            viewport={{ once: true }}
            animate={{
              backgroundColor: isHovered ? '#1a1a1a' : '#1a1a1a',
              borderColor: isHovered ? '#DC143C' : 'rgba(26, 26, 26, 0.2)',
              boxShadow: isHovered
                ? '0 20px 40px rgba(26, 26, 26, 0.1), 0 8px 16px rgba(220, 20, 60, 0.1)'
                : '0 8px 25px rgba(26, 26, 26, 0.08)'
            }}
          >
            {/* Header with code and aging */}
            <div className="flex items-center justify-between mb-4">
              <motion.span
                className="text-sm font-bold text-red bg-red/10 px-3 py-1 rounded-full"
                animate={{
                  backgroundColor: isHovered ? 'rgba(220, 20, 60, 0.2)' : 'rgba(220, 20, 60, 0.1)'
                }}
                transition={{ duration: 0.3 }}
              >
                {product.code}
              </motion.span>
              <div className="flex items-center space-x-2 text-white/60">
                <Clock size={16} />
                <span className="text-sm font-medium">{product.aging}</span>
              </div>
            </div>

            {/* Title */}
            <motion.h3
              className="text-2xl font-display font-bold text-white mb-3"
              animate={{
                color: isHovered ? '#1a1a1a' : '#1a1a1a',
                textShadow: isHovered ? '0 0 15px rgba(220, 20, 60, 0.2)' : '0 0 0 rgba(220, 20, 60, 0)'
              }}
              transition={{ duration: 0.4 }}
            >
              {product.name}
            </motion.h3>

            {/* Tradition */}
            <motion.p
              className="text-base text-white/70 mb-3"
              animate={{
                opacity: isHovered ? 1 : 0.8
              }}
              transition={{ duration: 0.3 }}
            >
              <span className="font-semibold text-red">{t('product.selector.tradition') || 'Tradition'}:</span> {product.tradition}
            </motion.p>

            {/* Cut */}
            <motion.p
              className="text-sm text-white/60 mb-4"
              animate={{
                opacity: isHovered ? 1 : 0.7
              }}
              transition={{ duration: 0.3 }}
            >
              <span className="font-medium">{t('product.selector.cut') || 'Coupe'}:</span> {product.cut}
            </motion.p>

            {/* Description */}
            <motion.p
              className="text-white/80 text-sm leading-relaxed mb-6"
              animate={{
                opacity: isHovered ? 1 : 0.9
              }}
              transition={{ duration: 0.4 }}
            >
              {product.pitch}
            </motion.p>

            {/* CTA Button */}
            <motion.button
              className="w-full bg-gradient-to-r from-laiton/10 to-champagne/10 hover:from-laiton/20 hover:to-champagne/20 text-white border border-red/30 hover:border-red py-3 px-6 rounded-xl font-medium transition-all duration-300 flex items-center justify-center space-x-2 group"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              animate={{
                backgroundColor: isHovered ? 'rgba(220, 20, 60, 0.15)' : 'rgba(220, 20, 60, 0.1)',
                borderColor: isHovered ? '#DC143C' : 'rgba(220, 20, 60, 0.3)'
              }}
              transition={{ duration: 0.3 }}
            >
              <span>{t('product.selector.discover') || 'Découvrir'}</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
            </motion.button>
          </motion.div>

          {/* Floating decorative elements around image */}
          <motion.div
            className="absolute -top-6 -left-6 w-12 h-12 border border-red/30 rounded-full"
            animate={{
              rotate: isHovered ? 360 : 0,
              scale: isHovered ? 1.3 : 1
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          />

          <motion.div
            className="absolute -bottom-6 -right-6 w-8 h-8 bg-red-light/50 rounded-full"
            animate={{
              scale: isHovered ? [1, 1.8, 1] : 1,
              opacity: isHovered ? [0.6, 1, 0.6] : 0.6
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
};

const ProductSelector = () => {
  const sectionRef = useRef(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const { t } = useTranslation();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-5%"]);

  const getFlagEmoji = (country) => {
    const flags = {
      'IT': '🇮🇹', 'CH': '🇨🇭', 'ES': '🇪🇸', 'FR': '🇫🇷'
    };
    return flags[country] || '🌍';
  };
  const products = [
    {
      code: 'BRE',
      name: 'Bresaola',
      country: 'IT',
      tradition: 'italienne',
      aging: '2 mois',
      cut: 'Rond de gîte',
      pitch: 'Rond de gîte, fumage hêtre, maturation 2 mois.',
      featured: true
    },
    {
      code: 'VIA',
      name: 'Viande des Grisons',
      country: 'CH',
      tradition: 'suisse',
      aging: '2 mois',
      cut: 'Noix de gîte',
      pitch: 'Spécialité alpine, séchage naturel en altitude.'
    },
    {
      code: 'JAM',
      name: 'Jambon façon Parme',
      country: 'IT',
      tradition: 'italienne',
      aging: '3 mois',
      cut: 'Faux-filet',
      pitch: 'Délicatesse italienne, maturation cave contrôlée.'
    },
    {
      code: 'BAC',
      name: 'Bacon fumé',
      country: 'FR',
      tradition: 'française',
      aging: '1 mois',
      cut: 'Poitrine',
      pitch: 'Poitrine fumée, saveur authentique, polyvalent.'
    },
    {
      code: 'SAU',
      name: 'Saucisson sec',
      country: 'FR',
      tradition: 'française',
      aging: '1 mois',
      cut: 'Haché 20% MG',
      pitch: 'Haché noble, épices françaises, texture parfaite.'
    },
    {
      code: 'CHO',
      name: 'Chorizo',
      country: 'ES',
      tradition: 'espagnole',
      aging: '1 mois',
      cut: 'Haché 20% MG',
      pitch: 'Paprika fumé, tradition ibérique, caractère épicé.'
    }
  ];

  // Nouveautés - produits ponctuels
  const nouveautes = [
    {
      code: 'PAT',
      name: 'Pâté de Campagne',
      country: 'FR',
      tradition: 'française',
      aging: 'Frais',
      cut: 'Haché fin',
      pitch: 'Création artisanale, mélange d\'herbes et d\'épices.',
      nouveaute: true,
      limited: true
    },
    {
      code: 'RIL',
      name: 'Rillettes Halal',
      country: 'FR',
      tradition: 'française',
      aging: 'Frais',
      cut: 'Confits',
      pitch: 'Viande confite, texture onctueuse, saveurs traditionnelles.',
      nouveaute: true,
      limited: true
    },
    {
      code: 'TER',
      name: 'Terrine aux Herbes',
      country: 'FR',
      tradition: 'française',
      aging: 'Frais',
      cut: 'Mélange',
      pitch: 'Terrine artisanale aux herbes de Provence.',
      nouveaute: true,
      seasonal: true
    }
  ];

  return (
    <section
      ref={sectionRef}
      id="selecteur-produits"
      className="relative py-32 bg-gradient-to-b from-black-light via-ivory to-charcoal overflow-hidden"
    >
      {/* Background with parallax */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 zellige-pattern opacity-10"
      />

      <div className="container-max section-padding relative z-10">
        {/* Section header */}
        <motion.div
          className="text-center mb-24"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Logo */}
          <motion.div
            className="flex justify-center mb-8"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <motion.img
              src={logoImg}
              alt="Le Bon Palais Logo"
              className="h-20 w-auto"
              whileHover={{
                filter: "drop-shadow(0 0 25px rgba(220, 20, 60, 0.4))",
                scale: 1.05
              }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>

          <h2 className="text-4xl md:text-5xl lg:text-display font-display font-bold text-white mb-6">
            {t('product.selector.title')}
          </h2>

          <p className="text-xl md:text-2xl text-white/80 max-w-4xl mx-auto leading-relaxed mb-8">
            {t('product.selector.description')}
          </p>

          <motion.div
            className="w-32 h-1 bg-gradient-to-r from-laiton via-champagne to-laiton mx-auto rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 128 }}
            transition={{ duration: 1, delay: 0.4 }}
            viewport={{ once: true }}
          />
        </motion.div>

        {/* Timeline container */}
        <div className="relative max-w-7xl mx-auto">
          {/* Timeline products */}
          {products.map((product, index) => (
            <TimelineProductCard
              key={`${product.code}-${index}`}
              product={product}
              index={index}
              isHovered={hoveredCard === index}
              onHover={setHoveredCard}
              onSelect={setSelectedProduct}
            />
          ))}
        </div>

        {/* Section Nouveautés */}
        <motion.div
          className="mt-32"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Header Nouveautés */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="inline-flex items-center space-x-3 bg-gradient-to-r from-laiton/10 to-champagne/10 border border-red/30 rounded-full px-6 py-3 mb-6"
              animate={{
                boxShadow: [
                  "0 0 0 rgba(220, 20, 60, 0)",
                  "0 0 20px rgba(220, 20, 60, 0.2)",
                  "0 0 0 rgba(220, 20, 60, 0)"
                ]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <Star size={20} className="text-red" />
              <span className="font-semibold text-red text-lg">
                {t('product.selector.nouveautes')}
              </span>
            </motion.div>

            <h3 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
              {t('product.selector.nouveautes')}
            </h3>

            <p className="text-lg text-white/70 max-w-2xl mx-auto leading-relaxed mb-8">
              {t('product.selector.nouveautesDescription')}
            </p>

            <motion.div
              className="w-24 h-1 bg-gradient-to-r from-laiton via-champagne to-laiton mx-auto rounded-full"
              initial={{ width: 0 }}
              whileInView={{ width: 96 }}
              transition={{ duration: 1, delay: 0.4 }}
              viewport={{ once: true }}
            />
          </motion.div>

          {/* Grid des nouveautés */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {nouveautes.map((product, index) => (
              <motion.div
                key={`nouveaute-${product.code}-${index}`}
                className="group relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-red/20 hover:border-red/40 transition-all duration-300 hover:shadow-xl hover:shadow-laiton/10"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                {/* Badge Nouveauté */}
                <motion.div
                  className="absolute -top-3 -right-3 bg-gradient-to-r from-laiton to-champagne text-white px-3 py-1 rounded-full text-sm font-semibold"
                  animate={{
                    scale: [1, 1.05, 1],
                    rotate: [0, 2, -2, 0]
                  }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  {product.limited ? 'LIMITÉ' : product.seasonal ? 'SAISONNIER' : 'NOUVEAU'}
                </motion.div>

                {/* Contenu */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xl font-display font-bold text-white">
                      {product.name}
                    </h4>
                    <span className="text-2xl">
                      {getFlagEmoji(product.country)}
                    </span>
                  </div>

                  <div className="space-y-2 text-sm text-white/70">
                    <div className="flex justify-between">
                      <span className="font-medium">Tradition:</span>
                      <span className="capitalize">{product.tradition}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Préparation:</span>
                      <span>{product.aging}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Type:</span>
                      <span>{product.cut}</span>
                    </div>
                  </div>

                  <p className="text-white/80 text-sm leading-relaxed">
                    {product.pitch}
                  </p>

                  <motion.button
                    className="w-full bg-gradient-to-r from-laiton to-champagne text-white py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-laiton/25"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {t('product.selector.discover')}
                  </motion.button>
                </div>

                {/* Effet de brillance au hover */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
                    transform: 'translateX(-100%)'
                  }}
                  whileHover={{
                    transform: 'translateX(100%)',
                    transition: { duration: 0.6 }
                  }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Note fraîcheur mise en valeur */}
        <motion.div
          className="mt-24 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-flex items-center space-x-4 bg-gradient-to-r from-olive/10 to-sauge/10 border border-red-dark/30 rounded-full px-8 py-4"
            animate={{
              boxShadow: [
                "0 0 0 rgba(128, 128, 0, 0)",
                "0 0 25px rgba(128, 128, 0, 0.15)",
                "0 0 0 rgba(128, 128, 0, 0)"
              ]
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChefHat size={24} className="text-red-dark" />
            <span className="font-medium text-white text-lg">
              {t('product.selector.freshness')}
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Enhanced decorative elements */}
      <motion.div
        className="absolute top-1/4 left-8 w-4 h-4 bg-red/50 rounded-full"
        animate={{
          scale: [1, 1.8, 1],
          opacity: [0.5, 1, 0.5]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute bottom-1/3 right-12 w-20 h-20 border-2 border-red-light/30 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        className="absolute top-1/2 left-4 w-2 h-2 bg-red-light/60 rounded-full"
        animate={{
          y: [-15, 15, -15],
          opacity: [0.6, 1, 0.6]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
    </section>
  );
};

export default ProductSelector;