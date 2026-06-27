import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { Calculator, Heart, ArrowRight } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation.jsx';
import logoImg from '../assets/images/logo.webp';

const CTASection = () => {
  const sectionRef = useRef(null);
  const [hoveredSide, setHoveredSide] = useState(null);
  const { t } = useTranslation();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  return (
    <section
      ref={sectionRef}
      id="cta"
      className="relative py-24 bg-gradient-to-b from-charcoal via-creme to-black-light overflow-hidden"
    >
      {/* Background with parallax */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 zellige-pattern opacity-10"
      />

      <div className="container-max section-padding">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Logo */}
          <motion.div
            className="flex justify-center mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <motion.img
              src={logoImg}
              alt="Le Bon Palais Logo"
              className="h-16 w-auto"
              whileHover={{
                filter: "drop-shadow(0 0 20px rgba(220, 20, 60, 0.4))",
                scale: 1.05
              }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>

          <h2 className="text-3xl md:text-4xl lg:text-display font-display font-bold text-white mb-6">
            {t('cta.title')}
          </h2>
          <div className="w-24 h-1 bg-red mx-auto" />
        </motion.div>

        {/* Split view with magnetic attraction */}
        <motion.div
          className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-0"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Professionals Side */}
          <motion.div
            className="relative group cursor-pointer"
            onHoverStart={() => setHoveredSide('pro')}
            onHoverEnd={() => setHoveredSide(null)}
            animate={{
              scale: hoveredSide === 'pro' ? 1.02 : hoveredSide === 'gourmet' ? 0.98 : 1,
              filter: hoveredSide === 'gourmet' ? 'saturate(0.7) brightness(0.9)' : 'saturate(1) brightness(1)'
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="relative h-96 lg:h-[500px] bg-gradient-to-br from-charcoal via-tabac to-anthracite rounded-l-xl lg:rounded-r-none rounded-xl overflow-hidden grain-texture">
              {/* Professional atmosphere overlay */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-laiton/20 via-champagne/10 to-transparent"
                animate={{
                  opacity: hoveredSide === 'pro' ? 0.8 : 0.5,
                  backgroundPosition: hoveredSide === 'pro' ? '100% 0%' : '0% 100%'
                }}
                transition={{ duration: 0.8 }}
              />

              {/* Enhanced layer with geometric pattern */}
              <motion.div
                className="absolute inset-0 opacity-30"
                animate={{
                  opacity: hoveredSide === 'pro' ? 0.5 : 0.3,
                }}
                transition={{ duration: 0.8 }}
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-laiton/15 to-champagne/10" />
                <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-laiton/20 to-transparent rounded-bl-full" />
                <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-gradient-to-tr from-champagne/15 to-transparent rounded-tr-full" />
              </motion.div>

              {/* Content */}
              <div className="absolute inset-0 p-8 lg:p-12 flex flex-col justify-center text-white">
                <motion.div
                  animate={{
                    y: hoveredSide === 'pro' ? -10 : 0,
                    scale: hoveredSide === 'pro' ? 1.05 : 1
                  }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="w-16 h-16 bg-red/20 rounded-full flex items-center justify-center mb-6">
                    <Calculator size={28} className="text-red" />
                  </div>

                  <h3 className="text-2xl md:text-3xl font-display font-bold mb-4">
                    {t('cta.pro.title')}
                  </h3>

                  <p className="text-white/80 mb-8 leading-relaxed">
                    {t('cta.pro.description')}
                  </p>

                  <motion.button
                    className="inline-flex items-center bg-red hover:bg-red/90 text-white px-8 py-4 rounded-sm font-medium transition-all duration-300 group"
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0 10px 30px rgba(220, 20, 60, 0.3)"
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>{t('cta.pro.button')}</span>
                    <motion.div
                      className="ml-3"
                      animate={{ x: hoveredSide === 'pro' ? 5 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ArrowRight size={20} />
                    </motion.div>
                  </motion.button>
                </motion.div>

                {/* Infographic overlay */}
                <motion.div
                  className="absolute top-8 right-8 opacity-30"
                  animate={{
                    opacity: hoveredSide === 'pro' ? 0.6 : 0.3,
                    scale: hoveredSide === 'pro' ? 1.1 : 1
                  }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="bg-red/20 p-2 rounded text-center">
                      <div className="font-bold">125g</div>
                      <div>Portion</div>
                    </div>
                    <div className="bg-red-light/20 p-2 rounded text-center">
                      <div className="font-bold">€8.50</div>
                      <div>Coût</div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Decorative planche de dégustation */}
              <motion.div
                className="absolute bottom-8 left-8 right-8 h-16 bg-gradient-to-r from-tabac/40 to-anthracite/40 rounded backdrop-blur-sm"
                animate={{
                  opacity: hoveredSide === 'pro' ? 1 : 0.7,
                  y: hoveredSide === 'pro' ? 0 : 10
                }}
                transition={{ duration: 0.4 }}
              >
                <div className="flex items-center justify-center h-full space-x-4 text-white/60">
                  <div className="w-8 h-2 bg-red/60 rounded" />
                  <div className="w-6 h-2 bg-black-light/60 rounded" />
                  <div className="w-10 h-2 bg-black-dark/60 rounded" />
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Gourmets Side */}
          <motion.div
            className="relative group cursor-pointer"
            onHoverStart={() => setHoveredSide('gourmet')}
            onHoverEnd={() => setHoveredSide(null)}
            animate={{
              scale: hoveredSide === 'gourmet' ? 1.02 : hoveredSide === 'pro' ? 0.98 : 1,
              filter: hoveredSide === 'pro' ? 'saturate(0.7) brightness(0.9)' : 'saturate(1) brightness(1)'
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="relative h-96 lg:h-[500px] bg-gradient-to-br from-champagne via-lin to-cassé rounded-r-xl lg:rounded-l-none rounded-xl overflow-hidden grain-texture">
              {/* Golden hour lighting */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-bl from-safran/30 via-champagne/20 to-laiton/10"
                animate={{
                  opacity: hoveredSide === 'gourmet' ? 0.9 : 0.6,
                  backgroundPosition: hoveredSide === 'gourmet' ? '0% 100%' : '100% 0%'
                }}
                transition={{ duration: 0.8 }}
              />

              {/* Enhanced layer with geometric pattern */}
              <motion.div
                className="absolute inset-0 opacity-25"
                animate={{
                  opacity: hoveredSide === 'gourmet' ? 0.4 : 0.25,
                }}
                transition={{ duration: 0.8 }}
              >
                <div className="absolute inset-0 bg-gradient-to-tl from-transparent via-safran/20 to-champagne/15" />
                <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-gradient-to-br from-safran/25 to-transparent rounded-br-full" />
                <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-gradient-to-tl from-laiton/20 to-transparent rounded-tl-full" />
                <div className="absolute top-1/2 left-1/2 w-1/4 h-1/4 bg-gradient-to-br from-champagne/30 to-transparent rounded-full transform -translate-x-1/2 -translate-y-1/2" />
              </motion.div>

              {/* Content */}
              <div className="absolute inset-0 p-8 lg:p-12 flex flex-col justify-center text-white">
                <motion.div
                  animate={{
                    y: hoveredSide === 'gourmet' ? -10 : 0,
                    scale: hoveredSide === 'gourmet' ? 1.05 : 1
                  }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="w-16 h-16 bg-red/20 rounded-full flex items-center justify-center mb-6">
                    <Heart size={28} className="text-red" />
                  </div>

                  <h3 className="text-2xl md:text-3xl font-display font-bold mb-4">
                    {t('cta.gourmet.title')}
                  </h3>

                  <p className="text-white/80 mb-8 leading-relaxed">
                    {t('cta.gourmet.description')}
                  </p>

                  <motion.button
                    className="inline-flex items-center bg-red hover:bg-red/90 text-white px-8 py-4 rounded-sm font-medium transition-all duration-300"
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0 10px 30px rgba(139, 0, 0, 0.3)"
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>{t('cta.gourmet.button')}</span>
                    <motion.div
                      className="ml-3"
                      animate={{ x: hoveredSide === 'gourmet' ? 5 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ArrowRight size={20} />
                    </motion.div>
                  </motion.button>
                </motion.div>

                {/* Noble textile decoration */}
                <motion.div
                  className="absolute top-8 right-8 opacity-40"
                  animate={{
                    opacity: hoveredSide === 'gourmet' ? 0.7 : 0.4,
                    rotate: hoveredSide === 'gourmet' ? 5 : 0
                  }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-laiton/20 to-champagne/20 rounded-full flex items-center justify-center">
                    <span className="text-2xl">🍽️</span>
                  </div>
                </motion.div>
              </div>

              {/* Table dressée sans alcool */}
              <motion.div
                className="absolute bottom-8 left-8 right-8 h-16 bg-gradient-to-r from-black-light/60 to-champagne/40 rounded backdrop-blur-sm"
                animate={{
                  opacity: hoveredSide === 'gourmet' ? 1 : 0.7,
                  y: hoveredSide === 'gourmet' ? 0 : 10
                }}
                transition={{ duration: 0.4 }}
              >
                <div className="flex items-center justify-center h-full space-x-3 text-white/60">
                  <div className="w-3 h-3 bg-red/40 rounded-full" />
                  <div className="w-8 h-1 bg-black-light/40 rounded" />
                  <div className="w-3 h-3 bg-red-light/60 rounded-full" />
                  <div className="w-6 h-1 bg-red/40 rounded" />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

      </div>

      {/* Floating elements */}
      <motion.div
        className="absolute top-1/4 left-12 w-4 h-4 bg-red/30 rounded-full"
        animate={{
          y: [0, -20, 0],
          opacity: [0.3, 0.7, 0.3],
          scale: [1, 1.3, 1]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute bottom-1/4 right-16 w-2 h-2 bg-red-light/60 rounded-full"
        animate={{
          x: [0, 15, 0],
          opacity: [0.6, 1, 0.6]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
    </section>
  );
};

export default CTASection;
