import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Menu as MenuIcon, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import logoImg from '../assets/images/logo.webp';

const FloatingMenu = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    { name: 'Accueil', href: '/' },
    { name: 'À Propos', href: '/a-propos' },
    { name: 'Notre Histoire', href: '/notre-histoire' },
    { name: 'Mot des fondateurs', href: '/mot-des-fondateurs' },
    { name: 'L’atelier', href: '/atelier' },
    { name: 'Notre Processus', href: '/notre-processus' },
    { name: 'Grille tarifaire', href: '/grille-tarifaire' },
    { name: 'FAQ', href: '/questions' },
    { name: 'Contact', href: '/nous-contacter' }
  ];

  return (
    <>
      {/* Floating Menu Button */}
      <motion.button
        type="button"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        className="fixed z-[100] flex h-10 w-10 items-center justify-center rounded-full bg-red/90 shadow-2xl backdrop-blur-md sm:h-11 sm:w-11 md:h-14 md:w-14 top-[max(0.5rem,env(safe-area-inset-top))] right-[max(0.5rem,env(safe-area-inset-right))]"
        whileHover={{
          scale: 1.1,
          boxShadow: "0 0 30px rgba(220, 20, 60, 0.6)"
        }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setMenuOpen(!menuOpen)}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <AnimatePresence mode="wait">
          {menuOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="h-[18px] w-[18px] text-white sm:h-5 sm:w-5" strokeWidth={2.25} />
            </motion.div>
          ) : (
            <motion.div
              key="menu"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MenuIcon className="h-[18px] w-[18px] text-white sm:h-5 sm:w-5" strokeWidth={2.25} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Full Screen Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[99] bg-black/95 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex h-[100dvh] max-h-[100dvh] min-h-0 flex-col items-center justify-start overflow-y-auto overscroll-contain px-4 pb-8 pt-[max(4.5rem,env(safe-area-inset-top))] sm:justify-center sm:py-8 sm:pt-8">
              {/* Logo in Menu */}
              <motion.div
                className="mb-5 shrink-0 sm:mb-8 md:mb-12"
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                <Link to="/" onClick={() => setMenuOpen(false)}>
                  <motion.img
                    src={logoImg}
                    alt="Le Bon Palais"
                    className="mx-auto h-9 sm:h-12 md:h-16 lg:h-20 xl:h-24"
                    whileHover={{ scale: 1.05, filter: "drop-shadow(0 0 20px rgba(220, 20, 60, 0.8))" }}
                    transition={{ duration: 0.3 }}
                  />
                </Link>
              </motion.div>

              <motion.nav
                className="w-full max-w-lg text-center"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -50, opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
              >
                <div className="space-y-3 sm:space-y-6 md:space-y-8">
                  {menuItems.map((item, index) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.2 + index * 0.1 }}
                    >
                      <Link
                        to={item.href}
                        className="block max-w-[min(100%,22rem)] break-words text-lg font-display font-bold leading-snug text-white transition-colors duration-300 hover:text-red sm:max-w-none sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl"
                        onClick={() => setMenuOpen(false)}
                      >
                        <motion.span
                          whileHover={{
                            x: 8,
                            textShadow: '0 0 20px rgba(220, 20, 60, 0.8)',
                          }}
                          className="inline-block"
                        >
                          {item.name}
                        </motion.span>
                      </Link>
                    </motion.div>
                  ))}
                </div>

                {/* Red accent line */}
                <motion.div
                  className="mx-auto mt-6 h-1 w-20 bg-red sm:mt-10 sm:w-32"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                />
              </motion.nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default FloatingMenu;
