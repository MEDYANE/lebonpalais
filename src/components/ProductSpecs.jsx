import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { Download, Thermometer, Scale, Shield, Package } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation.jsx';

const SpecCard = ({ spec, index, isExpanded, onToggle }) => {
  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      <motion.button
        className="w-full text-left p-4 bg-gradient-to-r from-ivory/80 to-creme/60 hover:from-pierre/20 hover:to-creme/80 border border-pierre/30 rounded-lg transition-all duration-300"
        onClick={() => onToggle(index)}
        whileHover={{ x: 5 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {spec.icon}
            <span className="font-medium text-charcoal">{spec.title}</span>
          </div>
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <span className="text-charcoal/60">▼</span>
          </motion.div>
        </div>
      </motion.button>

      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ 
          height: isExpanded ? 'auto' : 0,
          opacity: isExpanded ? 1 : 0
        }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="overflow-hidden"
      >
        <div className="p-4 bg-ivory/60 border-l-2 border-laiton/30 ml-4 mt-2 rounded-r-lg">
          <p className="text-charcoal/80 text-sm leading-relaxed">
            {spec.content}
          </p>
          {spec.details && (
            <div className="mt-3 space-y-1">
              {spec.details.map((detail, i) => (
                <div key={i} className="flex justify-between text-xs">
                  <span className="text-charcoal/60">{detail.label}</span>
                  <span className="font-medium text-charcoal">{detail.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

const ProductSpecs = () => {
  const sectionRef = useRef(null);
  const [expandedSpec, setExpandedSpec] = useState(null);
  const { t } = useTranslation();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  const specs = [
    {
      title: t('product.specs.composition.title') || 'Composition',
      icon: <Package size={20} className="text-laiton" />,
      content: t('product.specs.composition.content') || 'Bœuf 98%, Sel de mer, Épices sélectionnées. Sans additifs chimiques, sans nitrites, sans colorants.',
      details: [
        { label: t('product.specs.composition.beef') || 'Viande de bœuf', value: '98%' },
        { label: t('product.specs.composition.salt') || 'Sel de mer', value: '1.5%' },
        { label: t('product.specs.composition.spices') || 'Épices naturelles', value: '0.5%' }
      ]
    },
    {
      title: t('product.specs.nutrition.title') || 'Valeurs Nutritionnelles',
      icon: <Scale size={20} className="text-olive" />,
      content: t('product.specs.nutrition.content') || 'Valeurs pour 100g de produit fini, analysées en laboratoire certifié.',
      details: [
        { label: t('product.specs.nutrition.protein') || 'Protéines', value: '35g' },
        { label: t('product.specs.nutrition.fat') || 'Lipides', value: '8g' },
        { label: t('product.specs.nutrition.salt') || 'Sel', value: '4.5g' },
        { label: t('product.specs.nutrition.energy') || 'Énergie', value: '220 kcal' }
      ]
    },
    {
      title: t('product.specs.conservation.title') || 'Conservation',
      icon: <Thermometer size={20} className="text-tabac" />,
      content: t('product.specs.conservation.content') || 'Conditions optimales de conservation pour préserver la qualité et la sécurité alimentaire.',
      details: [
        { label: t('product.specs.conservation.temp') || 'Température', value: '2-8°C' },
        { label: t('product.specs.conservation.dlc') || 'DLC', value: '30 jours' },
        { label: t('product.specs.conservation.opened') || 'Après ouverture', value: '5 jours' },
        { label: t('product.specs.conservation.packaging') || 'Conditionnement', value: 'Sous vide' }
      ]
    },
    {
      title: t('product.specs.certification.title') || 'Certification',
      icon: <Shield size={20} className="text-olive" />,
      content: t('product.specs.certification.content') || 'Certifications et labels de qualité garantissant l\'authenticité halal et artisanale.',
      details: [
        { label: t('product.specs.certification.halal') || 'Halal', value: t('product.specs.certification.certified') || 'Certifié' },
        { label: t('product.specs.certification.artisanal') || 'Artisanal', value: t('product.specs.certification.label') || 'Label' },
        { label: t('product.specs.certification.traceability') || 'Traçabilité', value: '100%' },
        { label: t('product.specs.certification.control') || 'Contrôle', value: t('product.specs.certification.daily') || 'Quotidien' }
      ]
    }
  ];

  const handleToggle = (index) => {
    setExpandedSpec(expandedSpec === index ? null : index);
  };

  return (
    <section 
      ref={sectionRef}
      id="caracteristiques"
      className="relative py-24 bg-gradient-to-b from-pierre via-ivory to-creme overflow-hidden"
    >
      {/* Background with parallax */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 zellige-pattern opacity-5"
      />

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
            {t('product.specs.title')}
          </h2>
          
          <p className="text-lg text-charcoal/80 max-w-2xl mx-auto leading-relaxed mb-8">
            {t('product.specs.description')}
          </p>
          
          <motion.div
            className="w-24 h-1 bg-laiton mx-auto"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          />
        </motion.div>

        {/* Specs accordion */}
        <motion.div
          className="max-w-4xl mx-auto space-y-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          {specs.map((spec, index) => (
            <SpecCard
              key={index}
              spec={spec}
              index={index}
              isExpanded={expandedSpec === index}
              onToggle={handleToggle}
            />
          ))}
        </motion.div>

        {/* Étiquette premium qui se remplit */}
        <motion.div
          className="mt-16 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="relative bg-gradient-to-br from-ivory to-champagne/20 border-2 border-laiton/30 rounded-xl p-8 grain-texture overflow-hidden"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.4 }}
          >
            {/* Étiquette background pattern */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-laiton/5 via-transparent to-champagne/10"
              initial={{ backgroundPosition: '0% 0%' }}
              whileInView={{ backgroundPosition: '100% 100%' }}
              transition={{ duration: 2, ease: "easeInOut" }}
              viewport={{ once: true }}
            />

            <div className="relative z-10 text-center">
              <h3 className="text-xl font-display font-bold text-charcoal mb-4">
                {t('product.specs.complete.title') || 'Fiche Technique Complète'}
              </h3>
              
              <p className="text-charcoal/80 mb-6 leading-relaxed">
                {t('product.specs.complete.description') || 'Téléchargez la documentation technique complète de nos produits avec toutes les spécifications détaillées.'}
              </p>

              <motion.button
                className="inline-flex items-center space-x-3 bg-laiton hover:bg-laiton/90 text-white px-8 py-4 rounded-lg font-medium transition-all duration-300"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 10px 30px rgba(184, 134, 11, 0.3)"
                }}
                whileTap={{ scale: 0.98 }}
              >
                <Download size={20} />
                <span>{t('product.specs.pdf')}</span>
              </motion.button>
            </div>

            {/* Decorative corners */}
            <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-laiton/30" />
            <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-laiton/30" />
            <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-laiton/30" />
            <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-laiton/30" />
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <motion.div
        className="absolute top-1/3 right-8 w-2 h-2 bg-champagne/60 rounded-full"
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.6, 1, 0.6]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <motion.div
        className="absolute bottom-1/4 left-16 w-1 h-1 bg-laiton/70 rounded-full"
        animate={{
          y: [0, -10, 0],
          opacity: [0.7, 1, 0.7]
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
    </section>
  );
};

export default ProductSpecs;
