import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Check, Droplets, Flame, Building2, Clock, Eye } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation.jsx';

const ProcessStep = ({ step, index, isActive, getStepIcon }) => {

  return (
    <motion.div
      className="flex flex-col items-center text-center group"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
    >
      {/* Step circle */}
      <motion.div
        className="relative mb-4"
        animate={{
          scale: isActive ? 1.1 : 1
        }}
        transition={{ duration: 0.4 }}
      >
        <motion.div
          className="w-16 h-16 bg-gradient-to-br from-ivory to-creme border-2 border-pierre/30 rounded-full flex items-center justify-center relative"
          animate={{
            borderColor: isActive ? '#B8860B' : 'rgba(232, 230, 225, 0.3)',
            backgroundColor: isActive ? '#F7F3E9' : '#F8F6F0',
            boxShadow: isActive 
              ? '0 8px 25px rgba(184, 134, 11, 0.2)' 
              : '0 2px 8px rgba(47, 47, 47, 0.05)'
          }}
          transition={{ duration: 0.4 }}
        >
          {getStepIcon(index)}
          
          {/* Step number */}
          <motion.div
            className="absolute -top-2 -right-2 w-6 h-6 bg-laiton text-white rounded-full flex items-center justify-center text-xs font-bold"
            animate={{
              scale: isActive ? 1.1 : 1
            }}
            transition={{ duration: 0.4 }}
          >
            {index + 1}
          </motion.div>
        </motion.div>

        {/* Micro-animations spécifiques */}
        {index === 2 && isActive && (
          // Fumée à froid for Fumage
          <motion.div
            className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-2 h-8 bg-gradient-to-t from-charcoal/30 to-transparent rounded-full"
            animate={{
              opacity: [0.3, 0.7, 0.3],
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        )}

        {index === 4 && isActive && (
          // Jauge hygrométrie for Affinage
          <motion.div
            className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-pierre/30 rounded-full overflow-hidden"
          >
            <motion.div
              className="h-full bg-gradient-to-r from-laiton to-champagne rounded-full"
              animate={{
                width: ['40%', '70%', '40%']
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>
        )}
      </motion.div>

      {/* Step title */}
      <motion.h4
        className="text-sm font-semibold text-charcoal mb-1"
        animate={{
          color: isActive ? '#2F2F2F' : '#2F2F2F80'
        }}
        transition={{ duration: 0.4 }}
      >
        {step.title}
      </motion.h4>
      
      <p className="text-xs text-charcoal/60 max-w-20">
        {step.subtitle}
      </p>

      {/* Connection line */}
      {index < 5 && (
        <motion.div
          className="hidden md:block absolute top-8 left-full w-8 h-px bg-gradient-to-r from-laiton/60 to-laiton/30"
          style={{ marginLeft: '2rem' }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: index * 0.2 }}
          viewport={{ once: true }}
        />
      )}
    </motion.div>
  );
};

const ProcessReminder = () => {
  const sectionRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);
  const { t } = useTranslation();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end center"]
  });

  // Auto-progression des étapes
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep(prev => (prev + 1) % 6);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const getStepIcon = (stepIndex) => {
    const icons = [
      <Check size={20} className="text-laiton" />,
      <Droplets size={20} className="text-olive" />,
      <Flame size={20} className="text-oxblood" />,
      <Building2 size={20} className="text-tabac" />,
      <Clock size={20} className="text-champagne" />,
      <Eye size={20} className="text-laiton" />
    ];
    return icons[stepIndex] || icons[0];
  };

  const processSteps = [
    { title: 'Sélection', subtitle: 'Choix expert' },
    { title: 'Salaison', subtitle: 'Sel naturel' },
    { title: 'Fumage', subtitle: 'Bois noble' },
    { title: 'Séchage', subtitle: 'Patience' },
    { title: 'Affinage', subtitle: '12+ mois' },
    { title: 'Contrôle', subtitle: 'Qualité' }
  ];

  return (
    <section 
      ref={sectionRef}
      id="processus-rappel"
      className="relative py-24 bg-gradient-to-b from-ivory via-creme to-pierre overflow-hidden"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 zellige-pattern opacity-3" />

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
            {t('product.process.title')}
          </h2>
          
          <p className="text-lg text-charcoal/80 max-w-3xl mx-auto leading-relaxed mb-8">
            {t('product.process.description')}
          </p>
          
          <motion.div
            className="w-24 h-1 bg-laiton mx-auto"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          />
        </motion.div>

        {/* Process stepper - horizontal on desktop, vertical on mobile */}
        <div className="relative">
          {/* Desktop: horizontal stepper */}
          <div className="hidden md:grid md:grid-cols-6 gap-8 relative">
            {processSteps.map((step, index) => (
              <ProcessStep
                key={index}
                step={step}
                index={index}
                isActive={index === activeStep}
                getStepIcon={getStepIcon}
              />
            ))}
          </div>

          {/* Mobile: vertical stepper */}
          <div className="md:hidden space-y-6">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                className="flex items-center space-x-4 p-4 bg-gradient-to-r from-ivory to-creme rounded-lg border border-pierre/30"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                animate={{
                  backgroundColor: index === activeStep ? '#F7F3E9' : '#F8F6F0',
                  borderColor: index === activeStep ? '#B8860B' : 'rgba(232, 230, 225, 0.3)'
                }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-laiton/20 to-champagne/20 rounded-full flex items-center justify-center">
                  {getStepIcon(index)}
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal">{step.title}</h4>
                  <p className="text-charcoal/60 text-sm">{step.subtitle}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Progress indicator */}
          <motion.div
            className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-laiton to-champagne rounded-full hidden md:block"
            style={{
              width: `${((activeStep + 1) / processSteps.length) * 100}%`
            }}
            transition={{ duration: 0.5 }}
          />
        </div>

        {/* Call to action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.button
            className="btn-secondary"
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 10px 30px rgba(184, 134, 11, 0.2)"
            }}
            whileTap={{ scale: 0.98 }}
          >
{t('product.process.cta')}
          </motion.button>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <motion.div
        className="absolute top-1/4 left-8 w-3 h-3 bg-laiton/40 rounded-full"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.4, 0.8, 0.4]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
    </section>
  );
};

export default ProcessReminder;
