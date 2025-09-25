import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { Clock, Users, Star, Eye, ChefHat } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation.jsx';

const CreationCard = ({ creation, index, isHovered, onHover, onSelect }) => {
  const { t } = useTranslation();

  const getDifficultyIcon = (difficulty) => {
    switch(difficulty) {
      case 'Facile': return <Star size={16} className="text-olive" />;
      case 'Moyen': return <Star size={16} className="text-laiton" />;
      case 'Difficile': return <Star size={16} className="text-oxblood" />;
      default: return <Star size={16} className="text-charcoal" />;
    }
  };

  const getChefTypeColor = (type) => {
    switch(type) {
      case 'tapas': return 'bg-oxblood/10 text-oxblood';
      case 'brunch': return 'bg-champagne/10 text-champagne';
      case 'hotel': return 'bg-tabac/10 text-tabac';
      case 'traiteur': return 'bg-olive/10 text-olive';
      default: return 'bg-laiton/10 text-laiton';
    }
  };

  return (
    <motion.div
      className="relative group cursor-pointer"
      onHoverStart={() => onHover(index)}
      onHoverEnd={() => onHover(null)}
      onClick={() => onSelect(creation)}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -8 }}
    >
      <motion.div
        className="relative bg-gradient-to-br from-ivory to-creme border border-pierre/30 rounded-xl overflow-hidden grain-texture h-full"
        animate={{
          borderColor: isHovered ? '#B8860B' : 'rgba(232, 230, 225, 0.3)',
          boxShadow: isHovered 
            ? '0 20px 40px rgba(47, 47, 47, 0.12), 0 8px 16px rgba(184, 134, 11, 0.1)' 
            : '0 4px 12px rgba(47, 47, 47, 0.06)',
          backgroundColor: isHovered ? '#F7F3E9' : '#F8F6F0'
        }}
        transition={{ duration: 0.4 }}
      >
        {/* Image culinaire */}
        <div className="relative aspect-[4/3] bg-gradient-to-br from-tabac/20 via-anthracite/10 to-charcoal/20 overflow-hidden">
          {/* Studio photo effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-laiton/15 via-champagne/8 to-transparent"
            animate={{
              opacity: isHovered ? 0.9 : 0.7,
              scale: isHovered ? 1.05 : 1
            }}
            transition={{ duration: 0.6 }}
          />
          
          {/* Culinary content */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-ivory">
              <ChefHat size={40} className="mx-auto mb-2 text-laiton" />
              <p className="text-sm font-medium">{t('recipeInspiration.creations.culinaryCreation') || 'Création culinaire'}</p>
            </div>
          </div>

          {/* Chef type badge */}
          <motion.div
            className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-medium ${getChefTypeColor(creation.chefType)}`}
            animate={{
              scale: isHovered ? 1.05 : 1
            }}
            transition={{ duration: 0.3 }}
          >
            {creation.chefTypeName}
          </motion.div>

          {/* Ombres douces façon studio photo */}
          <motion.div
            className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-charcoal/30 via-charcoal/10 to-transparent"
            animate={{
              opacity: isHovered ? 0.8 : 0.6
            }}
            transition={{ duration: 0.4 }}
          />
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Meta info */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4 text-charcoal/60">
              <div className="flex items-center space-x-1">
                <Clock size={14} />
                <span className="text-xs font-medium">{creation.time}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Users size={14} />
                <span className="text-xs font-medium">{creation.servings}</span>
              </div>
              <div className="flex items-center space-x-1">
                {getDifficultyIcon(creation.difficulty)}
                <span className="text-xs font-medium">{creation.difficulty}</span>
              </div>
            </div>
          </div>

          {/* Title */}
          <motion.h3
            className="text-lg md:text-xl font-display font-semibold text-charcoal mb-3"
            animate={{
              textShadow: isHovered ? '0 0 8px rgba(184, 134, 11, 0.15)' : '0 0 0 rgba(184, 134, 11, 0)'
            }}
            transition={{ duration: 0.4 }}
          >
            {creation.title}
          </motion.h3>

          {/* Description */}
          <motion.p
            className="text-charcoal/80 text-sm leading-relaxed mb-6"
            animate={{
              opacity: isHovered ? 1 : 0.9
            }}
            transition={{ duration: 0.4 }}
          >
            {creation.description}
          </motion.p>

          {/* CTA */}
          <motion.button
            className="w-full bg-gradient-to-r from-oxblood/10 to-tabac/10 hover:from-oxblood/20 hover:to-tabac/20 text-charcoal border border-oxblood/30 hover:border-oxblood py-3 px-4 rounded-lg font-medium transition-all duration-300 flex items-center justify-center space-x-2"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <Eye size={16} />
            <span>{t('recipeInspiration.creations.viewRecipe') || 'Voir la recette'}</span>
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
};

const CulinaryCreations = () => {
  const sectionRef = useRef(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [selectedChefType, setSelectedChefType] = useState('tous');
  const { t } = useTranslation();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  const culinaryCreations = [
    {
      title: 'Bruschetta Premium',
      chefType: 'tapas',
      chefTypeName: 'Chef Tapas',
      time: '15 min',
      servings: '4–6',
      difficulty: 'Facile',
      description: 'Pain grillé, bresaola finement tranchée, tomates cerises confites, huile d\'olive premium.',
      ingredients: ['Bresaola', 'Pain artisanal', 'Tomates cerises', 'Huile d\'olive']
    },
    {
      title: 'Plateau Petit-Déjeuner',
      chefType: 'brunch',
      chefTypeName: 'Chef Brunch',
      time: '20 min',
      servings: '2–4',
      difficulty: 'Facile',
      description: 'Œufs brouillés crémeux, bacon de bœuf fumé, pain toasté, fromage halal.',
      ingredients: ['Bacon de bœuf', 'Œufs', 'Pain', 'Fromage halal']
    },
    {
      title: 'Canapés Réception',
      chefType: 'hotel',
      chefTypeName: 'Chef Hôtel',
      time: '30 min',
      servings: '8–10',
      difficulty: 'Moyen',
      description: 'Canapés élégants avec jambon de bœuf façon Parme, figues fraîches, noix.',
      ingredients: ['Jambon façon Parme', 'Figues', 'Noix', 'Pain de mie']
    },
    {
      title: 'Tartines Gourmandes',
      chefType: 'tapas',
      chefTypeName: 'Chef Tapas',
      time: '12 min',
      servings: '4',
      difficulty: 'Facile',
      description: 'Tartines croustillantes, viande des Grisons, fromage de chèvre halal, miel.',
      ingredients: ['Viande des Grisons', 'Pain complet', 'Fromage chèvre', 'Miel']
    },
    {
      title: 'Salade Composée',
      chefType: 'brunch',
      chefTypeName: 'Chef Brunch',
      time: '18 min',
      servings: '3–4',
      difficulty: 'Facile',
      description: 'Salade fraîche, chorizo de bœuf grillé, avocat, vinaigrette aux herbes.',
      ingredients: ['Chorizo de bœuf', 'Salade', 'Avocat', 'Herbes fraîches']
    },
    {
      title: 'Buffet Prestige',
      chefType: 'hotel',
      chefTypeName: 'Chef Hôtel',
      time: '45 min',
      servings: '12–15',
      difficulty: 'Difficile',
      description: 'Présentation gastronomique, sélection de charcuteries, accords raffinés.',
      ingredients: ['Sélection charcuteries', 'Fromages halal', 'Fruits secs', 'Condiments']
    },
    {
      title: 'Wraps Halal',
      chefType: 'traiteur',
      chefTypeName: 'Chef Traiteur',
      time: '25 min',
      servings: '6–8',
      difficulty: 'Moyen',
      description: 'Wraps généreux, saucisson de bœuf, légumes croquants, sauce yaourt.',
      ingredients: ['Saucisson de bœuf', 'Tortillas', 'Légumes', 'Yaourt']
    },
    {
      title: 'Pizza Gourmet',
      chefType: 'tapas',
      chefTypeName: 'Chef Tapas',
      time: '35 min',
      servings: '4–6',
      difficulty: 'Moyen',
      description: 'Pâte fine, jambon de bœuf façon Cecina, roquette, copeaux de fromage halal.',
      ingredients: ['Jambon façon Cecina', 'Pâte pizza', 'Roquette', 'Fromage halal']
    },
    {
      title: 'Sandwich Club',
      chefType: 'brunch',
      chefTypeName: 'Chef Brunch',
      time: '15 min',
      servings: '2',
      difficulty: 'Facile',
      description: 'Club sandwich premium, bacon de bœuf, tomate, laitue, sauce maison.',
      ingredients: ['Bacon de bœuf', 'Pain de mie', 'Tomate', 'Laitue', 'Sauce']
    }
  ];

  const filteredCreations = selectedChefType === 'tous' 
    ? culinaryCreations 
    : culinaryCreations.filter(creation => creation.chefType === selectedChefType);

  return (
    <section 
      ref={sectionRef}
      id="creations-culinaires"
      className="relative py-24 bg-gradient-to-b from-pierre via-creme to-ivory overflow-hidden"
    >
      {/* Background with parallax */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 zellige-pattern opacity-5"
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
            {t('recipeInspiration.creations.title')} ({filteredCreations.length})
          </h2>
          
          <motion.div
            className="w-24 h-1 bg-laiton mx-auto"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          />
        </motion.div>

        {/* Creations grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          layout
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          {filteredCreations.map((creation, index) => (
            <CreationCard
              key={`${creation.title}-${index}`}
              creation={creation}
              index={index}
              isHovered={hoveredCard === index}
              onHover={setHoveredCard}
              onSelect={() => console.log('Creation selected:', creation)}
            />
          ))}
        </motion.div>

        {/* Empty state */}
        {filteredCreations.length === 0 && (
          <motion.div
            className="text-center py-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <ChefHat size={48} className="text-charcoal/30 mx-auto mb-4" />
            <p className="text-charcoal/60 text-lg">
              {t('recipeInspiration.creations.noResults')}
            </p>
          </motion.div>
        )}

        {/* Filter indicator */}
        {selectedChefType !== 'tous' && (
          <motion.div
            className="mt-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-laiton/10 to-champagne/10 border border-laiton/30 rounded-full px-6 py-3">
              <ChefHat size={20} className="text-laiton" />
              <span className="font-medium text-charcoal">
                {t('recipeInspiration.creations.specialties') || 'Spécialités'} {selectedChefType}
              </span>
            </div>
          </motion.div>
        )}
      </div>

      {/* Decorative elements */}
      <motion.div
        className="absolute top-1/4 right-8 w-3 h-3 bg-champagne/50 rounded-full"
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.5, 1, 0.5]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <motion.div
        className="absolute bottom-1/3 left-12 w-2 h-2 border border-laiton/30 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />
    </section>
  );
};

export default CulinaryCreations;
