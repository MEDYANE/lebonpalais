import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { Flame, Scale, Building2, Award, Camera, Users, ChefHat } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation.jsx';

// Import timeline images
import defiImage from '../assets/images/defi.webp';
import teamPhoto2 from '../assets/images/photo_of_team2.webp';
import teamDecoupe from '../assets/images/photo_team_decoupe.webp';
import screenshot1 from '../assets/images/Screenshot 2025-09-25 at 22.09.09.webp';
import screenshot2 from '../assets/images/Screenshot 2025-09-25 at 22.09.23.webp';
import screenshot3 from '../assets/images/Screenshot 2025-09-25 at 22.09.38.webp';

const TimelineStep = ({ year, title, description, index, isActive, progress, image, icon: Icon }) => {
  const stepRef = useRef(null);

  return (
    <motion.div
      ref={stepRef}
      className={`relative py-20 transition-all duration-1000 ${isActive ? 'opacity-100' : 'opacity-70'
        }`}
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      viewport={{ once: true, margin: "-100px" }}
    >
      {/* Background temperature change */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-laiton/8 to-transparent"
        animate={{
          opacity: isActive ? 1 : 0,
          scale: isActive ? 1 : 0.98
        }}
        transition={{ duration: 0.8 }}
      />

      <div className="container-max section-padding">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${index % 2 === 0 ? '' : 'lg:grid-flow-col-dense'
          }`}>
          {/* Content */}
          <motion.div
            className={`${index % 2 === 0 ? '' : 'lg:col-start-2'} space-y-8`}
            animate={{ x: isActive ? 0 : (index % 2 === 0 ? -30 : 30) }}
            transition={{ duration: 0.6 }}
          >
            {/* Year with enhanced monogram */}
            <motion.div
              className="flex items-center space-x-6"
              whileHover={{ scale: 1.02 }}
            >
              <motion.div
                className="relative w-20 h-20 border-3 border-red rounded-full flex items-center justify-center"
                animate={{
                  borderColor: isActive ? '#DC143C' : '#DC143C60',
                  backgroundColor: isActive ? 'rgba(220, 20, 60, 0.15)' : 'rgba(0, 0, 0, 0)',
                  boxShadow: isActive
                    ? '0 0 0 4px rgba(220, 20, 60, 0.2), 0 8px 25px rgba(220, 20, 60, 0.15)'
                    : '0 0 0 0px rgba(220, 20, 60, 0), 0 4px 15px rgba(220, 20, 60, 0.1)'
                }}
                transition={{ duration: 0.6 }}
              >
                <span className="text-red font-display font-bold text-lg">
                  {year.slice(-2)}
                </span>

                {/* Glowing ring animation */}
                {isActive && (
                  <motion.div
                    className="absolute inset-0 border-2 border-red/30 rounded-full"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.5, 0.8, 0.5]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                )}
              </motion.div>

              <motion.h3
                className="text-4xl md:text-5xl font-display font-bold text-white"
                animate={{
                  color: isActive ? '#1a1a1a' : '#1a1a1a80',
                  textShadow: isActive ? '0 0 20px rgba(220, 20, 60, 0.2)' : '0 0 0 rgba(220, 20, 60, 0)'
                }}
                transition={{ duration: 0.6 }}
              >
                {year} — {title}
              </motion.h3>
            </motion.div>

            {/* Description */}
            <motion.p
              className="text-xl text-white/80 leading-relaxed"
              animate={{
                opacity: isActive ? 1 : 0.8
              }}
              transition={{ duration: 0.6 }}
            >
              {description}
            </motion.p>

            {/* Enhanced decorative elements */}
            <motion.div
              className="flex items-center space-x-4"
              animate={{
                opacity: isActive ? 1 : 0.6
              }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="w-32 h-1 bg-gradient-to-r from-laiton to-champagne rounded-full"
                animate={{
                  width: isActive ? 128 : 64,
                  opacity: isActive ? 1 : 0.5
                }}
                transition={{ duration: 0.8 }}
              />
              {Icon && (
                <motion.div
                  className="w-8 h-8 text-red"
                  animate={{
                    scale: isActive ? 1.1 : 1,
                    rotate: isActive ? 5 : 0
                  }}
                  transition={{ duration: 0.6 }}
                >
                  <Icon size={32} />
                </motion.div>
              )}
            </motion.div>
          </motion.div>

          {/* Enhanced Visual with Image */}
          <motion.div
            className={`${index % 2 === 0 ? '' : 'lg:col-start-1'} relative`}
            animate={{
              scale: isActive ? 1 : 0.95,
              opacity: isActive ? 1 : 0.8
            }}
            transition={{ duration: 0.6 }}
          >
            {/* Image container with premium styling */}
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl group">
              {/* Main image */}
              {image && (
                <motion.img
                  src={image}
                  alt={`${year} - ${title}`}
                  className="w-full h-full object-cover"
                  initial={{ scale: 1.1, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                  viewport={{ once: true }}
                  animate={{
                    filter: isActive ? 'brightness(1.05) saturate(1.1)' : 'brightness(1) saturate(1)'
                  }}
                />
              )}

              {/* Elegant overlay gradient */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-transparent via-charcoal/10 to-charcoal/20"
                animate={{
                  opacity: isActive ? 0.3 : 0.5
                }}
                transition={{ duration: 0.6 }}
              />

              {/* Shimmer effect on hover */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{
                  x: isActive ? ['-100%', '100%'] : '-100%',
                  opacity: isActive ? [0, 1, 0] : 0
                }}
                transition={{ duration: 2, repeat: isActive ? Infinity : 0 }}
              />

              {/* Floating particles for active state */}
              {isActive && (
                <motion.div className="absolute inset-0 pointer-events-none">
                  {[...Array(12)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-2 h-2 bg-red/60 rounded-full"
                      style={{
                        left: `${10 + i * 8}%`,
                        top: `${20 + Math.sin(i) * 30}%`
                      }}
                      animate={{
                        y: [0, -30, 0],
                        opacity: [0.4, 1, 0.4],
                        scale: [0.5, 1.2, 0.5]
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        delay: i * 0.2,
                        ease: "easeInOut"
                      }}
                    />
                  ))}
                </motion.div>
              )}

              {/* Corner accent */}
              <motion.div
                className="absolute top-6 right-6 w-12 h-12 border-t-2 border-r-2 border-red/60"
                animate={{
                  borderColor: isActive ? '#DC143C' : 'rgba(220, 20, 60, 0.6)',
                  scale: isActive ? 1.1 : 1
                }}
                transition={{ duration: 0.4 }}
              />

              {/* Bottom accent */}
              <motion.div
                className="absolute bottom-6 left-6 w-16 h-1 bg-gradient-to-r from-laiton to-champagne rounded-full"
                animate={{
                  width: isActive ? 64 : 32,
                  opacity: isActive ? 1 : 0.7
                }}
                transition={{ duration: 0.6 }}
              />

              {/* Icon overlay for context */}
              {Icon && (
                <motion.div
                  className="absolute bottom-6 right-6 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center"
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.5 }}
                  viewport={{ once: true }}
                  animate={{
                    backgroundColor: isActive ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 0.9)',
                    scale: isActive ? 1.05 : 1
                  }}
                >
                  <Icon size={20} className="text-red" />
                </motion.div>
              )}
            </div>

            {/* Floating decorative elements around image */}
            <motion.div
              className="absolute -top-4 -left-4 w-8 h-8 border border-red/30 rounded-full"
              animate={{
                rotate: isActive ? 360 : 0,
                scale: isActive ? 1.2 : 1
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />

            <motion.div
              className="absolute -bottom-4 -right-4 w-6 h-6 bg-red-light/40 rounded-full"
              animate={{
                scale: isActive ? [1, 1.5, 1] : 1,
                opacity: isActive ? [0.6, 1, 0.6] : 0.6
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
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
      description: t('timeline.steps.2020.description'),
      image: teamPhoto2,
      icon: Flame
    },
    {
      year: '2020–2022',
      title: t('timeline.steps.2020-2022.title'),
      description: t('timeline.steps.2020-2022.description'),
      image: teamDecoupe,
      icon: Scale
    },
    {
      year: '2023',
      title: t('timeline.steps.2023.title'),
      description: t('timeline.steps.2023.description'),
      image: defiImage,
      icon: Building2
    },
    {
      year: '2024',
      title: t('timeline.steps.2024.title'),
      description: t('timeline.steps.2024.description'),
      image: screenshot1,
      icon: Award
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
      className="relative py-32 bg-gradient-to-b from-black-light via-creme to-charcoal overflow-hidden"
    >
      {/* Enhanced background pattern */}
      <motion.div
        className="absolute inset-0 zellige-pattern opacity-20"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%']
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      {/* Section header */}
      <motion.div
        className="container-max section-padding text-center mb-20"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <motion.h2
          className="text-4xl md:text-5xl lg:text-display font-display font-bold text-white mb-8"
          animate={{
            textShadow: [
              '0 0 0 rgba(220, 20, 60, 0)',
              '0 0 30px rgba(220, 20, 60, 0.3)',
              '0 0 0 rgba(220, 20, 60, 0)'
            ]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          {t('timeline.title')}
        </motion.h2>

        <motion.div
          className="w-32 h-1 bg-gradient-to-r from-laiton via-champagne to-laiton mx-auto rounded-full"
          initial={{ width: 0 }}
          whileInView={{ width: 128 }}
          transition={{ duration: 1, delay: 0.3 }}
          viewport={{ once: true }}
        />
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

      {/* Enhanced progress indicator */}
      <motion.div
        className="fixed right-8 top-1/2 transform -translate-y-1/2 z-30 hidden lg:block"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        viewport={{ margin: "-200px" }}
      >
        <div className="flex flex-col space-y-4">
          {timelineSteps.map((_, index) => (
            <motion.div
              key={index}
              className="relative"
              whileHover={{ scale: 1.2 }}
            >
              <motion.div
                className={`w-3 h-12 rounded-full transition-all duration-500 ${index === activeStep ? 'bg-gradient-to-b from-laiton to-champagne' : 'bg-charcoal/60'
                  }`}
                animate={{
                  scale: index === activeStep ? 1.3 : 1,
                  opacity: index === activeStep ? 1 : 0.6,
                  boxShadow: index === activeStep
                    ? '0 0 20px rgba(220, 20, 60, 0.4)'
                    : '0 0 0 rgba(220, 20, 60, 0)'
                }}
                transition={{ duration: 0.5 }}
              />

              {/* Glowing ring for active step */}
              {index === activeStep && (
                <motion.div
                  className="absolute inset-0 w-3 h-12 rounded-full border-2 border-red/40"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.6, 0.8, 0.6]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Additional floating elements */}
      <motion.div
        className="absolute top-1/4 left-8 w-4 h-4 bg-red/40 rounded-full"
        animate={{
          scale: [1, 1.8, 1],
          opacity: [0.4, 0.8, 0.4]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute bottom-1/3 right-12 w-20 h-20 border-2 border-red-light/30 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        className="absolute top-1/2 left-4 w-2 h-2 bg-red-light/60 rounded-full"
        animate={{
          y: [-15, 15, -15],
          opacity: [0.6, 1, 0.6]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
    </section>
  );
};

export default Timeline;