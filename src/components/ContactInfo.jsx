import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { MapPin, Phone, Mail, Clock, Copy, ExternalLink } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation.jsx';

const ContactCard = ({ contact, index, isHovered, onHover }) => {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  const getContactIcon = (type) => {
    switch(type) {
      case 'address': return <MapPin size={24} className="text-red" />;
      case 'phone': return <Phone size={24} className="text-red-dark" />;
      case 'email': return <Mail size={24} className="text-red" />;
      default: return <MapPin size={24} className="text-white" />;
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      className="relative cursor-pointer"
      onHoverStart={() => onHover(index)}
      onHoverEnd={() => onHover(null)}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4 }}
    >
      <motion.div
        className="relative bg-gradient-to-br from-black-light to-black-light border border-pierre/30 rounded-xl p-6 grain-texture overflow-hidden h-full"
        animate={{
          borderColor: isHovered ? '#DC143C' : 'rgba(26, 26, 26, 0.3)',
          backgroundColor: isHovered ? '#1a1a1a' : '#1a1a1a',
          boxShadow: isHovered 
            ? '0 20px 40px rgba(26, 26, 26, 0.1), 0 8px 16px rgba(220, 20, 60, 0.1)' 
            : '0 4px 12px rgba(26, 26, 26, 0.05)'
        }}
        transition={{ duration: 0.4 }}
      >
        {/* Glint laiton à l'arrivée */}
        <motion.div
          className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-red/20 via-transparent to-transparent"
          initial={{ opacity: 0, rotate: 0 }}
          animate={{ 
            opacity: [0, 1, 0],
            rotate: [0, 45, 90]
          }}
          transition={{ 
            duration: 2, 
            delay: 1 + index * 0.3,
            ease: "easeInOut"
          }}
        />

        {/* Background pattern */}
        <motion.div
          className="absolute inset-0 zellige-pattern opacity-8"
          animate={{
            backgroundPosition: isHovered ? '100% 100%' : '0% 0%'
          }}
          transition={{ duration: 2 }}
        />

        {/* Icon */}
        <motion.div
          className="mb-6 text-center"
          animate={{
            scale: isHovered ? 1.1 : 1,
            rotate: isHovered ? 5 : 0
          }}
          transition={{ duration: 0.4 }}
        >
          <div className="w-16 h-16 bg-gradient-to-br from-laiton/20 to-champagne/20 rounded-full flex items-center justify-center mx-auto">
            {getContactIcon(contact.type)}
          </div>
        </motion.div>

        {/* Content */}
        <div className="text-center relative z-10">
          <motion.h3
            className="text-xl font-display font-bold text-white mb-3"
            animate={{
              textShadow: isHovered ? '0 0 10px rgba(220, 20, 60, 0.2)' : '0 0 0 rgba(220, 20, 60, 0)'
            }}
            transition={{ duration: 0.4 }}
          >
            {contact.title}
          </motion.h3>
          
          <motion.div
            className="text-red font-semibold mb-2"
            animate={{
              opacity: isHovered ? 1 : 0.9
            }}
            transition={{ duration: 0.4 }}
          >
            {contact.value}
          </motion.div>
          
          <motion.p
            className="text-white/70 text-sm mb-6"
            animate={{
              opacity: isHovered ? 1 : 0.8
            }}
            transition={{ duration: 0.4 }}
          >
            {contact.details}
          </motion.p>

          {/* Actions */}
          <div className="flex gap-2 justify-center">
            {contact.type === 'address' && (
              <motion.button
                className="flex items-center space-x-2 bg-red/10 hover:bg-red/20 text-red px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ExternalLink size={14} />
                <span>{t('contact.info.openMaps') || 'Ouvrir dans Maps'}</span>
              </motion.button>
            )}
            
            <motion.button
              className="flex items-center space-x-2 bg-charcoal/20 hover:bg-red/10 text-white hover:text-red px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300"
              onClick={() => copyToClipboard(contact.copyValue)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {copied ? (
                <>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-red-dark"
                  >
                    <Copy size={14} />
                  </motion.div>
                  <span className="text-red-dark">{t('contact.info.copied') || 'Copié'}</span>
                </>
              ) : (
                <>
                  <Copy size={14} />
                  <span>{t('contact.info.copy') || 'Copier'}</span>
                </>
              )}
            </motion.button>
          </div>
        </div>

        {/* Decorative corner */}
        <motion.div
          className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2"
          animate={{
            borderColor: isHovered ? '#DC143C' : 'rgba(220, 20, 60, 0.2)'
          }}
          transition={{ duration: 0.4 }}
        />
      </motion.div>
    </motion.div>
  );
};

const ContactInfo = () => {
  const sectionRef = useRef(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const { t } = useTranslation();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  const contactMethods = [
    {
      type: 'address',
      title: t('contact.info.address.title') || 'Notre Atelier',
      value: '123 Rue de l\'Artisan',
      details: '75001 Paris, France',
      copyValue: '123 Rue de l\'Artisan, 75001 Paris, France'
    },
    {
      type: 'phone',
      title: t('contact.info.phone.title') || 'Par Téléphone',
      value: '+33 1 23 45 67 89',
      details: t('contact.info.phone.hours') || 'Lun–Ven 9h–18h',
      copyValue: '+33 1 23 45 67 89'
    },
    {
      type: 'email',
      title: t('contact.info.email.title') || 'Par Email',
      value: 'contact@charcuterie.com',
      details: t('contact.info.email.response') || 'Réponse sous 24h',
      copyValue: 'contact@charcuterie.com'
    }
  ];

  return (
    <section 
      ref={sectionRef}
      id="contact-info"
      className="relative py-24 bg-gradient-to-b from-black-light via-creme to-charcoal overflow-hidden"
    >
      {/* Background with parallax */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 zellige-pattern opacity-10"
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
          <h2 className="text-3xl md:text-4xl lg:text-display font-display font-bold text-white mb-6">
            {t('contact.info.title') || 'Nos Coordonnées'}
          </h2>
          
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed mb-8">
            {t('contact.info.description') || 'Plusieurs moyens de nous joindre selon vos préférences.'}
          </p>
          
          <motion.div
            className="w-24 h-1 bg-red mx-auto"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          />
        </motion.div>

        {/* Contact cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          {contactMethods.map((contact, index) => (
            <motion.div
              key={contact.type}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <ContactCard
                contact={contact}
                index={index}
                isHovered={hoveredCard === index}
                onHover={setHoveredCard}
              />
            </motion.div>
          ))}
        </motion.div>

      </div>

      {/* Fil d'or connecteur */}
      <motion.div
        className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-laiton/30 to-transparent"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        viewport={{ once: true }}
      />

      {/* Decorative elements */}
      <motion.div
        className="absolute top-1/4 right-8 w-2 h-2 bg-red/40 rounded-full"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.4, 0.8, 0.4]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <motion.div
        className="absolute bottom-1/4 left-12 w-16 h-16 border border-red-light/20 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
    </section>
  );
};

export default ContactInfo;
