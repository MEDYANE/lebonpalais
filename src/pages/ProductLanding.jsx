import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu as MenuIcon, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import logoImg from '../assets/images/logo.webp';

const ProductLanding = () => {
  const [hoveredSide, setHoveredSide] = useState(null);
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

  // Control video playback speed for all 8 products
  useEffect(() => {
    const allVideos = [
      bresaolaVideoRef.current,
      saucissonSecVideoRef.current,
      chorizoVideoRef.current,
      jambonParmeVideoRef.current,
      jambonSerranoVideoRef.current,
      cecinaVideoRef.current,
      viandeGrisonsVideoRef.current,
      baconVideoRef.current
    ].filter(Boolean);

    // Ensure videos continue playing without restarting
    allVideos.forEach(video => {
      if (video && video.paused) {
        video.play().catch(() => { });
      }
    });

    const productIds = ['bresaola', 'cecina', 'viande-grisons', 'jambon-serrano', 'jambon-parme', 'chorizo', 'saucisson-sec', 'bacon'];
    const videoRefs = [
      bresaolaVideoRef.current,
      cecinaVideoRef.current,
      viandeGrisonsVideoRef.current,
      jambonSerranoVideoRef.current,
      jambonParmeVideoRef.current,
      chorizoVideoRef.current,
      saucissonSecVideoRef.current,
      baconVideoRef.current
    ];

    productIds.forEach((productId, index) => {
      if (videoRefs[index]) {
        videoRefs[index].playbackRate = hoveredSide === productId ? 1 : hoveredSide ? 0.5 : 0.6;
      }
    });
  }, [hoveredSide]);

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
      id: 'cecina',
      name: 'Cecina',
      subtitle: 'Jambon de Boeuf Fumé',
      video: '/videos/products/cecina/cecina_hero.mp4',
      image: '/images/products/cecina/cecina_1_hero_4K.png',
      images: [
        '/images/products/cecina/cecina_1_hero_4K.png'
      ],
      videos: [
        '/videos/products/cecina/cecina_hero.mp4'
      ]
    },
    {
      id: 'viande-grisons',
      name: 'Viande des Grisons',
      subtitle: 'Tradition Suisse',
      video: '/videos/products/viande_grisons/viande_grisons_landing.mp4',
      image: '/images/products/viande_grisons/viande_grisons_2_plated_4k.png',
      images: [
        '/images/products/viande_grisons/viande_grisons_2_plated_4k.png'
      ],
      videos: [
        '/videos/products/viande_grisons/viande_grisons_landing.mp4'
      ]
    },
    {
      id: 'jambon-serrano',
      name: 'Jambon Serrano',
      subtitle: 'Tradition Espagnole',
      video: '/videos/products/jambon_serrano/jambon_serrano_luxury_spanish_8s.mp4',
      image: '/images/products/jambon_serrano/jambon_serrano_1_hero_4k.png',
      images: [
        '/images/products/jambon_serrano/jambon_serrano_1_hero_4k.png'
      ],
      videos: [
        '/videos/products/jambon_serrano/jambon_serrano_luxury_spanish_8s.mp4'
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
      id: 'bacon',
      name: 'Bacon',
      subtitle: 'Bacon de Boeuf',
      video: '/videos/products/bacon/bacon_luxury_8s.mp4',
      image: '/images/products/bacondeboeuf.jpeg',
      images: [
        '/images/products/bacondeboeuf.jpeg'
      ],
      videos: [
        '/videos/products/bacon/bacon_luxury_8s.mp4'
      ]
    }
  ];

  return (
    <div ref={containerRef} className="ProductLanding relative w-full overflow-x-hidden bg-black">
      {/* Luxurious Floating Menu Button */}
      <motion.button
        type="button"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        className="fixed z-[100] flex h-9 w-9 items-center justify-center rounded-full bg-red/90 shadow-2xl backdrop-blur-md sm:h-10 sm:w-10 md:h-12 md:w-12 lg:h-14 lg:w-14 top-[max(0.5rem,env(safe-area-inset-top))] right-[max(0.5rem,env(safe-area-inset-right))]"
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
              <X className="h-4 w-4 text-white sm:h-[18px] sm:w-[18px] md:h-5 md:w-5" strokeWidth={2.25} />
            </motion.div>
          ) : (
            <motion.div
              key="menu"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MenuIcon className="h-4 w-4 text-white sm:h-[18px] sm:w-[18px] md:h-5 md:w-5" strokeWidth={2.25} />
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
            <div className="flex h-[100dvh] max-h-[100dvh] min-h-0 flex-col items-center justify-start overflow-y-auto overscroll-contain px-4 pb-8 pt-[max(4.5rem,env(safe-area-inset-top))] sm:justify-center sm:py-8 sm:pt-8">
              {/* Logo in Menu */}
              <motion.div
                className="mb-5 shrink-0 sm:mb-10 md:mb-12"
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                <Link to="/" onClick={() => setMenuOpen(false)}>
                  <motion.img
                    src={logoImg}
                    alt="Le Bon Palais"
                    className="mx-auto h-10 sm:h-16 md:h-20 lg:h-24 xl:h-28"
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
                  {[
                    { name: 'Accueil', href: '/' },
                    { name: 'À Propos', href: '/a-propos' },
                    { name: 'Notre Histoire', href: '/notre-histoire' },
                    { name: 'Mot des fondateurs', href: '/mot-des-fondateurs' },
                    { name: 'L’atelier', href: '/atelier' },
                    { name: 'Notre Processus', href: '/notre-processus' },
                    { name: 'Grille tarifaire', href: '/grille-tarifaire' },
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
                        className="block max-w-[min(100%,22rem)] break-words text-lg font-display font-bold leading-snug text-white transition-colors duration-300 hover:text-red sm:max-w-none sm:text-2xl md:text-4xl lg:text-5xl xl:text-6xl"
                        onClick={() => setMenuOpen(false)}
                      >
                        <motion.span
                          whileHover={{
                            x: 8,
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
                  className="mx-auto mt-6 h-1 w-24 bg-red sm:mt-12 sm:w-32"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                />
              </motion.nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section - Split Screen - All 8 Products */}
      <section id="hero" className="relative min-h-screen h-auto md:h-screen w-screen overflow-x-hidden overflow-y-auto md:overflow-hidden">
        {/* Compact Header at Top - Fully Responsive */}
        <motion.header
          className="pointer-events-none absolute left-0 right-0 top-0 z-50 pt-[env(safe-area-inset-top)]"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="flex items-center justify-center bg-gradient-to-b from-black/90 via-black/70 to-transparent py-1.5 pl-[max(0.5rem,env(safe-area-inset-left))] pr-[calc(env(safe-area-inset-right)+3.35rem)] sm:py-2 sm:pl-4 sm:pr-[calc(env(safe-area-inset-right)+3.65rem)] md:py-3 md:pr-[calc(env(safe-area-inset-right)+4.15rem)] lg:py-4 lg:pr-[calc(env(safe-area-inset-right)+4.65rem)]">
            <div className="flex min-w-0 max-w-full flex-wrap items-center justify-center gap-1.5 sm:gap-3 md:gap-4 lg:gap-6">
              <motion.img
                src={logoImg}
                alt="Le Bon Palais"
                className="h-8 shrink-0 sm:h-12 md:h-14 lg:h-16 xl:h-20 2xl:h-24"
                animate={{
                  filter: [
                    "drop-shadow(0 0 10px rgba(220, 20, 60, 0.5))",
                    "drop-shadow(0 0 15px rgba(220, 20, 60, 0.7))",
                    "drop-shadow(0 0 10px rgba(220, 20, 60, 0.5))"
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="hidden h-6 w-px shrink-0 bg-red/50 sm:block sm:h-8 md:h-10 lg:h-12" />
              <div className="min-w-0 flex-1 basis-[12rem] text-center sm:basis-auto sm:text-left">
                <p className="text-[10px] font-medium uppercase leading-tight tracking-wide text-white sm:text-xs md:text-sm lg:text-base xl:text-lg">
                  Charcuterie artisanale Halal
                </p>
                <p className="mt-0.5 text-balance text-[9px] font-bold uppercase leading-snug tracking-wide text-red sm:text-[10px] md:text-xs lg:text-sm">
                  Sans Nitrite · Sans Conservateur · Sans Colorant
                </p>
              </div>
            </div>
          </div>
        </motion.header>

        {/* Main 8-Product Grid - Full Screen */}
        <div className="relative min-h-screen md:h-full flex flex-col">
          {/* First Row - 4 Products */}
          <div className="relative flex-1 min-h-[50vh] md:h-1/2 flex flex-wrap content-start md:flex-nowrap md:content-stretch">
          {/* Bresaola Side */}
          <motion.div
            className="relative overflow-hidden cursor-pointer w-1/2 h-[25vh] min-h-[25vh] md:h-full md:w-1/4 flex-shrink-0"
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

            <Link to="/produit/bresaola" className="absolute inset-0 flex flex-col items-center justify-end p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-10 text-white sm:pb-12 sm:pt-0 md:pb-20 md:p-4 lg:pb-24 xl:pb-28">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="text-center"
              >
                <motion.h2
                  className="px-1 text-center text-xs font-display font-bold leading-tight sm:mb-2 sm:text-base md:text-lg lg:text-2xl xl:text-3xl 2xl:text-4xl"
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

          {/* Cecina Side */}
          <motion.div
            className="relative overflow-hidden cursor-pointer w-1/2 h-[25vh] min-h-[25vh] md:h-full md:w-1/4 flex-shrink-0"
            animate={{
              width: { md: hoveredSide === 'cecina' ? '40%' : hoveredSide ? '20%' : '25%', base: '50%' }
            }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            onHoverStart={() => setHoveredSide('cecina')}
            onHoverEnd={() => setHoveredSide(null)}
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
              <source src={heroProducts[1].video} type="video/mp4" />
            </video>

            <motion.div
              className="absolute inset-0 bg-black"
              animate={{
                opacity: hoveredSide && hoveredSide !== 'cecina' ? 0.7 : hoveredSide === 'cecina' ? 0.3 : 0.5
              }}
              transition={{ duration: 0.6 }}
            />

            <motion.div
              className="absolute inset-0 border-2 border-transparent"
              animate={{
                borderColor: hoveredSide === 'cecina' ? 'rgba(220, 20, 60, 0.6)' : 'rgba(220, 20, 60, 0)',
              }}
              transition={{ duration: 0.4 }}
            />

            <Link to="/produit/cecina" className="absolute inset-0 flex flex-col items-center justify-end p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-10 text-white sm:pb-12 sm:pt-0 md:pb-20 md:p-4 lg:pb-24 xl:pb-28">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.1 }}
                className="text-center"
              >
                <motion.h2
                  className="px-1 text-center text-xs font-display font-bold leading-tight sm:mb-2 sm:text-base md:text-lg lg:text-2xl xl:text-3xl 2xl:text-4xl"
                  animate={{
                    scale: hoveredSide === 'cecina' ? 1.1 : 1,
                    textShadow: hoveredSide === 'cecina'
                      ? '0 0 30px rgba(220, 20, 60, 0.8)'
                      : '0 0 10px rgba(220, 20, 60, 0.3)'
                  }}
                  transition={{ duration: 0.4 }}
                >
                  {heroProducts[1].name}
                </motion.h2>

                <motion.div
                  className="h-px bg-red mx-auto"
                  animate={{ width: hoveredSide === 'cecina' ? { md: 200, base: 80 } : { md: 100, base: 50 } }}
                  transition={{ duration: 0.6 }}
                />

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{
                    opacity: hoveredSide === 'cecina' ? 1 : 0,
                    y: hoveredSide === 'cecina' ? 0 : 10,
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
            className="relative overflow-hidden cursor-pointer w-1/2 h-[25vh] min-h-[25vh] md:h-full md:w-1/4 flex-shrink-0"
            animate={{
              width: { md: hoveredSide === 'viande-grisons' ? '40%' : hoveredSide ? '20%' : '25%', base: '50%' }
            }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            onHoverStart={() => setHoveredSide('viande-grisons')}
            onHoverEnd={() => setHoveredSide(null)}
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
              <source src={heroProducts[2].video} type="video/mp4" />
            </video>

            <motion.div
              className="absolute inset-0 bg-black"
              animate={{
                opacity: hoveredSide && hoveredSide !== 'viande-grisons' ? 0.7 : hoveredSide === 'viande-grisons' ? 0.3 : 0.5
              }}
              transition={{ duration: 0.6 }}
            />

            <motion.div
              className="absolute inset-0 border-2 border-transparent"
              animate={{
                borderColor: hoveredSide === 'viande-grisons' ? 'rgba(220, 20, 60, 0.6)' : 'rgba(220, 20, 60, 0)',
              }}
              transition={{ duration: 0.4 }}
            />

            <Link to="/produit/viande-grisons" className="absolute inset-0 flex flex-col items-center justify-end p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-10 text-white sm:pb-12 sm:pt-0 md:pb-20 md:p-4 lg:pb-24 xl:pb-28">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="text-center"
              >
                <motion.h2
                  className="px-1 text-center text-xs font-display font-bold leading-tight sm:mb-2 sm:text-base md:text-lg lg:text-2xl xl:text-3xl 2xl:text-4xl"
                  animate={{
                    scale: hoveredSide === 'viande-grisons' ? 1.1 : 1,
                    textShadow: hoveredSide === 'viande-grisons'
                      ? '0 0 30px rgba(220, 20, 60, 0.8)'
                      : '0 0 10px rgba(220, 20, 60, 0.3)'
                  }}
                  transition={{ duration: 0.4 }}
                >
                  {heroProducts[2].name}
                </motion.h2>

                <motion.div
                  className="h-px bg-red mx-auto"
                  animate={{ width: hoveredSide === 'viande-grisons' ? { md: 200, base: 80 } : { md: 100, base: 50 } }}
                  transition={{ duration: 0.6 }}
                />

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{
                    opacity: hoveredSide === 'viande-grisons' ? 1 : 0,
                    y: hoveredSide === 'viande-grisons' ? 0 : 10,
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

          {/* Jambon Serrano Side */}
          <motion.div
            className="relative overflow-hidden cursor-pointer w-1/2 h-[25vh] min-h-[25vh] md:h-full md:w-1/4 flex-shrink-0"
            animate={{
              width: { md: hoveredSide === 'jambon-serrano' ? '40%' : hoveredSide ? '20%' : '25%', base: '50%' }
            }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            onHoverStart={() => setHoveredSide('jambon-serrano')}
            onHoverEnd={() => setHoveredSide(null)}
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
              <source src={heroProducts[3].video} type="video/mp4" />
            </video>

            <motion.div
              className="absolute inset-0 bg-black"
              animate={{
                opacity: hoveredSide && hoveredSide !== 'jambon-serrano' ? 0.7 : hoveredSide === 'jambon-serrano' ? 0.3 : 0.5
              }}
              transition={{ duration: 0.6 }}
            />

            <motion.div
              className="absolute inset-0 border-2 border-transparent"
              animate={{
                borderColor: hoveredSide === 'jambon-serrano' ? 'rgba(220, 20, 60, 0.6)' : 'rgba(220, 20, 60, 0)',
              }}
              transition={{ duration: 0.4 }}
            />

            <Link to="/produit/jambon-serrano" className="absolute inset-0 flex flex-col items-center justify-end p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-10 text-white sm:pb-12 sm:pt-0 md:pb-20 md:p-4 lg:pb-24 xl:pb-28">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.3 }}
                className="text-center"
              >
                <motion.h2
                  className="px-1 text-center text-xs font-display font-bold leading-tight sm:mb-2 sm:text-base md:text-lg lg:text-2xl xl:text-3xl 2xl:text-4xl"
                  animate={{
                    scale: hoveredSide === 'jambon-serrano' ? 1.1 : 1,
                    textShadow: hoveredSide === 'jambon-serrano'
                      ? '0 0 30px rgba(220, 20, 60, 0.8)'
                      : '0 0 10px rgba(220, 20, 60, 0.3)'
                  }}
                  transition={{ duration: 0.4 }}
                >
                  {heroProducts[3].name}
                </motion.h2>

                <motion.div
                  className="h-px bg-red mx-auto"
                  animate={{ width: hoveredSide === 'jambon-serrano' ? { md: 200, base: 80 } : { md: 100, base: 50 } }}
                  transition={{ duration: 0.6 }}
                />

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{
                    opacity: hoveredSide === 'jambon-serrano' ? 1 : 0,
                    y: hoveredSide === 'jambon-serrano' ? 0 : 10,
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

          {/* Second Row - 4 Products */}
          <div className="relative flex-1 min-h-[50vh] md:h-1/2 flex flex-wrap content-start md:flex-nowrap md:content-stretch">
          {/* Jambon de Parme Side */}
          <motion.div
            className="relative overflow-hidden cursor-pointer w-1/2 h-[25vh] min-h-[25vh] md:h-full md:w-1/4 flex-shrink-0"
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
              <source src={heroProducts[4].video} type="video/mp4" />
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

            <Link to="/produit/jambon-parme" className="absolute inset-0 flex flex-col items-center justify-end p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-10 text-white sm:pb-12 sm:pt-0 md:pb-20 md:p-4 lg:pb-24 xl:pb-28">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-center"
              >
                <motion.h2
                  className="px-1 text-center text-xs font-display font-bold leading-tight sm:mb-2 sm:text-base md:text-lg lg:text-2xl xl:text-3xl 2xl:text-4xl"
                  animate={{
                    scale: hoveredSide === 'jambon-parme' ? 1.1 : 1,
                    textShadow: hoveredSide === 'jambon-parme'
                      ? '0 0 30px rgba(220, 20, 60, 0.8)'
                      : '0 0 10px rgba(220, 20, 60, 0.3)'
                  }}
                  transition={{ duration: 0.4 }}
                >
                  {heroProducts[4].name}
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

          {/* Chorizo Side */}
          <motion.div
            className="relative overflow-hidden cursor-pointer w-1/2 h-[25vh] min-h-[25vh] md:h-full md:w-1/4 flex-shrink-0"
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
              <source src={heroProducts[5].video} type="video/mp4" />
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

            <Link to="/produit/chorizo" className="absolute inset-0 flex flex-col items-center justify-end p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-10 text-white sm:pb-12 sm:pt-0 md:pb-20 md:p-4 lg:pb-24 xl:pb-28">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-center"
              >
                <motion.h2
                  className="px-1 text-center text-xs font-display font-bold leading-tight sm:mb-2 sm:text-base md:text-lg lg:text-2xl xl:text-3xl 2xl:text-4xl"
                  animate={{
                    scale: hoveredSide === 'chorizo' ? 1.1 : 1,
                    textShadow: hoveredSide === 'chorizo'
                      ? '0 0 30px rgba(220, 20, 60, 0.8)'
                      : '0 0 10px rgba(220, 20, 60, 0.3)'
                  }}
                  transition={{ duration: 0.4 }}
                >
                  {heroProducts[5].name}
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

          {/* Saucisson Sec Side */}
          <motion.div
            className="relative overflow-hidden cursor-pointer w-1/2 h-[25vh] min-h-[25vh] md:h-full md:w-1/4 flex-shrink-0"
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
              <source src={heroProducts[6].video} type="video/mp4" />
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

            <Link to="/produit/saucisson-sec" className="absolute inset-0 flex flex-col items-center justify-end p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-10 text-white sm:pb-12 sm:pt-0 md:pb-20 md:p-4 lg:pb-24 xl:pb-28">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-center"
              >
                <motion.h2
                  className="px-1 text-center text-xs font-display font-bold leading-tight sm:mb-2 sm:text-base md:text-lg lg:text-2xl xl:text-3xl 2xl:text-4xl"
                  animate={{
                    scale: hoveredSide === 'saucisson-sec' ? 1.1 : 1,
                    textShadow: hoveredSide === 'saucisson-sec'
                      ? '0 0 30px rgba(220, 20, 60, 0.8)'
                      : '0 0 10px rgba(220, 20, 60, 0.3)'
                  }}
                  transition={{ duration: 0.4 }}
                >
                  {heroProducts[6].name}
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

          {/* Bacon Side */}
          <motion.div
            className="relative overflow-hidden cursor-pointer w-1/2 h-[25vh] min-h-[25vh] md:h-full md:w-1/4 flex-shrink-0"
            animate={{
              width: { md: hoveredSide === 'bacon' ? '40%' : hoveredSide ? '20%' : '25%', base: '50%' }
            }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            onHoverStart={() => setHoveredSide('bacon')}
            onHoverEnd={() => setHoveredSide(null)}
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
              <source src={heroProducts[7].video} type="video/mp4" />
            </video>

            <motion.div
              className="absolute inset-0 bg-black"
              animate={{
                opacity: hoveredSide && hoveredSide !== 'bacon' ? 0.7 : hoveredSide === 'bacon' ? 0.3 : 0.5
              }}
              transition={{ duration: 0.6 }}
            />

            <motion.div
              className="absolute inset-0 border-2 border-transparent"
              animate={{
                borderColor: hoveredSide === 'bacon' ? 'rgba(220, 20, 60, 0.6)' : 'rgba(220, 20, 60, 0)',
              }}
              transition={{ duration: 0.4 }}
            />

            <Link to="/produit/bacon" className="absolute inset-0 flex flex-col items-center justify-end p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-10 text-white sm:pb-12 sm:pt-0 md:pb-20 md:p-4 lg:pb-24 xl:pb-28">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-center"
              >
                <motion.h2
                  className="px-1 text-center text-xs font-display font-bold leading-tight sm:mb-2 sm:text-base md:text-lg lg:text-2xl xl:text-3xl 2xl:text-4xl"
                  animate={{
                    scale: hoveredSide === 'bacon' ? 1.1 : 1,
                    textShadow: hoveredSide === 'bacon'
                      ? '0 0 30px rgba(220, 20, 60, 0.8)'
                      : '0 0 10px rgba(220, 20, 60, 0.3)'
                  }}
                  transition={{ duration: 0.4 }}
                >
                  {heroProducts[7].name}
                </motion.h2>

                <motion.div
                  className="h-px bg-red mx-auto"
                  animate={{ width: hoveredSide === 'bacon' ? { md: 200, base: 80 } : { md: 100, base: 50 } }}
                  transition={{ duration: 0.6 }}
                />

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{
                    opacity: hoveredSide === 'bacon' ? 1 : 0,
                    y: hoveredSide === 'bacon' ? 0 : 10,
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
            © 2026 Le Bon Palais. Tous droits réservés.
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
