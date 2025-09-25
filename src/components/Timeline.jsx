import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { Flame, Scale, Building2, Award } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation.jsx';

const TimelineStep = ({ year, title, description, index, isActive, progress }) => {
  const stepRef = useRef(null);
  
  return (
    <motion.div
      ref={stepRef}
      className={`relative py-16 transition-all duration-1000 ${
        isActive ? 'opacity-100' : 'opacity-60'
      }`}
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      viewport={{ once: true, margin: "-100px" }}
    >
      {/* Background temperature change */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-laiton/5 to-transparent"
        animate={{
          opacity: isActive ? 1 : 0,
          scale: isActive ? 1 : 0.95
        }}
        transition={{ duration: 0.8 }}
      />

      <div className="container-max section-padding">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
          index % 2 === 0 ? '' : 'lg:grid-flow-col-dense'
        }`}>
          {/* Content */}
          <motion.div 
            className={`${index % 2 === 0 ? '' : 'lg:col-start-2'} space-y-6`}
            animate={{ x: isActive ? 0 : (index % 2 === 0 ? -20 : 20) }}
            transition={{ duration: 0.6 }}
          >
            {/* Year with monogram */}
            <motion.div
              className="flex items-center space-x-4"
              whileHover={{ scale: 1.02 }}
            >
              <motion.div
                className="w-16 h-16 border-2 border-laiton rounded-full flex items-center justify-center"
                animate={{
                  borderColor: isActive ? '#B8860B' : '#B8860B60',
                  backgroundColor: isActive ? 'rgba(184, 134, 11, 0.1)' : 'transparent'
                }}
                transition={{ duration: 0.6 }}
              >
                <span className="text-laiton font-display font-bold text-sm">
                  {year.slice(-2)}
                </span>
              </motion.div>
              
              <motion.h3
                className="text-3xl md:text-4xl font-display font-bold text-charcoal"
                animate={{
                  color: isActive ? '#2F2F2F' : '#2F2F2F80'
                }}
              >
                {year} — {title}
              </motion.h3>
            </motion.div>

            {/* Description */}
            <motion.p
              className="text-lg text-charcoal/80 leading-relaxed"
              animate={{
                opacity: isActive ? 1 : 0.7
              }}
              transition={{ duration: 0.6 }}
            >
              {description}
            </motion.p>

            {/* Decorative elements */}
            <motion.div
              className="w-24 h-0.5 bg-laiton"
              animate={{
                width: isActive ? 96 : 48,
                opacity: isActive ? 1 : 0.5
              }}
              transition={{ duration: 0.8 }}
            />
          </motion.div>

          {/* Visual */}
          <motion.div 
            className={`${index % 2 === 0 ? '' : 'lg:col-start-1'} relative`}
            animate={{ 
              scale: isActive ? 1 : 0.95,
              opacity: isActive ? 1 : 0.8
            }}
            transition={{ duration: 0.6 }}
          >
            {/* Image placeholder with smoke effects */}
            <div className="relative aspect-[4/3] bg-gradient-to-br from-pierre via-creme to-ivory rounded-lg overflow-hidden grain-texture">
              {/* Smoke curtain reveal */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-charcoal/20 via-transparent to-charcoal/10"
                animate={{
                  opacity: isActive ? [0.8, 0.3, 0.8] : 0.9,
                  x: isActive ? ['-100%', '0%', '100%'] : 0
                }}
                transition={{ 
                  duration: isActive ? 3 : 0,
                  repeat: isActive ? Infinity : 0,
                  repeatDelay: 5
                }}
              />
              
              {/* Content based on year */}
              <div className="absolute inset-0 flex items-center justify-center">
                {year === '2020' && (
                  <motion.div
                    className="text-center"
                    animate={{ opacity: isActive ? 1 : 0.6 }}
                  >
                    <div className="w-16 h-16 mx-auto mb-4 bg-laiton/20 rounded-full flex items-center justify-center">
                      <Flame size={28} className="text-oxblood" />
                    </div>
                    <p className="text-charcoal font-medium">Mood Atelier</p>
                  </motion.div>
                )}
                
                {year === '2020–2022' && (
                  <motion.div
                    className="text-center"
                    animate={{ opacity: isActive ? 1 : 0.6 }}
                  >
                    <div className="w-16 h-16 mx-auto mb-4 bg-laiton/20 rounded-full flex items-center justify-center">
                      <Scale size={28} className="text-laiton" />
                    </div>
                    <p className="text-charcoal font-medium">Macro Matières</p>
                  </motion.div>
                )}
                
                {year === '2023' && (
                  <motion.div
                    className="text-center"
                    animate={{ opacity: isActive ? 1 : 0.6 }}
                  >
                    <div className="w-16 h-16 mx-auto mb-4 bg-laiton/20 rounded-full flex items-center justify-center">
                      <Building2 size={28} className="text-tabac" />
                    </div>
                    <p className="text-charcoal font-medium">Cave d'Affinage</p>
                    
                    {/* Animated salt particles */}
                    {isActive && (
                      <motion.div className="absolute inset-0 pointer-events-none">
                        {[...Array(8)].map((_, i) => (
                          <motion.div
                            key={i}
                            className="absolute w-1 h-1 bg-ivory rounded-full"
                            style={{
                              left: `${20 + i * 10}%`,
                              top: `${30 + Math.sin(i) * 20}%`
                            }}
                            animate={{
                              y: [0, -20, 0],
                              opacity: [0.3, 1, 0.3],
                              scale: [0.5, 1, 0.5]
                            }}
                            transition={{
                              duration: 3,
                              repeat: Infinity,
                              delay: i * 0.3,
                              ease: "easeInOut"
                            }}
                          />
                        ))}
                      </motion.div>
                    )}
                  </motion.div>
                )}
                
                {year === '2024' && (
                  <motion.div
                    className="text-center relative"
                    animate={{ opacity: isActive ? 1 : 0.6 }}
                  >
                    <div className="w-16 h-16 mx-auto mb-4 bg-laiton/20 rounded-full flex items-center justify-center relative">
                      <Award size={28} className="text-champagne" />
                      
                      {/* Halal badge glint */}
                      {isActive && (
                        <motion.div
                          className="absolute -top-2 -right-2 w-6 h-6 bg-olive rounded-full flex items-center justify-center text-xs text-white"
                          animate={{
                            scale: [1, 1.2, 1],
                            boxShadow: [
                              "0 0 0 rgba(128, 128, 0, 0.4)",
                              "0 0 20px rgba(128, 128, 0, 0.6)",
                              "0 0 0 rgba(128, 128, 0, 0.4)"
                            ]
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        >
                          ✓
                        </motion.div>
                      )}
                    </div>
                    <p className="text-charcoal font-medium">Reconnaissance</p>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

const Timeline = () => {
  const sectionRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);
  const { t } = useTranslation();
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end center"]
  });

  const timelineSteps = [
    {
      year: '2020',
      title: t('timeline.steps.2020.title'),
      description: t('timeline.steps.2020.description')
    },
    {
      year: '2020–2022',
      title: t('timeline.steps.2020-2022.title'),
      description: t('timeline.steps.2020-2022.description')
    },
    {
      year: '2023',
      title: t('timeline.steps.2023.title'),
      description: t('timeline.steps.2023.description')
    },
    {
      year: '2024',
      title: t('timeline.steps.2024.title'),
      description: t('timeline.steps.2024.description')
    }
  ];

  useEffect(() => {
    const unsubscribe = scrollYProgress.onChange((progress) => {
      const stepIndex = Math.floor(progress * timelineSteps.length);
      setActiveStep(Math.min(stepIndex, timelineSteps.length - 1));
    });

    return unsubscribe;
  }, [scrollYProgress, timelineSteps.length]);

  return (
    <section 
      ref={sectionRef}
      id="frise"
      className="relative py-24 bg-gradient-to-b from-ivory via-creme to-pierre overflow-hidden"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 zellige-pattern opacity-30" />
      
      {/* Golden thread connecting sections */}
      <motion.div
        className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-laiton via-laiton/60 to-laiton origin-top"
        style={{
          scaleY: useTransform(scrollYProgress, [0, 1], [0, 1])
        }}
      />

      {/* Section header */}
      <motion.div
        className="container-max section-padding text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl lg:text-display font-display font-bold text-charcoal mb-6">
          {t('timeline.title')}
        </h2>
        <div className="w-24 h-1 bg-laiton mx-auto" />
      </motion.div>

      {/* Timeline steps */}
      <div className="relative">
        {timelineSteps.map((step, index) => (
          <TimelineStep
            key={step.year}
            {...step}
            index={index}
            isActive={index === activeStep}
            progress={scrollYProgress}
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
        <div className="flex flex-col space-y-3">
          {timelineSteps.map((_, index) => (
            <motion.div
              key={index}
              className={`w-2 h-8 rounded-full transition-all duration-500 ${
                index === activeStep ? 'bg-laiton' : 'bg-pierre'
              }`}
              animate={{
                scale: index === activeStep ? 1.2 : 1,
                opacity: index === activeStep ? 1 : 0.6
              }}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Timeline;
