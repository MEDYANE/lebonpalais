import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { Facebook, Instagram, Linkedin, Youtube, ExternalLink, Heart } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation.jsx';

const SocialCard = ({ social, index, isHovered, onHover }) => {
  const { t } = useTranslation();

  const getSocialIcon = (platform) => {
    switch(platform) {
      case 'facebook': return <Facebook size={24} className="text-blue-600" />;
      case 'instagram': return <Instagram size={24} className="text-pink-500" />;
      case 'linkedin': return <Linkedin size={24} className="text-blue-700" />;
      case 'youtube': return <Youtube size={24} className="text-red-600" />;
      default: return <Heart size={24} className="text-laiton" />;
    }
  };

  const getSocialColor = (platform) => {
    switch(platform) {
      case 'facebook': return 'hover:bg-blue-50 hover:border-blue-200';
      case 'instagram': return 'hover:bg-pink-50 hover:border-pink-200';
      case 'linkedin': return 'hover:bg-blue-50 hover:border-blue-200';
      case 'youtube': return 'hover:bg-red-50 hover:border-red-200';
      default: return 'hover:bg-laiton/10 hover:border-laiton/30';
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
        className={`relative bg-gradient-to-br from-ivory to-creme border border-pierre/30 rounded-xl p-6 grain-texture overflow-hidden transition-all duration-300 ${getSocialColor(social.platform)}`}
        animate={{
          borderColor: isHovered ? '#B8860B' : 'rgba(232, 230, 225, 0.3)',
          backgroundColor: isHovered ? '#F7F3E9' : '#F8F6F0',
          boxShadow: isHovered 
            ? '0 15px 35px rgba(47, 47, 47, 0.12), 0 5px 15px rgba(184, 134, 11, 0.1)' 
            : '0 4px 12px rgba(47, 47, 47, 0.06)'
        }}
        transition={{ duration: 0.4 }}
      >
        {/* Glint 1x au survol */}
        <motion.div
          className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl from-laiton/30 via-transparent to-transparent"
          animate={{
            opacity: isHovered ? [0, 1, 0] : 0,
            rotate: isHovered ? [0, 45, 90] : 0
          }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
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
          className="mb-4 text-center"
          animate={{
            scale: isHovered ? 1.1 : 1,
            rotate: isHovered ? 5 : 0
          }}
          transition={{ duration: 0.4 }}
        >
          <div className="w-16 h-16 bg-gradient-to-br from-ivory/50 to-pierre/30 rounded-full flex items-center justify-center mx-auto">
            {getSocialIcon(social.platform)}
          </div>
        </motion.div>

        {/* Content */}
        <div className="text-center relative z-10">
          <motion.h3
            className="text-lg font-display font-semibold text-charcoal mb-2"
            animate={{
              textShadow: isHovered ? '0 0 8px rgba(184, 134, 11, 0.15)' : '0 0 0 rgba(184, 134, 11, 0)'
            }}
            transition={{ duration: 0.4 }}
          >
            {social.name}
          </motion.h3>
          
          <motion.p
            className="text-charcoal/70 text-sm mb-4"
            animate={{
              opacity: isHovered ? 1 : 0.8
            }}
            transition={{ duration: 0.4 }}
          >
            {social.description}
          </motion.p>

          {/* Followers count (optional) */}
          {social.followers && (
            <motion.div
              className="text-xs text-charcoal/50 mb-4"
              animate={{
                opacity: isHovered ? 1 : 0.7
              }}
              transition={{ duration: 0.4 }}
            >
              {social.followers} {t('contact.social.followers') || 'abonnés'}
            </motion.div>
          )}

          {/* CTA */}
          <motion.button
            className="w-full flex items-center justify-center space-x-2 bg-pierre/20 hover:bg-laiton/10 text-charcoal hover:text-laiton py-2 px-4 rounded-lg font-medium transition-all duration-300"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <ExternalLink size={16} />
            <span>{t('contact.social.follow') || 'Suivre'}</span>
          </motion.button>
        </div>

        {/* Decorative corner */}
        <motion.div
          className="absolute bottom-3 right-3 w-6 h-6 border-r-2 border-b-2"
          animate={{
            borderColor: isHovered ? '#B8860B' : 'rgba(184, 134, 11, 0.2)'
          }}
          transition={{ duration: 0.4 }}
        />
      </motion.div>
    </motion.div>
  );
};

const SocialFollow = () => {
  const sectionRef = useRef(null);
  const [hoveredSocial, setHoveredSocial] = useState(null);
  const { t } = useTranslation();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  const socialNetworks = [
    {
      platform: 'facebook',
      name: 'Facebook',
      description: t('contact.social.facebook.description') || 'Actualités et coulisses',
      followers: '2.5k',
      url: '#'
    },
    {
      platform: 'instagram',
      name: 'Instagram',
      description: t('contact.social.instagram.description') || 'Photos de nos créations',
      followers: '5.8k',
      url: '#'
    },
    {
      platform: 'linkedin',
      name: 'LinkedIn',
      description: t('contact.social.linkedin.description') || 'Réseau professionnel',
      followers: '1.2k',
      url: '#'
    },
    {
      platform: 'youtube',
      name: 'YouTube',
      description: t('contact.social.youtube.description') || 'Vidéos techniques',
      followers: '890',
      url: '#'
    }
  ];

  return (
    <section 
      ref={sectionRef}
      id="social-follow"
      className="relative py-24 bg-gradient-to-b from-pierre via-ivory to-creme overflow-hidden"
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
            {t('contact.social.title') || 'Suivez-nous'}
          </h2>
          
          <p className="text-lg md:text-xl text-charcoal/80 max-w-3xl mx-auto leading-relaxed mb-8">
            {t('contact.social.description') || 'Suivez notre actualité et nos créations'}
          </p>
          
          <motion.div
            className="w-24 h-1 bg-laiton mx-auto"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          />
        </motion.div>

        {/* Social networks grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          {socialNetworks.map((social, index) => (
            <motion.div
              key={social.platform}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <SocialCard
                social={social}
                index={index}
                isHovered={hoveredSocial === index}
                onHover={setHoveredSocial}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Newsletter signup */}
        <motion.div
          className="mt-16 max-w-2xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-olive/10 to-sauge/10 border border-olive/20 rounded-xl p-8">
            <h3 className="text-xl font-display font-semibold text-charcoal mb-4">
              {t('contact.social.newsletter.title') || 'Newsletter Exclusive'}
            </h3>
            
            <p className="text-charcoal/80 mb-6">
              {t('contact.social.newsletter.description') || 'Recevez en avant-première nos nouveautés et conseils d\'experts.'}
            </p>

            <div className="flex gap-3">
              <input
                type="email"
                placeholder={t('contact.social.newsletter.placeholder') || 'votre@email.com'}
                className="flex-1 px-4 py-3 bg-ivory/80 border border-pierre/30 rounded-lg text-charcoal placeholder:text-charcoal/50 focus:outline-none focus:border-olive transition-all duration-300"
              />
              <motion.button
                className="bg-olive hover:bg-olive/90 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {t('contact.social.newsletter.cta') || 'S\'abonner'}
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <motion.div
        className="absolute top-1/3 right-8 w-2 h-2 bg-laiton/50 rounded-full"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.5, 1, 0.5]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
    </section>
  );
};

export default SocialFollow;
