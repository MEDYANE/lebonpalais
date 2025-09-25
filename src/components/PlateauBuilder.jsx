import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { Coffee, Users, Plus, Check, Download } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation.jsx';

const PlateauMode = ({ mode, isSelected, onSelect, isHovered, onHover }) => {
  return (
    <motion.div
      className="relative cursor-pointer"
      onHoverStart={() => onHover(mode.id)}
      onHoverEnd={() => onHover(null)}
      onClick={() => onSelect(mode.id)}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4 }}
    >
      <motion.div
        className={`relative bg-gradient-to-br from-ivory to-creme border rounded-xl p-8 h-full grain-texture overflow-hidden ${
          isSelected ? 'border-laiton' : 'border-pierre/30'
        }`}
        animate={{
          borderColor: isSelected ? '#B8860B' : isHovered ? '#B8860B' : 'rgba(232, 230, 225, 0.3)',
          backgroundColor: isHovered || isSelected ? '#F7F3E9' : '#F8F6F0',
          boxShadow: isHovered || isSelected
            ? '0 20px 40px rgba(47, 47, 47, 0.1), 0 8px 16px rgba(184, 134, 11, 0.1)'
            : '0 4px 12px rgba(47, 47, 47, 0.05)'
        }}
        transition={{ duration: 0.4 }}
      >
        {/* Zellige en filigrane */}
        <motion.div
          className="absolute inset-0 zellige-pattern opacity-10"
          animate={{
            backgroundPosition: isHovered ? '100% 100%' : '0% 0%'
          }}
          transition={{ duration: 2 }}
        />

        {/* Icon */}
        <motion.div
          className="mb-6"
          animate={{
            scale: isSelected || isHovered ? 1.1 : 1,
            rotate: isSelected || isHovered ? 5 : 0
          }}
          transition={{ duration: 0.4 }}
        >
          <div className="w-16 h-16 bg-gradient-to-br from-laiton/20 to-champagne/20 rounded-full flex items-center justify-center">
            {mode.icon}
          </div>
        </motion.div>

        {/* Content */}
        <div className="relative z-10">
          <motion.h3
            className="text-2xl font-display font-bold text-charcoal mb-4"
            animate={{
              textShadow: isSelected || isHovered ? '0 0 10px rgba(184, 134, 11, 0.2)' : '0 0 0 rgba(184, 134, 11, 0)'
            }}
            transition={{ duration: 0.4 }}
          >
            {mode.title}
          </motion.h3>
          
          <motion.p
            className="text-charcoal/80 leading-relaxed mb-6"
            animate={{
              opacity: isHovered || isSelected ? 1 : 0.9
            }}
            transition={{ duration: 0.4 }}
          >
            {mode.description}
          </motion.p>

          <motion.button
            className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-300 ${
              isSelected 
                ? 'bg-laiton text-white' 
                : 'bg-laiton/10 text-laiton hover:bg-laiton/20'
            }`}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            {mode.cta}
          </motion.button>
        </div>

        {/* Selection indicator */}
        {isSelected && (
          <motion.div
            className="absolute top-4 right-4 w-8 h-8 bg-laiton rounded-full flex items-center justify-center"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Check size={16} className="text-white" />
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
};

const PlateauBuilder = () => {
  const sectionRef = useRef(null);
  const [selectedMode, setSelectedMode] = useState('tapas');
  const [hoveredMode, setHoveredMode] = useState(null);
  const [plateauItems, setPlateauItems] = useState([]);
  const { t } = useTranslation();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  const modes = [
    {
      id: 'tapas',
      title: 'En Tapas',
      icon: <Coffee size={28} className="text-laiton" />,
      description: 'Tranches fines sur toast avec tomates cerises et huile d\'olive. Parfait pour l\'apéritif.',
      cta: 'Voir les recettes'
    },
    {
      id: 'plateau',
      title: 'Plateau Signature',
      icon: <Users size={28} className="text-oxblood" />,
      description: 'Association avec fromages halal et fruits secs. Idéal pour les grandes occasions.',
      cta: 'Composer un plateau'
    }
  ];

  const plateauElements = [
    { name: 'Tranches fines', type: 'charcuterie', color: 'bg-oxblood/60' },
    { name: 'Noix', type: 'croquant', color: 'bg-tabac/60' },
    { name: 'Figues', type: 'sucré', color: 'bg-safran/60' },
    { name: 'Herbes', type: 'fraîcheur', color: 'bg-olive/60' },
    { name: 'Fromage halal', type: 'crémeux', color: 'bg-champagne/60' }
  ];

  const addToPlateauEffect = (item) => {
    setPlateauItems(prev => [...prev, item]);
  };

  return (
    <section 
      ref={sectionRef}
      id="plateaux-builder"
      className="relative py-24 bg-gradient-to-b from-creme via-pierre to-ivory overflow-hidden"
    >
      {/* Background with parallax */}
      <motion.div
        style={{ y }}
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
            {t('product.plateau.title')}
          </h2>
          
          <p className="text-lg md:text-xl text-charcoal/80 max-w-3xl mx-auto leading-relaxed mb-8">
            {t('product.plateau.description')}
          </p>
          
          <motion.div
            className="w-24 h-1 bg-laiton mx-auto"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          />
        </motion.div>

        {/* Modes grid */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          {modes.map((mode, index) => (
            <motion.div
              key={mode.id}
              initial={{ opacity: 0, x: index === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <PlateauMode
                mode={mode}
                isSelected={selectedMode === mode.id}
                onSelect={setSelectedMode}
                isHovered={hoveredMode === mode.id}
                onHover={setHoveredMode}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Builder interactif (si plateau sélectionné) */}
        {selectedMode === 'plateau' && (
          <motion.div
            className="bg-gradient-to-br from-ivory to-creme rounded-xl p-8 grain-texture"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-xl font-display font-semibold text-charcoal mb-6 text-center">
              {t('product.plateau.compose') || 'Composez Votre Plateau'}
            </h3>

            {/* Éléments disponibles */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
              {plateauElements.map((element, index) => (
                <motion.button
                  key={element.name}
                  className="flex flex-col items-center p-4 bg-ivory/50 hover:bg-pierre/20 rounded-lg border border-pierre/20 hover:border-laiton/30 transition-all duration-300"
                  onClick={() => addToPlateauEffect(element)}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    className={`w-8 h-8 ${element.color} rounded-full mb-2`}
                    animate={{
                      boxShadow: [
                        "0 0 0 rgba(184, 134, 11, 0)",
                        "0 0 10px rgba(184, 134, 11, 0.3)",
                        "0 0 0 rgba(184, 134, 11, 0)"
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                  />
                  <span className="text-xs font-medium text-charcoal text-center">
                    {element.name}
                  </span>
                </motion.button>
              ))}
            </div>

            {/* Plateau virtuel */}
            <div className="relative">
              <div className="aspect-[16/9] bg-gradient-to-br from-pierre/20 to-ivory/80 rounded-xl border-2 border-dashed border-laiton/30 flex items-center justify-center relative overflow-hidden">
                {/* Marbre background */}
                <div className="absolute inset-0 bg-gradient-to-br from-ivory via-creme to-pierre opacity-60" />
                
                {/* Plateau items */}
                <div className="relative z-10 grid grid-cols-3 gap-4 p-8 w-full h-full">
                  {plateauItems.map((item, index) => (
                    <motion.div
                      key={index}
                      className={`${item.color} rounded-lg opacity-80`}
                      initial={{ scale: 0, rotate: Math.random() * 20 - 10 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ 
                        type: "spring", 
                        stiffness: 300, 
                        damping: 20,
                        delay: index * 0.1
                      }}
                      style={{
                        width: `${20 + Math.random() * 30}px`,
                        height: `${15 + Math.random() * 20}px`
                      }}
                    />
                  ))}
                </div>

                {/* Helper text */}
                {plateauItems.length === 0 && (
                  <div className="text-center text-charcoal/50">
                    <Plus size={32} className="mx-auto mb-2" />
                    <p className="text-sm">{t('product.plateau.clickElements') || 'Cliquez sur les éléments ci-dessus'}</p>
                  </div>
                )}

                {/* Conseiller automatique */}
                {plateauItems.length > 0 && plateauItems.length < 3 && (
                  <motion.div
                    className="absolute bottom-4 left-4 bg-laiton/90 text-white px-3 py-2 rounded-lg text-xs"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.5 }}
                  >
                    {plateauItems.length === 1 && (t('product.plateau.addCrunch') || "Ajoutez un croquant (noix)")}
                    {plateauItems.length === 2 && (t('product.plateau.addSweet') || "Pensez à une touche sucrée (figues/dattes)")}
                  </motion.div>
                )}

                {/* Download option */}
                {plateauItems.length >= 3 && (
                  <motion.button
                    className="absolute bottom-4 right-4 bg-oxblood text-white p-2 rounded-full"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Download size={16} />
                  </motion.button>
                )}
              </div>

              {/* Reset button */}
              {plateauItems.length > 0 && (
                <motion.button
                  className="mt-4 text-charcoal/60 hover:text-laiton text-sm font-medium transition-colors duration-300"
                  onClick={() => setPlateauItems([])}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  whileHover={{ scale: 1.05 }}
                >
{t('product.plateau.restart') || 'Recommencer'}
                </motion.button>
              )}
            </div>
          </motion.div>
        )}

        {/* Conseils d'accords */}
        <motion.div
          className="mt-16 bg-gradient-to-r from-olive/10 to-sauge/10 rounded-xl p-8 border border-olive/20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-display font-semibold text-charcoal mb-4 text-center">
            {t('product.plateau.accords.title') || 'Accords Halal Recommandés'}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <motion.div
              className="space-y-2"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-12 h-12 bg-olive/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Coffee size={20} className="text-olive" />
              </div>
              <h4 className="font-semibold text-charcoal">{t('product.plateau.accords.cheese') || 'Fromages Halal'}</h4>
              <p className="text-charcoal/70 text-sm">{t('product.plateau.accords.cheeseDesc') || 'Chèvre, brebis, vache certifiés'}</p>
            </motion.div>
            
            <motion.div
              className="space-y-2"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-12 h-12 bg-safran/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Users size={20} className="text-safran" />
              </div>
              <h4 className="font-semibold text-charcoal">{t('product.plateau.accords.fruits') || 'Fruits Secs'}</h4>
              <p className="text-charcoal/70 text-sm">{t('product.plateau.accords.fruitsDesc') || 'Dattes, figues, noix, amandes'}</p>
            </motion.div>
            
            <motion.div
              className="space-y-2"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-12 h-12 bg-champagne/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Coffee size={20} className="text-champagne" />
              </div>
              <h4 className="font-semibold text-charcoal">{t('product.plateau.accords.drinks') || 'Mocktails'}</h4>
              <p className="text-charcoal/70 text-sm">{t('product.plateau.accords.drinksDesc') || 'Thés, jus, boissons sans alcool'}</p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <motion.div
        className="absolute top-1/4 left-12 w-3 h-3 bg-laiton/40 rounded-full"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.4, 0.8, 0.4]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <motion.div
        className="absolute bottom-1/4 right-16 w-2 h-2 border border-champagne/30 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      />
    </section>
  );
};

export default PlateauBuilder;