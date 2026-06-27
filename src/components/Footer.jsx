import { motion } from 'framer-motion';
import { Facebook, Instagram, Linkedin, Globe, Mail, Phone, MapPin, Sparkles, ChefHat } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation.jsx';
import { SITE_ADDRESS } from '../data/catalogueContent';
import logoImg from '../assets/images/logo.webp';

const Footer = () => {
  const { t, languages, changeLanguage } = useTranslation();

  const navigation = [
    { name: t('navigation.histoire'), href: '#histoire' },
    { name: t('navigation.produit'), href: '#produit' },
    { name: t('navigation.recettes'), href: '#recettes' },
    { name: t('navigation.faq'), href: '#faq' },
    { name: t('navigation.contact'), href: '#contact' }
  ];

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: '#' },
    { name: 'Instagram', icon: Instagram, href: '#' },
    { name: 'LinkedIn', icon: Linkedin, href: '#' }
  ];

  return (
    <footer className="relative bg-gradient-to-b from-black via-black-light to-charcoal text-white overflow-hidden">
      {/* Marble and brass decoration at bottom */}
      <motion.div
        className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-red/60 to-transparent"
        animate={{
          opacity: [0.6, 1, 0.6],
          scaleX: [0.8, 1.2, 0.8]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 zellige-pattern opacity-5" />

      <div className="container-max section-padding relative z-10">
        <div className="py-16">
          {/* Main footer content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Brand section */}
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="flex justify-center mb-6"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <motion.img
                  src={logoImg}
                  alt="Le Bon Palais Logo"
                  className="h-12 w-auto"
                  whileHover={{
                    filter: "drop-shadow(0 0 20px rgba(220, 20, 60, 0.6))",
                    transition: { duration: 0.3 }
                  }}
                />
              </motion.div>

              <p className="text-white/80 leading-relaxed mb-8 max-w-md">
                {t('footer.description')}
              </p>

              {/* Contact info */}
              <div className="space-y-3 text-white/70">
                <motion.div
                  className="flex items-start gap-3"
                  whileHover={{ x: 5, color: '#DC143C' }}
                  transition={{ duration: 0.3 }}
                >
                  <MapPin size={16} className="mt-0.5 shrink-0" />
                  <span className="leading-snug">
                    {SITE_ADDRESS}
                    <span className="mt-1 block text-white/60">Casablanca, Maroc</span>
                  </span>
                </motion.div>
                <motion.div
                  className="flex items-center space-x-3"
                  whileHover={{ x: 5, color: '#DC143C' }}
                  transition={{ duration: 0.3 }}
                >
                  <Phone size={16} />
                  <span>+212 5XX XX XX XX</span>
                </motion.div>
                <motion.div
                  className="flex items-center space-x-3"
                  whileHover={{ x: 5, color: '#DC143C' }}
                  transition={{ duration: 0.3 }}
                >
                  <Mail size={16} />
                  <span>contact@lebonpalais.ma</span>
                </motion.div>
              </div>
            </motion.div>

            {/* Navigation */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-display font-semibold mb-6 text-red">
                Navigation
              </h4>
              <nav className="space-y-3">
                {navigation.map((item, index) => (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    className="block text-white/70 hover:text-red transition-colors duration-300"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    whileHover={{ x: 5 }}
                    viewport={{ once: true }}
                  >
                    {item.name}
                  </motion.a>
                ))}
              </nav>
            </motion.div>

            {/* Certifications & Social */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-display font-semibold mb-6 text-red">
                {t('footer.certifications')}
              </h4>

              {/* Certification badges */}
              <div className="flex space-x-4 mb-8">
                <motion.div
                  className="relative"
                  whileHover={{ scale: 1.1 }}
                  animate={{
                    boxShadow: [
                      "0 0 0 rgba(128, 128, 0, 0)",
                      "0 0 15px rgba(128, 128, 0, 0.4)",
                      "0 0 0 rgba(128, 128, 0, 0)"
                    ]
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div className="w-12 h-12 bg-red-dark rounded-full flex items-center justify-center">
                    <Sparkles size={20} className="text-white" />
                  </div>
                  <p className="text-xs text-white/60 mt-1 text-center">Halal</p>
                </motion.div>

                <motion.div
                  className="relative"
                  whileHover={{ scale: 1.1 }}
                  animate={{
                    boxShadow: [
                      "0 0 0 rgba(220, 20, 60, 0)",
                      "0 0 15px rgba(220, 20, 60, 0.4)",
                      "0 0 0 rgba(220, 20, 60, 0)"
                    ]
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                >
                  <div className="w-12 h-12 bg-red rounded-full flex items-center justify-center">
                    <ChefHat size={20} className="text-white" />
                  </div>
                  <p className="text-xs text-white/60 mt-1 text-center">Artisanal</p>
                </motion.div>
              </div>

              {/* Social links */}
              <h5 className="text-sm font-medium mb-4 text-white/80">{t('footer.followUs')}</h5>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    className="w-10 h-10 bg-black-light/10 rounded-full flex items-center justify-center text-white/70 hover:text-red hover:bg-red/10 transition-all duration-300"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    whileHover={{ scale: 1.1, y: -2 }}
                    viewport={{ once: true }}
                  >
                    <social.icon size={18} />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Language selector */}
          <motion.div
            className="border-t border-ivory/20 pt-8 mb-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center justify-center space-x-6">
              <Globe size={20} className="text-red" />
              <div className="flex space-x-4">
                {languages.map((lang, index) => (
                  <motion.button
                    key={lang.code}
                    onClick={() => changeLanguage(lang.code)}
                    className="text-white/70 hover:text-red transition-colors duration-300 font-medium"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    viewport={{ once: true }}
                  >
                    {lang.name}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Bottom section */}
          <motion.div
            className="border-t border-ivory/20 pt-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              {/* Copyright */}
              <div className="text-white/60 text-sm">
                {t('footer.legal.copyright')}
              </div>

              {/* Legal links */}
              <div className="flex space-x-6 text-white/60 text-sm">
                <motion.a
                  href="#"
                  className="hover:text-red transition-colors duration-300"
                  whileHover={{ y: -1 }}
                >
                  {t('footer.legal.mentions')}
                </motion.a>
                <motion.a
                  href="#"
                  className="hover:text-red transition-colors duration-300"
                  whileHover={{ y: -1 }}
                >
                  {t('footer.legal.halal')}
                </motion.a>
                <motion.a
                  href="#"
                  className="hover:text-red transition-colors duration-300"
                  whileHover={{ y: -1 }}
                >
                  {t('footer.legal.cgv')}
                </motion.a>
              </div>
            </div>

            {/* Technical note */}
            <motion.div
              className="text-center mt-8 text-white/40 text-xs"
              animate={{ opacity: [0.4, 0.6, 0.4] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              {t('footer.technical')}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Decorative elements */}
      <motion.div
        className="absolute top-1/4 left-8 w-3 h-3 bg-red/30 rounded-full"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.3, 0.7, 0.3]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute bottom-1/3 right-12 w-16 h-16 border border-red/20 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
    </footer>
  );
};

export default Footer;
