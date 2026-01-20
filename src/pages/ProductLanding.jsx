import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu as MenuIcon, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import logoImg from '../assets/images/logo.png';

const ProductLanding = () => {
  const [hoveredSide, setHoveredSide] = useState(null);
  const [hoveredScrollSide, setHoveredScrollSide] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const bresaolaVideoRef = useRef(null);
  const saucissonSecVideoRef = useRef(null);
  const chorizoVideoRef = useRef(null);
  const jambonParmeVideoRef = useRef(null);
  const baconVideoRef = useRef(null);
  const jambonSerranoVideoRef = useRef(null);
  const cecinaVideoRef = useRef(null);
  const viandeGrisonsVideoRef = useRef(null);
  const containerRef = useRef(null);

  // Scroll-based animations for logo
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const logoOpacity = useTransform(scrollYProgress, [0, 0.15, 0.25], [1, 0.5, 0]);
  const logoY = useTransform(scrollYProgress, [0, 0.25], [0, -100]);

  // Control video playback speed based on hover
  useEffect(() => {
    if (bresaolaVideoRef.current && saucissonSecVideoRef.current && chorizoVideoRef.current && jambonParmeVideoRef.current) {
      // Ensure videos continue playing without restarting
      [bresaolaVideoRef.current, saucissonSecVideoRef.current, chorizoVideoRef.current, jambonParmeVideoRef.current].forEach(video => {
        if (video && video.paused) {
          video.play().catch(() => { });
        }
      });

      if (hoveredSide === 'bresaola') {
        bresaolaVideoRef.current.playbackRate = 1;
        saucissonSecVideoRef.current.playbackRate = 0.5;
        chorizoVideoRef.current.playbackRate = 0.5;
        jambonParmeVideoRef.current.playbackRate = 0.5;
      } else if (hoveredSide === 'saucisson-sec') {
        bresaolaVideoRef.current.playbackRate = 0.5;
        saucissonSecVideoRef.current.playbackRate = 1;
        chorizoVideoRef.current.playbackRate = 0.5;
        jambonParmeVideoRef.current.playbackRate = 0.5;
      } else if (hoveredSide === 'chorizo') {
        bresaolaVideoRef.current.playbackRate = 0.5;
        saucissonSecVideoRef.current.playbackRate = 0.5;
        chorizoVideoRef.current.playbackRate = 1;
        jambonParmeVideoRef.current.playbackRate = 0.5;
      } else if (hoveredSide === 'jambon-parme') {
        bresaolaVideoRef.current.playbackRate = 0.5;
        saucissonSecVideoRef.current.playbackRate = 0.5;
        chorizoVideoRef.current.playbackRate = 0.5;
        jambonParmeVideoRef.current.playbackRate = 1;
      } else {
        bresaolaVideoRef.current.playbackRate = 0.6;
        saucissonSecVideoRef.current.playbackRate = 0.6;
        chorizoVideoRef.current.playbackRate = 0.6;
        jambonParmeVideoRef.current.playbackRate = 0.6;
      }
    }
  }, [hoveredSide]);

  // Control video playback speed for scroll section
  useEffect(() => {
    if (baconVideoRef.current && jambonSerranoVideoRef.current && cecinaVideoRef.current && viandeGrisonsVideoRef.current) {
      // Ensure videos continue playing without restarting
      [baconVideoRef.current, jambonSerranoVideoRef.current, cecinaVideoRef.current, viandeGrisonsVideoRef.current].forEach(video => {
        if (video && video.paused) {
          video.play().catch(() => { });
        }
      });

      if (hoveredScrollSide === 'bacon') {
        baconVideoRef.current.playbackRate = 1;
        jambonSerranoVideoRef.current.playbackRate = 0.5;
        cecinaVideoRef.current.playbackRate = 0.5;
        viandeGrisonsVideoRef.current.playbackRate = 0.5;
      } else if (hoveredScrollSide === 'jambon-serrano') {
        baconVideoRef.current.playbackRate = 0.5;
        jambonSerranoVideoRef.current.playbackRate = 1;
        cecinaVideoRef.current.playbackRate = 0.5;
        viandeGrisonsVideoRef.current.playbackRate = 0.5;
      } else if (hoveredScrollSide === 'cecina') {
        baconVideoRef.current.playbackRate = 0.5;
        jambonSerranoVideoRef.current.playbackRate = 0.5;
        cecinaVideoRef.current.playbackRate = 1;
        viandeGrisonsVideoRef.current.playbackRate = 0.5;
      } else if (hoveredScrollSide === 'viande-grisons') {
        baconVideoRef.current.playbackRate = 0.5;
        jambonSerranoVideoRef.current.playbackRate = 0.5;
        cecinaVideoRef.current.playbackRate = 0.5;
        viandeGrisonsVideoRef.current.playbackRate = 1;
      } else {
        baconVideoRef.current.playbackRate = 0.6;
        jambonSerranoVideoRef.current.playbackRate = 0.6;
        cecinaVideoRef.current.playbackRate = 0.6;
        viandeGrisonsVideoRef.current.playbackRate = 0.6;
      }
    }
  }, [hoveredScrollSide]);

  const heroProducts = [
    {
      id: 'bresaola',
      name: 'Bresaola',
      subtitle: 'Viande des Grisons',
      video: '/videos/products/bresaola/bresaola_hero.mp4',
      image: '/images/products/bresaola/bresaola_1_hero_4K.png',
      images: [
        '/images/products/bresaola/bresaola_1_hero_4K.png',
        '/images/products/bresaola/bresaola_2_plated_4K.png',
        '/images/products/bresaola/bresaola_5_diagonal_4K.png',
        '/images/products/bresaola/bresaola_6_gourmet_4K.png',
        '/images/products/bresaola/bresaola_8_rolled_4K.png'
      ],
      videos: [
        '/videos/products/bresaola/bresaola_story.mp4',
        '/videos/products/bresaola/bresaola_hero.mp4',
        '/videos/products/bresaola/bresaola_presentation.mp4'
      ]
    },
    {
      id: 'saucisson-sec',
      name: 'Saucisson Sec',
      subtitle: 'Tradition Française',
      video: '/videos/products/saucisson_sec/saucisson_sec_luxury_french_8s.mp4',
      image: '/images/products/saucisson_sec/saucisson_sec_saucisson_sec_luxury_french.png',
      images: [
        '/images/products/saucisson_sec/saucisson_sec_saucisson_sec_luxury_french.png'
      ],
      videos: [
        '/videos/products/saucisson_sec/saucisson_sec_luxury_french_8s.mp4',
        '/videos/products/saucisson_sec/saucisson_sec_bistro_french_8s.mp4'
      ]
    },
    {
      id: 'chorizo',
      name: 'Chorizo',
      subtitle: 'Saucisson Épicé',
      video: '/videos/products/chorizo/chorizo_hero.mp4',
      image: '/images/products/chorizo/chorizo_2_sliced_4K.png',
      images: [
        '/images/products/chorizo/chorizo_2_sliced_4K.png',
        '/images/products/chorizo/chorizo_5_diagonal_4K.png',
        '/images/products/chorizo/chorizo_6_tapas_4K.png',
        '/images/products/chorizo/chorizo_8_fan_4K.png'
      ],
      videos: [
        '/videos/products/chorizo/chorizo_hero.mp4',
        '/videos/products/chorizo/chorizo_story.mp4',
        '/videos/products/chorizo/chorizo_sizzling.mp4'
      ]
    },
    {
      id: 'jambon-parme',
      name: 'Jambon de Parme',
      subtitle: 'Prosciutto di Parma',
      video: '/videos/products/jambon_parme/jambon_parme_luxury_italian_8s.mp4',
      image: '/images/products/jambon_parme/jambon_parme_jambon_parme_luxury_italian.png',
      images: [
        '/images/products/jambon_parme/jambon_parme_jambon_parme_luxury_italian.png',
        '/images/products/jambon_parme/jambon_parme_jambon_parme_antipasto_italian.png'
      ],
      videos: [
        '/videos/products/jambon_parme/jambon_parme_luxury_italian_8s.mp4',
        '/videos/products/jambon_parme/jambon_parme_antipasto_italian_8s.mp4'
      ]
    }
  ];

  return (
    <div ref={containerRef} className="ProductLanding relative w-full overflow-x-hidden bg-black">
      {/* Luxurious Floating Menu Button */}
      <motion.button
        className="fixed top-8 right-8 z-[100] w-14 h-14 bg-red/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-2xl"
        whileHover={{
          scale: 1.1,
          boxShadow: "0 0 30px rgba(220, 20, 60, 0.6)"
        }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setMenuOpen(!menuOpen)}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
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
              <X size={24} className="text-white" />
            </motion.div>
          ) : (
            <motion.div
              key="menu"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MenuIcon size={24} className="text-white" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Luxurious Full Screen Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[99] bg-black/95 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="h-full flex items-center justify-center">
              <motion.nav
                className="text-center"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -50, opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                <div className="space-y-8">
                  {[
                    { name: 'Accueil', href: '/' },
                    { name: 'À Propos', href: '/a-propos' },
                    { name: 'Notre Histoire', href: '/notre-histoire' },
                    { name: 'Notre Processus', href: '/notre-processus' },
                    { name: 'FAQ', href: '/questions' },
                    { name: 'Contact', href: '/nous-contacter' }
                  ].map((item, index) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.2 + index * 0.1 }}
                    >
                      <Link
                        to={item.href}
                        className="block text-3xl md:text-5xl lg:text-6xl font-display font-bold text-white hover:text-red transition-colors duration-300"
                        onClick={() => setMenuOpen(false)}
                      >
                        <motion.span
                          whileHover={{
                            x: 20,
                            textShadow: "0 0 20px rgba(220, 20, 60, 0.8)"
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
                  className="w-32 h-1 bg-red mx-auto mt-12"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                />
              </motion.nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section - Split Screen */}
      <section id="hero" className="relative h-screen w-screen overflow-hidden">
        {/* Header with Logo - Fixed with Scroll-based Fade */}
        <motion.header
          className="fixed top-0 left-0 right-0 z-50 flex flex-col items-center justify-center py-3 md:py-4 lg:py-6 bg-gradient-to-b from-black/90 to-transparent pointer-events-none"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            opacity: logoOpacity,
            y: logoY
          }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <motion.div
            className="flex flex-col items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <motion.img
              src={logoImg}
              alt="Le Bon Palais"
              className="h-20 sm:h-24 md:h-32 lg:h-40 xl:h-48"
              animate={{
                filter: [
                  "drop-shadow(0 0 20px rgba(220, 20, 60, 0.5))",
                  "drop-shadow(0 0 30px rgba(220, 20, 60, 0.7))",
                  "drop-shadow(0 0 20px rgba(220, 20, 60, 0.5))"
                ]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />

            <motion.div
              className="-mt-1 sm:-mt-0.5 md:mt-0 text-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <div className="h-px w-16 sm:w-20 md:w-24 bg-red mx-auto mb-1 sm:mb-1.5 md:mb-2" />
              <p className="text-white text-xs sm:text-sm md:text-base lg:text-lg font-bold tracking-wider uppercase leading-relaxed px-4">
                Charcuterie artisanale Halal<br />
                <span className="text-white/80 text-[10px] sm:text-xs md:text-sm lg:text-base">sans nitrite · sans conservateur · sans colorant</span>
              </p>
              <div className="h-px w-16 sm:w-20 md:w-24 bg-red mx-auto mt-1 sm:mt-1.5 md:mt-2" />
            </motion.div>
          </motion.div>
        </motion.header>

        {/* Main Quad-Split Screen - Responsive 2x2 on mobile, 4x1 on desktop */}
        <div className="relative h-full flex flex-wrap md:flex-nowrap">
          {/* Bresaola Side */}
          <motion.div
            className="relative overflow-hidden cursor-pointer w-1/2 md:w-1/4"
            animate={{
              width: { md: hoveredSide === 'bresaola' ? '40%' : hoveredSide ? '20%' : '25%', base: '50%' }
            }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            onHoverStart={() => setHoveredSide('bresaola')}
            onHoverEnd={() => setHoveredSide(null)}
          >
            <video
              ref={bresaolaVideoRef}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="absolute inset-0 w-full h-full object-cover"
              onLoadedData={(e) => {
                if (e.target.readyState >= 2) {
                  e.target.play().catch(() => { });
                }
              }}
            >
              <source src={heroProducts[0].video} type="video/mp4" />
            </video>

            <motion.div
              className="absolute inset-0 bg-black"
              animate={{
                opacity: hoveredSide && hoveredSide !== 'bresaola' ? 0.7 : hoveredSide === 'bresaola' ? 0.3 : 0.5
              }}
              transition={{ duration: 0.6 }}
            />

            <motion.div
              className="absolute inset-0 border-2 border-transparent"
              animate={{
                borderColor: hoveredSide === 'bresaola' ? 'rgba(220, 20, 60, 0.6)' : 'rgba(220, 20, 60, 0)',
              }}
              transition={{ duration: 0.4 }}
            />

            <Link to="/produit/bresaola" className="absolute inset-0 flex flex-col items-center justify-center p-2 sm:p-3 md:p-6 lg:p-8 text-white">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="text-center"
              >
                <motion.h2
                  className="text-lg sm:text-xl md:text-3xl lg:text-5xl xl:text-6xl font-display font-bold mb-1 sm:mb-2 md:mb-4"
                  animate={{
                    scale: hoveredSide === 'bresaola' ? 1.1 : 1,
                    textShadow: hoveredSide === 'bresaola'
                      ? '0 0 30px rgba(220, 20, 60, 0.8)'
                      : '0 0 10px rgba(220, 20, 60, 0.3)'
                  }}
                  transition={{ duration: 0.4 }}
                >
                  {heroProducts[0].name}
                </motion.h2>

                <motion.div
                  className="h-px bg-red mx-auto"
                  animate={{ width: hoveredSide === 'bresaola' ? { md: 200, base: 80 } : { md: 100, base: 50 } }}
                  transition={{ duration: 0.6 }}
                />

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{
                    opacity: hoveredSide === 'bresaola' ? 1 : 0,
                    y: hoveredSide === 'bresaola' ? 0 : 10,
                  }}
                  transition={{ duration: 0.4 }}
                  className="mt-3 sm:mt-4 md:mt-6 lg:mt-8"
                >
                  <motion.div
                    className="px-3 py-1.5 sm:px-4 sm:py-2 md:px-6 md:py-3 bg-red text-white font-bold text-[10px] sm:text-xs md:text-sm lg:text-base uppercase tracking-wider border-2 border-red cursor-pointer"
                    whileHover={{ scale: 1.05, backgroundColor: 'transparent', color: '#dc143c' }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Découvrir
                  </motion.div>
                </motion.div>
              </motion.div>
            </Link>
          </motion.div>

          {/* Saucisson Sec Side */}
          <motion.div
            className="relative overflow-hidden cursor-pointer w-1/2 md:w-1/4"
            animate={{
              width: { md: hoveredSide === 'saucisson-sec' ? '40%' : hoveredSide ? '20%' : '25%', base: '50%' }
            }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            onHoverStart={() => setHoveredSide('saucisson-sec')}
            onHoverEnd={() => setHoveredSide(null)}
          >
            <video
              ref={saucissonSecVideoRef}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="absolute inset-0 w-full h-full object-cover"
              onLoadedData={(e) => {
                if (e.target.readyState >= 2) {
                  e.target.play().catch(() => { });
                }
              }}
            >
              <source src={heroProducts[1].video} type="video/mp4" />
            </video>

            <motion.div
              className="absolute inset-0 bg-black"
              animate={{
                opacity: hoveredSide && hoveredSide !== 'saucisson-sec' ? 0.7 : hoveredSide === 'saucisson-sec' ? 0.3 : 0.5
              }}
              transition={{ duration: 0.6 }}
            />

            <motion.div
              className="absolute inset-0 border-2 border-transparent"
              animate={{
                borderColor: hoveredSide === 'saucisson-sec' ? 'rgba(220, 20, 60, 0.6)' : 'rgba(220, 20, 60, 0)',
              }}
              transition={{ duration: 0.4 }}
            />

            <Link to="/produit/saucisson-sec" className="absolute inset-0 flex flex-col items-center justify-center p-2 sm:p-3 md:p-6 lg:p-8 text-white">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.1 }}
                className="text-center"
              >
                <motion.h2
                  className="text-lg sm:text-xl md:text-3xl lg:text-5xl xl:text-6xl font-display font-bold mb-1 sm:mb-2 md:mb-4"
                  animate={{
                    scale: hoveredSide === 'saucisson-sec' ? 1.1 : 1,
                    textShadow: hoveredSide === 'saucisson-sec'
                      ? '0 0 30px rgba(220, 20, 60, 0.8)'
                      : '0 0 10px rgba(220, 20, 60, 0.3)'
                  }}
                  transition={{ duration: 0.4 }}
                >
                  {heroProducts[1].name}
                </motion.h2>

                <motion.div
                  className="h-px bg-red mx-auto"
                  animate={{ width: hoveredSide === 'saucisson-sec' ? { md: 200, base: 80 } : { md: 100, base: 50 } }}
                  transition={{ duration: 0.6 }}
                />

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{
                    opacity: hoveredSide === 'saucisson-sec' ? 1 : 0,
                    y: hoveredSide === 'saucisson-sec' ? 0 : 10,
                  }}
                  transition={{ duration: 0.4 }}
                  className="mt-3 sm:mt-4 md:mt-6 lg:mt-8"
                >
                  <motion.div
                    className="px-3 py-1.5 sm:px-4 sm:py-2 md:px-6 md:py-3 bg-red text-white font-bold text-[10px] sm:text-xs md:text-sm lg:text-base uppercase tracking-wider border-2 border-red cursor-pointer"
                    whileHover={{ scale: 1.05, backgroundColor: 'transparent', color: '#dc143c' }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Découvrir
                  </motion.div>
                </motion.div>
              </motion.div>
            </Link>
          </motion.div>

          {/* Chorizo Side */}
          <motion.div
            className="relative overflow-hidden cursor-pointer w-1/2 md:w-1/4"
            animate={{
              width: { md: hoveredSide === 'chorizo' ? '40%' : hoveredSide ? '20%' : '25%', base: '50%' }
            }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            onHoverStart={() => setHoveredSide('chorizo')}
            onHoverEnd={() => setHoveredSide(null)}
          >
            <video
              ref={chorizoVideoRef}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="absolute inset-0 w-full h-full object-cover"
              onLoadedData={(e) => {
                if (e.target.readyState >= 2) {
                  e.target.play().catch(() => { });
                }
              }}
            >
              <source src={heroProducts[2].video} type="video/mp4" />
            </video>

            <motion.div
              className="absolute inset-0 bg-black"
              animate={{
                opacity: hoveredSide && hoveredSide !== 'chorizo' ? 0.7 : hoveredSide === 'chorizo' ? 0.3 : 0.5
              }}
              transition={{ duration: 0.6 }}
            />

            <motion.div
              className="absolute inset-0 border-2 border-transparent"
              animate={{
                borderColor: hoveredSide === 'chorizo' ? 'rgba(220, 20, 60, 0.6)' : 'rgba(220, 20, 60, 0)',
              }}
              transition={{ duration: 0.4 }}
            />

            <Link to="/produit/chorizo" className="absolute inset-0 flex flex-col items-center justify-center p-2 sm:p-3 md:p-6 lg:p-8 text-white">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="text-center"
              >
                <motion.h2
                  className="text-lg sm:text-xl md:text-3xl lg:text-5xl xl:text-6xl font-display font-bold mb-1 sm:mb-2 md:mb-4"
                  animate={{
                    scale: hoveredSide === 'chorizo' ? 1.1 : 1,
                    textShadow: hoveredSide === 'chorizo'
                      ? '0 0 30px rgba(220, 20, 60, 0.8)'
                      : '0 0 10px rgba(220, 20, 60, 0.3)'
                  }}
                  transition={{ duration: 0.4 }}
                >
                  {heroProducts[2].name}
                </motion.h2>

                <motion.div
                  className="h-px bg-red mx-auto"
                  animate={{ width: hoveredSide === 'chorizo' ? { md: 200, base: 80 } : { md: 100, base: 50 } }}
                  transition={{ duration: 0.6 }}
                />

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{
                    opacity: hoveredSide === 'chorizo' ? 1 : 0,
                    y: hoveredSide === 'chorizo' ? 0 : 10,
                  }}
                  transition={{ duration: 0.4 }}
                  className="mt-3 sm:mt-4 md:mt-6 lg:mt-8"
                >
                  <motion.div
                    className="px-3 py-1.5 sm:px-4 sm:py-2 md:px-6 md:py-3 bg-red text-white font-bold text-[10px] sm:text-xs md:text-sm lg:text-base uppercase tracking-wider border-2 border-red cursor-pointer"
                    whileHover={{ scale: 1.05, backgroundColor: 'transparent', color: '#dc143c' }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Découvrir
                  </motion.div>
                </motion.div>
              </motion.div>
            </Link>
          </motion.div>

          {/* Jambon de Parme Side */}
          <motion.div
            className="relative overflow-hidden cursor-pointer w-1/2 md:w-1/4"
            animate={{
              width: { md: hoveredSide === 'jambon-parme' ? '40%' : hoveredSide ? '20%' : '25%', base: '50%' }
            }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            onHoverStart={() => setHoveredSide('jambon-parme')}
            onHoverEnd={() => setHoveredSide(null)}
          >
            <video
              ref={jambonParmeVideoRef}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="absolute inset-0 w-full h-full object-cover"
              onLoadedData={(e) => {
                if (e.target.readyState >= 2) {
                  e.target.play().catch(() => { });
                }
              }}
            >
              <source src={heroProducts[3].video} type="video/mp4" />
            </video>

            <motion.div
              className="absolute inset-0 bg-black"
              animate={{
                opacity: hoveredSide && hoveredSide !== 'jambon-parme' ? 0.7 : hoveredSide === 'jambon-parme' ? 0.3 : 0.5
              }}
              transition={{ duration: 0.6 }}
            />

            <motion.div
              className="absolute inset-0 border-2 border-transparent"
              animate={{
                borderColor: hoveredSide === 'jambon-parme' ? 'rgba(220, 20, 60, 0.6)' : 'rgba(220, 20, 60, 0)',
              }}
              transition={{ duration: 0.4 }}
            />

            <Link to="/produit/jambon-parme" className="absolute inset-0 flex flex-col items-center justify-center p-2 sm:p-3 md:p-6 lg:p-8 text-white">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.3 }}
                className="text-center"
              >
                <motion.h2
                  className="text-lg sm:text-xl md:text-3xl lg:text-5xl xl:text-6xl font-display font-bold mb-1 sm:mb-2 md:mb-4"
                  animate={{
                    scale: hoveredSide === 'jambon-parme' ? 1.1 : 1,
                    textShadow: hoveredSide === 'jambon-parme'
                      ? '0 0 30px rgba(220, 20, 60, 0.8)'
                      : '0 0 10px rgba(220, 20, 60, 0.3)'
                  }}
                  transition={{ duration: 0.4 }}
                >
                  {heroProducts[3].name}
                </motion.h2>

                <motion.div
                  className="h-px bg-red mx-auto"
                  animate={{ width: hoveredSide === 'jambon-parme' ? { md: 200, base: 80 } : { md: 100, base: 50 } }}
                  transition={{ duration: 0.6 }}
                />

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{
                    opacity: hoveredSide === 'jambon-parme' ? 1 : 0,
                    y: hoveredSide === 'jambon-parme' ? 0 : 10,
                  }}
                  transition={{ duration: 0.4 }}
                  className="mt-3 sm:mt-4 md:mt-6 lg:mt-8"
                >
                  <motion.div
                    className="px-3 py-1.5 sm:px-4 sm:py-2 md:px-6 md:py-3 bg-red text-white font-bold text-[10px] sm:text-xs md:text-sm lg:text-base uppercase tracking-wider border-2 border-red cursor-pointer"
                    whileHover={{ scale: 1.05, backgroundColor: 'transparent', color: '#dc143c' }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Découvrir
                  </motion.div>
                </motion.div>
              </motion.div>
            </Link>
          </motion.div>
        </div>

      </section>

      {/* Additional Products Section - Quad-Split Screen - Responsive 2x2 on mobile */}
      <section className="relative h-screen bg-black border-t border-red/20">
        <div className="relative h-full flex flex-wrap md:flex-nowrap">
          {/* Jambon Serrano Side */}
          <motion.div
            className="relative overflow-hidden cursor-pointer w-1/2 md:w-1/4"
            animate={{
              width: { md: hoveredScrollSide === 'jambon-serrano' ? '40%' : hoveredScrollSide ? '20%' : '25%', base: '50%' }
            }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            onHoverStart={() => setHoveredScrollSide('jambon-serrano')}
            onHoverEnd={() => setHoveredScrollSide(null)}
          >
            <video
              ref={jambonSerranoVideoRef}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="absolute inset-0 w-full h-full object-cover"
              onLoadedData={(e) => {
                if (e.target.readyState >= 2) {
                  e.target.play().catch(() => { });
                }
              }}
            >
              <source src="/videos/products/jambon_serrano/jambon_serrano_luxury_spanish_8s.mp4" type="video/mp4" />
            </video>

            <motion.div
              className="absolute inset-0 bg-black"
              animate={{
                opacity: hoveredScrollSide && hoveredScrollSide !== 'jambon-serrano' ? 0.7 : hoveredScrollSide === 'jambon-serrano' ? 0.3 : 0.5
              }}
              transition={{ duration: 0.6 }}
            />

            <motion.div
              className="absolute inset-0 border-2 border-transparent"
              animate={{
                borderColor: hoveredScrollSide === 'jambon-serrano' ? 'rgba(220, 20, 60, 0.6)' : 'rgba(220, 20, 60, 0)',
              }}
              transition={{ duration: 0.4 }}
            />

            <Link to="/produit/jambon-serrano" className="absolute inset-0 flex flex-col items-center justify-center p-2 sm:p-3 md:p-6 lg:p-8 text-white">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-center"
              >
                <motion.h2
                  className="text-lg sm:text-xl md:text-3xl lg:text-5xl xl:text-6xl font-display font-bold mb-1 sm:mb-2 md:mb-4"
                  animate={{
                    scale: hoveredScrollSide === 'jambon-serrano' ? 1.1 : 1,
                    textShadow: hoveredScrollSide === 'jambon-serrano'
                      ? '0 0 30px rgba(220, 20, 60, 0.8)'
                      : '0 0 10px rgba(220, 20, 60, 0.3)'
                  }}
                  transition={{ duration: 0.4 }}
                >
                  Jambon Serrano
                </motion.h2>

                <motion.div
                  className="h-px bg-red mx-auto"
                  animate={{ width: hoveredScrollSide === 'jambon-serrano' ? { md: 200, base: 80 } : { md: 100, base: 50 } }}
                  transition={{ duration: 0.6 }}
                />

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{
                    opacity: hoveredScrollSide === 'jambon-serrano' ? 1 : 0,
                    y: hoveredScrollSide === 'jambon-serrano' ? 0 : 10,
                  }}
                  transition={{ duration: 0.4 }}
                  className="mt-3 sm:mt-4 md:mt-6 lg:mt-8"
                >
                  <motion.div
                    className="px-3 py-1.5 sm:px-4 sm:py-2 md:px-6 md:py-3 bg-red text-white font-bold text-[10px] sm:text-xs md:text-sm lg:text-base uppercase tracking-wider border-2 border-red cursor-pointer"
                    whileHover={{ scale: 1.05, backgroundColor: 'transparent', color: '#dc143c' }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Découvrir
                  </motion.div>
                </motion.div>
              </motion.div>
            </Link>
          </motion.div>

          {/* Cecina Side */}
          <motion.div
            className="relative overflow-hidden cursor-pointer w-1/2 md:w-1/4"
            animate={{
              width: { md: hoveredScrollSide === 'cecina' ? '40%' : hoveredScrollSide ? '20%' : '25%', base: '50%' }
            }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            onHoverStart={() => setHoveredScrollSide('cecina')}
            onHoverEnd={() => setHoveredScrollSide(null)}
          >
            <video
              ref={cecinaVideoRef}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="absolute inset-0 w-full h-full object-cover"
              onLoadedData={(e) => {
                if (e.target.readyState >= 2) {
                  e.target.play().catch(() => { });
                }
              }}
            >
              <source src="/videos/products/cecina/cecina_hero.mp4" type="video/mp4" />
            </video>

            <motion.div
              className="absolute inset-0 bg-black"
              animate={{
                opacity: hoveredScrollSide && hoveredScrollSide !== 'cecina' ? 0.7 : hoveredScrollSide === 'cecina' ? 0.3 : 0.5
              }}
              transition={{ duration: 0.6 }}
            />

            <motion.div
              className="absolute inset-0 border-2 border-transparent"
              animate={{
                borderColor: hoveredScrollSide === 'cecina' ? 'rgba(220, 20, 60, 0.6)' : 'rgba(220, 20, 60, 0)',
              }}
              transition={{ duration: 0.4 }}
            />

            <Link to="/produit/cecina" className="absolute inset-0 flex flex-col items-center justify-center p-2 sm:p-3 md:p-6 lg:p-8 text-white">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-center"
              >
                <motion.h2
                  className="text-lg sm:text-xl md:text-3xl lg:text-5xl xl:text-6xl font-display font-bold mb-2 md:mb-4"
                  animate={{
                    scale: hoveredScrollSide === 'cecina' ? 1.1 : 1,
                    textShadow: hoveredScrollSide === 'cecina'
                      ? '0 0 30px rgba(220, 20, 60, 0.8)'
                      : '0 0 10px rgba(220, 20, 60, 0.3)'
                  }}
                  transition={{ duration: 0.4 }}
                >
                  Jambon de Boeuf Fumé - Cecina
                </motion.h2>

                <motion.div
                  className="h-px bg-red mx-auto"
                  animate={{ width: hoveredScrollSide === 'cecina' ? { md: 200, base: 80 } : { md: 100, base: 50 } }}
                  transition={{ duration: 0.6 }}
                />

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{
                    opacity: hoveredScrollSide === 'cecina' ? 1 : 0,
                    y: hoveredScrollSide === 'cecina' ? 0 : 10,
                  }}
                  transition={{ duration: 0.4 }}
                  className="mt-3 sm:mt-4 md:mt-6 lg:mt-8"
                >
                  <motion.div
                    className="px-3 py-1.5 sm:px-4 sm:py-2 md:px-6 md:py-3 bg-red text-white font-bold text-[10px] sm:text-xs md:text-sm lg:text-base uppercase tracking-wider border-2 border-red cursor-pointer"
                    whileHover={{ scale: 1.05, backgroundColor: 'transparent', color: '#dc143c' }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Découvrir
                  </motion.div>
                </motion.div>
              </motion.div>
            </Link>
          </motion.div>

          {/* Viande des Grisons Side */}
          <motion.div
            className="relative overflow-hidden cursor-pointer w-1/2 md:w-1/4"
            animate={{
              width: { md: hoveredScrollSide === 'viande-grisons' ? '40%' : hoveredScrollSide ? '20%' : '25%', base: '50%' }
            }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            onHoverStart={() => setHoveredScrollSide('viande-grisons')}
            onHoverEnd={() => setHoveredScrollSide(null)}
          >
            <video
              ref={viandeGrisonsVideoRef}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="absolute inset-0 w-full h-full object-cover"
              onLoadedData={(e) => {
                if (e.target.readyState >= 2) {
                  e.target.play().catch(() => { });
                }
              }}
            >
              <source src="/videos/products/viande_grisons/viande_grisons_viandedegrison1.mp4" type="video/mp4" />
            </video>

            <motion.div
              className="absolute inset-0 bg-black"
              animate={{
                opacity: hoveredScrollSide && hoveredScrollSide !== 'viande-grisons' ? 0.7 : hoveredScrollSide === 'viande-grisons' ? 0.3 : 0.5
              }}
              transition={{ duration: 0.6 }}
            />

            <motion.div
              className="absolute inset-0 border-2 border-transparent"
              animate={{
                borderColor: hoveredScrollSide === 'viande-grisons' ? 'rgba(220, 20, 60, 0.6)' : 'rgba(220, 20, 60, 0)',
              }}
              transition={{ duration: 0.4 }}
            />

            <Link to="/produit/viande-grisons" className="absolute inset-0 flex flex-col items-center justify-center p-2 sm:p-3 md:p-6 lg:p-8 text-white">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-center"
              >
                <motion.h2
                  className="text-lg sm:text-xl md:text-3xl lg:text-5xl xl:text-6xl font-display font-bold mb-1 sm:mb-2 md:mb-4"
                  animate={{
                    scale: hoveredScrollSide === 'viande-grisons' ? 1.1 : 1,
                    textShadow: hoveredScrollSide === 'viande-grisons'
                      ? '0 0 30px rgba(220, 20, 60, 0.8)'
                      : '0 0 10px rgba(220, 20, 60, 0.3)'
                  }}
                  transition={{ duration: 0.4 }}
                >
                  Viande des Grisons
                </motion.h2>

                <motion.div
                  className="h-px bg-red mx-auto"
                  animate={{ width: hoveredScrollSide === 'viande-grisons' ? { md: 200, base: 80 } : { md: 100, base: 50 } }}
                  transition={{ duration: 0.6 }}
                />

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{
                    opacity: hoveredScrollSide === 'viande-grisons' ? 1 : 0,
                    y: hoveredScrollSide === 'viande-grisons' ? 0 : 10,
                  }}
                  transition={{ duration: 0.4 }}
                  className="mt-3 sm:mt-4 md:mt-6 lg:mt-8"
                >
                  <motion.div
                    className="px-3 py-1.5 sm:px-4 sm:py-2 md:px-6 md:py-3 bg-red text-white font-bold text-[10px] sm:text-xs md:text-sm lg:text-base uppercase tracking-wider border-2 border-red cursor-pointer"
                    whileHover={{ scale: 1.05, backgroundColor: 'transparent', color: '#dc143c' }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Découvrir
                  </motion.div>
                </motion.div>
              </motion.div>
            </Link>
          </motion.div>

          {/* Bacon Side (Scroll Section) */}
          <motion.div
            className="relative overflow-hidden cursor-pointer w-1/2 md:w-1/4"
            animate={{
              width: { md: hoveredScrollSide === 'bacon' ? '40%' : hoveredScrollSide ? '20%' : '25%', base: '50%' }
            }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            onHoverStart={() => setHoveredScrollSide('bacon')}
            onHoverEnd={() => setHoveredScrollSide(null)}
          >
            <video
              ref={baconVideoRef}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="absolute inset-0 w-full h-full object-cover"
              onLoadedData={(e) => {
                if (e.target.readyState >= 2) {
                  e.target.play().catch(() => { });
                }
              }}
            >
              <source src="/videos/products/bacon/bacon_luxury_8s.mp4" type="video/mp4" />
            </video>

            <motion.div
              className="absolute inset-0 bg-black"
              animate={{
                opacity: hoveredScrollSide && hoveredScrollSide !== 'bacon' ? 0.7 : hoveredScrollSide === 'bacon' ? 0.3 : 0.5
              }}
              transition={{ duration: 0.6 }}
            />

            <motion.div
              className="absolute inset-0 border-2 border-transparent"
              animate={{
                borderColor: hoveredScrollSide === 'bacon' ? 'rgba(220, 20, 60, 0.6)' : 'rgba(220, 20, 60, 0)',
              }}
              transition={{ duration: 0.4 }}
            />

            <Link to="/produit/bacon" className="absolute inset-0 flex flex-col items-center justify-center p-2 sm:p-3 md:p-6 lg:p-8 text-white">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-center"
              >
                <motion.h2
                  className="text-lg sm:text-xl md:text-3xl lg:text-5xl xl:text-6xl font-display font-bold mb-1 sm:mb-2 md:mb-4"
                  animate={{
                    scale: hoveredScrollSide === 'bacon' ? 1.1 : 1,
                    textShadow: hoveredScrollSide === 'bacon'
                      ? '0 0 30px rgba(220, 20, 60, 0.8)'
                      : '0 0 10px rgba(220, 20, 60, 0.3)'
                  }}
                  transition={{ duration: 0.4 }}
                >
                  Bacon
                </motion.h2>

                <motion.div
                  className="h-px bg-red mx-auto"
                  animate={{ width: hoveredScrollSide === 'bacon' ? { md: 200, base: 80 } : { md: 100, base: 50 } }}
                  transition={{ duration: 0.6 }}
                />

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{
                    opacity: hoveredScrollSide === 'bacon' ? 1 : 0,
                    y: hoveredScrollSide === 'bacon' ? 0 : 10,
                  }}
                  transition={{ duration: 0.4 }}
                  className="mt-3 sm:mt-4 md:mt-6 lg:mt-8"
                >
                  <motion.div
                    className="px-3 py-1.5 sm:px-4 sm:py-2 md:px-6 md:py-3 bg-red text-white font-bold text-[10px] sm:text-xs md:text-sm lg:text-base uppercase tracking-wider border-2 border-red cursor-pointer"
                    whileHover={{ scale: 1.05, backgroundColor: 'transparent', color: '#dc143c' }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Découvrir
                  </motion.div>
                </motion.div>
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-black border-t border-red/20 py-12">
        <div className="container mx-auto px-6 text-center">
          <motion.img
            src={logoImg}
            alt="Le Bon Palais"
            className="h-16 mx-auto mb-6 opacity-50"
            whileHover={{ opacity: 1 }}
          />
          <p className="text-white/50 text-sm">
            © 2024 Le Bon Palais. Tous droits réservés.
          </p>
          <p className="text-white/30 text-xs mt-2">
            Charcuterie artisanale Halal - Maroc
          </p>
        </div>
      </footer>

      {/* Grain Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-20 mix-blend-overlay z-50">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' /%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' /%3E%3C/svg%3E")',
            backgroundRepeat: 'repeat',
            backgroundSize: '200px 200px'
          }}
        />
      </div>
    </div>
  );
};

export default ProductLanding;
