import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { Scissors, Layers, Grid3X3, Eye, Target } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation.jsx';

const TechniqueCard = ({ technique, index, isActive, onActivate }) => {
  const { t } = useTranslation();

  const getTechniqueIcon = (type) => {
    switch(type) {
      case 'fine': return <Scissors size={24} className="text-laiton" />;
      case 'epaisse': return <Layers size={24} className="text-oxblood" />;
      case 'emince': return <Grid3X3 size={24} className="text-tabac" />;
      default: return <Target size={24} className="text-champagne" />;
    }
  };

  return (
    <motion.div
      className="relative cursor-pointer"
      onClick={() => onActivate(index)}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4 }}
    >
      <motion.div
        className={`relative bg-gradient-to-br from-ivory to-creme border rounded-xl p-6 grain-texture overflow-hidden ${
          isActive ? 'border-laiton' : 'border-pierre/30'
        }`}
        animate={{
          borderColor: isActive ? '#B8860B' : 'rgba(232, 230, 225, 0.3)',
          backgroundColor: isActive ? '#F7F3E9' : '#F8F6F0',
          boxShadow: isActive 
            ? '0 15px 35px rgba(47, 47, 47, 0.12), 0 5px 15px rgba(184, 134, 11, 0.1)' 
            : '0 4px 12px rgba(47, 47, 47, 0.06)'
        }}
        transition={{ duration: 0.4 }}
      >
        {/* Background pattern */}
        <motion.div
          className="absolute inset-0 zellige-pattern opacity-5"
          animate={{
            backgroundPosition: isActive ? '100% 100%' : '0% 0%'
          }}
          transition={{ duration: 2 }}
        />

        {/* Icon */}
        <motion.div
          className="mb-6 text-center"
          animate={{
            scale: isActive ? 1.1 : 1,
            rotate: isActive ? 5 : 0
          }}
          transition={{ duration: 0.4 }}
        >
          <div className="w-16 h-16 bg-gradient-to-br from-laiton/20 to-champagne/20 rounded-full flex items-center justify-center mx-auto">
            {getTechniqueIcon(technique.type)}
          </div>
        </motion.div>

        {/* Content */}
        <div className="text-center relative z-10">
          <motion.h3
            className="text-xl font-display font-bold text-charcoal mb-3"
            animate={{
              textShadow: isActive ? '0 0 10px rgba(184, 134, 11, 0.2)' : '0 0 0 rgba(184, 134, 11, 0)'
            }}
            transition={{ duration: 0.4 }}
          >
            {technique.title}
          </motion.h3>
          
          <motion.p
            className="text-laiton font-medium mb-4 text-sm"
            animate={{
              opacity: isActive ? 1 : 0.8
            }}
            transition={{ duration: 0.4 }}
          >
            {technique.thickness}
          </motion.p>
          
          <motion.p
            className="text-charcoal/80 leading-relaxed text-sm mb-6"
            animate={{
              opacity: isActive ? 1 : 0.9
            }}
            transition={{ duration: 0.4 }}
          >
            {technique.description}
          </motion.p>

          {/* Usage examples */}
          <div className="space-y-2">
            <h4 className="font-semibold text-charcoal text-xs mb-2">{t('recipeInspiration.techniques.idealFor') || 'Idéal pour'} :</h4>
            <div className="flex flex-wrap justify-center gap-1">
              {technique.uses.map((use, i) => (
                <motion.span
                  key={i}
                  className="bg-pierre/20 text-charcoal/70 text-xs px-2 py-1 rounded-full"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: isActive ? 1 : 0.7, scale: 1 }}
                  transition={{ duration: 0.3, delay: i * 0.1 }}
                >
                  {use}
                </motion.span>
              ))}
            </div>
          </div>
        </div>

        {/* Active indicator */}
        {isActive && (
          <motion.div
            className="absolute top-3 right-3 w-6 h-6 bg-laiton rounded-full flex items-center justify-center"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Eye size={12} className="text-white" />
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
};

const CulinaryTechniques = () => {
  const sectionRef = useRef(null);
  const [activeTechnique, setActiveTechnique] = useState(0);
  const { t } = useTranslation();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  const techniques = [
    {
      type: 'fine',
      title: t('recipeInspiration.techniques.fine.title'),
      thickness: t('recipeInspiration.techniques.fine.thickness'),
      description: t('recipeInspiration.techniques.fine.description'),
      uses: ['Carpaccio', 'Bruschetta', 'Canapés', 'Dégustation']
    },
    {
      type: 'epaisse',
      title: t('recipeInspiration.techniques.thick.title'),
      thickness: t('recipeInspiration.techniques.thick.thickness'),
      description: t('recipeInspiration.techniques.thick.description'),
      uses: ['Sandwichs', 'Plateaux', 'Grillades', 'Tartines']
    },
    {
      type: 'emince',
      title: t('recipeInspiration.techniques.julienne.title'),
      thickness: t('recipeInspiration.techniques.julienne.thickness'),
      description: t('recipeInspiration.techniques.julienne.description'),
      uses: ['Salades', 'Pâtes', 'Risottos', 'Woks']
    }
  ];

  return (
    <section 
      ref={sectionRef}
      id="techniques-culinaires"
      className="relative py-24 bg-gradient-to-b from-creme via-pierre to-ivory overflow-hidden"
    >
      {/* Background with parallax */}
      <motion.div
        style={{ y: backgroundY }}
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
            {t('recipeInspiration.techniques.title')}
          </h2>
          
          <p className="text-lg md:text-xl text-charcoal/80 max-w-3xl mx-auto leading-relaxed mb-8">
            {t('recipeInspiration.techniques.description')}
          </p>
          
          <motion.div
            className="w-24 h-1 bg-laiton mx-auto"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          />
        </motion.div>

        {/* Techniques grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          {techniques.map((technique, index) => (
            <motion.div
              key={technique.type}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <TechniqueCard
                technique={technique}
                index={index}
                isActive={activeTechnique === index}
                onActivate={setActiveTechnique}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Demonstration visual */}
        <motion.div
          className="mt-16 relative"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="aspect-[16/9] bg-gradient-to-br from-charcoal via-tabac to-anthracite rounded-xl overflow-hidden grain-texture relative">
            {/* Cutting demonstration */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-laiton/20 via-champagne/10 to-transparent"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
              }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                className="text-center text-ivory"
                animate={{ opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <Scissors size={48} className="mx-auto mb-4 text-laiton" />
                <h3 className="text-2xl font-display font-semibold mb-2">
                  Démonstration Technique
                </h3>
                <p className="text-ivory/80">
                  {techniques[activeTechnique]?.title} - {techniques[activeTechnique]?.thickness}
                </p>
              </motion.div>
            </div>

            {/* Knife reflection effect */}
            <motion.div
              className="absolute top-1/4 right-1/4 w-24 h-1 bg-gradient-to-r from-transparent via-ivory/80 to-transparent"
              animate={{
                x: [-50, 50, -50],
                opacity: [0, 1, 0]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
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

export default CulinaryTechniques;
