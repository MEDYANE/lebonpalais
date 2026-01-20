import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { ChefHat, Sparkles, FlaskConical, Clock } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation.jsx';
import charcuterieEmoji from '../assets/images/emojicharcuterie.webp';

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
        className="relative bg-black-light border border-pierre/30 rounded-lg p-8 h-full grain-texture card-hover"
        animate={{
          backgroundColor: isHovered ? '#1a1a1a' : '#1a1a1a',
          borderColor: isHovered ? '#DC143C' : 'rgba(26, 26, 26, 0.3)',
          boxShadow: isHovered
            ? '0 20px 40px rgba(26, 26, 26, 0.1)'
            : '0 4px 12px rgba(26, 26, 26, 0.05)'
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
          </div>
        </motion.div>

        {/* Content */}
        <div className="relative z-10">
          <motion.h3
            className="text-xl md:text-2xl font-display font-semibold text-white mb-4"
            animate={{
              color: isHovered ? '#1a1a1a' : '#1a1a1a',
              textShadow: isHovered ? '0 0 10px rgba(220, 20, 60, 0.2)' : '0 0 0 rgba(220, 20, 60, 0)'
            }}
            transition={{ duration: 0.4 }}
          >
            {title}
          </motion.h3>

          <motion.p
            className="text-white/70 leading-relaxed"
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
          className="absolute top-4 right-4 w-8 h-8 border-l border-b border-red/20"
          animate={{
            borderColor: isHovered ? '#DC143C' : 'rgba(220, 20, 60, 0.2)',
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
      icon: <img src={charcuterieEmoji} alt="Charcuterie" className="w-6 h-6" />
    },
    {
      title: t('savoirFaire.items.halal.title'),
      description: t('savoirFaire.items.halal.description'),
      icon: <Sparkles size={24} className="text-red-dark" />
    },
    {
      title: t('savoirFaire.items.innovation.title'),
      description: t('savoirFaire.items.innovation.description'),
      icon: <FlaskConical size={24} className="text-white" />
    },
    {
      title: t('savoirFaire.items.aging.title'),
      description: t('savoirFaire.items.aging.description'),
      icon: <Clock size={24} className="text-red" />
    }
  ];

  return (
    <section
      ref={sectionRef}
      id="savoir-faire"
      className="relative py-24 bg-gradient-to-b from-charcoal via-ivory to-black-light overflow-hidden"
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
            className="text-3xl md:text-4xl lg:text-display font-display font-bold text-white mb-6"
            animate={{
              textShadow: "0 0 20px rgba(220, 20, 60, 0.1)"
            }}
          >
            {t('savoirFaire.title')}
          </motion.h2>

          <motion.p
            className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {t('savoirFaire.description')}
          </motion.p>

          <motion.div
            className="w-24 h-1 bg-red mx-auto"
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
        </motion.div>
      </div>

      {/* Decorative elements */}
      <motion.div
        className="absolute top-20 right-10 w-32 h-32 border border-red/10 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        className="absolute bottom-20 left-10 w-2 h-2 bg-red-light rounded-full"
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
