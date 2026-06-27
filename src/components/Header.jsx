import { motion, useScroll, useTransform } from 'framer-motion';
import { useState, useEffect } from 'react';
import { ChevronDown, Globe } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from '../hooks/useTranslation.jsx';
import logoImg from '../assets/images/logo.webp';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const { currentLang, changeLanguage, t, languages } = useTranslation();
  const location = useLocation();

  const { scrollY } = useScroll();
  const headerOpacity = useTransform(scrollY, [0, 100], [0.95, 0.98]);
  const headerBlur = useTransform(scrollY, [0, 100], [8, 12]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { name: 'Accueil', href: '/', type: 'route' },
    { name: t('navigation.histoire'), href: '/histoire', type: 'route' },
    { name: t('navigation.processus'), href: '/processus', type: 'route' },
    { name: t('navigation.produit'), href: '/produit', type: 'route' },
    { name: t('navigation.recettes'), href: '/recettes', type: 'route' },
    { name: t('navigation.faq'), href: '/faq', type: 'route' },
    { name: t('navigation.contact'), href: '/contact', type: 'route' }
  ];

  return (
    <>
      <motion.header
        className={`fixed left-0 right-0 z-40 transition-all duration-500 ${isScrolled
          ? 'backdrop-luxury shadow-lg'
          : 'bg-transparent'
          }`}
        style={{
          top: '48px', // Hauteur de la bannière rouge
          backdropFilter: `blur(${headerBlur}px)`,
          backgroundColor: isScrolled ? `rgba(26, 26, 26, ${headerOpacity})` : 'rgba(0, 0, 0, 0)'
        }}
      >
        <div className="container-max section-padding">
          <nav className="flex items-center justify-between py-4">
            {/* Logo */}
            <Link to="/">
              <motion.div
                className="flex items-center"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <motion.img
                  src={logoImg}
                  alt="Le Bon Palais Logo"
                  className="h-10 w-auto md:h-12"
                  whileHover={{
                    filter: "drop-shadow(0 0 15px rgba(220, 20, 60, 0.5))",
                    transition: { duration: 0.3 }
                  }}
                />

                {/* Subtle emboss effect on hover */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-red/10 to-transparent rounded opacity-0"
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navigation.map((item, index) => {
                const isActive = (item.type === 'route' && location.pathname === item.href);

                return item.type === 'route' ? (
                  <Link key={item.name} to={item.href}>
                    <motion.div
                      className={`font-medium transition-colors duration-300 relative ${isActive ? 'text-red' : 'text-white hover:text-red'
                        }`}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.4 }}
                      whileHover={{ y: -2 }}
                    >
                      {item.name}
                      <motion.div
                        className="absolute -bottom-1 left-0 h-0.5 bg-red"
                        initial={{ width: isActive ? '100%' : '0%' }}
                        whileHover={{ width: '100%' }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.div>
                  </Link>
                ) : (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    className="text-white hover:text-red font-medium transition-colors duration-300 relative"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.4 }}
                    whileHover={{ y: -2 }}
                  >
                    {item.name}
                    <motion.div
                      className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red"
                      whileHover={{ width: '100%' }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.a>
                );
              })}
            </div>

            {/* Language Selector */}
            <div className="relative">
              <motion.button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center space-x-2 text-white hover:text-red transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Globe size={18} />
                <span className="font-medium">{currentLang.toUpperCase()}</span>
                <motion.div
                  animate={{ rotate: isLangOpen ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown size={16} />
                </motion.div>
              </motion.button>

              {/* Language Dropdown */}
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{
                  opacity: isLangOpen ? 1 : 0,
                  y: isLangOpen ? 0 : -10,
                  scale: isLangOpen ? 1 : 0.95
                }}
                transition={{ duration: 0.2 }}
                className={`absolute top-full right-0 mt-2 bg-black-light border border-charcoal/50 rounded-lg shadow-xl overflow-hidden ${isLangOpen ? 'pointer-events-auto' : 'pointer-events-none'
                  }`}
              >
                {languages.map((lang) => (
                  <motion.button
                    key={lang.code}
                    onClick={() => {
                      changeLanguage(lang.code);
                      setIsLangOpen(false);
                    }}
                    className={`w-full px-4 py-2 text-left hover:bg-charcoal/30 transition-colors duration-200 ${currentLang === lang.code ? 'bg-red/20 text-red' : 'text-white'
                      } ${lang.rtl ? 'text-right font-arabic' : ''}`}
                    whileHover={{ x: lang.rtl ? -4 : 4 }}
                  >
                    {lang.name}
                  </motion.button>
                ))}
              </motion.div>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              className="lg:hidden flex flex-col space-y-1 p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="w-6 h-0.5 bg-white"
                animate={{ rotate: isMenuOpen ? 45 : 0, y: isMenuOpen ? 6 : 0 }}
                transition={{ duration: 0.3 }}
              />
              <motion.div
                className="w-6 h-0.5 bg-white"
                animate={{ opacity: isMenuOpen ? 0 : 1 }}
                transition={{ duration: 0.3 }}
              />
              <motion.div
                className="w-6 h-0.5 bg-white"
                animate={{ rotate: isMenuOpen ? -45 : 0, y: isMenuOpen ? -6 : 0 }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
          </nav>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{
            height: isMenuOpen ? 'auto' : 0,
            opacity: isMenuOpen ? 1 : 0
          }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="lg:hidden overflow-hidden backdrop-luxury border-t border-charcoal/50"
        >
          <div className="container-max section-padding py-6">
            <div className="flex flex-col space-y-4">
              {navigation.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  className="text-white hover:text-red font-medium transition-colors duration-300 py-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: isMenuOpen ? 1 : 0, x: isMenuOpen ? 0 : -20 }}
                  transition={{ delay: index * 0.1, duration: 0.3 }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.header>
    </>
  );
};

export default Header;
