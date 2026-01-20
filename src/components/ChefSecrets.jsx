import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { Award, Heart, ChefHat, Quote } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation.jsx';

const ChefCard = ({ chef, index, isHovered, onHover }) => {
  const { t } = useTranslation();

  return (
    <motion.div
      className="relative group"
      onHoverStart={() => onHover(index)}
      onHoverEnd={() => onHover(null)}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -8 }}
    >
      <motion.div
        className="relative bg-gradient-to-br from-black-light to-black-light border border-pierre/30 rounded-xl p-8 grain-texture overflow-hidden h-full"
        animate={{
          borderColor: isHovered ? '#DC143C' : 'rgba(26, 26, 26, 0.3)',
          backgroundColor: isHovered ? '#1a1a1a' : '#1a1a1a',
          boxShadow: isHovered
            ? '0 20px 40px rgba(26, 26, 26, 0.1), 0 8px 16px rgba(220, 20, 60, 0.1)'
            : '0 4px 12px rgba(26, 26, 26, 0.05)'
        }}
        transition={{ duration: 0.4 }}
      >
        {/* Background pattern */}
        <motion.div
          className="absolute inset-0 zellige-pattern opacity-8"
          animate={{
            backgroundPosition: isHovered ? '100% 100%' : '0% 0%'
          }}
          transition={{ duration: 2 }}
        />

        {/* Chef portrait */}
        <motion.div
          className="relative mb-6"
          animate={{
            scale: isHovered ? 1.05 : 1
          }}
          transition={{ duration: 0.4 }}
        >
          <div className="w-24 h-24 bg-gradient-to-br from-charcoal via-tabac to-anthracite rounded-full flex items-center justify-center mx-auto relative">
            <ChefHat size={40} className="text-red" />

            {/* Chef specialty badge */}
            <motion.div
              className={`absolute -bottom-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center ${chef.specialty === 'etoile' ? 'bg-red-light' : 'bg-red-dark'
                }`}
              animate={{
                scale: isHovered ? 1.1 : 1,
                boxShadow: isHovered
                  ? '0 0 15px rgba(220, 20, 60, 0.4)'
                  : '0 0 0 rgba(220, 20, 60, 0)'
              }}
              transition={{ duration: 0.4 }}
            >
              {chef.specialty === 'etoile' ? (
                <Award size={16} className="text-white" />
              ) : (
                <Heart size={16} className="text-white" />
              )}
            </motion.div>
          </div>
        </motion.div>

        {/* Chef info */}
        <div className="text-center relative z-10">
          <motion.h3
            className="text-xl md:text-2xl font-display font-bold text-white mb-2"
            animate={{
              textShadow: isHovered ? '0 0 10px rgba(220, 20, 60, 0.2)' : '0 0 0 rgba(220, 20, 60, 0)'
            }}
            transition={{ duration: 0.4 }}
          >
            {chef.name}
          </motion.h3>

          <motion.p
            className="text-red font-medium mb-4"
            animate={{
              opacity: isHovered ? 1 : 0.8
            }}
            transition={{ duration: 0.4 }}
          >
            {chef.title}
          </motion.p>

          {/* Quote */}
          <motion.div
            className="relative mb-6"
            animate={{
              opacity: isHovered ? 1 : 0.9
            }}
            transition={{ duration: 0.4 }}
          >
            <Quote size={24} className="text-red/40 mx-auto mb-3" />
            <blockquote className="text-white/80 italic leading-relaxed text-sm">
              "{chef.quote}"
            </blockquote>
          </motion.div>

          {/* Specialties */}
          <div className="flex flex-wrap justify-center gap-2">
            {chef.specialties.map((specialty, i) => (
              <motion.span
                key={i}
                className="bg-red/10 text-red text-xs font-medium px-3 py-1 rounded-full"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: i * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                {specialty}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Decorative corner */}
        <motion.div
          className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2"
          animate={{
            borderColor: isHovered ? '#DC143C' : 'rgba(220, 20, 60, 0.2)'
          }}
          transition={{ duration: 0.4 }}
        />
      </motion.div>
    </motion.div>
  );
};

const ChefSecrets = () => {
  const sectionRef = useRef(null);
  const [hoveredChef, setHoveredChef] = useState(null);
  const { t } = useTranslation();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  const chefs = [
    {
      name: 'Chef Martinez',
      title: 'Chef Étoilé Michelin',
      specialty: 'etoile',
      quote: 'La charcuterie halal de LE BON PALAIS révèle des saveurs d\'une complexité remarquable. La maturation traditionnelle apporte cette profondeur que je recherche.',
      specialties: ['Gastronomie', 'Maturation', 'Textures'],
      signature: 'Carpaccio de bresaola aux truffes'
    },
    {
      name: 'Chef Amina',
      title: 'Chef Fusion Méditerranéenne',
      specialty: 'fusion',
      quote: 'J\'adore marier les traditions marocaines avec ces charcuteries européennes. Le résultat est une harmonie parfaite entre Orient et Occident.',
      specialties: ['Fusion', 'Épices', 'Innovation'],
      signature: 'Tajine moderne au jambon'
    }
  ];

  return (
    <section
      ref={sectionRef}
      id="conseils-chefs"
      className="relative py-24 bg-gradient-to-b from-black-light via-pierre to-black-light overflow-hidden"
    >
      {/* Background with parallax */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 zellige-pattern opacity-10"
      />

      <div className="container-max section-padding relative z-10">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-display font-display font-bold text-white mb-6">
            {t('recipeInspiration.chefSecrets.title')}
          </h2>

          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed mb-8">
            {t('recipeInspiration.chefSecrets.description')}
          </p>

          <motion.div
            className="w-24 h-1 bg-red mx-auto"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          />
        </motion.div>

        {/* Chefs grid */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          {chefs.map((chef, index) => (
            <ChefCard
              key={chef.name}
              chef={chef}
              index={index}
              isHovered={hoveredChef === index}
              onHover={setHoveredChef}
            />
          ))}
        </motion.div>

        {/* Call to action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <motion.button
            className="btn-secondary"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 10px 30px rgba(220, 20, 60, 0.2)"
            }}
            whileTap={{ scale: 0.98 }}
          >
            {t('recipeInspiration.chefSecrets.cta')}
          </motion.button>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <motion.div
        className="absolute top-1/3 left-8 w-3 h-3 bg-red/40 rounded-full"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.4, 0.8, 0.4]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute bottom-1/4 right-16 w-2 h-2 bg-red-light/60 rounded-full"
        animate={{
          y: [0, -12, 0],
          opacity: [0.6, 1, 0.6]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
    </section>
  );
};

export default ChefSecrets;
