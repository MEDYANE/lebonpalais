import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { Gem, Leaf, Search, MapPin, Sparkles, ChefHat } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation.jsx';

const ValueCard = ({ title, description, icon, index, isHovered, onHover }) => {
  return (
    <motion.div
      className="relative group cursor-pointer"
      onHoverStart={() => onHover(index)}
      onHoverEnd={() => onHover(null)}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true, margin: "-50px" }}
    >
      {/* Joaillière card styling */}
      <motion.div
        className="relative bg-gradient-to-br from-black-light to-black-light border rounded-lg p-6 h-full grain-texture overflow-hidden"
        animate={{
          borderColor: isHovered ? '#DC143C' : 'rgba(26, 26, 26, 0.4)',
          backgroundColor: isHovered ? '#1a1a1a' : '#1a1a1a',
          boxShadow: isHovered
            ? '0 15px 35px rgba(26, 26, 26, 0.12), 0 5px 15px rgba(220, 20, 60, 0.1)'
            : '0 4px 12px rgba(26, 26, 26, 0.06)',
          y: isHovered ? -4 : 0
        }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        {/* Paper grain reaction to light */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-laiton/5 via-transparent to-champagne/5"
          animate={{
            opacity: isHovered ? 1 : 0,
            backgroundPosition: isHovered ? '100% 100%' : '0% 0%'
          }}
          transition={{ duration: 0.8 }}
        />

        {/* Micro-gravure illumination */}
        <motion.div
          className="absolute top-4 right-4 w-8 h-8 rounded-full border-2"
          animate={{
            borderColor: isHovered ? '#DC143C' : 'rgba(220, 20, 60, 0.2)',
            boxShadow: isHovered
              ? '0 0 15px rgba(220, 20, 60, 0.3)'
              : '0 0 0 rgba(220, 20, 60, 0)',
            scale: isHovered ? 1.1 : 1
          }}
          transition={{ duration: 0.4 }}
        >
          <motion.div
            className="absolute inset-1 rounded-full bg-red/10"
            animate={{
              opacity: isHovered ? 1 : 0
            }}
            transition={{ duration: 0.4 }}
          />
        </motion.div>

        {/* Icon */}
        <motion.div
          className="mb-4 relative"
          animate={{
            scale: isHovered ? 1.05 : 1,
            rotate: isHovered ? 2 : 0
          }}
          transition={{ duration: 0.4 }}
        >
          <div className="w-12 h-12 bg-gradient-to-br from-laiton/15 to-champagne/15 rounded-full flex items-center justify-center relative">
            {icon}

            {/* Halo effect */}
            <motion.div
              className="absolute inset-0 rounded-full"
              animate={{
                boxShadow: isHovered
                  ? '0 0 20px rgba(220, 20, 60, 0.2), inset 0 0 10px rgba(220, 20, 60, 0.1)'
                  : '0 0 0 rgba(220, 20, 60, 0)'
              }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </motion.div>

        {/* Content */}
        <div className="relative z-10">
          <motion.h3
            className="text-lg md:text-xl font-display font-semibold text-white mb-3"
            animate={{
              color: isHovered ? '#1a1a1a' : '#1a1a1a',
              textShadow: isHovered ? '0 0 8px rgba(220, 20, 60, 0.15)' : '0 0 0 rgba(220, 20, 60, 0)'
            }}
            transition={{ duration: 0.4 }}
          >
            {title}
          </motion.h3>

          <motion.p
            className="text-white/70 text-sm leading-relaxed"
            animate={{
              opacity: isHovered ? 1 : 0.85
            }}
            transition={{ duration: 0.4 }}
          >
            {description}
          </motion.p>
        </div>

        {/* Decorative corner pattern */}
        <motion.div
          className="absolute bottom-4 left-4 w-6 h-6"
          animate={{
            opacity: isHovered ? 1 : 0.3
          }}
          transition={{ duration: 0.4 }}
        >
          <div className="w-full h-full border-l-2 border-b-2 border-red/30 rounded-bl" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

const ValuesSection = () => {
  const sectionRef = useRef(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const { t } = useTranslation();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  const values = [
    {
      title: t('values.items.premium.title'),
      description: t('values.items.premium.description'),
      icon: <Gem size={20} className="text-red" />
    },
    {
      title: t('values.items.natural.title'),
      description: t('values.items.natural.description'),
      icon: <Leaf size={20} className="text-red-dark" />
    },
    {
      title: t('values.items.quality.title'),
      description: t('values.items.quality.description'),
      icon: <Search size={20} className="text-white" />
    },
    {
      title: t('values.items.european.title'),
      description: t('values.items.european.description'),
      icon: <MapPin size={20} className="text-red-light" />
    },
    {
      title: t('values.items.halal.title'),
      description: t('values.items.halal.description'),
      icon: <Sparkles size={20} className="text-red-dark" />
    },
    {
      title: t('values.items.artisanal.title'),
      description: t('values.items.artisanal.description'),
      icon: <ChefHat size={20} className="text-red" />
    }
  ];

  return (
    <section
      ref={sectionRef}
      id="valeurs"
      className="relative py-24 bg-gradient-to-b from-black-light via-ivory to-charcoal overflow-hidden"
    >
      {/* Background with parallax */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0"
      >
        {/* Marble and brass decoration */}
        <div className="absolute inset-0 bg-gradient-to-br from-black-light via-creme to-charcoal opacity-60" />
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-laiton/5 to-transparent" />

        {/* Zellige pattern */}
        <motion.div
          className="absolute inset-0 zellige-pattern opacity-15"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%', '0% 0%']
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>

      <div className="container-max section-padding relative z-10">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2
            className="text-3xl md:text-4xl lg:text-display font-display font-bold text-white mb-6"
            animate={{
              textShadow: "0 0 25px rgba(220, 20, 60, 0.1)"
            }}
          >
            {t('values.title')}
          </motion.h2>

          <motion.div
            className="w-24 h-1 bg-red mx-auto"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          />
        </motion.div>

        {/* Values grid - Joaillière layout */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          {values.map((value, index) => (
            <ValueCard
              key={index}
              {...value}
              index={index}
              isHovered={hoveredCard === index}
              onHover={setHoveredCard}
            />
          ))}
        </motion.div>

      </div>

      {/* Decorative elements */}
      <motion.div
        className="absolute top-1/4 left-8 w-3 h-3 bg-red/40 rounded-full"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.4, 0.8, 0.4]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute bottom-1/3 right-12 w-16 h-16 border border-red-light/20 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />

      {/* Subtle brass reflection at bottom */}
      <motion.div
        className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-laiton/30 to-transparent"
        animate={{
          opacity: [0.3, 0.7, 0.3],
          scaleX: [0.8, 1.2, 0.8]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
    </section>
  );
};

export default ValuesSection;
