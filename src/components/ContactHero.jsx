import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { MessageCircle, Phone, Mail } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation.jsx';

const ContactHero = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [doorOpen, setDoorOpen] = useState(false);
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
      // Animation porte qui s'entrouvre
      setTimeout(() => setDoorOpen(true), 1500);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="contact-hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grain-texture"
    >
      {/* Background - Variante A: Atelier Noir & Or */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 w-full h-[120%] bg-gradient-to-br from-charcoal via-tabac to-anthracite"
      >
        {/* Halo laiton */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-laiton/15 via-champagne/8 to-transparent"
          animate={{
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Zellige pattern */}
        <div className="absolute inset-0 zellige-pattern opacity-20" />
        
        {/* Voile de fumée au sol */}
        <motion.div
          className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black-light/20 via-ivory/5 to-transparent"
          animate={{
            opacity: [0.2, 0.4, 0.2],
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
        className="relative z-10 container-max section-padding"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-screen">
          
          {/* Left side - Porte d'atelier */}
          <motion.div
            className="relative order-2 lg:order-1"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: isVisible ? 1 : 0, x: isVisible ? 0 : -50 }}
            transition={{ duration: 1.2, delay: 0.8 }}
          >
            {/* Porte d'atelier */}
            <div className="relative aspect-[3/4] bg-gradient-to-br from-tabac/30 via-anthracite/20 to-charcoal/30 rounded-xl overflow-hidden">
              {/* Lumière rasante */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-laiton/20 via-champagne/10 to-transparent"
                animate={{
                  opacity: doorOpen ? 0.8 : 0.5,
                  backgroundPosition: doorOpen ? '100% 0%' : '0% 100%'
                }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
              
              {/* Porte entrouverte effect */}
              <motion.div
                className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-black-light/80 via-creme/60 to-transparent"
                initial={{ x: '100%' }}
                animate={{ x: doorOpen ? '0%' : '100%' }}
                transition={{ duration: 1.5, delay: 1.5, ease: "easeOut" }}
              />
              
              {/* Atelier content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  className="text-center text-white"
                  animate={{ 
                    opacity: doorOpen ? [0.9, 1, 0.9] : 0.8,
                    scale: doorOpen ? 1.05 : 1
                  }}
                  transition={{ 
                    opacity: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                    scale: { duration: 1.5 }
                  }}
                >
                  <div className="w-24 h-24 mx-auto mb-6 bg-red/20 rounded-full flex items-center justify-center">
                    <MessageCircle size={40} className="text-red" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-display font-semibold mb-2">
                    {t('contact.hero.workshop') || 'Notre Atelier'}
                  </h3>
                  <p className="text-white/80">
                    {t('contact.hero.welcome') || 'Porte ouverte sur l\'artisanat'}
                  </p>
                </motion.div>
              </div>

              {/* Outil poli (plan de travail) */}
              <motion.div
                className="absolute bottom-8 left-8 w-16 h-2 bg-gradient-to-r from-transparent via-ivory/60 to-transparent rounded-full"
                animate={{
                  opacity: doorOpen ? [0, 1, 0] : 0,
                  x: doorOpen ? [0, 30, 0] : 0
                }}
                transition={{ duration: 3, repeat: doorOpen ? Infinity : 0 }}
              />
            </div>
          </motion.div>

          {/* Right side - Titres */}
          <motion.div
            className="order-1 lg:order-2 text-white text-center lg:text-left"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: isVisible ? 1 : 0, x: isVisible ? 0 : 50 }}
            transition={{ duration: 1.2, delay: 1 }}
          >
            {/* Main title */}
            <motion.h1
              className="text-4xl md:text-6xl lg:text-hero font-display font-bold mb-8 leading-tight"
              initial={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
              animate={{ clipPath: isVisible ? "polygon(0 0, 100% 0, 100% 100%, 0 100%)" : "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
              transition={{ duration: 1.5, delay: 1.5, ease: "easeOut" }}
            >
              <span className="block text-gradient-gold text-shadow-gold">
                {t('contact.hero.title')}
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              className="text-lg md:text-xl lg:text-2xl text-white/90 mb-12 leading-relaxed font-light"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
              transition={{ duration: 0.8, delay: 2.2 }}
            >
              {t('contact.hero.description')}
            </motion.p>

            {/* Quick contact options */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
              transition={{ duration: 0.8, delay: 2.6 }}
            >
              {[
                { icon: <Phone size={20} />, text: t('contact.hero.quickPhone') || 'Appel direct', color: 'text-red' },
                { icon: <Mail size={20} />, text: t('contact.hero.quickEmail') || 'Email rapide', color: 'text-red-light' },
                { icon: <MessageCircle size={20} />, text: t('contact.hero.quickChat') || 'Chat en direct', color: 'text-red-dark' }
              ].map((option, index) => (
                <motion.div
                  key={index}
                  className="flex items-center space-x-3 bg-black-light/10 backdrop-blur-sm border border-ivory/20 rounded-full px-4 py-2"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 2.8 + index * 0.1 }}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 4px 20px rgba(220, 20, 60, 0.2)"
                  }}
                >
                  <span className={option.color}>{option.icon}</span>
                  <span className="text-white font-medium text-sm">{option.text}</span>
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
                <span>{t('contact.hero.cta.form') || 'Nous contacter'}</span>
              </motion.button>
              
              <motion.button
                className="btn-secondary group"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 10px 30px rgba(220, 20, 60, 0.2)"
                }}
                whileTap={{ scale: 0.98 }}
              >
                <span>{t('contact.hero.cta.visit') || 'Visiter l\'atelier'}</span>
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Floating elements */}
      <motion.div
        className="absolute top-1/4 right-12 w-3 h-3 bg-red/50 rounded-full"
        animate={{
          y: [0, -20, 0],
          opacity: [0.5, 1, 0.5],
          scale: [1, 1.3, 1]
        }}
        transition={{ duration: 4, repeat: Infinity, delay: 2, ease: "easeInOut" }}
      />
      
      <motion.div
        className="absolute bottom-1/3 left-16 w-2 h-2 bg-red-light/70 rounded-full"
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

export default ContactHero;
