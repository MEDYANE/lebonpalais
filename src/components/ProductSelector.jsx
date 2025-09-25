import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { Star, Clock, ChefHat } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation.jsx';

const ProductCard = ({ product, index, isHovered, onHover, onSelect }) => {
  const { t } = useTranslation();
  
  const getFlagEmoji = (country) => {
    const flags = {
      'IT': '🇮🇹', 'CH': '🇨🇭', 'ES': '🇪🇸', 'FR': '🇫🇷'
    };
    return flags[country] || '🌍';
  };

  return (
    <motion.div
      className="relative group cursor-pointer"
      onHoverStart={() => onHover(index)}
      onHoverEnd={() => onHover(null)}
      onClick={() => onSelect(product)}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -8 }}
    >
      <motion.div
        className="relative bg-gradient-to-br from-ivory to-creme border border-pierre/30 rounded-xl p-6 h-full grain-texture overflow-hidden"
        animate={{
          borderColor: isHovered ? '#B8860B' : 'rgba(232, 230, 225, 0.3)',
          boxShadow: isHovered 
            ? '0 20px 40px rgba(47, 47, 47, 0.1), 0 8px 16px rgba(184, 134, 11, 0.1)' 
            : '0 4px 12px rgba(47, 47, 47, 0.05)',
          backgroundColor: isHovered ? '#F7F3E9' : '#F8F6F0'
        }}
        transition={{ duration: 0.4 }}
      >
        {/* Vedette label */}
        {product.featured && (
          <motion.div
            className="absolute top-4 right-4 bg-gradient-to-r from-laiton to-champagne text-white px-3 py-1 rounded-full text-xs font-bold"
            animate={{
              boxShadow: [
                "0 0 0 rgba(184, 134, 11, 0.4)",
                "0 0 15px rgba(184, 134, 11, 0.6)",
                "0 0 0 rgba(184, 134, 11, 0.4)"
              ]
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Star size={12} className="inline mr-1" />
            {t('product.selector.featured') || 'Vedette'}
          </motion.div>
        )}

        {/* Reflet laiton */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-tr from-laiton/10 via-transparent to-champagne/5 rounded-xl"
          animate={{
            opacity: isHovered ? 1 : 0,
            backgroundPosition: isHovered ? '100% 0%' : '0% 100%'
          }}
          transition={{ duration: 0.6 }}
        />

        {/* Product visual */}
        <motion.div
          className="relative mb-6"
          animate={{
            scale: isHovered ? 1.05 : 1
          }}
          transition={{ duration: 0.4 }}
        >
          <div className="aspect-square bg-gradient-to-br from-tabac/20 via-anthracite/10 to-charcoal/20 rounded-lg flex items-center justify-center relative overflow-hidden">
            {/* Micro-texture tranches */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-oxblood/30 to-tabac/20"
              animate={{
                opacity: isHovered ? 0.8 : 0.6
              }}
              transition={{ duration: 0.4 }}
            />
            
            <div className="text-center text-ivory relative z-10">
              <div className="text-3xl font-bold mb-2">{product.code}</div>
              <div className="text-lg">{getFlagEmoji(product.country)}</div>
            </div>

            {/* Gloss léger sur tranches */}
            <motion.div
              className="absolute top-2 right-2 w-8 h-1 bg-gradient-to-r from-transparent via-ivory/60 to-transparent rounded-full"
              animate={{
                opacity: isHovered ? 1 : 0,
                x: isHovered ? [0, 20, 0] : 0
              }}
              transition={{ duration: 2, repeat: isHovered ? Infinity : 0 }}
            />
          </div>
        </motion.div>

        {/* Content */}
        <div className="relative z-10">
          {/* Code + affinage */}
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-bold text-laiton">{product.code}</span>
            <div className="flex items-center space-x-1 text-charcoal/60">
              <Clock size={14} />
              <span className="text-xs font-medium">{product.aging}</span>
            </div>
          </div>

          {/* Titre */}
          <motion.h3
            className="text-lg md:text-xl font-display font-semibold text-charcoal mb-2"
            animate={{
              color: isHovered ? '#2F2F2F' : '#2F2F2F',
              textShadow: isHovered ? '0 0 10px rgba(184, 134, 11, 0.15)' : '0 0 0 rgba(184, 134, 11, 0)'
            }}
            transition={{ duration: 0.4 }}
          >
            {product.name}
          </motion.h3>

          {/* Tradition */}
          <p className="text-sm text-charcoal/60 mb-3">
            {t('product.selector.tradition') || 'Tradition'} {product.tradition}
          </p>

          {/* Coupe */}
          <p className="text-sm text-charcoal/70 mb-4">
            <span className="font-medium">{t('product.selector.cut') || 'Coupe'}:</span> {product.cut}
          </p>

          {/* Pitch */}
          <motion.p
            className="text-charcoal/80 text-sm leading-relaxed mb-6"
            animate={{
              opacity: isHovered ? 1 : 0.9
            }}
            transition={{ duration: 0.4 }}
          >
            {product.pitch}
          </motion.p>

          {/* CTA */}
          <motion.button
            className="w-full bg-gradient-to-r from-laiton/10 to-champagne/10 hover:from-laiton/20 hover:to-champagne/20 text-charcoal border border-laiton/30 hover:border-laiton py-3 px-4 rounded-lg font-medium transition-all duration-300"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
{t('product.selector.discover') || 'Découvrir'}
          </motion.button>
        </div>

        {/* Decorative corner */}
        <motion.div
          className="absolute bottom-4 right-4 w-6 h-6 border-l border-b border-laiton/20"
          animate={{
            borderColor: isHovered ? '#B8860B' : 'rgba(184, 134, 11, 0.2)',
            scale: isHovered ? 1.1 : 1
          }}
          transition={{ duration: 0.4 }}
        />
      </motion.div>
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

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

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
      name: 'Jambon façon Serrano',
      country: 'ES',
      tradition: 'espagnole',
      aging: '3 mois',
      cut: 'Faux-filet',
      pitch: 'Faux-filet, salaison traditionnelle, patience.'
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
      code: 'JAM',
      name: 'Jambon fumé façon Cecina',
      country: 'ES',
      tradition: 'espagnole',
      aging: '3 mois',
      cut: 'Rumsteak',
      pitch: 'Rumsteak fumé, tradition de León, caractère.'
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
      className="relative py-24 bg-gradient-to-b from-creme via-ivory to-pierre overflow-hidden"
    >
      {/* Background with parallax */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 zellige-pattern opacity-10"
      />

      <div className="container-max section-padding relative z-10">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-display font-display font-bold text-charcoal mb-6">
            {t('product.selector.title')}
          </h2>
          
          <p className="text-lg md:text-xl text-charcoal/80 max-w-3xl mx-auto leading-relaxed mb-8">
            {t('product.selector.description')}
          </p>
          
          <motion.div
            className="w-24 h-1 bg-laiton mx-auto"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          />
        </motion.div>

        {/* Products grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          {products.map((product, index) => (
            <ProductCard
              key={`${product.code}-${index}`}
              product={product}
              index={index}
              isHovered={hoveredCard === index}
              onHover={setHoveredCard}
              onSelect={setSelectedProduct}
            />
          ))}
        </motion.div>

        {/* Note fraîcheur mise en valeur */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-flex items-center space-x-3 bg-gradient-to-r from-olive/10 to-sauge/10 border border-olive/30 rounded-full px-6 py-3"
            animate={{
              boxShadow: [
                "0 0 0 rgba(128, 128, 0, 0)",
                "0 0 20px rgba(128, 128, 0, 0.1)",
                "0 0 0 rgba(128, 128, 0, 0)"
              ]
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChefHat size={20} className="text-olive" />
            <span className="font-medium text-charcoal">
              {t('product.selector.freshness')}
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <motion.div
        className="absolute top-1/4 left-8 w-3 h-3 bg-laiton/40 rounded-full"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.4, 0.8, 0.4]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <motion.div
        className="absolute bottom-1/3 right-12 w-16 h-16 border border-champagne/20 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
    </section>
  );
};

export default ProductSelector;
