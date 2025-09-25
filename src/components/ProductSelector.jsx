import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { Star, Clock, ChefHat, ArrowRight } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation.jsx';

// Import product images
import bresaolaImg from '../assets/images/bresaoala.jpeg';
import viandeGrisonsImg from '../assets/images/viande des grisons.jpeg';
import jambonParmeImg from '../assets/images/jambondeparme.jpeg';
import baconImg from '../assets/images/cecina_bacondeboeuf.jpeg';
import saucissonImg from '../assets/images/saussison_secdebeouf.jpeg';
import chorizoImg from '../assets/images/chorizo.jpeg';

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
      {/* Timeline line */}
      <motion.div
        className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-laiton via-champagne to-laiton"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        transition={{ duration: 1, delay: index * 0.1 }}
        viewport={{ once: true }}
      />

      {/* Timeline dot */}
      <motion.div
        className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-gradient-to-br from-laiton to-champagne rounded-full border-4 border-white shadow-xl z-10"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
        viewport={{ once: true }}
        animate={{
          boxShadow: isHovered
            ? "0 0 0 12px rgba(184, 134, 11, 0.2), 0 0 30px rgba(184, 134, 11, 0.4)"
            : "0 0 0 0px rgba(184, 134, 11, 0), 0 0 15px rgba(184, 134, 11, 0.2)"
        }}
        transition={{ duration: 0.3 }}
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
                  <div className="text-center text-ivory">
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
                      "0 0 0 rgba(184, 134, 11, 0.4)",
                      "0 0 25px rgba(184, 134, 11, 0.6)",
                      "0 0 0 rgba(184, 134, 11, 0.4)"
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
                      className="absolute w-2 h-2 bg-laiton/70 rounded-full"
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
            className="relative bg-gradient-to-br from-ivory to-creme border border-pierre/20 rounded-2xl p-8 mt-6 shadow-lg"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: index * 0.1 + 0.3 }}
            viewport={{ once: true }}
            animate={{
              backgroundColor: isHovered ? '#F7F3E9' : '#F8F6F0',
              borderColor: isHovered ? '#B8860B' : 'rgba(232, 230, 225, 0.2)',
              boxShadow: isHovered
                ? '0 20px 40px rgba(47, 47, 47, 0.1), 0 8px 16px rgba(184, 134, 11, 0.1)'
                : '0 8px 25px rgba(47, 47, 47, 0.08)'
            }}
            transition={{ duration: 0.4 }}
          >
            {/* Header with code and aging */}
            <div className="flex items-center justify-between mb-4">
              <motion.span
                className="text-sm font-bold text-laiton bg-laiton/10 px-3 py-1 rounded-full"
                animate={{
                  backgroundColor: isHovered ? 'rgba(184, 134, 11, 0.2)' : 'rgba(184, 134, 11, 0.1)'
                }}
                transition={{ duration: 0.3 }}
              >
                {product.code}
              </motion.span>
              <div className="flex items-center space-x-2 text-charcoal/60">
                <Clock size={16} />
                <span className="text-sm font-medium">{product.aging}</span>
              </div>
            </div>

            {/* Title */}
            <motion.h3
              className="text-2xl font-display font-bold text-charcoal mb-3"
              animate={{
                color: isHovered ? '#2F2F2F' : '#2F2F2F',
                textShadow: isHovered ? '0 0 15px rgba(184, 134, 11, 0.2)' : '0 0 0 rgba(184, 134, 11, 0)'
              }}
              transition={{ duration: 0.4 }}
            >
              {product.name}
            </motion.h3>

            {/* Tradition */}
            <motion.p
              className="text-base text-charcoal/70 mb-3"
              animate={{
                opacity: isHovered ? 1 : 0.8
              }}
              transition={{ duration: 0.3 }}
            >
              <span className="font-semibold text-laiton">{t('product.selector.tradition') || 'Tradition'}:</span> {product.tradition}
            </motion.p>

            {/* Cut */}
            <motion.p
              className="text-sm text-charcoal/60 mb-4"
              animate={{
                opacity: isHovered ? 1 : 0.7
              }}
              transition={{ duration: 0.3 }}
            >
              <span className="font-medium">{t('product.selector.cut') || 'Coupe'}:</span> {product.cut}
            </motion.p>

            {/* Description */}
            <motion.p
              className="text-charcoal/80 text-sm leading-relaxed mb-6"
              animate={{
                opacity: isHovered ? 1 : 0.9
              }}
              transition={{ duration: 0.4 }}
            >
              {product.pitch}
            </motion.p>

            {/* CTA Button */}
            <motion.button
              className="w-full bg-gradient-to-r from-laiton/10 to-champagne/10 hover:from-laiton/20 hover:to-champagne/20 text-charcoal border border-laiton/30 hover:border-laiton py-3 px-6 rounded-xl font-medium transition-all duration-300 flex items-center justify-center space-x-2 group"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              animate={{
                backgroundColor: isHovered ? 'rgba(184, 134, 11, 0.15)' : 'rgba(184, 134, 11, 0.1)',
                borderColor: isHovered ? '#B8860B' : 'rgba(184, 134, 11, 0.3)'
              }}
              transition={{ duration: 0.3 }}
            >
              <span>{t('product.selector.discover') || 'Découvrir'}</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
            </motion.button>
          </motion.div>

          {/* Floating decorative elements around image */}
          <motion.div
            className="absolute -top-6 -left-6 w-12 h-12 border border-laiton/30 rounded-full"
            animate={{
              rotate: isHovered ? 360 : 0,
              scale: isHovered ? 1.3 : 1
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          />

          <motion.div
            className="absolute -bottom-6 -right-6 w-8 h-8 bg-champagne/50 rounded-full"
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

  // Filter products to only include those with images
  const products = [
    {
      code: 'BRE',
      name: 'Bresaola',
      country: 'IT',
      tradition: 'italienne',
      aging: '2 mois',
      cut: 'Rond de gîte',
      pitch: 'Rond de gîte, fumage hêtre, affinage 2 mois.',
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
      pitch: 'Délicatesse italienne, affinage cave contrôlée.'
    },
    {
      code: 'BAC',
      name: 'Bacon de Bœuf fumé',
      country: 'FR',
      tradition: 'française',
      aging: '1 mois',
      cut: 'Poitrine',
      pitch: 'Poitrine fumée, saveur authentique, polyvalent.'
    },
    {
      code: 'SAU',
      name: 'Saucisson sec de Bœuf',
      country: 'FR',
      tradition: 'française',
      aging: '1 mois',
      cut: 'Haché 20% MG',
      pitch: 'Haché noble, épices françaises, texture parfaite.'
    },
    {
      code: 'CHO',
      name: 'Chorizo de Bœuf',
      country: 'ES',
      tradition: 'espagnole',
      aging: '1 mois',
      cut: 'Haché 20% MG',
      pitch: 'Paprika fumé, tradition ibérique, caractère épicé.'
    }
  ];

  return (
    <section
      ref={sectionRef}
      id="selecteur-produits"
      className="relative py-32 bg-gradient-to-b from-creme via-ivory to-pierre overflow-hidden"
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
          <h2 className="text-4xl md:text-5xl lg:text-display font-display font-bold text-charcoal mb-6">
            {t('product.selector.title')}
          </h2>

          <p className="text-xl md:text-2xl text-charcoal/80 max-w-4xl mx-auto leading-relaxed mb-8">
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

        {/* Note fraîcheur mise en valeur */}
        <motion.div
          className="mt-24 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-flex items-center space-x-4 bg-gradient-to-r from-olive/10 to-sauge/10 border border-olive/30 rounded-full px-8 py-4"
            animate={{
              boxShadow: [
                "0 0 0 rgba(128, 128, 0, 0)",
                "0 0 25px rgba(128, 128, 0, 0.15)",
                "0 0 0 rgba(128, 128, 0, 0)"
              ]
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChefHat size={24} className="text-olive" />
            <span className="font-medium text-charcoal text-lg">
              {t('product.selector.freshness')}
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Enhanced decorative elements */}
      <motion.div
        className="absolute top-1/4 left-8 w-4 h-4 bg-laiton/50 rounded-full"
        animate={{
          scale: [1, 1.8, 1],
          opacity: [0.5, 1, 0.5]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute bottom-1/3 right-12 w-20 h-20 border-2 border-champagne/30 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        className="absolute top-1/2 left-4 w-2 h-2 bg-champagne/60 rounded-full"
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