import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation.jsx';
import logoImg from '../assets/images/logo.webp';

const HeroSection = () => {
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
      id="histoire"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grain-texture"
      onMouseMove={handleMouseMove}
    >
      {/* Background with parallax */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 w-full h-[120%] bg-gradient-to-br from-black via-black-light to-charcoal"
      >
        {/* Artisan background image placeholder */}
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/20 via-transparent to-charcoal/10" />

        {/* Zellige pattern overlay */}
        <motion.div
          className="absolute inset-0 zellige-pattern"
          style={{
            backgroundPosition: `${mousePosition.x}% ${mousePosition.y}%`
          }}
        />

        {/* Smoke effect */}
        <motion.div
          className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-black/60 via-black/20 to-transparent"
          animate={{
            opacity: [0.3, 0.6, 0.3],
            scale: [1, 1.05, 1]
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
          {/* Logo */}
          <motion.div
            className="flex justify-center mb-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0.8 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <motion.img
              src={logoImg}
              alt="Le Bon Palais Logo"
              className="h-20 w-auto md:h-24"
              animate={{
                filter: [
                  "drop-shadow(0 0 15px rgba(220, 20, 60, 0.5))",
                  "drop-shadow(0 0 25px rgba(220, 20, 60, 0.7))",
                  "drop-shadow(0 0 15px rgba(220, 20, 60, 0.5))"
                ]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>

          {/* Main heading with zellige reveal effect */}
          <motion.h1
            className="text-4xl md:text-6xl lg:text-hero font-display font-bold text-white mb-6 leading-tight"
            initial={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
            animate={{ clipPath: isVisible ? "polygon(0 0, 100% 0, 100% 100%, 0 100%)" : "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
            transition={{ duration: 1.5, delay: 1, ease: "easeOut" }}
          >
            <span className="block">{t('hero.title')}</span>
            <motion.span
              className="block text-gradient-gold text-shadow-gold"
              animate={{
                textShadow: [
                  "0 0 10px rgba(220, 20, 60, 0.5)",
                  "0 0 20px rgba(220, 20, 60, 0.7)",
                  "0 0 10px rgba(220, 20, 60, 0.5)"
                ]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              {t('hero.subtitle')}
            </motion.span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-lg md:text-xl lg:text-2xl text-white/80 mb-12 max-w-4xl mx-auto leading-relaxed font-light"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
            transition={{ duration: 0.8, delay: 2 }}
          >
            {t('hero.description')}
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
            transition={{ duration: 0.6, delay: 2.5 }}
          >
            <motion.a
              href="#frise"
              className="inline-flex items-center btn-secondary group"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 10px 30px rgba(220, 20, 60, 0.4)"
              }}
              whileTap={{ scale: 0.98 }}
            >
              <span>{t('hero.cta')}</span>
              <motion.div
                className="ml-2"
                animate={{ y: [0, 3, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <ChevronDown size={20} />
              </motion.div>
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Floating elements */}
        <motion.div
          className="absolute top-1/4 left-10 w-2 h-2 bg-red rounded-full opacity-60"
          animate={{
            y: [0, -20, 0],
            opacity: [0.6, 1, 0.6]
          }}
          transition={{ duration: 4, repeat: Infinity, delay: 1 }}
        />

        <motion.div
          className="absolute top-1/3 right-16 w-1 h-1 bg-red-light rounded-full opacity-40"
          animate={{
            y: [0, -15, 0],
            x: [0, 10, 0],
            opacity: [0.4, 0.8, 0.4]
          }}
          transition={{ duration: 5, repeat: Infinity, delay: 2 }}
        />

        <motion.div
          className="absolute bottom-1/4 left-1/4 w-3 h-3 border border-red/30 rounded-full"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>

      {/* Cursor magnifier effect (desktop only) */}
      <motion.div
        className="hidden lg:block absolute pointer-events-none z-20 w-32 h-32 border border-red/30 rounded-full"
        style={{
          left: mousePosition.x + '%',
          top: mousePosition.y + '%',
          x: '-50%',
          y: '-50%'
        }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-6 h-10 border-2 border-charcoal/30 rounded-full flex justify-center">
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

export default HeroSection;
