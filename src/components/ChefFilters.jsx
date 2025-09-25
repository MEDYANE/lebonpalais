import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { Users, Coffee, Sunrise, Building, Truck, Star } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation.jsx';

const ChefTypeCard = ({ chefType, isSelected, onSelect, isHovered, onHover }) => {
  const { t } = useTranslation();

  const getChefIcon = (type) => {
    switch(type) {
      case 'tous': return <Star size={24} className="text-laiton" />;
      case 'tapas': return <Coffee size={24} className="text-oxblood" />;
      case 'brunch': return <Sunrise size={24} className="text-champagne" />;
      case 'hotel': return <Building size={24} className="text-tabac" />;
      case 'traiteur': return <Truck size={24} className="text-olive" />;
      default: return <Users size={24} className="text-charcoal" />;
    }
  };

  return (
    <motion.div
      className="relative cursor-pointer"
      onHoverStart={() => onHover(chefType.id)}
      onHoverEnd={() => onHover(null)}
      onClick={() => onSelect(chefType.id)}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4 }}
    >
      <motion.div
        className={`relative bg-gradient-to-br from-ivory to-creme border rounded-xl p-6 grain-texture overflow-hidden ${
          isSelected ? 'border-laiton' : 'border-pierre/30'
        }`}
        animate={{
          borderColor: isSelected ? '#B8860B' : isHovered ? '#B8860B' : 'rgba(232, 230, 225, 0.3)',
          backgroundColor: isHovered || isSelected ? '#F7F3E9' : '#F8F6F0',
          boxShadow: isHovered || isSelected
            ? '0 15px 35px rgba(47, 47, 47, 0.12), 0 5px 15px rgba(184, 134, 11, 0.1)'
            : '0 4px 12px rgba(47, 47, 47, 0.06)'
        }}
        transition={{ duration: 0.4 }}
      >
        {/* Background pattern */}
        <motion.div
          className="absolute inset-0 zellige-pattern opacity-5"
          animate={{
            backgroundPosition: isHovered ? '100% 100%' : '0% 0%'
          }}
          transition={{ duration: 2 }}
        />

        {/* Icon */}
        <motion.div
          className="mb-4 text-center"
          animate={{
            scale: isSelected || isHovered ? 1.1 : 1,
            rotate: isSelected || isHovered ? 5 : 0
          }}
          transition={{ duration: 0.4 }}
        >
          <div className="w-16 h-16 bg-gradient-to-br from-laiton/20 to-champagne/20 rounded-full flex items-center justify-center mx-auto">
            {getChefIcon(chefType.id)}
          </div>
        </motion.div>

        {/* Content */}
        <div className="text-center relative z-10">
          <motion.h3
            className="text-lg font-display font-semibold text-charcoal mb-2"
            animate={{
              textShadow: isSelected || isHovered ? '0 0 8px rgba(184, 134, 11, 0.15)' : '0 0 0 rgba(184, 134, 11, 0)'
            }}
            transition={{ duration: 0.4 }}
          >
            {chefType.name}
          </motion.h3>
          
          <motion.p
            className="text-charcoal/70 text-sm leading-relaxed"
            animate={{
              opacity: isHovered || isSelected ? 1 : 0.8
            }}
            transition={{ duration: 0.4 }}
          >
            {chefType.description}
          </motion.p>
        </div>

        {/* Selection indicator */}
        {isSelected && (
          <motion.div
            className="absolute top-3 right-3 w-6 h-6 bg-laiton rounded-full flex items-center justify-center"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Star size={12} className="text-white" />
          </motion.div>
        )}

        {/* Decorative corner */}
        <motion.div
          className="absolute bottom-3 left-3 w-6 h-6 border-l-2 border-b-2"
          animate={{
            borderColor: isSelected || isHovered ? '#B8860B' : 'rgba(184, 134, 11, 0.2)'
          }}
          transition={{ duration: 0.4 }}
        />
      </motion.div>
    </motion.div>
  );
};

const ChefFilters = () => {
  const sectionRef = useRef(null);
  const [selectedChef, setSelectedChef] = useState('tous');
  const [hoveredChef, setHoveredChef] = useState(null);
  const { t } = useTranslation();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  const chefTypes = [
    {
      id: 'tous',
      name: t('recipeInspiration.filters.all'),
      description: t('recipeInspiration.filters.allDesc') || 'Toutes les inspirations culinaires'
    },
    {
      id: 'tapas',
      name: t('recipeInspiration.filters.tapas'),
      description: t('recipeInspiration.filters.tapasDesc') || 'Spécialiste des petites assiettes'
    },
    {
      id: 'brunch',
      name: t('recipeInspiration.filters.brunch'),
      description: t('recipeInspiration.filters.brunchDesc') || 'Expert des matinées gourmandes'
    },
    {
      id: 'hotel',
      name: t('recipeInspiration.filters.hotel'),
      description: t('recipeInspiration.filters.hotelDesc') || 'Cuisine gastronomique et réceptions'
    },
    {
      id: 'traiteur',
      name: t('recipeInspiration.filters.traiteur'),
      description: t('recipeInspiration.filters.traiteurDesc') || 'Solutions événementielles premium'
    }
  ];

  return (
    <section 
      ref={sectionRef}
      id="filtres-chef"
      className="relative py-24 bg-gradient-to-b from-creme via-ivory to-pierre overflow-hidden"
    >
      {/* Background with parallax */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 zellige-pattern opacity-8"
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
          <h2 className="text-3xl md:text-4xl lg:text-display font-display font-bold text-charcoal mb-6">
            {t('recipeInspiration.filters.title')}
          </h2>
          
          <p className="text-lg md:text-xl text-charcoal/80 max-w-3xl mx-auto leading-relaxed mb-8">
            {t('recipeInspiration.filters.description')}
          </p>
          
          <motion.div
            className="w-24 h-1 bg-laiton mx-auto"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          />
        </motion.div>

        {/* Chef types grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          {chefTypes.map((chefType, index) => (
            <motion.div
              key={chefType.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <ChefTypeCard
                chefType={chefType}
                isSelected={selectedChef === chefType.id}
                onSelect={setSelectedChef}
                isHovered={hoveredChef === chefType.id}
                onHover={setHoveredChef}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Selected chef info */}
        <motion.div
          className="mt-12 text-center"
          animate={{ opacity: selectedChef !== 'tous' ? 1 : 0 }}
          transition={{ duration: 0.4 }}
        >
          <motion.div
            className="inline-flex items-center space-x-3 bg-gradient-to-r from-laiton/10 to-champagne/10 border border-laiton/30 rounded-full px-6 py-3"
            animate={{
              scale: selectedChef !== 'tous' ? 1 : 0.95,
              opacity: selectedChef !== 'tous' ? 1 : 0
            }}
            transition={{ duration: 0.4 }}
          >
            <Users size={20} className="text-laiton" />
            <span className="font-medium text-charcoal">
              {t('recipeInspiration.filters.filteredBy') || 'Filtré par'} : {chefTypes.find(c => c.id === selectedChef)?.name}
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <motion.div
        className="absolute top-1/4 left-8 w-2 h-2 bg-laiton/40 rounded-full"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.4, 0.8, 0.4]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <motion.div
        className="absolute bottom-1/4 right-12 w-16 h-16 border border-champagne/20 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
    </section>
  );
};

export default ChefFilters;
