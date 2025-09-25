import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { Check, Droplets, Flame, Building2, Clock } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation.jsx';

const StepCard = ({ step, index, isActive, progress }) => {
  const stepRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  
  const getStepIcon = (stepIndex) => {
    switch(stepIndex) {
      case 0: return <Check size={32} className="text-laiton" />;
      case 1: return <Droplets size={32} className="text-olive" />;
      case 2: return <Flame size={32} className="text-oxblood" />;
      case 3: return <Building2 size={32} className="text-tabac" />;
      default: return <Clock size={32} className="text-champagne" />;
    }
  };

  return (
    <motion.div
      ref={stepRef}
      className={`relative transition-all duration-1000 ${
        isActive ? 'opacity-100 scale-100' : 'opacity-70 scale-95'
      }`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      viewport={{ once: true, margin: "-100px" }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      {/* Step number and progress line */}
      <div className="flex items-start space-x-8">
        {/* Progress line and number */}
        <div className="flex flex-col items-center">
          <motion.div
            className="w-16 h-16 bg-gradient-to-br from-laiton/20 to-champagne/20 rounded-full flex items-center justify-center relative mb-4"
            animate={{
              scale: isActive ? 1.1 : 1,
              boxShadow: isActive 
                ? '0 0 30px rgba(184, 134, 11, 0.3)' 
                : '0 0 0 rgba(184, 134, 11, 0)'
            }}
            transition={{ duration: 0.6 }}
          >
            {getStepIcon(index)}
            
            {/* Dorure virtuelle effect */}
            <motion.div
              className="absolute inset-0 rounded-full bg-gradient-to-tr from-laiton/20 via-transparent to-champagne/10"
              animate={{
                opacity: isHovered ? 1 : 0,
                rotate: isHovered ? 45 : 0
              }}
              transition={{ duration: 0.4 }}
            />
            
            {/* Badge Halal glint for validation */}
            {isActive && (
              <motion.div
                className="absolute -top-2 -right-2 w-6 h-6 bg-olive rounded-full flex items-center justify-center"
                animate={{
                  scale: [1, 1.2, 1],
                  boxShadow: [
                    "0 0 0 rgba(128, 128, 0, 0.4)",
                    "0 0 15px rgba(128, 128, 0, 0.6)",
                    "0 0 0 rgba(128, 128, 0, 0.4)"
                  ]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Check size={12} className="text-white" />
              </motion.div>
            )}
          </motion.div>
          
          {/* Progress line */}
          {index < 3 && (
            <motion.div
              className="w-0.5 h-32 bg-gradient-to-b from-laiton to-laiton/30"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: progress > (index + 1) / 4 ? 1 : 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              style={{ transformOrigin: 'top' }}
            />
          )}
        </div>

        {/* Content */}
        <motion.div 
          className="flex-1 pb-16"
          animate={{
            x: isActive ? 0 : -10,
            opacity: isActive ? 1 : 0.8
          }}
          transition={{ duration: 0.6 }}
        >
          <div className="bg-gradient-to-br from-ivory via-creme to-pierre rounded-xl p-8 grain-texture relative overflow-hidden">
            {/* Background pattern */}
            <motion.div
              className="absolute inset-0 zellige-pattern opacity-10"
              animate={{
                backgroundPosition: isHovered ? '100% 100%' : '0% 0%'
              }}
              transition={{ duration: 2 }}
            />
            
            {/* Content */}
            <div className="relative z-10">
              <motion.h3
                className="text-2xl md:text-3xl font-display font-bold text-charcoal mb-4"
                animate={{
                  textShadow: isActive ? "0 0 15px rgba(184, 134, 11, 0.2)" : "0 0 0 rgba(184, 134, 11, 0)"
                }}
              >
                {step.title}
              </motion.h3>
              
              <motion.h4
                className="text-lg font-semibold text-laiton mb-4 uppercase tracking-wide"
                animate={{
                  opacity: isActive ? 1 : 0.7
                }}
              >
                {step.subtitle}
              </motion.h4>
              
              <motion.p
                className="text-charcoal/80 leading-relaxed"
                animate={{
                  opacity: isActive ? 1 : 0.8
                }}
              >
                {step.description}
              </motion.p>
            </div>

            {/* Step-specific micro-animations */}
            {index === 1 && isActive && (
              // Sel scintillant for Salaison
              <motion.div className="absolute top-4 right-4">
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-ivory rounded-full"
                    style={{
                      left: `${i * 8}px`,
                      top: `${Math.sin(i) * 10}px`
                    }}
                    animate={{
                      opacity: [0.3, 1, 0.3],
                      scale: [0.5, 1, 0.5]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.3,
                      ease: "easeInOut"
                    }}
                  />
                ))}
              </motion.div>
            )}

            {index === 2 && isActive && (
              // Fumée qui suit la ligne dorée for Fumage
              <motion.div
                className="absolute bottom-4 left-4 w-8 h-8 bg-gradient-to-t from-charcoal/20 to-transparent rounded-full"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.3, 0.7, 0.3]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            )}

            {index === 3 && isActive && (
              // Jauge hygrométrie qui respire for Affinage
              <motion.div className="absolute top-4 right-4">
                <motion.div
                  className="w-12 h-2 bg-pierre/30 rounded-full overflow-hidden"
                  animate={{
                    opacity: [0.6, 1, 0.6]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <motion.div
                    className="h-full bg-gradient-to-r from-laiton to-champagne rounded-full"
                    animate={{
                      width: ['60%', '80%', '60%']
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                </motion.div>
              </motion.div>
            )}

            {/* Decorative corner */}
            <motion.div
              className="absolute bottom-4 right-4 w-8 h-8 border-l-2 border-b-2 border-laiton/20"
              animate={{
                borderColor: isActive ? '#B8860B' : 'rgba(184, 134, 11, 0.2)',
                scale: isActive ? 1.1 : 1
              }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

const ArtisanSteps = () => {
  const sectionRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end center"]
  });

  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    const unsubscribe = scrollYProgress.onChange((value) => {
      const stepIndex = Math.floor(value * 4);
      setActiveStep(Math.min(stepIndex, 3));
    });

    return unsubscribe;
  }, [scrollYProgress]);

  const { t } = useTranslation();

  const artisanSteps = [
    {
      title: t('process.steps.items.selection.title'),
      subtitle: t('process.steps.items.selection.subtitle'),
      description: t('process.steps.items.selection.description')
    },
    {
      title: t('process.steps.items.salaison.title'),
      subtitle: t('process.steps.items.salaison.subtitle'),
      description: t('process.steps.items.salaison.description')
    },
    {
      title: t('process.steps.items.fumage.title'),
      subtitle: t('process.steps.items.fumage.subtitle'),
      description: t('process.steps.items.fumage.description')
    },
    {
      title: t('process.steps.items.affinage.title'),
      subtitle: t('process.steps.items.affinage.subtitle'),
      description: t('process.steps.items.affinage.description')
    }
  ];

  return (
    <section 
      ref={sectionRef}
      id="etapes-artisanales"
      className="relative py-24 bg-gradient-to-b from-ivory via-creme to-pierre overflow-hidden"
    >
      {/* Background with subtle pattern */}
      <div className="absolute inset-0 zellige-pattern opacity-5" />
      
      {/* Fil d'or continu */}
      <motion.div
        className="absolute left-8 md:left-16 lg:left-24 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-laiton/60 to-transparent"
        style={{
          scaleY: progress
        }}
        transition={{ duration: 0.3 }}
      />

      <div className="container-max section-padding relative z-10">
        {/* Section header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2
            className="text-3xl md:text-4xl lg:text-display font-display font-bold text-charcoal mb-6"
            animate={{
              textShadow: "0 0 25px rgba(184, 134, 11, 0.1)"
            }}
          >
            {t('process.steps.title')}
          </motion.h2>
          
          <motion.p
            className="text-lg md:text-xl text-charcoal/80 max-w-4xl mx-auto leading-relaxed mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {t('process.steps.description')}
          </motion.p>
          
          <motion.div
            className="w-24 h-1 bg-laiton mx-auto"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          />
        </motion.div>

        {/* Steps */}
        <div className="max-w-4xl mx-auto">
          {artisanSteps.map((step, index) => (
            <StepCard
              key={index}
              step={step}
              index={index}
              isActive={index === activeStep}
              progress={progress.get()}
            />
          ))}
        </div>

        {/* Progress indicator */}
        <motion.div
          className="fixed right-8 top-1/2 transform -translate-y-1/2 z-30 hidden lg:block"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ margin: "-200px" }}
        >
          <div className="flex flex-col space-y-4">
            {artisanSteps.map((_, index) => (
              <motion.div
                key={index}
                className="relative"
              >
                <motion.div
                  className={`w-3 h-12 rounded-full transition-all duration-500 ${
                    index === activeStep ? 'bg-laiton' : 'bg-pierre/50'
                  }`}
                  animate={{
                    scale: index === activeStep ? 1.2 : 1,
                    opacity: index === activeStep ? 1 : 0.6
                  }}
                />
                
                {/* Step label */}
                <motion.div
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 whitespace-nowrap"
                  animate={{
                    opacity: index === activeStep ? 1 : 0,
                    x: index === activeStep ? 0 : 10
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="text-sm font-medium text-charcoal bg-ivory/90 px-3 py-1 rounded-full shadow-lg">
                    Étape {index + 1}
                  </span>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <motion.div
        className="absolute top-1/4 right-12 w-4 h-4 bg-laiton/30 rounded-full"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.3, 0.7, 0.3]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <motion.div
        className="absolute bottom-1/4 left-16 w-2 h-2 border border-champagne/40 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      />
    </section>
  );
};

export default ArtisanSteps;
