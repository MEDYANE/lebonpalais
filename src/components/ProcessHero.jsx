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
          className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-black-light/10 via-transparent to-transparent"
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
        <div className="flex flex-col items-center justify-center min-h-screen text-center">

          {/* Centered Content */}
          <motion.div
            className="text-white"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 50 }}
            transition={{ duration: 1.2, delay: 0.8 }}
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
                    "0 0 15px rgba(220, 20, 60, 0.4)",
                    "0 0 25px rgba(220, 20, 60, 0.6)",
                    "0 0 15px rgba(220, 20, 60, 0.4)"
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
                className="absolute inset-0 bg-gradient-to-r from-black-light/20 via-transparent to-black-light/10"
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 2, delay: 2.5, ease: "easeOut" }}
              />

              <p className="text-lg md:text-xl lg:text-2xl text-white/90 mb-12 leading-relaxed font-light">
                {t('process.hero.description')}
              </p>
            </motion.div>

            {/* Call to scroll */}
            <motion.div
              className="flex items-center justify-center space-x-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
              transition={{ duration: 0.6, delay: 3 }}
            >
              <span className="text-red font-medium">{t('process.hero.cta')}</span>
              <motion.div
                className="text-red"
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
        className="absolute top-1/4 left-12 w-3 h-3 bg-red/60 rounded-full"
        animate={{
          y: [0, -25, 0],
          opacity: [0.6, 1, 0.6],
          scale: [1, 1.3, 1]
        }}
        transition={{ duration: 5, repeat: Infinity, delay: 1, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute bottom-1/3 right-16 w-2 h-2 bg-red-light/80 rounded-full"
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
            className="w-1 h-3 bg-red rounded-full mt-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default ProcessHero;
