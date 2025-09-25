import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { Search, HelpCircle, Filter } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation.jsx';

const FAQHero = ({ onSearch, searchQuery, searchResults }) => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const { t } = useTranslation();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 800);
    return () => clearTimeout(timer);
  }, []);

  const suggestions = [
    t('faq.search.suggestions.halal') || 'halal',
    t('faq.search.suggestions.conservation') || 'conservation', 
    t('faq.search.suggestions.b2b') || 'B2B',
    t('faq.search.suggestions.cutting') || 'découpe',
    t('faq.search.suggestions.aging') || 'affinage'
  ];

  return (
    <section 
      ref={sectionRef}
      id="faq-hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grain-texture"
    >
      {/* Background - Variante B: Marbre & Laiton */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 w-full h-[120%] bg-gradient-to-br from-ivory via-creme to-pierre"
      >
        {/* Halo or pâle */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-tr from-champagne/8 via-laiton/5 to-transparent"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%', '0% 0%']
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Zellige pattern */}
        <div className="absolute inset-0 zellige-pattern opacity-10" />
        
        {/* Fumée très légère */}
        <motion.div
          className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-ivory/30 via-ivory/10 to-transparent"
          animate={{
            opacity: [0.2, 0.4, 0.2],
            scale: [1, 1.02, 1]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </motion.div>

      {/* Content */}
      <motion.div 
        style={{ opacity }}
        className="relative z-10 container-max section-padding text-center w-full"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isVisible ? 1 : 0 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="reveal-mask"
        >
          {/* Main heading */}
          <motion.h1
            className="text-4xl md:text-6xl lg:text-hero font-display font-bold text-charcoal mb-8 leading-tight"
            initial={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
            animate={{ clipPath: isVisible ? "polygon(0 0, 100% 0, 100% 100%, 0 100%)" : "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
            transition={{ duration: 1.5, delay: 1, ease: "easeOut" }}
          >
            <span className="block">{t('faq.hero.title')}</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-lg md:text-xl lg:text-2xl text-charcoal/80 mb-16 max-w-4xl mx-auto leading-relaxed font-light"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
            transition={{ duration: 0.8, delay: 1.8 }}
          >
            {t('faq.hero.description')}
          </motion.p>

          {/* Search section */}
          <motion.div
            className="max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
            transition={{ duration: 0.8, delay: 2.2 }}
          >
            {/* Search input */}
            <motion.div
              className="relative mb-8"
              animate={{
                scale: isFocused ? 1.02 : 1,
                boxShadow: isFocused 
                  ? '0 0 30px rgba(184, 134, 11, 0.2)' 
                  : '0 4px 20px rgba(47, 47, 47, 0.1)'
              }}
              transition={{ duration: 0.3 }}
            >
              {/* Fil d'or sous le champ */}
              <motion.div
                className="absolute -bottom-2 left-0 h-px bg-gradient-to-r from-transparent via-laiton to-transparent"
                animate={{
                  width: isFocused ? '100%' : '0%',
                  opacity: isFocused ? 1 : 0
                }}
                transition={{ duration: 0.6 }}
              />
              
              <div className="relative">
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-charcoal/60 pointer-events-none">
                  <Search size={20} />
                </div>
                <input
                  type="text"
                  placeholder={t('faq.search.placeholder')}
                  value={searchQuery}
                  onChange={(e) => onSearch(e.target.value)}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  className="w-full pl-12 pr-4 py-4 bg-ivory/80 backdrop-blur-sm border border-pierre/30 rounded-xl text-charcoal placeholder:text-charcoal/50 focus:outline-none focus:border-laiton transition-all duration-300"
                />
                
                {/* Results counter */}
                {searchQuery && (
                  <motion.div
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-laiton/10 text-laiton px-3 py-1 rounded-full text-sm font-medium"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    {searchResults} {t('faq.search.results') || 'résultats'}
                  </motion.div>
                )}
              </div>
            </motion.div>

            {/* Search suggestions */}
            <motion.div
              className="flex flex-wrap justify-center gap-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 10 }}
              transition={{ duration: 0.6, delay: 2.6 }}
            >
              <span className="text-charcoal/60 text-sm font-medium mr-2">
                {t('faq.search.tryKeywords') || 'Essayez'} :
              </span>
              {suggestions.map((suggestion, index) => (
                <motion.button
                  key={suggestion}
                  className="bg-pierre/20 hover:bg-laiton/10 text-charcoal/70 hover:text-laiton px-3 py-1 rounded-full text-sm font-medium transition-all duration-300"
                  onClick={() => onSearch(suggestion)}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: 2.8 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {suggestion}
                </motion.button>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Nature morte atelier (côté droit) */}
        <motion.div
          className="absolute right-8 top-1/2 transform -translate-y-1/2 hidden lg:block"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0.8 }}
          transition={{ duration: 1, delay: 1.5 }}
        >
          <div className="relative w-64 h-64 bg-gradient-to-br from-pierre/20 to-ivory/80 rounded-full p-8 grain-texture">
            {/* Marbre background */}
            <div className="absolute inset-0 bg-gradient-to-br from-champagne/10 via-transparent to-laiton/5 rounded-full" />
            
            {/* Atelier elements */}
            <div className="relative w-full h-full flex items-center justify-center">
              <motion.div
                className="text-center"
                animate={{ opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <HelpCircle size={48} className="mx-auto mb-4 text-laiton" />
                <h3 className="text-lg font-display font-semibold text-charcoal mb-2">
                  {t('faq.hero.helpCenter') || 'Centre d\'Aide'}
                </h3>
                <p className="text-charcoal/70 text-sm">
                  {t('faq.hero.expertise') || 'Expertise à votre service'}
                </p>
              </motion.div>
            </div>

            {/* Halo laiton très léger */}
            <motion.div
              className="absolute inset-0 rounded-full border border-laiton/20"
              animate={{
                boxShadow: [
                  "0 0 0 rgba(184, 134, 11, 0)",
                  "0 0 20px rgba(184, 134, 11, 0.1)",
                  "0 0 0 rgba(184, 134, 11, 0)"
                ]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Floating elements */}
      <motion.div
        className="absolute top-1/4 left-16 w-2 h-2 bg-laiton/50 rounded-full"
        animate={{
          y: [0, -15, 0],
          opacity: [0.5, 1, 0.5],
          scale: [1, 1.3, 1]
        }}
        transition={{ duration: 4, repeat: Infinity, delay: 2, ease: "easeInOut" }}
      />
      
      <motion.div
        className="absolute bottom-1/4 right-24 w-1 h-1 bg-champagne/70 rounded-full"
        animate={{
          x: [0, 12, 0],
          opacity: [0.7, 1, 0.7]
        }}
        transition={{ duration: 5, repeat: Infinity, delay: 3, ease: "easeInOut" }}
      />

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-6 h-10 border-2 border-charcoal/30 rounded-full flex justify-center">
          <motion.div
            className="w-1 h-3 bg-laiton rounded-full mt-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default FAQHero;
