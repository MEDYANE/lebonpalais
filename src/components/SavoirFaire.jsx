import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { Wrench, Sparkles, FlaskConical, Clock } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation.jsx';

const SavoirFaireCard = ({ title, description, icon, index, isHovered, onHover }) => {
  return (
    <motion.div
      className="relative group cursor-pointer"
      onHoverStart={() => onHover(index)}
      onHoverEnd={() => onHover(null)}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {/* Card background with grain texture */}
      <motion.div
        className="relative bg-ivory border border-pierre/30 rounded-lg p-8 h-full grain-texture card-hover"
        animate={{
          backgroundColor: isHovered ? '#F7F3E9' : '#F8F6F0',
          borderColor: isHovered ? '#B8860B' : 'rgba(232, 230, 225, 0.3)',
          boxShadow: isHovered 
            ? '0 20px 40px rgba(47, 47, 47, 0.1)' 
            : '0 4px 12px rgba(47, 47, 47, 0.05)'
        }}
        transition={{ duration: 0.4 }}
      >
        {/* Light bias effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-laiton/10 via-transparent to-transparent rounded-lg"
          animate={{
            opacity: isHovered ? 1 : 0,
            backgroundPosition: isHovered ? '100% 0%' : '0% 100%'
          }}
          transition={{ duration: 0.6 }}
        />

        {/* Icon */}
        <motion.div
          className="relative mb-6"
          animate={{
            scale: isHovered ? 1.1 : 1,
            rotate: isHovered ? 5 : 0
          }}
          transition={{ duration: 0.4 }}
        >
          <div className="w-16 h-16 bg-gradient-to-br from-laiton/20 to-champagne/20 rounded-full flex items-center justify-center relative">
            {icon}
            
            {/* Micro-gravure illumination */}
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-laiton/30"
              animate={{
                borderColor: isHovered ? '#B8860B' : 'rgba(184, 134, 11, 0.3)',
                boxShadow: isHovered 
                  ? '0 0 20px rgba(184, 134, 11, 0.3), inset 0 0 10px rgba(184, 134, 11, 0.1)' 
                  : '0 0 0 rgba(184, 134, 11, 0)'
              }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </motion.div>

        {/* Content */}
        <div className="relative z-10">
          <motion.h3
            className="text-xl md:text-2xl font-display font-semibold text-charcoal mb-4"
            animate={{
              color: isHovered ? '#2F2F2F' : '#2F2F2F',
              textShadow: isHovered ? '0 0 10px rgba(184, 134, 11, 0.2)' : '0 0 0 rgba(184, 134, 11, 0)'
            }}
            transition={{ duration: 0.4 }}
          >
            {title}
          </motion.h3>
          
          <motion.p
            className="text-charcoal/70 leading-relaxed"
            animate={{
              opacity: isHovered ? 1 : 0.8
            }}
            transition={{ duration: 0.4 }}
          >
            {description}
          </motion.p>
        </div>

        {/* Decorative corner */}
        <motion.div
          className="absolute top-4 right-4 w-8 h-8 border-l border-b border-laiton/20"
          animate={{
            borderColor: isHovered ? '#B8860B' : 'rgba(184, 134, 11, 0.2)',
            scale: isHovered ? 1.2 : 1
          }}
          transition={{ duration: 0.4 }}
        />
      </motion.div>
    </motion.div>
  );
};

const SavoirFaire = () => {
  const sectionRef = useRef(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const { t } = useTranslation();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  const savoirFaireItems = [
    {
      title: t('savoirFaire.items.traditional.title'),
      description: t('savoirFaire.items.traditional.description'),
      icon: <Wrench size={24} className="text-laiton" />
    },
    {
      title: t('savoirFaire.items.halal.title'),
      description: t('savoirFaire.items.halal.description'),
      icon: <Sparkles size={24} className="text-olive" />
    },
    {
      title: t('savoirFaire.items.innovation.title'),
      description: t('savoirFaire.items.innovation.description'),
      icon: <FlaskConical size={24} className="text-tabac" />
    },
    {
      title: t('savoirFaire.items.aging.title'),
      description: t('savoirFaire.items.aging.description'),
      icon: <Clock size={24} className="text-champagne" />
    }
  ];

  return (
    <section 
      ref={sectionRef}
      id="savoir-faire"
      className="relative py-24 bg-gradient-to-b from-pierre via-ivory to-creme overflow-hidden"
    >
      {/* Background with parallax */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 zellige-pattern opacity-20"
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
          <motion.h2
            className="text-3xl md:text-4xl lg:text-display font-display font-bold text-charcoal mb-6"
            animate={{
              textShadow: "0 0 20px rgba(184, 134, 11, 0.1)"
            }}
          >
            {t('savoirFaire.title')}
          </motion.h2>
          
          <motion.p
            className="text-lg md:text-xl text-charcoal/80 max-w-3xl mx-auto leading-relaxed mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {t('savoirFaire.description')}
          </motion.p>
          
          <motion.div
            className="w-24 h-1 bg-laiton mx-auto"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          />
        </motion.div>

        {/* Cards grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          {savoirFaireItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <SavoirFaireCard
                {...item}
                index={index}
                isHovered={hoveredCard === index}
                onHover={setHoveredCard}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Main visual - Artisan at work */}
        <motion.div
          className="mt-20 relative"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="aspect-[16/9] lg:aspect-[21/9] bg-gradient-to-br from-charcoal via-tabac to-anthracite rounded-xl overflow-hidden grain-texture">
            {/* Master craftsman lighting effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-laiton/20 via-champagne/10 to-transparent"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            
            {/* Content overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                className="text-center text-ivory"
                animate={{ opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="w-24 h-24 mx-auto mb-6 bg-laiton/20 rounded-full flex items-center justify-center">
                  <Wrench size={40} className="text-laiton" />
                </div>
                <h3 className="text-2xl md:text-3xl font-display font-semibold mb-2">
                  Maître Artisan
                </h3>
                <p className="text-ivory/80">Plan serré, lumière d'atelier</p>
              </motion.div>
            </div>

            {/* Floating craft elements */}
            <motion.div
              className="absolute top-1/4 left-1/4 w-4 h-4 bg-laiton/60 rounded-full"
              animate={{
                y: [0, -20, 0],
                opacity: [0.6, 1, 0.6],
                scale: [1, 1.2, 1]
              }}
              transition={{ duration: 4, repeat: Infinity, delay: 1 }}
            />
            
            <motion.div
              className="absolute bottom-1/3 right-1/3 w-2 h-2 bg-champagne/80 rounded-full"
              animate={{
                x: [0, 15, 0],
                opacity: [0.4, 0.9, 0.4]
              }}
              transition={{ duration: 5, repeat: Infinity, delay: 2 }}
            />
          </div>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <motion.div
        className="absolute top-20 right-10 w-32 h-32 border border-laiton/10 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      
      <motion.div
        className="absolute bottom-20 left-10 w-2 h-2 bg-safran rounded-full"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.5, 1, 0.5]
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
    </section>
  );
};

export default SavoirFaire;
