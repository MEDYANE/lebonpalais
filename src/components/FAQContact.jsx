import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { Phone, Mail, MessageCircle, Clock, CheckCircle, Download, Award } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation.jsx';

const ContactCard = ({ contact, index, isHovered, onHover }) => {
  const { t } = useTranslation();

  const getContactIcon = (type) => {
    switch(type) {
      case 'phone': return <Phone size={24} className="text-red" />;
      case 'email': return <Mail size={24} className="text-red-dark" />;
      case 'chat': return <MessageCircle size={24} className="text-red" />;
      default: return <Phone size={24} className="text-white" />;
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'online': return 'text-red-dark';
      case 'offline': return 'text-white/40';
      case 'busy': return 'text-red';
      default: return 'text-red';
    }
  };

  return (
    <motion.div
      className="relative cursor-pointer"
      onHoverStart={() => onHover(index)}
      onHoverEnd={() => onHover(null)}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4 }}
    >
      <motion.div
        className="relative bg-gradient-to-br from-black-light to-black-light border border-pierre/30 rounded-xl p-6 grain-texture overflow-hidden h-full"
        animate={{
          borderColor: isHovered ? '#DC143C' : 'rgba(26, 26, 26, 0.3)',
          backgroundColor: isHovered ? '#1a1a1a' : '#1a1a1a',
          boxShadow: isHovered 
            ? '0 15px 35px rgba(26, 26, 26, 0.12), 0 5px 15px rgba(220, 20, 60, 0.1)' 
            : '0 4px 12px rgba(26, 26, 26, 0.06)'
        }}
        transition={{ duration: 0.4 }}
      >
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
          <div className="w-16 h-16 bg-gradient-to-br from-laiton/20 to-champagne/20 rounded-full flex items-center justify-center mx-auto relative">
            {getContactIcon(contact.type)}
            
            {/* Status indicator for chat */}
            {contact.type === 'chat' && (
              <motion.div
                className={`absolute -top-1 -right-1 w-4 h-4 rounded-full ${
                  contact.status === 'online' ? 'bg-red-dark' : 'bg-charcoal/40'
                }`}
                animate={{
                  scale: contact.status === 'online' ? [1, 1.2, 1] : 1,
                  opacity: contact.status === 'online' ? [1, 0.7, 1] : 0.6
                }}
                transition={{ 
                  duration: 2, 
                  repeat: contact.status === 'online' ? Infinity : 0,
                  ease: "easeInOut" 
                }}
              />
            )}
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
          
          <motion.p
            className="text-red font-semibold mb-2"
            animate={{
              opacity: isHovered ? 1 : 0.8
            }}
            transition={{ duration: 0.4 }}
          >
            {contact.value}
          </motion.p>
          
          <motion.p
            className="text-white/70 text-sm mb-4"
            animate={{
              opacity: isHovered ? 1 : 0.8
            }}
            transition={{ duration: 0.4 }}
          >
            {contact.availability}
          </motion.p>

          {/* CTA */}
          <motion.button
            className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-300 ${
              contact.type === 'chat' && contact.status === 'online'
                ? 'bg-red-dark text-white hover:bg-red-dark/90'
                : 'bg-red/10 text-red hover:bg-red/20'
            }`}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            {contact.cta}
          </motion.button>
        </div>

        {/* Decorative corner */}
        <motion.div
          className="absolute bottom-3 left-3 w-6 h-6 border-l-2 border-b-2"
          animate={{
            borderColor: isHovered ? '#DC143C' : 'rgba(220, 20, 60, 0.2)'
          }}
          transition={{ duration: 0.4 }}
        />
      </motion.div>
    </motion.div>
  );
};

const ResourceCard = ({ resource, index, isHovered, onHover }) => {
  const { t } = useTranslation();

  const getResourceIcon = (type) => {
    switch(type) {
      case 'pdf': return <Download size={24} className="text-red" />;
      case 'certificate': return <Award size={24} className="text-red-dark" />;
      default: return <Download size={24} className="text-white" />;
    }
  };

  return (
    <motion.div
      className="relative cursor-pointer"
      onHoverStart={() => onHover(index)}
      onHoverEnd={() => onHover(null)}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4 }}
    >
      <motion.div
        className="relative bg-gradient-to-br from-black-light to-champagne/20 border-2 border-red/30 rounded-xl p-6 grain-texture overflow-hidden"
        animate={{
          borderColor: isHovered ? '#DC143C' : 'rgba(220, 20, 60, 0.3)',
          backgroundColor: isHovered ? '#1a1a1a' : '#1a1a1a',
          boxShadow: isHovered 
            ? '0 20px 40px rgba(26, 26, 26, 0.1), 0 8px 16px rgba(220, 20, 60, 0.1)' 
            : '0 4px 12px rgba(26, 26, 26, 0.05)'
        }}
        transition={{ duration: 0.4 }}
      >
        {/* Étiquette premium qui se remplit */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-laiton/5 via-transparent to-champagne/10"
          initial={{ backgroundPosition: '0% 0%' }}
          animate={{ 
            backgroundPosition: isHovered ? '100% 100%' : '0% 0%',
            opacity: isHovered ? 1 : 0.5
          }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />

        {/* Icon */}
        <motion.div
          className="mb-4 text-center"
          animate={{
            scale: isHovered ? 1.1 : 1,
            rotate: isHovered ? 5 : 0
          }}
          transition={{ duration: 0.4 }}
        >
          <div className="w-16 h-16 bg-gradient-to-br from-laiton/20 to-champagne/20 rounded-full flex items-center justify-center mx-auto">
            {getResourceIcon(resource.type)}
          </div>
        </motion.div>

        {/* Content */}
        <div className="text-center relative z-10">
          <motion.h3
            className="text-lg font-display font-bold text-white mb-3"
            animate={{
              textShadow: isHovered ? '0 0 10px rgba(220, 20, 60, 0.2)' : '0 0 0 rgba(220, 20, 60, 0)'
            }}
            transition={{ duration: 0.4 }}
          >
            {resource.title}
          </motion.h3>
          
          <motion.p
            className="text-white/80 text-sm leading-relaxed mb-6"
            animate={{
              opacity: isHovered ? 1 : 0.9
            }}
            transition={{ duration: 0.4 }}
          >
            {resource.description}
          </motion.p>

          <motion.button
            className="w-full bg-red hover:bg-red/90 text-white py-3 px-4 rounded-lg font-medium transition-all duration-300 flex items-center justify-center space-x-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            {getResourceIcon(resource.type)}
            <span>{resource.cta}</span>
          </motion.button>
        </div>

        {/* Micro-glint */}
        <motion.div
          className="absolute top-4 right-4 w-8 h-1 bg-gradient-to-r from-transparent via-laiton/60 to-transparent"
          animate={{
            opacity: isHovered ? [0, 1, 0] : 0,
            x: isHovered ? [0, 20, 0] : 0
          }}
          transition={{ duration: 2, repeat: isHovered ? Infinity : 0 }}
        />

        {/* Decorative corners */}
        <div className="absolute top-3 left-3 w-6 h-6 border-l-2 border-t-2 border-red/30" />
        <div className="absolute top-3 right-3 w-6 h-6 border-r-2 border-t-2 border-red/30" />
        <div className="absolute bottom-3 left-3 w-6 h-6 border-l-2 border-b-2 border-red/30" />
        <div className="absolute bottom-3 right-3 w-6 h-6 border-r-2 border-b-2 border-red/30" />
      </motion.div>
    </motion.div>
  );
};

const FAQContact = () => {
  const sectionRef = useRef(null);
  const [hoveredContact, setHoveredContact] = useState(null);
  const [hoveredResource, setHoveredResource] = useState(null);
  const { t } = useTranslation();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  const contactMethods = [
    {
      type: 'phone',
      title: t('faq.contact.phone.title') || 'Téléphone',
      value: '+212 5XX XX XX XX',
      availability: t('faq.contact.phone.hours') || 'Lun–Ven 9h–18h',
      cta: t('faq.contact.phone.cta') || 'Appeler maintenant'
    },
    {
      type: 'email',
      title: t('faq.contact.email.title') || 'Email',
      value: 'contact@lebonpalais.ma',
      availability: t('faq.contact.email.response') || 'Réponse sous 24h',
      cta: t('faq.contact.email.cta') || 'Envoyer un email'
    },
    {
      type: 'chat',
      title: t('faq.contact.chat.title') || 'Chat en Direct',
      value: t('faq.contact.chat.available') || 'Disponible maintenant',
      availability: t('faq.contact.chat.hours') || 'Lun–Ven 9h–18h',
      status: 'online',
      cta: t('faq.contact.chat.cta') || 'Démarrer le chat'
    }
  ];

  const resources = [
    {
      type: 'certificate',
      title: t('faq.resources.certificates.title') || 'Certificats Halal',
      description: t('faq.resources.certificates.description') || 'Tous nos certificats et attestations de conformité',
      cta: t('faq.resources.certificates.cta') || 'Voir les certificats'
    }
  ];

  return (
    <section 
      ref={sectionRef}
      id="faq-contact"
      className="relative py-24 bg-gradient-to-b from-charcoal via-creme to-black-light overflow-hidden"
    >
      {/* Background with parallax */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 zellige-pattern opacity-5"
      />

      <div className="container-max section-padding relative z-10">
        {/* Contact Support Section */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-display font-display font-bold text-white mb-6">
              {t('faq.contact.title')}
            </h2>
            
            <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed mb-8">
              {t('faq.contact.description')}
            </p>
            
            <motion.div
              className="w-24 h-1 bg-red mx-auto"
              initial={{ width: 0 }}
              whileInView={{ width: 96 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            />
          </div>

          {/* Contact methods grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
                  isHovered={hoveredContact === index}
                  onHover={setHoveredContact}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Resources Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-display font-display font-bold text-white mb-6">
              {t('faq.resources.title')}
            </h2>
            
            <motion.div
              className="w-24 h-1 bg-red mx-auto"
              initial={{ width: 0 }}
              whileInView={{ width: 96 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            />
          </div>

          {/* Resources grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {resources.map((resource, index) => (
              <motion.div
                key={resource.type}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true, margin: "-50px" }}
              >
                <ResourceCard
                  resource={resource}
                  index={index}
                  isHovered={hoveredResource === index}
                  onHover={setHoveredResource}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <motion.div
        className="absolute top-1/3 left-8 w-3 h-3 bg-red-light/60 rounded-full"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.6, 1, 0.6]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <motion.div
        className="absolute bottom-1/4 right-12 w-2 h-2 border border-red/30 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      />
    </section>
  );
};

export default FAQContact;
