import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { 
  BookOpen, 
  Cog, 
  Scissors, 
  Package, 
  Thermometer, 
  Wrench,
  GitBranch,
  ChevronRight
} from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation.jsx';

const GuideSection = ({ section, index, isActive, onActivate }) => {
  const sectionRef = useRef(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const getSectionIcon = (sectionIndex) => {
    const icons = [
      <BookOpen size={24} className="text-laiton" />,
      <Cog size={24} className="text-olive" />,
      <Scissors size={24} className="text-oxblood" />,
      <Package size={24} className="text-tabac" />,
      <Thermometer size={24} className="text-champagne" />,
      <Wrench size={24} className="text-laiton" />,
      <GitBranch size={24} className="text-tabac" />
    ];
    return icons[sectionIndex] || icons[0];
  };

  useEffect(() => {
    if (isActive) {
      setIsExpanded(true);
    }
  }, [isActive]);

  return (
    <motion.div
      ref={sectionRef}
      className={`relative transition-all duration-500 ${
        isActive ? 'opacity-100' : 'opacity-70'
      }`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true, margin: "-50px" }}
    >
      <div className="bg-gradient-to-br from-ivory via-creme to-pierre rounded-xl overflow-hidden grain-texture relative">
        {/* Background pattern */}
        <motion.div
          className="absolute inset-0 zellige-pattern opacity-5"
          animate={{
            backgroundPosition: isActive ? '100% 100%' : '0% 0%'
          }}
          transition={{ duration: 3 }}
        />

        {/* Header */}
        <motion.button
          className="w-full p-6 text-left flex items-center justify-between hover:bg-pierre/20 transition-colors duration-300"
          onClick={() => {
            onActivate(index);
            setIsExpanded(!isExpanded);
          }}
          whileHover={{ x: 5 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center space-x-4">
            <motion.div
              className="w-12 h-12 bg-gradient-to-br from-laiton/20 to-champagne/20 rounded-full flex items-center justify-center"
              animate={{
                scale: isActive ? 1.1 : 1,
                boxShadow: isActive 
                  ? '0 0 20px rgba(184, 134, 11, 0.2)' 
                  : '0 0 0 rgba(184, 134, 11, 0)'
              }}
              transition={{ duration: 0.4 }}
            >
              {getSectionIcon(index)}
            </motion.div>
            
            <div>
              <h3 className="text-xl font-display font-semibold text-charcoal">
                {index + 1}. {section.title}
              </h3>
              {section.subtitle && (
                <p className="text-charcoal/60 text-sm">{section.subtitle}</p>
              )}
            </div>
          </div>

          <motion.div
            animate={{ rotate: isExpanded ? 90 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronRight size={20} className="text-charcoal/60" />
          </motion.div>
        </motion.button>

        {/* Expandable content */}
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ 
            height: isExpanded ? 'auto' : 0,
            opacity: isExpanded ? 1 : 0
          }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="overflow-hidden"
        >
          <div className="px-6 pb-6">
            <motion.div
              className="border-t border-pierre/30 pt-6"
              initial={{ y: -20 }}
              animate={{ y: isExpanded ? 0 : -20 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              {section.content && (
                <div className="space-y-4">
                  {section.content.map((item, itemIndex) => (
                    <motion.div
                      key={itemIndex}
                      className="flex items-start space-x-3"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: isExpanded ? 1 : 0, x: isExpanded ? 0 : -10 }}
                      transition={{ duration: 0.3, delay: itemIndex * 0.1 }}
                    >
                      <motion.div
                        className="w-2 h-2 bg-laiton rounded-full mt-2 flex-shrink-0"
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [0.6, 1, 0.6]
                        }}
                        transition={{ 
                          duration: 2, 
                          repeat: Infinity, 
                          delay: itemIndex * 0.3,
                          ease: "easeInOut" 
                        }}
                      />
                      <div>
                        <h4 className="font-semibold text-charcoal mb-1">{item.title}</h4>
                        <p className="text-charcoal/80 text-sm leading-relaxed">{item.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {section.description && (
                <motion.p
                  className="text-charcoal/80 leading-relaxed"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isExpanded ? 1 : 0 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                >
                  {section.description}
                </motion.p>
              )}

              {/* Special content for specific sections */}
              {index === 1 && isExpanded && (
                // Diagramme ruban temps for Processus de Fabrication
                <motion.div
                  className="mt-6 p-4 bg-pierre/20 rounded-lg"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <h5 className="font-semibold text-charcoal mb-3">Diagramme Temps</h5>
                  <div className="flex items-center space-x-2 overflow-x-auto">
                    {[
                      { name: 'Sélection', duration: '1j', width: 'w-8' },
                      { name: 'Salaison', duration: '3-7j', width: 'w-16' },
                      { name: 'Maturation', duration: '2-4s', width: 'w-24' },
                      { name: 'Séchage', duration: '2s-6m', width: 'w-32' },
                      { name: 'Affinage', duration: '12m+', width: 'w-40' }
                    ].map((phase, i) => (
                      <motion.div
                        key={i}
                        className={`${phase.width} h-8 bg-gradient-to-r from-laiton/60 to-champagne/40 rounded flex items-center justify-center`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                      >
                        <span className="text-xs font-medium text-charcoal">
                          {phase.duration}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {index === 5 && isExpanded && (
                // Grille pictos matériel
                <motion.div
                  className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  {[
                    'Chambres froides', 'Capteurs T°/Hygro', 'Humidificateurs',
                    'Balances', 'Trancheuse', 'Fumoirs'
                  ].map((equipment, i) => (
                    <motion.div
                      key={i}
                      className="p-3 bg-ivory/50 rounded-lg text-center hover:bg-pierre/20 transition-colors duration-300"
                      whileHover={{ scale: 1.05 }}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.1 }}
                    >
                      <Wrench size={20} className="text-laiton mx-auto mb-2" />
                      <span className="text-xs font-medium text-charcoal">{equipment}</span>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {index === 6 && isExpanded && (
                // Ligne de vie dorée avec nœuds
                <motion.div
                  className="mt-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <h5 className="font-semibold text-charcoal mb-4">Processus Condensé</h5>
                  <div className="relative">
                    {/* Ligne de vie */}
                    <motion.div
                      className="absolute top-6 left-6 right-6 h-px bg-gradient-to-r from-laiton via-champagne to-laiton"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 2, delay: 0.5 }}
                    />
                    
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {[
                        'Sélection', 'Salaison', 'Repos/Maturation',
                        'Séchage', 'Affinage', 'Fumage'
                      ].map((step, i) => (
                        <motion.div
                          key={i}
                          className="relative text-center"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.4, delay: i * 0.2 }}
                        >
                          <motion.div
                            className="w-12 h-12 bg-gradient-to-br from-laiton to-champagne rounded-full flex items-center justify-center mx-auto mb-2 text-white font-bold text-sm"
                            whileHover={{ scale: 1.1 }}
                          >
                            {i + 1}
                          </motion.div>
                          <span className="text-xs font-medium text-charcoal">{step}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </div>
        </motion.div>

        {/* Progress indicator */}
        <motion.div
          className="absolute left-0 top-0 w-1 bg-laiton"
          initial={{ height: 0 }}
          animate={{ height: isActive ? '100%' : '0%' }}
          transition={{ duration: 0.5 }}
        />
      </div>
    </motion.div>
  );
};

const CompleteGuide = () => {
  const sectionRef = useRef(null);
  const [activeSection, setActiveSection] = useState(0);
  const [readingProgress, setReadingProgress] = useState(0);
  const { t } = useTranslation();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end center"]
  });

  useEffect(() => {
    const unsubscribe = scrollYProgress.onChange((progress) => {
      setReadingProgress(progress);
      const sectionIndex = Math.floor(progress * guideSections.length);
      setActiveSection(Math.min(sectionIndex, guideSections.length - 1));
    });

    return unsubscribe;
  }, [scrollYProgress]);

  const guideSections = [
    {
      title: "La Charcuterie Artisanale, c'est quoi ?",
      subtitle: "Définition et principes",
      content: [
        {
          title: "Méthodes traditionnelles",
          description: "Salaison, séchage, fumage, marinades maison selon les techniques ancestrales."
        },
        {
          title: "Ingrédients de qualité",
          description: "Viandes supérieures, épices naturelles, sans additifs chimiques."
        },
        {
          title: "Petites quantités",
          description: "Production artisanale permettant un contrôle maximal de la qualité."
        },
        {
          title: "Savoir-faire humain",
          description: "Jugement et expertise de l'artisan à chaque étape du processus."
        },
        {
          title: "Produits uniques",
          description: "Chaque lot présente ses propres subtilités et caractéristiques."
        }
      ]
    },
    {
      title: "Le Processus de la Fabrication",
      subtitle: "Étapes détaillées de A à Z",
      content: [
        {
          title: "Sélection de la viande",
          description: "Bœuf central de qualité supérieure, sélectionné selon nos critères stricts."
        },
        {
          title: "Salaison",
          description: "Sèche, saumure ou SSV selon le produit, durées variables de 3 à 7 jours."
        },
        {
          title: "Repos / Maturation",
          description: "Pénétration du sel et des épices dans la chair, 2 à 4 semaines."
        },
        {
          title: "Séchage",
          description: "Élimination progressive de l'humidité, de 2 semaines à plusieurs mois."
        },
        {
          title: "Affinage",
          description: "Développement des arômes, jusqu'à 12+ mois pour nos produits premium."
        },
        {
          title: "Fumage",
          description: "À froid pour parfumer, à chaud pour cuire, avec des bois naturels sélectionnés."
        }
      ]
    },
    {
      title: "Le Processus de la Découpe",
      subtitle: "Précision et contrôle",
      description: "Découpe manuelle au couteau ou à la trancheuse selon le produit. Contrôle visuel et olfactif avant et pendant la découpe pour garantir la qualité optimale."
    },
    {
      title: "Le Processus de l'Emballage",
      subtitle: "Conservation et traçabilité",
      description: "Conditionnement entier ou tranché sous vide. Étiquetage complet : nom, poids, date de production, numéro de lot, DLC (6-12 mois), liste des ingrédients, conditions de conservation (2-5°C), consommation sous 5 jours après ouverture."
    },
    {
      title: "Les Conditions de Stockage",
      subtitle: "Préservation optimale",
      description: "Mise sous vide après préparation. Perte naturelle de 30-40% du poids initial due au séchage. Conservation entre 2 et 5°C pour maintenir la qualité et la sécurité alimentaire."
    },
    {
      title: "Le Matériel Utilisé",
      subtitle: "Équipements professionnels",
      content: [
        {
          title: "Chambres froides",
          description: "Contrôle précis de la température pour chaque étape."
        },
        {
          title: "Capteurs T°/Hygrométrie",
          description: "Surveillance continue des conditions d'affinage."
        },
        {
          title: "Équipements spécialisés",
          description: "Humidificateurs, déshumidificateurs, balances de précision, trancheuse manuelle, machine sous vide, fumoirs en bois massif."
        }
      ]
    },
    {
      title: "Schémas de Fonctionnement",
      subtitle: "Vue d'ensemble du processus",
      description: "Circulation de la viande : Réception → Sélection/Préparation → Salage → Maturation → Séchage → Fin de production. Processus condensé en 6 étapes clés pour une compréhension globale."
    }
  ];

  return (
    <section 
      ref={sectionRef}
      id="guide-complet"
      className="relative py-24 bg-gradient-to-b from-pierre via-ivory to-creme overflow-hidden"
    >
      {/* Background with subtle pattern */}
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
            {t('process.guide.title')}
          </h2>
          
          <p className="text-lg md:text-xl text-charcoal/80 max-w-4xl mx-auto leading-relaxed mb-8">
            {t('process.guide.description')}
          </p>
          
          <motion.div
            className="w-24 h-1 bg-laiton mx-auto"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* TOC latéral */}
          <div className="lg:col-span-1">
            <motion.div
              className="sticky top-32 bg-gradient-to-br from-ivory to-creme rounded-xl p-6 grain-texture"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="font-display font-semibold text-charcoal mb-4">
                {t('process.guide.toc')}
              </h3>
              
              {/* Progress de lecture */}
              <motion.div
                className="w-full h-1 bg-pierre/30 rounded-full mb-6 overflow-hidden"
              >
                <motion.div
                  className="h-full bg-gradient-to-r from-laiton to-champagne rounded-full"
                  style={{ width: `${readingProgress * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>

              <nav className="space-y-2">
                {guideSections.map((section, index) => (
                  <motion.button
                    key={index}
                    className={`w-full text-left p-3 rounded-lg transition-all duration-300 ${
                      activeSection === index 
                        ? 'bg-laiton/10 text-laiton' 
                        : 'text-charcoal/70 hover:bg-pierre/20'
                    }`}
                    onClick={() => setActiveSection(index)}
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="text-sm font-medium">
                      {index + 1}. {section.title}
                    </span>
                  </motion.button>
                ))}
              </nav>
            </motion.div>
          </div>

          {/* Contenu principal */}
          <div className="lg:col-span-3 space-y-6">
            {guideSections.map((section, index) => (
              <GuideSection
                key={index}
                section={section}
                index={index}
                isActive={index === activeSection}
                onActivate={setActiveSection}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Fil d'or connecteur */}
      <motion.div
        className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-laiton/40 to-transparent"
        style={{
          scaleY: readingProgress
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Decorative elements */}
      <motion.div
        className="absolute top-1/3 right-8 w-3 h-3 bg-champagne/60 rounded-full"
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.6, 1, 0.6]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
    </section>
  );
};

export default CompleteGuide;
