import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { ChevronDown, Hand, Droplets } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation.jsx';

const ProcessHero = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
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

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100
    });
  };

  return (
    <section 
      ref={sectionRef}
      id="processus-hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grain-texture"
      onMouseMove={handleMouseMove}
    >
      {/* Background with parallax - Variante A: Atelier Noir & Or */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 w-full h-[120%] bg-gradient-to-br from-charcoal via-tabac to-anthracite"
      >
        {/* Lumière rasante */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-laiton/10 via-champagne/5 to-transparent"
          animate={{
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Zellige pattern overlay */}
        <motion.div
          className="absolute inset-0 zellige-pattern opacity-20"
          style={{
            backgroundPosition: `${mousePosition.x}% ${mousePosition.y}%`
          }}
        />
        
        {/* Fumée froide effect */}
        <motion.div
          className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-ivory/10 via-transparent to-transparent"
          animate={{
            opacity: [0.2, 0.4, 0.2],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </motion.div>

      {/* Diptyque Content */}
      <motion.div 
        style={{ opacity }}
        className="relative z-10 container-max section-padding"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-screen">
          
          {/* Left side - Main & Matière */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: isVisible ? 1 : 0, x: isVisible ? 0 : -50 }}
            transition={{ duration: 1.2, delay: 0.8 }}
          >
            {/* Main gantée qui pare */}
            <div className="relative aspect-[4/3] bg-gradient-to-br from-tabac/20 via-anthracite/10 to-charcoal/20 rounded-lg overflow-hidden">
              {/* Masque zellige reveal */}
              <motion.div
                className="absolute inset-0 bg-charcoal"
                initial={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
                animate={{ clipPath: isVisible ? "polygon(0 0, 100% 0, 100% 100%, 0 100%)" : "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
                transition={{ duration: 1.5, delay: 1.2, ease: "easeOut" }}
              />
              
              {/* Main content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  className="text-center text-ivory"
                  animate={{ opacity: [0.8, 1, 0.8] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div className="w-32 h-32 mx-auto mb-6 bg-laiton/20 rounded-full flex items-center justify-center">
                    <Hand size={60} className="text-laiton" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-display font-semibold mb-2">
                    Geste Artisan
                  </h3>
                  <p className="text-ivory/80">Main experte qui pare</p>
                </motion.div>
              </div>

              {/* Reflets laiton */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-tr from-laiton/20 via-transparent to-champagne/10"
                animate={{
                  opacity: [0, 0.3, 0],
                  backgroundPosition: ['0% 0%', '100% 100%', '0% 0%']
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>

            {/* Macro sel qui tombe */}
            <motion.div
              className="absolute -bottom-8 -right-8 w-48 h-48 bg-gradient-to-br from-ivory/90 to-pierre/80 rounded-full"
              animate={{
                y: [0, -10, 0],
                scale: [1, 1.05, 1]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <Droplets size={40} className="text-charcoal mb-2" />
                  <p className="text-charcoal text-sm font-medium">Sel au ralenti</p>
                </div>
              </div>
              
              {/* Particules de sel */}
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-ivory rounded-full"
                  style={{
                    left: `${20 + i * 5}%`,
                    top: `${20 + Math.sin(i) * 30}%`
                  }}
                  animate={{
                    y: [0, 40, 80],
                    opacity: [0, 1, 0],
                    scale: [0.5, 1, 0.5]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    delay: i * 0.2,
                    ease: "easeOut"
                  }}
                />
              ))}
            </motion.div>
          </motion.div>

          {/* Right side - Titres */}
          <motion.div
            className="text-ivory lg:pl-8"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: isVisible ? 1 : 0, x: isVisible ? 0 : 50 }}
            transition={{ duration: 1.2, delay: 1 }}
          >
            {/* Main title with zellige reveal */}
            <motion.h1
              className="text-4xl md:text-6xl lg:text-hero font-display font-bold mb-6 leading-tight"
              initial={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
              animate={{ clipPath: isVisible ? "polygon(0 0, 100% 0, 100% 100%, 0 100%)" : "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
              transition={{ duration: 1.5, delay: 1.5, ease: "easeOut" }}
            >
              <span className="block">{t('process.hero.title')}</span>
              <motion.span 
                className="block text-gradient-gold text-shadow-gold"
                animate={{
                  textShadow: [
                    "0 0 15px rgba(184, 134, 11, 0.4)",
                    "0 0 25px rgba(184, 134, 11, 0.6)",
                    "0 0 15px rgba(184, 134, 11, 0.4)"
                  ]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                {t('process.hero.subtitle')}
              </motion.span>
            </motion.h1>

            {/* Voile de fumée reveal for subtitle */}
            <motion.div
              className="relative"
              initial={{ opacity: 0 }}
              animate={{ opacity: isVisible ? 1 : 0 }}
              transition={{ duration: 1, delay: 2.5 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-ivory/20 via-transparent to-ivory/10"
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 2, delay: 2.5, ease: "easeOut" }}
              />
              
              <p className="text-lg md:text-xl lg:text-2xl text-ivory/90 mb-12 leading-relaxed font-light">
                {t('process.hero.description')}
              </p>
            </motion.div>

            {/* Call to scroll */}
            <motion.div
              className="flex items-center space-x-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
              transition={{ duration: 0.6, delay: 3 }}
            >
              <span className="text-laiton font-medium">{t('process.hero.cta')}</span>
              <motion.div
                className="text-laiton"
                animate={{ 
                  y: [0, 5, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
              >
                <ChevronDown size={24} />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Floating craft elements */}
      <motion.div
        className="absolute top-1/4 left-12 w-3 h-3 bg-laiton/60 rounded-full"
        animate={{
          y: [0, -25, 0],
          opacity: [0.6, 1, 0.6],
          scale: [1, 1.3, 1]
        }}
        transition={{ duration: 5, repeat: Infinity, delay: 1, ease: "easeInOut" }}
      />
      
      <motion.div
        className="absolute bottom-1/3 right-16 w-2 h-2 bg-champagne/80 rounded-full"
        animate={{
          x: [0, 20, 0],
          opacity: [0.4, 0.9, 0.4]
        }}
        transition={{ duration: 6, repeat: Infinity, delay: 3, ease: "easeInOut" }}
      />

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-6 h-10 border-2 border-ivory/40 rounded-full flex justify-center">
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

export default ProcessHero;
