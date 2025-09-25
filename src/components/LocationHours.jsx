import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { MapPin, Car, Train, Bus, Clock, Calendar, ExternalLink } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation.jsx';

const AccessCard = ({ access, index, isHovered, onHover }) => {
  const { t } = useTranslation();

  const getAccessIcon = (type) => {
    switch(type) {
      case 'parking': return <Car size={20} className="text-laiton" />;
      case 'metro': return <Train size={20} className="text-oxblood" />;
      case 'bus': return <Bus size={20} className="text-tabac" />;
      default: return <MapPin size={20} className="text-champagne" />;
    }
  };

  return (
    <motion.div
      className="relative cursor-pointer"
      onHoverStart={() => onHover(index)}
      onHoverEnd={() => onHover(null)}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="flex items-center space-x-3 bg-ivory/80 border border-pierre/30 rounded-lg p-4 transition-all duration-300"
        animate={{
          backgroundColor: isHovered ? '#F7F3E9' : '#F8F6F0',
          borderColor: isHovered ? '#B8860B' : 'rgba(232, 230, 225, 0.3)',
          boxShadow: isHovered 
            ? '0 8px 25px rgba(184, 134, 11, 0.1)' 
            : '0 2px 8px rgba(47, 47, 47, 0.05)'
        }}
        transition={{ duration: 0.3 }}
      >
        <motion.div
          animate={{
            scale: isHovered ? 1.1 : 1,
            rotate: isHovered ? 5 : 0
          }}
          transition={{ duration: 0.3 }}
        >
          <div className="w-10 h-10 bg-gradient-to-br from-laiton/20 to-champagne/20 rounded-full flex items-center justify-center">
            {getAccessIcon(access.type)}
          </div>
        </motion.div>
        
        <div className="flex-1">
          <h4 className="font-semibold text-charcoal text-sm">{access.title}</h4>
          <p className="text-charcoal/70 text-xs">{access.details}</p>
        </div>

        {/* Lignes d'accès qui s'allument */}
        <motion.div
          className="w-2 h-8 bg-gradient-to-b from-laiton/30 to-transparent rounded-full"
          animate={{
            opacity: isHovered ? 1 : 0.3,
            scale: isHovered ? 1.2 : 1
          }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>
    </motion.div>
  );
};

const HoursDisplay = () => {
  const { t } = useTranslation();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);
      
      const day = now.getDay();
      const hour = now.getHours();
      
      // Check if open (Mon-Fri 9-18, Sat 9-13, Sun closed)
      if (day === 0) { // Sunday
        setIsOpen(false);
      } else if (day === 6) { // Saturday
        setIsOpen(hour >= 9 && hour < 13);
      } else { // Monday-Friday
        setIsOpen(hour >= 9 && hour < 18);
      }
    }, 60000); // Update every minute

    return () => clearInterval(timer);
  }, []);

  const hours = [
    { day: t('contact.hours.monday') || 'Lundi', time: '9h00–18h00' },
    { day: t('contact.hours.tuesday') || 'Mardi', time: '9h00–18h00' },
    { day: t('contact.hours.wednesday') || 'Mercredi', time: '9h00–18h00' },
    { day: t('contact.hours.thursday') || 'Jeudi', time: '9h00–18h00' },
    { day: t('contact.hours.friday') || 'Vendredi', time: '9h00–18h00' },
    { day: t('contact.hours.saturday') || 'Samedi', time: '9h00–13h00' },
    { day: t('contact.hours.sunday') || 'Dimanche', time: t('contact.hours.closed') || 'Fermé' }
  ];

  return (
    <motion.div
      className="bg-gradient-to-br from-ivory to-creme border border-pierre/30 rounded-xl p-6 grain-texture"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      {/* Status flipboard */}
      <motion.div
        className="text-center mb-6"
        animate={{
          scale: isOpen ? 1.05 : 1
        }}
        transition={{ duration: 0.3 }}
      >
        <motion.div
          className={`inline-flex items-center space-x-3 px-4 py-2 rounded-full ${
            isOpen ? 'bg-olive/10 text-olive' : 'bg-charcoal/10 text-charcoal/60'
          }`}
          animate={{
            backgroundColor: isOpen ? 'rgba(128, 128, 0, 0.1)' : 'rgba(47, 47, 47, 0.1)'
          }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className={`w-3 h-3 rounded-full ${isOpen ? 'bg-olive' : 'bg-charcoal/40'}`}
            animate={{
              scale: isOpen ? [1, 1.3, 1] : 1,
              opacity: isOpen ? [1, 0.7, 1] : 0.6
            }}
            transition={{ 
              duration: 2, 
              repeat: isOpen ? Infinity : 0,
              ease: "easeInOut" 
            }}
          />
          <span className="font-semibold">
            {isOpen ? (t('contact.hours.open') || 'Ouvert') : (t('contact.hours.closed') || 'Fermé')}
          </span>
        </motion.div>
      </motion.div>

      <h3 className="text-lg font-display font-semibold text-charcoal mb-4 text-center">
        {t('contact.hours.title') || 'Horaires de Visite'}
      </h3>
      
      <div className="space-y-2">
        {hours.map((schedule, index) => (
          <motion.div
            key={schedule.day}
            className="flex justify-between items-center py-2 border-b border-pierre/20 last:border-b-0"
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            viewport={{ once: true }}
          >
            <span className="text-charcoal/80 font-medium text-sm">{schedule.day}</span>
            <span className={`text-sm font-medium ${
              schedule.time.includes('Fermé') ? 'text-charcoal/50' : 'text-charcoal'
            }`}>
              {schedule.time}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

const LocationHours = () => {
  const sectionRef = useRef(null);
  const [hoveredAccess, setHoveredAccess] = useState(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const { t } = useTranslation();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  useEffect(() => {
    // Simulate map loading
    const timer = setTimeout(() => setMapLoaded(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const accessOptions = [
    {
      type: 'parking',
      title: t('contact.location.parking.title') || 'Parking',
      details: t('contact.location.parking.details') || 'Gratuit disponible'
    },
    {
      type: 'metro',
      title: t('contact.location.metro.title') || 'Métro',
      details: t('contact.location.metro.details') || 'Ligne 1 — République'
    },
    {
      type: 'bus',
      title: t('contact.location.bus.title') || 'Bus',
      details: t('contact.location.bus.details') || 'Lignes 20, 65, 75'
    }
  ];

  return (
    <section 
      ref={sectionRef}
      id="location-hours"
      className="relative py-24 bg-gradient-to-b from-creme via-ivory to-pierre overflow-hidden"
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
            {t('contact.location.title') || 'Localisation & Horaires'}
          </h2>
          
          <motion.div
            className="w-24 h-1 bg-laiton mx-auto"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Map section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-display font-semibold text-charcoal mb-6">
              {t('contact.location.map.title') || 'Plan d\'Accès'}
            </h3>
            
            {/* Interactive map placeholder */}
            <div className="relative aspect-[4/3] bg-gradient-to-br from-pierre/20 to-ivory/80 rounded-xl border border-pierre/30 overflow-hidden mb-6">
              {/* Map loading state */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-charcoal/10 via-tabac/5 to-anthracite/10"
                animate={{
                  opacity: mapLoaded ? 0.3 : 0.8
                }}
                transition={{ duration: 1 }}
              />
              
              {/* Map content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  className="text-center"
                  animate={{ 
                    opacity: mapLoaded ? [0.8, 1, 0.8] : 1
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: mapLoaded ? Infinity : 0,
                    ease: "easeInOut" 
                  }}
                >
                  <motion.div
                    className="w-16 h-16 bg-laiton/20 rounded-full flex items-center justify-center mx-auto mb-4"
                    animate={{
                      scale: mapLoaded ? [1, 1.1, 1] : 1,
                      boxShadow: mapLoaded 
                        ? [
                            "0 0 0 rgba(184, 134, 11, 0.4)",
                            "0 0 20px rgba(184, 134, 11, 0.6)",
                            "0 0 0 rgba(184, 134, 11, 0.4)"
                          ] 
                        : "0 0 0 rgba(184, 134, 11, 0)"
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: mapLoaded ? Infinity : 0,
                      ease: "easeInOut" 
                    }}
                  >
                    <MapPin size={32} className="text-laiton" />
                  </motion.div>
                  <h4 className="text-lg font-display font-semibold text-charcoal mb-2">
                    {t('contact.location.map.interactive') || 'Carte Interactive'}
                  </h4>
                  <p className="text-charcoal/70 text-sm">
                    {t('contact.location.map.address') || '123 Rue de l\'Artisan, Paris'}
                  </p>
                </motion.div>
              </div>

              {/* Pin doré respirant */}
              <motion.div
                className="absolute top-1/3 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-laiton rounded-full"
                animate={{
                  scale: [1, 1.3, 1],
                  boxShadow: [
                    "0 0 0 rgba(184, 134, 11, 0.4)",
                    "0 0 15px rgba(184, 134, 11, 0.6)",
                    "0 0 0 rgba(184, 134, 11, 0.4)"
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>

            {/* Access options */}
            <div className="space-y-3">
              {accessOptions.map((access, index) => (
                <AccessCard
                  key={access.type}
                  access={access}
                  index={index}
                  isHovered={hoveredAccess === index}
                  onHover={setHoveredAccess}
                />
              ))}
            </div>
          </motion.div>

          {/* Hours and workshop visit */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
          >
            {/* Hours */}
            <HoursDisplay />

            {/* Workshop visit */}
            <motion.div
              className="mt-8 bg-gradient-to-br from-laiton/10 to-champagne/10 border border-laiton/30 rounded-xl p-6 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="w-16 h-16 bg-gradient-to-br from-laiton/20 to-champagne/20 rounded-full flex items-center justify-center mx-auto mb-4"
                animate={{
                  boxShadow: [
                    "0 0 0 rgba(184, 134, 11, 0)",
                    "0 0 20px rgba(184, 134, 11, 0.3)",
                    "0 0 0 rgba(184, 134, 11, 0)"
                  ]
                }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
              >
                <Calendar size={28} className="text-laiton" />
              </motion.div>
              
              <h3 className="text-xl font-display font-bold text-charcoal mb-3">
                {t('contact.workshop.title') || 'Visite de l\'Atelier'}
              </h3>
              
              <p className="text-charcoal/80 mb-6 leading-relaxed">
                {t('contact.workshop.description') || 'Découvrez nos méthodes d\'affinage sur rendez-vous'}
              </p>

              <motion.button
                className="inline-flex items-center space-x-3 bg-laiton hover:bg-laiton/90 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 10px 30px rgba(184, 134, 11, 0.3)"
                }}
                whileTap={{ scale: 0.98 }}
                animate={{
                  scale: [1, 1.02, 1]
                }}
                transition={{ 
                  duration: 12, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
              >
                <Calendar size={20} />
                <span>{t('contact.workshop.cta') || 'Réserver une visite'}</span>
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Decorative elements */}
      <motion.div
        className="absolute top-1/4 left-8 w-3 h-3 bg-champagne/50 rounded-full"
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.5, 1, 0.5]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <motion.div
        className="absolute bottom-1/3 right-12 w-2 h-2 border border-laiton/30 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />
    </section>
  );
};

export default LocationHours;
