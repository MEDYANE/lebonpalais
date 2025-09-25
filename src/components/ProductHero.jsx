import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { ChefHat, Award, Leaf, Sparkles } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation.jsx';

const ProductHero = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [plateauStep, setPlateauStep] = useState(0);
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

  // Animation du plateau qui se compose
  useEffect(() => {
    if (isVisible) {
      const interval = setInterval(() => {
        setPlateauStep(prev => (prev + 1) % 5);
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [isVisible]);

  const badges = [
    { icon: <Leaf size={20} />, text: t('product.hero.badges.natural'), color: 'text-olive' },
    { icon: <Sparkles size={20} />, text: t('product.hero.badges.nitrites'), color: 'text-laiton' },
    { icon: <Award size={20} />, text: t('product.hero.badges.halal'), color: 'text-olive' },
    { icon: <ChefHat size={20} />, text: t('product.hero.badges.aging'), color: 'text-tabac' }
  ];

  return (
    <section 
      ref={sectionRef}
      id="recettes-hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grain-texture"
    >
      {/* Background - Variante B: Marbre & Laiton */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 w-full h-[120%] bg-gradient-to-br from-ivory via-creme to-pierre"
      >
        {/* Reflets or pâle */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-tr from-champagne/10 via-laiton/5 to-transparent"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%', '0% 0%']
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Zellige pattern */}
        <div className="absolute inset-0 zellige-pattern opacity-15" />
        
        {/* Fumée très légère */}
        <motion.div
          className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-ivory/40 via-ivory/10 to-transparent"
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
        className="relative z-10 container-max section-padding text-center"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isVisible ? 1 : 0 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="reveal-mask"
        >
          {/* Main heading */}
          <motion.h1
            className="text-4xl md:text-6xl lg:text-hero font-display font-bold text-charcoal mb-6 leading-tight"
            initial={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
            animate={{ clipPath: isVisible ? "polygon(0 0, 100% 0, 100% 100%, 0 100%)" : "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
            transition={{ duration: 1.5, delay: 1, ease: "easeOut" }}
          >
            <span className="block">{t('product.hero.title')}</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.h2
            className="text-2xl md:text-3xl lg:text-4xl font-display font-semibold text-charcoal/80 mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
            transition={{ duration: 0.8, delay: 1.8 }}
          >
            {t('product.hero.subtitle')}
          </motion.h2>

          {/* Description */}
          <motion.p
            className="text-lg md:text-xl text-charcoal/70 mb-12 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
            transition={{ duration: 0.8, delay: 2.2 }}
          >
            {t('product.hero.description')}
          </motion.p>

          {/* Badges joaillière */}
          <motion.div
            className="flex flex-wrap justify-center gap-6 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
            transition={{ duration: 0.8, delay: 2.6 }}
          >
            {badges.map((badge, index) => (
              <motion.div
                key={index}
                className="flex items-center space-x-2 bg-ivory/80 backdrop-blur-sm border border-pierre/30 rounded-full px-4 py-2"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 2.8 + index * 0.1 }}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 4px 20px rgba(184, 134, 11, 0.1)"
                }}
              >
                <span className={badge.color}>{badge.icon}</span>
                <span className="text-charcoal font-medium text-sm">{badge.text}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
            transition={{ duration: 0.6, delay: 3 }}
          >
            <motion.button
              className="btn-primary group"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 10px 30px rgba(139, 0, 0, 0.2)"
              }}
              whileTap={{ scale: 0.98 }}
            >
              <span>{t('product.hero.cta.recipes')}</span>
            </motion.button>
            
            <motion.button
              className="btn-secondary group"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 10px 30px rgba(184, 134, 11, 0.2)"
              }}
              whileTap={{ scale: 0.98 }}
            >
              <span>{t('product.hero.cta.plateau')}</span>
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Plateau qui se compose progressivement
        <motion.div
          className="absolute right-8 top-1/2 transform -translate-y-1/2 hidden lg:block"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0.8 }}
          transition={{ duration: 1, delay: 1.5 }}
        >
          <div className="relative w-80 h-80 bg-gradient-to-br from-ivory to-creme rounded-full p-8 grain-texture">
           
            <div className="absolute inset-0 bg-gradient-to-br from-pierre/20 via-transparent to-champagne/10 rounded-full" />
            
            
            <div className="relative w-full h-full flex items-center justify-center">
             
              <motion.div
                className="absolute top-1/4 left-1/3 w-16 h-8 bg-gradient-to-r from-oxblood/60 to-tabac/40 rounded-lg"
                initial={{ opacity: 0, scale: 0, rotate: -10 }}
                animate={{ 
                  opacity: plateauStep >= 1 ? 1 : 0,
                  scale: plateauStep >= 1 ? 1 : 0,
                  rotate: plateauStep >= 1 ? 0 : -10
                }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              />
              
             
              <motion.div
                className="absolute top-1/3 right-1/4 w-3 h-3 bg-olive/60 rounded-full"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ 
                  opacity: plateauStep >= 2 ? 1 : 0,
                  scale: plateauStep >= 2 ? 1 : 0
                }}
                transition={{ duration: 0.4, delay: 0.2 }}
              />
              
              
              <motion.div
                className="absolute center w-2 h-2 bg-champagne/80 rounded-full"
                style={{ top: '45%', left: '55%' }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ 
                  opacity: plateauStep >= 3 ? 1 : 0,
                  scale: plateauStep >= 3 ? 1 : 0
                }}
                transition={{ duration: 0.4, delay: 0.4 }}
              />
              
             
              <motion.div
                className="absolute bottom-1/3 left-1/4 w-4 h-4 bg-tabac/60 rounded-full"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ 
                  opacity: plateauStep >= 4 ? 1 : 0,
                  scale: plateauStep >= 4 ? 1 : 0
                }}
                transition={{ duration: 0.4, delay: 0.6 }}
              />

              
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-transparent via-charcoal/5 to-charcoal/10 rounded-full"
                animate={{
                  opacity: plateauStep >= 4 ? 0.3 : 0
                }}
                transition={{ duration: 0.8 }}
              />
            </div>

          
            <motion.div
              className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-center"
              animate={{ opacity: plateauStep >= 4 ? 1 : 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <span className="text-sm font-medium text-charcoal/70">
                Plateau signature
              </span>
            </motion.div>
          </div>
        </motion.div>
        */}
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
    </section>
  );
};

export default ProductHero;
