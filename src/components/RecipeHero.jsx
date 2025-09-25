import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { Play, Pause, Volume2, ChefHat } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation.jsx';

const RecipeHero = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const { t } = useTranslation();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
      // Simulate video loading
      setTimeout(() => setVideoLoaded(true), 1500);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const toggleVideo = () => {
    setIsVideoPlaying(!isVideoPlaying);
  };

  return (
    <section 
      ref={sectionRef}
      id="recettes-hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grain-texture"
    >
      {/* Background with parallax */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 w-full h-[120%] bg-gradient-to-br from-ivory via-creme to-pierre"
      >
        {/* Studio lighting effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-laiton/10 via-champagne/5 to-transparent"
          animate={{
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Zellige pattern */}
        <div className="absolute inset-0 zellige-pattern opacity-10" />
      </motion.div>

      {/* Content */}
      <motion.div 
        style={{ opacity }}
        className="relative z-10 container-max section-padding"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-screen">
          
          {/* Left side - Video chef en action */}
          <motion.div
            className="relative order-2 lg:order-1"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: isVisible ? 1 : 0, x: isVisible ? 0 : -50 }}
            transition={{ duration: 1.2, delay: 0.8 }}
          >
            {/* Video container */}
            <div className="relative aspect-[4/3] bg-gradient-to-br from-charcoal via-tabac to-anthracite rounded-xl overflow-hidden grain-texture">
              {/* Video placeholder with chef */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-charcoal/80 via-tabac/60 to-anthracite/80"
                animate={{
                  opacity: videoLoaded ? 0.8 : 1
                }}
                transition={{ duration: 1 }}
              />
              
              {/* Chef content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  className="text-center text-ivory"
                  animate={{ 
                    opacity: videoLoaded ? [0.8, 1, 0.8] : 1,
                    scale: isVideoPlaying ? 1.05 : 1
                  }}
                  transition={{ 
                    opacity: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                    scale: { duration: 0.3 }
                  }}
                >
                  <div className="w-24 h-24 mx-auto mb-6 bg-laiton/20 rounded-full flex items-center justify-center">
                    <ChefHat size={40} className="text-laiton" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-display font-semibold mb-2">
                    {t('recipeInspiration.hero.chefInAction') || 'Chef en Action'}
                  </h3>
                  <p className="text-ivory/80">{t('recipeInspiration.hero.mastery') || 'Maîtrise et précision'}</p>
                </motion.div>
              </div>

              {/* Video controls */}
              <motion.div
                className="absolute bottom-6 left-6 right-6 flex items-center justify-between bg-charcoal/80 backdrop-blur-sm rounded-lg p-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: videoLoaded ? 1 : 0, y: videoLoaded ? 0 : 20 }}
                transition={{ duration: 0.6, delay: 1.5 }}
              >
                <motion.button
                  className="flex items-center space-x-3 text-ivory hover:text-laiton transition-colors duration-300"
                  onClick={toggleVideo}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {isVideoPlaying ? <Pause size={20} /> : <Play size={20} />}
                  <span className="font-medium">
                    {isVideoPlaying ? (t('recipeInspiration.hero.pause') || 'Pause') : (t('recipeInspiration.hero.play') || 'Lecture')}
                  </span>
                </motion.button>
                
                <motion.div
                  className="flex items-center space-x-2 text-ivory/70"
                  animate={{ opacity: isVideoPlaying ? 1 : 0.7 }}
                >
                  <Volume2 size={16} />
                  <div className="w-16 h-1 bg-ivory/30 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-laiton rounded-full"
                      animate={{ width: isVideoPlaying ? '60%' : '40%' }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </motion.div>
              </motion.div>

              {/* Studio lighting effects */}
              <motion.div
                className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-laiton/20 via-transparent to-transparent"
                animate={{
                  opacity: [0.3, 0.6, 0.3],
                  rotate: [0, 180, 360]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />
            </div>
          </motion.div>

          {/* Right side - Titres */}
          <motion.div
            className="order-1 lg:order-2 text-center lg:text-left"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: isVisible ? 1 : 0, x: isVisible ? 0 : 50 }}
            transition={{ duration: 1.2, delay: 1 }}
          >
            {/* Main title */}
            <motion.h1
              className="text-4xl md:text-6xl lg:text-hero font-display font-bold text-charcoal mb-8 leading-tight"
              initial={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
              animate={{ clipPath: isVisible ? "polygon(0 0, 100% 0, 100% 100%, 0 100%)" : "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
              transition={{ duration: 1.5, delay: 1.5, ease: "easeOut" }}
            >
              <span className="block text-gradient-gold text-shadow-gold">
                {t('recipeInspiration.hero.title')}
              </span>
              <span className="block">{t('recipeInspiration.hero.subtitle')}</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              className="text-lg md:text-xl lg:text-2xl text-charcoal/80 mb-12 leading-relaxed font-light"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
              transition={{ duration: 0.8, delay: 2.2 }}
            >
{t('recipeInspiration.hero.description')}
            </motion.p>

            {/* Chef badges */}
            <motion.div
              className="flex flex-wrap justify-center lg:justify-start gap-4 mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
              transition={{ duration: 0.8, delay: 2.6 }}
            >
              {[
                t('recipeInspiration.hero.chefStar') || 'Chef Étoilé', 
                t('recipeInspiration.hero.chefFusion') || 'Chef Fusion', 
                t('recipeInspiration.hero.chefHalal') || 'Chef Halal'
              ].map((badge, index) => (
                <motion.div
                  key={badge}
                  className="flex items-center space-x-2 bg-ivory/80 backdrop-blur-sm border border-laiton/30 rounded-full px-4 py-2"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 2.8 + index * 0.1 }}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 4px 20px rgba(184, 134, 11, 0.2)"
                  }}
                >
                  <ChefHat size={16} className="text-laiton" />
                  <span className="text-charcoal font-medium text-sm">{badge}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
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
                <span>{t('recipeInspiration.hero.cta.recipes')}</span>
              </motion.button>
              
              <motion.button
                className="btn-secondary group"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 10px 30px rgba(184, 134, 11, 0.2)"
                }}
                whileTap={{ scale: 0.98 }}
              >
                <span>{t('recipeInspiration.hero.cta.chefs')}</span>
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Floating culinary elements */}
      <motion.div
        className="absolute top-1/4 right-12 w-3 h-3 bg-laiton/50 rounded-full"
        animate={{
          y: [0, -20, 0],
          opacity: [0.5, 1, 0.5],
          scale: [1, 1.3, 1]
        }}
        transition={{ duration: 4, repeat: Infinity, delay: 2, ease: "easeInOut" }}
      />
      
      <motion.div
        className="absolute bottom-1/3 left-16 w-2 h-2 bg-champagne/70 rounded-full"
        animate={{
          x: [0, 15, 0],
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

export default RecipeHero;
