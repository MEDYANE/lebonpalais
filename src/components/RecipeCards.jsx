import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { Clock, ChefHat, Calendar, Star, Download, Utensils } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation.jsx';

const RecipeCard = ({ recipe, index, isHovered, onHover, onSelect, t }) => {
  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case 'Facile': return 'text-olive';
      case 'Moyen': return 'text-laiton';
      case 'Difficile': return 'text-oxblood';
      default: return 'text-charcoal';
    }
  };

  const getSeasonIcon = (season) => {
    switch(season) {
      case 'Printemps': return '🌸';
      case 'Été': return '☀️';
      case 'Automne': return '🍂';
      case 'Hiver': return '❄️';
      default: return '🌍';
    }
  };

  return (
    <motion.div
      className="relative group cursor-pointer"
      onHoverStart={() => onHover(index)}
      onHoverEnd={() => onHover(null)}
      onClick={() => onSelect(recipe)}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -6 }}
    >
      <motion.div
        className="relative bg-gradient-to-br from-ivory to-creme border border-pierre/30 rounded-xl overflow-hidden grain-texture h-full"
        animate={{
          borderColor: isHovered ? '#B8860B' : 'rgba(232, 230, 225, 0.3)',
          boxShadow: isHovered 
            ? '0 15px 35px rgba(47, 47, 47, 0.12), 0 5px 15px rgba(184, 134, 11, 0.1)' 
            : '0 4px 12px rgba(47, 47, 47, 0.06)',
          backgroundColor: isHovered ? '#F7F3E9' : '#F8F6F0'
        }}
        transition={{ duration: 0.4 }}
      >
        {/* Image macro */}
        <div className="relative aspect-[4/3] bg-gradient-to-br from-tabac/20 via-anthracite/10 to-charcoal/20 overflow-hidden">
          {/* Micro-grain photographique */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-oxblood/20 via-tabac/10 to-anthracite/5"
            animate={{
              opacity: isHovered ? 0.8 : 0.6,
              scale: isHovered ? 1.05 : 1
            }}
            transition={{ duration: 0.6 }}
          />
          
          {/* Content placeholder */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-ivory">
              <Utensils size={40} className="mx-auto mb-2 text-laiton" />
              <p className="text-sm font-medium">Macro ingrédients</p>
            </div>
          </div>

          {/* Dorure virtuelle */}
          <motion.div
            className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-laiton/20 via-transparent to-transparent"
            animate={{
              opacity: isHovered ? 1 : 0,
              rotate: isHovered ? 45 : 0
            }}
            transition={{ duration: 0.4 }}
          />
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-laiton/10 text-laiton text-xs font-medium px-2 py-1 rounded-full">
              {recipe.product}
            </span>
            <div className="flex items-center space-x-1 bg-pierre/20 text-charcoal/70 text-xs font-medium px-2 py-1 rounded-full">
              <Clock size={12} />
              <span>{recipe.time}</span>
            </div>
            <span className={`text-xs font-medium px-2 py-1 rounded-full ${getDifficultyColor(recipe.difficulty)} bg-current/10`}>
              {recipe.difficulty}
            </span>
            <span className="bg-olive/10 text-olive text-xs font-medium px-2 py-1 rounded-full">
              {t('product.hero.badges.halal') || 'Halal'}
            </span>
          </div>

          {/* Title */}
          <motion.h3
            className="text-lg md:text-xl font-display font-semibold text-charcoal mb-3"
            animate={{
              textShadow: isHovered ? '0 0 8px rgba(184, 134, 11, 0.15)' : '0 0 0 rgba(184, 134, 11, 0)'
            }}
            transition={{ duration: 0.4 }}
          >
            {recipe.title}
          </motion.h3>

          {/* Description */}
          <motion.p
            className="text-charcoal/80 text-sm leading-relaxed mb-4"
            animate={{
              opacity: isHovered ? 1 : 0.9
            }}
            transition={{ duration: 0.4 }}
          >
            {recipe.description}
          </motion.p>

          {/* CTA */}
          <motion.button
            className="w-full bg-gradient-to-r from-oxblood/10 to-tabac/10 hover:from-oxblood/20 hover:to-tabac/20 text-charcoal border border-oxblood/30 hover:border-oxblood py-2 px-4 rounded-lg font-medium transition-all duration-300 text-sm"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
          >
{t('product.recipes.viewRecipe') || 'Voir la recette'}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
};

const RecipeCards = () => {
  const sectionRef = useRef(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState('tous');
  const [selectedProduct, setSelectedProduct] = useState('tous');
  const { t } = useTranslation();

  const filters = [
    { id: 'tous', name: t('product.recipes.filters.all') || 'Tous', icon: <Star size={16} /> },
    { id: 'aperitif', name: t('product.recipes.filters.aperitif') || 'Apéritif', icon: <Utensils size={16} /> },
    { id: 'entree', name: t('product.recipes.filters.starter') || 'Entrée', icon: <ChefHat size={16} /> },
    { id: 'plat', name: t('product.recipes.filters.main') || 'Plat', icon: <Utensils size={16} /> },
    { id: 'brunch', name: t('product.recipes.filters.brunch') || 'Brunch', icon: <Calendar size={16} /> }
  ];

  const productFilters = [
    'tous', 'BRE', 'VIA', 'JAM', 'BAC', 'SAU', 'CHO'
  ];

  const recipes = [
    {
      title: 'Carpaccio de Bresaola, roquette & dattes',
      product: 'BRE',
      time: '15\'',
      difficulty: 'Facile',
      category: 'entree',
      season: 'Été',
      description: 'Tranches fines, huile d\'olive, roquette, dattes, zeste de citron.',
      ingredients: ['Bresaola', 'Roquette', 'Dattes', 'Huile d\'olive', 'Citron']
    },
    {
      title: 'Crostini des Grisons & fromage halal',
      product: 'VIA',
      time: '20\'',
      difficulty: 'Facile',
      category: 'aperitif',
      season: 'Automne',
      description: 'Pain grillé, crème légère, noix, herbes fraîches.',
      ingredients: ['Viande des Grisons', 'Pain', 'Fromage halal', 'Noix', 'Herbes']
    },
    {
      title: 'Œufs brouillés & jambon de bœuf',
      product: 'JAM',
      time: '10\'',
      difficulty: 'Facile',
      category: 'brunch',
      season: 'Hiver',
      description: 'Brouillés moelleux, copeaux de jambon, ciboulette.',
      ingredients: ['Œufs', 'Jambon de bœuf', 'Ciboulette', 'Beurre']
    },
    {
      title: 'Tagliatelles minute & copeaux',
      product: 'JAM',
      time: '25\'',
      difficulty: 'Moyen',
      category: 'plat',
      season: 'Printemps',
      description: 'Tagliatelles, huile d\'olive, copeaux, poivre.',
      ingredients: ['Tagliatelles', 'Jambon de bœuf', 'Huile d\'olive', 'Poivre']
    },
    {
      title: 'BLT halal revisité',
      product: 'BAC',
      time: '20\'',
      difficulty: 'Facile',
      category: 'plat',
      season: 'Été',
      description: 'Pain, tomate, laitue, bacon de bœuf fumé, sauce légère.',
      ingredients: ['Bacon de bœuf', 'Pain', 'Tomate', 'Laitue', 'Sauce']
    },
    {
      title: 'Planche corse halal',
      product: 'SAU',
      time: '10\'',
      difficulty: 'Facile',
      category: 'aperitif',
      season: 'Automne',
      description: 'Saucisson, olives, fromage halal, pain rustique.',
      ingredients: ['Saucisson de bœuf', 'Olives', 'Fromage halal', 'Pain']
    },
    {
      title: 'Œuf cocotte & chorizo',
      product: 'CHO',
      time: '18\'',
      difficulty: 'Moyen',
      category: 'brunch',
      season: 'Hiver',
      description: 'Cocotte tomate, œuf, chorizo de bœuf, paprika fumé.',
      ingredients: ['Œufs', 'Chorizo de bœuf', 'Tomate', 'Paprika fumé']
    }
  ];

  const filteredRecipes = recipes.filter(recipe => {
    const categoryMatch = selectedFilter === 'tous' || recipe.category === selectedFilter;
    const productMatch = selectedProduct === 'tous' || recipe.product === selectedProduct;
    return categoryMatch && productMatch;
  });

  return (
    <section 
      ref={sectionRef}
      id="recettes-signature"
      className="relative py-24 bg-gradient-to-b from-pierre via-creme to-ivory overflow-hidden"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 zellige-pattern opacity-8" />

      <div className="container-max section-padding relative z-10">
        {/* Section header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-display font-display font-bold text-charcoal mb-6">
            {t('product.recipes.title')}
          </h2>
          
          <motion.div
            className="w-24 h-1 bg-laiton mx-auto"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          />
        </motion.div>

        {/* Filters */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          {/* Category filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-6">
            {filters.map((filter, index) => (
              <motion.button
                key={filter.id}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedFilter === filter.id
                    ? 'bg-laiton text-white shadow-lg'
                    : 'bg-ivory/80 text-charcoal hover:bg-pierre/20'
                }`}
                onClick={() => setSelectedFilter(filter.id)}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {filter.icon}
                <span>{filter.name}</span>
              </motion.button>
            ))}
          </div>

          {/* Product filters */}
          <div className="flex flex-wrap justify-center gap-2">
            {productFilters.map((product, index) => (
              <motion.button
                key={product}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedProduct === product
                    ? 'bg-oxblood text-white'
                    : 'bg-pierre/20 text-charcoal hover:bg-pierre/40'
                }`}
                onClick={() => setSelectedProduct(product)}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
              >
{product === 'tous' ? (t('product.recipes.filters.allProducts') || 'Tous produits') : product}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Recipes grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          layout
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          {filteredRecipes.map((recipe, index) => (
            <RecipeCard
              key={`${recipe.title}-${index}`}
              recipe={recipe}
              index={index}
              isHovered={hoveredCard === index}
              onHover={setHoveredCard}
              onSelect={() => console.log('Recipe selected:', recipe)}
              t={t}
            />
          ))}
        </motion.div>

        {/* Empty state */}
        {filteredRecipes.length === 0 && (
          <motion.div
            className="text-center py-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <ChefHat size={48} className="text-charcoal/30 mx-auto mb-4" />
            <p className="text-charcoal/60 text-lg">
              {t('product.recipes.noResults') || 'Aucune recette trouvée pour ces critères.'}
            </p>
          </motion.div>
        )}
      </div>

      {/* Decorative elements */}
      <motion.div
        className="absolute top-1/4 right-8 w-2 h-2 bg-laiton/50 rounded-full"
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.5, 1, 0.5]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
    </section>
  );
};

export default RecipeCards;
