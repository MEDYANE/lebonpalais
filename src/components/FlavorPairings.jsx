import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { Milk, Apple, Droplets, Sparkles, Plus, Heart } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation.jsx';

const PairingCard = ({ pairing, index, isHovered, onHover }) => {
  const { t } = useTranslation();

  const getPairingIcon = (type) => {
    switch(type) {
      case 'fromages': return <Milk size={28} className="text-champagne" />;
      case 'fruits': return <Apple size={28} className="text-safran" />;
      case 'huiles': return <Droplets size={28} className="text-laiton" />;
      case 'epices': return <Sparkles size={28} className="text-oxblood" />;
      default: return <Heart size={28} className="text-olive" />;
    }
  };

  return (
    <motion.div
      className="relative group"
      onHoverStart={() => onHover(index)}
      onHoverEnd={() => onHover(null)}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -8 }}
    >
      <motion.div
        className="relative bg-gradient-to-br from-ivory to-creme border border-pierre/30 rounded-xl p-6 grain-texture overflow-hidden h-full"
        animate={{
          borderColor: isHovered ? '#B8860B' : 'rgba(232, 230, 225, 0.3)',
          backgroundColor: isHovered ? '#F7F3E9' : '#F8F6F0',
          boxShadow: isHovered 
            ? '0 15px 35px rgba(47, 47, 47, 0.12), 0 5px 15px rgba(184, 134, 11, 0.1)' 
            : '0 4px 12px rgba(47, 47, 47, 0.06)'
        }}
        transition={{ duration: 0.4 }}
      >
        {/* Background pattern */}
        <motion.div
          className="absolute inset-0 zellige-pattern opacity-8"
          animate={{
            backgroundPosition: isHovered ? '100% 100%' : '0% 0%'
          }}
          transition={{ duration: 2 }}
        />

        {/* Icon */}
        <motion.div
          className="mb-6 text-center"
          animate={{
            scale: isHovered ? 1.1 : 1,
            rotate: isHovered ? 5 : 0
          }}
          transition={{ duration: 0.4 }}
        >
          <div className="w-20 h-20 bg-gradient-to-br from-laiton/15 to-champagne/15 rounded-full flex items-center justify-center mx-auto">
            {getPairingIcon(pairing.type)}
          </div>
        </motion.div>

        {/* Content */}
        <div className="text-center relative z-10">
          <motion.h3
            className="text-xl font-display font-bold text-charcoal mb-4"
            animate={{
              textShadow: isHovered ? '0 0 10px rgba(184, 134, 11, 0.2)' : '0 0 0 rgba(184, 134, 11, 0)'
            }}
            transition={{ duration: 0.4 }}
          >
            {pairing.title}
          </motion.h3>
          
          <motion.p
            className="text-charcoal/80 leading-relaxed mb-6 text-sm"
            animate={{
              opacity: isHovered ? 1 : 0.9
            }}
            transition={{ duration: 0.4 }}
          >
            {pairing.description}
          </motion.p>

          {/* Examples */}
          <div className="space-y-2">
            <h4 className="font-semibold text-charcoal text-xs mb-3">Suggestions :</h4>
            <div className="grid grid-cols-2 gap-2">
              {pairing.examples.map((example, i) => (
                <motion.div
                  key={i}
                  className="bg-pierre/15 rounded-lg p-2 text-center"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: isHovered ? 1 : 0.8, scale: 1 }}
                  transition={{ duration: 0.3, delay: i * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <span className="text-charcoal/80 text-xs font-medium">
                    {example}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Decorative corner */}
        <motion.div
          className="absolute bottom-3 right-3 w-6 h-6 border-r-2 border-b-2"
          animate={{
            borderColor: isHovered ? '#B8860B' : 'rgba(184, 134, 11, 0.2)'
          }}
          transition={{ duration: 0.4 }}
        />
      </motion.div>
    </motion.div>
  );
};

const FlavorPairings = () => {
  const sectionRef = useRef(null);
  const [hoveredPairing, setHoveredPairing] = useState(null);
  const { t } = useTranslation();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  const pairings = [
    {
      type: 'fromages',
      title: 'Fromages Halal',
      description: 'Sélection de fromages certifiés halal qui s\'accordent parfaitement avec nos charcuteries.',
      examples: ['Chèvre frais', 'Brebis affiné', 'Vache crémeux', 'Bleu halal']
    },
    {
      type: 'fruits',
      title: 'Fruits Secs',
      description: 'Fruits secs et confits qui apportent douceur et croquant à vos compositions.',
      examples: ['Dattes Medjool', 'Figues séchées', 'Noix fraîches', 'Amandes grillées']
    },
    {
      type: 'huiles',
      title: 'Huiles Parfumées',
      description: 'Huiles d\'olive premium et huiles aromatisées pour sublimer les saveurs.',
      examples: ['Olive vierge', 'Truffe blanche', 'Herbes Provence', 'Citron confit']
    },
    {
      type: 'epices',
      title: 'Épices Orientales',
      description: 'Épices et condiments qui créent des ponts entre traditions marocaines et européennes.',
      examples: ['Ras el hanout', 'Sumac', 'Za\'atar', 'Harissa douce']
    }
  ];

  return (
    <section 
      ref={sectionRef}
      id="accords-saveurs"
      className="relative py-24 bg-gradient-to-b from-pierre via-ivory to-creme overflow-hidden"
    >
      {/* Background with parallax */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 zellige-pattern opacity-5"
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
            {t('recipeInspiration.pairings.title')}
          </h2>
          
          <p className="text-lg md:text-xl text-charcoal/80 max-w-3xl mx-auto leading-relaxed mb-8">
            {t('recipeInspiration.pairings.description')}
          </p>
          
          <motion.div
            className="w-24 h-1 bg-laiton mx-auto"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          />
        </motion.div>

        {/* Pairings grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          {pairings.map((pairing, index) => (
            <PairingCard
              key={pairing.type}
              pairing={pairing}
              index={index}
              isHovered={hoveredPairing === index}
              onHover={setHoveredPairing}
            />
          ))}
        </motion.div>

        {/* Expert tip */}
        <motion.div
          className="mt-16 bg-gradient-to-r from-olive/10 to-sauge/10 rounded-xl p-8 border border-olive/20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="w-16 h-16 bg-olive/20 rounded-full flex items-center justify-center mx-auto mb-4"
            animate={{
              boxShadow: [
                "0 0 0 rgba(128, 128, 0, 0)",
                "0 0 20px rgba(128, 128, 0, 0.3)",
                "0 0 0 rgba(128, 128, 0, 0)"
              ]
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <Heart size={24} className="text-olive" />
          </motion.div>
          
          <h3 className="text-xl font-display font-semibold text-charcoal mb-4">
            {t('recipeInspiration.pairings.chefTip') || 'Conseil de Chef'}
          </h3>
          
          <p className="text-charcoal/80 leading-relaxed max-w-2xl mx-auto">
            "{t('recipeInspiration.pairings.tip')}"
          </p>
          
          <motion.div
            className="mt-4 text-sm text-charcoal/60 italic"
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            — {t('recipeInspiration.pairings.author')}
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <motion.div
        className="absolute top-1/3 left-8 w-3 h-3 bg-champagne/60 rounded-full"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.6, 1, 0.6]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <motion.div
        className="absolute bottom-1/4 right-12 w-2 h-2 border border-laiton/30 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      />
    </section>
  );
};

export default FlavorPairings;
