import { motion } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import logoImg from '../assets/images/logo.png';

const Test2Page = () => {
  // Section 1 states
  const [hoveredSection1, setHoveredSection1] = useState(null);
  const bresaola1Ref = useRef(null);
  const cecina1Ref = useRef(null);

  // Section 2 states
  const [hoveredSection2, setHoveredSection2] = useState(null);
  const chorizo2Ref = useRef(null);
  const jambonParme2Ref = useRef(null);

  // Section 3 states
  const [hoveredSection3, setHoveredSection3] = useState(null);
  const jambonSerrano3Ref = useRef(null);
  const saucissonSec3Ref = useRef(null);

  // Section 4 states
  const [hoveredSection4, setHoveredSection4] = useState(null);
  const viandeGrisons4Ref = useRef(null);
  const bresaola4Ref = useRef(null);

  const containerRef = useRef(null);

  // Control video playback speed for section 1
  useEffect(() => {
    if (bresaola1Ref.current && cecina1Ref.current) {
      [bresaola1Ref.current, cecina1Ref.current].forEach(video => {
        if (video && video.paused) {
          video.play().catch(() => {});
        }
      });

      if (hoveredSection1 === 'bresaola') {
        bresaola1Ref.current.playbackRate = 1;
        cecina1Ref.current.playbackRate = 0.5;
      } else if (hoveredSection1 === 'cecina') {
        bresaola1Ref.current.playbackRate = 0.5;
        cecina1Ref.current.playbackRate = 1;
      } else {
        bresaola1Ref.current.playbackRate = 0.6;
        cecina1Ref.current.playbackRate = 0.6;
      }
    }
  }, [hoveredSection1]);

  // Control video playback speed for section 2
  useEffect(() => {
    if (chorizo2Ref.current && jambonParme2Ref.current) {
      [chorizo2Ref.current, jambonParme2Ref.current].forEach(video => {
        if (video && video.paused) {
          video.play().catch(() => {});
        }
      });

      if (hoveredSection2 === 'chorizo') {
        chorizo2Ref.current.playbackRate = 1;
        jambonParme2Ref.current.playbackRate = 0.5;
      } else if (hoveredSection2 === 'jambon-parme') {
        chorizo2Ref.current.playbackRate = 0.5;
        jambonParme2Ref.current.playbackRate = 1;
      } else {
        chorizo2Ref.current.playbackRate = 0.6;
        jambonParme2Ref.current.playbackRate = 0.6;
      }
    }
  }, [hoveredSection2]);

  // Control video playback speed for section 3
  useEffect(() => {
    if (jambonSerrano3Ref.current && saucissonSec3Ref.current) {
      [jambonSerrano3Ref.current, saucissonSec3Ref.current].forEach(video => {
        if (video && video.paused) {
          video.play().catch(() => {});
        }
      });

      if (hoveredSection3 === 'jambon-serrano') {
        jambonSerrano3Ref.current.playbackRate = 1;
        saucissonSec3Ref.current.playbackRate = 0.5;
      } else if (hoveredSection3 === 'saucisson-sec') {
        jambonSerrano3Ref.current.playbackRate = 0.5;
        saucissonSec3Ref.current.playbackRate = 1;
      } else {
        jambonSerrano3Ref.current.playbackRate = 0.6;
        saucissonSec3Ref.current.playbackRate = 0.6;
      }
    }
  }, [hoveredSection3]);

  // Control video playback speed for section 4
  useEffect(() => {
    if (viandeGrisons4Ref.current && bresaola4Ref.current) {
      [viandeGrisons4Ref.current, bresaola4Ref.current].forEach(video => {
        if (video && video.paused) {
          video.play().catch(() => {});
        }
      });

      if (hoveredSection4 === 'viande-grisons') {
        viandeGrisons4Ref.current.playbackRate = 1;
        bresaola4Ref.current.playbackRate = 0.5;
      } else if (hoveredSection4 === 'bresaola') {
        viandeGrisons4Ref.current.playbackRate = 0.5;
        bresaola4Ref.current.playbackRate = 1;
      } else {
        viandeGrisons4Ref.current.playbackRate = 0.6;
        bresaola4Ref.current.playbackRate = 0.6;
      }
    }
  }, [hoveredSection4]);

  return (
    <div ref={containerRef} className="Test2Page relative w-full overflow-x-hidden bg-black">
      {/* Header with Logo */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-red/20">
        <div className="container mx-auto px-6 py-4 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <motion.img
              src={logoImg}
              alt="Le Bon Palais"
              className="h-12 md:h-16 mx-auto mb-2"
              whileHover={{ scale: 1.05 }}
            />
            <p className="text-white/90 text-xs md:text-sm font-semibold">
              Charcuterie artisanale Halal<br />
              <span className="text-white/80">sans nitrite · sans conservateur · sans colorant</span>
            </p>
            <div className="h-px w-24 bg-red mx-auto mt-2" />
          </motion.div>
        </div>
      </header>

      {/* Section 1: Bresaola & Cecina */}
      <section className="relative h-screen bg-black">
        <div className="relative h-full flex">
          {/* Bresaola Side */}
          <motion.div
            className="relative overflow-hidden cursor-pointer"
            initial={{ width: '50%' }}
            animate={{ 
              width: hoveredSection1 === 'bresaola' ? '60%' : hoveredSection1 === 'cecina' ? '40%' : '50%'
            }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            onHoverStart={() => setHoveredSection1('bresaola')}
            onHoverEnd={() => setHoveredSection1(null)}
          >
            <video
              ref={bresaola1Ref}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="absolute inset-0 w-full h-full object-cover"
              onLoadedData={(e) => {
                if (e.target.readyState >= 2) {
                  e.target.play().catch(() => {});
                }
              }}
            >
              <source src="/videos/products/bresaola/bresaola_hero.mp4" type="video/mp4" />
            </video>

            <motion.div
              className="absolute inset-0 bg-black"
              animate={{ 
                opacity: hoveredSection1 && hoveredSection1 !== 'bresaola' ? 0.7 : hoveredSection1 === 'bresaola' ? 0.3 : 0.5
              }}
              transition={{ duration: 0.6 }}
            />

            <motion.div
              className="absolute inset-0 border-2 border-transparent"
              animate={{
                borderColor: hoveredSection1 === 'bresaola' ? 'rgba(220, 20, 60, 0.6)' : 'rgba(220, 20, 60, 0)',
              }}
              transition={{ duration: 0.4 }}
            />

            <Link to="/produit/bresaola" className="absolute inset-0 flex flex-col items-center justify-center p-4 md:p-8 text-white">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-center"
              >
                <motion.h2
                  className="text-2xl md:text-5xl lg:text-6xl font-display font-bold mb-2 md:mb-4"
                  animate={{
                    scale: hoveredSection1 === 'bresaola' ? 1.1 : 1,
                    textShadow: hoveredSection1 === 'bresaola' 
                      ? '0 0 30px rgba(220, 20, 60, 0.8)' 
                      : '0 0 10px rgba(220, 20, 60, 0.3)'
                  }}
                  transition={{ duration: 0.4 }}
                >
                  Bresaola
                </motion.h2>

                <motion.p
                  className="text-sm md:text-lg text-white/80 mb-4 md:mb-6"
                  animate={{ opacity: hoveredSection1 === 'bresaola' ? 1 : 0.7 }}
                >
                  Viande des Grisons
                </motion.p>

                <motion.div
                  className="h-px bg-red mx-auto"
                  animate={{ width: hoveredSection1 === 'bresaola' ? 200 : 100 }}
                  transition={{ duration: 0.6 }}
                />

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ 
                    opacity: hoveredSection1 === 'bresaola' ? 1 : 0,
                    y: hoveredSection1 === 'bresaola' ? 0 : 10,
                  }}
                  transition={{ duration: 0.4 }}
                  className="mt-6 md:mt-8"
                >
                  <motion.div
                    className="px-6 py-3 bg-red text-white font-bold text-sm md:text-base uppercase tracking-wider border-2 border-red cursor-pointer"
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
            className="relative overflow-hidden cursor-pointer"
            initial={{ width: '50%' }}
            animate={{ 
              width: hoveredSection1 === 'cecina' ? '60%' : hoveredSection1 === 'bresaola' ? '40%' : '50%'
            }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            onHoverStart={() => setHoveredSection1('cecina')}
            onHoverEnd={() => setHoveredSection1(null)}
          >
            <video
              ref={cecina1Ref}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="absolute inset-0 w-full h-full object-cover"
              onLoadedData={(e) => {
                if (e.target.readyState >= 2) {
                  e.target.play().catch(() => {});
                }
              }}
            >
              <source src="/videos/products/cecina/cecina_hero.mp4" type="video/mp4" />
            </video>

            <motion.div
              className="absolute inset-0 bg-black"
              animate={{ 
                opacity: hoveredSection1 && hoveredSection1 !== 'cecina' ? 0.7 : hoveredSection1 === 'cecina' ? 0.3 : 0.5
              }}
              transition={{ duration: 0.6 }}
            />

            <motion.div
              className="absolute inset-0 border-2 border-transparent"
              animate={{
                borderColor: hoveredSection1 === 'cecina' ? 'rgba(220, 20, 60, 0.6)' : 'rgba(220, 20, 60, 0)',
              }}
              transition={{ duration: 0.4 }}
            />

            <Link to="/produit/cecina" className="absolute inset-0 flex flex-col items-center justify-center p-4 md:p-8 text-white">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-center"
              >
                <motion.h2
                  className="text-2xl md:text-5xl lg:text-6xl font-display font-bold mb-2 md:mb-4"
                  animate={{
                    scale: hoveredSection1 === 'cecina' ? 1.1 : 1,
                    textShadow: hoveredSection1 === 'cecina' 
                      ? '0 0 30px rgba(220, 20, 60, 0.8)' 
                      : '0 0 10px rgba(220, 20, 60, 0.3)'
                  }}
                  transition={{ duration: 0.4 }}
                >
                  Cecina
                </motion.h2>

                <motion.p
                  className="text-sm md:text-lg text-white/80 mb-4 md:mb-6"
                  animate={{ opacity: hoveredSection1 === 'cecina' ? 1 : 0.7 }}
                >
                  Bœuf Séché Espagnol
                </motion.p>

                <motion.div
                  className="h-px bg-red mx-auto"
                  animate={{ width: hoveredSection1 === 'cecina' ? 200 : 100 }}
                  transition={{ duration: 0.6 }}
                />

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ 
                    opacity: hoveredSection1 === 'cecina' ? 1 : 0,
                    y: hoveredSection1 === 'cecina' ? 0 : 10,
                  }}
                  transition={{ duration: 0.4 }}
                  className="mt-6 md:mt-8"
                >
                  <motion.div
                    className="px-6 py-3 bg-red text-white font-bold text-sm md:text-base uppercase tracking-wider border-2 border-red cursor-pointer"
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

      {/* Section 2: Chorizo & Jambon de Parme */}
      <section className="relative h-screen bg-black border-t border-red/20">
        <div className="relative h-full flex">
          {/* Chorizo Side */}
          <motion.div
            className="relative overflow-hidden cursor-pointer"
            initial={{ width: '50%' }}
            animate={{ 
              width: hoveredSection2 === 'chorizo' ? '60%' : hoveredSection2 === 'jambon-parme' ? '40%' : '50%'
            }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            onHoverStart={() => setHoveredSection2('chorizo')}
            onHoverEnd={() => setHoveredSection2(null)}
          >
            <video
              ref={chorizo2Ref}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="absolute inset-0 w-full h-full object-cover"
              onLoadedData={(e) => {
                if (e.target.readyState >= 2) {
                  e.target.play().catch(() => {});
                }
              }}
            >
              <source src="/videos/products/chorizo/chorizo_hero.mp4" type="video/mp4" />
            </video>

            <motion.div
              className="absolute inset-0 bg-black"
              animate={{ 
                opacity: hoveredSection2 && hoveredSection2 !== 'chorizo' ? 0.7 : hoveredSection2 === 'chorizo' ? 0.3 : 0.5
              }}
              transition={{ duration: 0.6 }}
            />

            <motion.div
              className="absolute inset-0 border-2 border-transparent"
              animate={{
                borderColor: hoveredSection2 === 'chorizo' ? 'rgba(220, 20, 60, 0.6)' : 'rgba(220, 20, 60, 0)',
              }}
              transition={{ duration: 0.4 }}
            />

            <Link to="/produit/chorizo" className="absolute inset-0 flex flex-col items-center justify-center p-4 md:p-8 text-white">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-center"
              >
                <motion.h2
                  className="text-2xl md:text-5xl lg:text-6xl font-display font-bold mb-2 md:mb-4"
                  animate={{
                    scale: hoveredSection2 === 'chorizo' ? 1.1 : 1,
                    textShadow: hoveredSection2 === 'chorizo' 
                      ? '0 0 30px rgba(220, 20, 60, 0.8)' 
                      : '0 0 10px rgba(220, 20, 60, 0.3)'
                  }}
                  transition={{ duration: 0.4 }}
                >
                  Chorizo
                </motion.h2>

                <motion.p
                  className="text-sm md:text-lg text-white/80 mb-4 md:mb-6"
                  animate={{ opacity: hoveredSection2 === 'chorizo' ? 1 : 0.7 }}
                >
                  Saucisson Épicé
                </motion.p>

                <motion.div
                  className="h-px bg-red mx-auto"
                  animate={{ width: hoveredSection2 === 'chorizo' ? 200 : 100 }}
                  transition={{ duration: 0.6 }}
                />

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ 
                    opacity: hoveredSection2 === 'chorizo' ? 1 : 0,
                    y: hoveredSection2 === 'chorizo' ? 0 : 10,
                  }}
                  transition={{ duration: 0.4 }}
                  className="mt-6 md:mt-8"
                >
                  <motion.div
                    className="px-6 py-3 bg-red text-white font-bold text-sm md:text-base uppercase tracking-wider border-2 border-red cursor-pointer"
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
            className="relative overflow-hidden cursor-pointer"
            initial={{ width: '50%' }}
            animate={{ 
              width: hoveredSection2 === 'jambon-parme' ? '60%' : hoveredSection2 === 'chorizo' ? '40%' : '50%'
            }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            onHoverStart={() => setHoveredSection2('jambon-parme')}
            onHoverEnd={() => setHoveredSection2(null)}
          >
            <video
              ref={jambonParme2Ref}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="absolute inset-0 w-full h-full object-cover"
              onLoadedData={(e) => {
                if (e.target.readyState >= 2) {
                  e.target.play().catch(() => {});
                }
              }}
            >
              <source src="/videos/products/jambon_parme/jambon_parme_luxury_italian_8s.mp4" type="video/mp4" />
            </video>

            <motion.div
              className="absolute inset-0 bg-black"
              animate={{ 
                opacity: hoveredSection2 && hoveredSection2 !== 'jambon-parme' ? 0.7 : hoveredSection2 === 'jambon-parme' ? 0.3 : 0.5
              }}
              transition={{ duration: 0.6 }}
            />

            <motion.div
              className="absolute inset-0 border-2 border-transparent"
              animate={{
                borderColor: hoveredSection2 === 'jambon-parme' ? 'rgba(220, 20, 60, 0.6)' : 'rgba(220, 20, 60, 0)',
              }}
              transition={{ duration: 0.4 }}
            />

            <Link to="/produit/jambon-parme" className="absolute inset-0 flex flex-col items-center justify-center p-4 md:p-8 text-white">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-center"
              >
                <motion.h2
                  className="text-2xl md:text-5xl lg:text-6xl font-display font-bold mb-2 md:mb-4"
                  animate={{
                    scale: hoveredSection2 === 'jambon-parme' ? 1.1 : 1,
                    textShadow: hoveredSection2 === 'jambon-parme' 
                      ? '0 0 30px rgba(220, 20, 60, 0.8)' 
                      : '0 0 10px rgba(220, 20, 60, 0.3)'
                  }}
                  transition={{ duration: 0.4 }}
                >
                  Jambon de Parme
                </motion.h2>

                <motion.p
                  className="text-sm md:text-lg text-white/80 mb-4 md:mb-6"
                  animate={{ opacity: hoveredSection2 === 'jambon-parme' ? 1 : 0.7 }}
                >
                  Prosciutto di Parma
                </motion.p>

                <motion.div
                  className="h-px bg-red mx-auto"
                  animate={{ width: hoveredSection2 === 'jambon-parme' ? 200 : 100 }}
                  transition={{ duration: 0.6 }}
                />

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ 
                    opacity: hoveredSection2 === 'jambon-parme' ? 1 : 0,
                    y: hoveredSection2 === 'jambon-parme' ? 0 : 10,
                  }}
                  transition={{ duration: 0.4 }}
                  className="mt-6 md:mt-8"
                >
                  <motion.div
                    className="px-6 py-3 bg-red text-white font-bold text-sm md:text-base uppercase tracking-wider border-2 border-red cursor-pointer"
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

      {/* Section 3: Jambon Serrano & Saucisson Sec */}
      <section className="relative h-screen bg-black border-t border-red/20">
        <div className="relative h-full flex">
          {/* Jambon Serrano Side */}
          <motion.div
            className="relative overflow-hidden cursor-pointer"
            initial={{ width: '50%' }}
            animate={{ 
              width: hoveredSection3 === 'jambon-serrano' ? '60%' : hoveredSection3 === 'saucisson-sec' ? '40%' : '50%'
            }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            onHoverStart={() => setHoveredSection3('jambon-serrano')}
            onHoverEnd={() => setHoveredSection3(null)}
          >
            <video
              ref={jambonSerrano3Ref}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="absolute inset-0 w-full h-full object-cover"
              onLoadedData={(e) => {
                if (e.target.readyState >= 2) {
                  e.target.play().catch(() => {});
                }
              }}
            >
              <source src="/videos/products/jambon_serrano/jambon_serrano_luxury_spanish_8s.mp4" type="video/mp4" />
            </video>

            <motion.div
              className="absolute inset-0 bg-black"
              animate={{ 
                opacity: hoveredSection3 && hoveredSection3 !== 'jambon-serrano' ? 0.7 : hoveredSection3 === 'jambon-serrano' ? 0.3 : 0.5
              }}
              transition={{ duration: 0.6 }}
            />

            <motion.div
              className="absolute inset-0 border-2 border-transparent"
              animate={{
                borderColor: hoveredSection3 === 'jambon-serrano' ? 'rgba(220, 20, 60, 0.6)' : 'rgba(220, 20, 60, 0)',
              }}
              transition={{ duration: 0.4 }}
            />

            <Link to="/produit/jambon-serrano" className="absolute inset-0 flex flex-col items-center justify-center p-4 md:p-8 text-white">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-center"
              >
                <motion.h2
                  className="text-2xl md:text-5xl lg:text-6xl font-display font-bold mb-2 md:mb-4"
                  animate={{
                    scale: hoveredSection3 === 'jambon-serrano' ? 1.1 : 1,
                    textShadow: hoveredSection3 === 'jambon-serrano' 
                      ? '0 0 30px rgba(220, 20, 60, 0.8)' 
                      : '0 0 10px rgba(220, 20, 60, 0.3)'
                  }}
                  transition={{ duration: 0.4 }}
                >
                  Jambon Serrano
                </motion.h2>

                <motion.p
                  className="text-sm md:text-lg text-white/80 mb-4 md:mb-6"
                  animate={{ opacity: hoveredSection3 === 'jambon-serrano' ? 1 : 0.7 }}
                >
                  Jamón Serrano
                </motion.p>

                <motion.div
                  className="h-px bg-red mx-auto"
                  animate={{ width: hoveredSection3 === 'jambon-serrano' ? 200 : 100 }}
                  transition={{ duration: 0.6 }}
                />

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ 
                    opacity: hoveredSection3 === 'jambon-serrano' ? 1 : 0,
                    y: hoveredSection3 === 'jambon-serrano' ? 0 : 10,
                  }}
                  transition={{ duration: 0.4 }}
                  className="mt-6 md:mt-8"
                >
                  <motion.div
                    className="px-6 py-3 bg-red text-white font-bold text-sm md:text-base uppercase tracking-wider border-2 border-red cursor-pointer"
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
            className="relative overflow-hidden cursor-pointer"
            initial={{ width: '50%' }}
            animate={{ 
              width: hoveredSection3 === 'saucisson-sec' ? '60%' : hoveredSection3 === 'jambon-serrano' ? '40%' : '50%'
            }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            onHoverStart={() => setHoveredSection3('saucisson-sec')}
            onHoverEnd={() => setHoveredSection3(null)}
          >
            <video
              ref={saucissonSec3Ref}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="absolute inset-0 w-full h-full object-cover"
              onLoadedData={(e) => {
                if (e.target.readyState >= 2) {
                  e.target.play().catch(() => {});
                }
              }}
            >
              <source src="/videos/products/saucisson_sec/saucisson_sec_luxury_french_8s.mp4" type="video/mp4" />
            </video>

            <motion.div
              className="absolute inset-0 bg-black"
              animate={{ 
                opacity: hoveredSection3 && hoveredSection3 !== 'saucisson-sec' ? 0.7 : hoveredSection3 === 'saucisson-sec' ? 0.3 : 0.5
              }}
              transition={{ duration: 0.6 }}
            />

            <motion.div
              className="absolute inset-0 border-2 border-transparent"
              animate={{
                borderColor: hoveredSection3 === 'saucisson-sec' ? 'rgba(220, 20, 60, 0.6)' : 'rgba(220, 20, 60, 0)',
              }}
              transition={{ duration: 0.4 }}
            />

            <Link to="/produit/saucisson-sec" className="absolute inset-0 flex flex-col items-center justify-center p-4 md:p-8 text-white">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-center"
              >
                <motion.h2
                  className="text-2xl md:text-5xl lg:text-6xl font-display font-bold mb-2 md:mb-4"
                  animate={{
                    scale: hoveredSection3 === 'saucisson-sec' ? 1.1 : 1,
                    textShadow: hoveredSection3 === 'saucisson-sec' 
                      ? '0 0 30px rgba(220, 20, 60, 0.8)' 
                      : '0 0 10px rgba(220, 20, 60, 0.3)'
                  }}
                  transition={{ duration: 0.4 }}
                >
                  Saucisson Sec
                </motion.h2>

                <motion.p
                  className="text-sm md:text-lg text-white/80 mb-4 md:mb-6"
                  animate={{ opacity: hoveredSection3 === 'saucisson-sec' ? 1 : 0.7 }}
                >
                  Tradition Française
                </motion.p>

                <motion.div
                  className="h-px bg-red mx-auto"
                  animate={{ width: hoveredSection3 === 'saucisson-sec' ? 200 : 100 }}
                  transition={{ duration: 0.6 }}
                />

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ 
                    opacity: hoveredSection3 === 'saucisson-sec' ? 1 : 0,
                    y: hoveredSection3 === 'saucisson-sec' ? 0 : 10,
                  }}
                  transition={{ duration: 0.4 }}
                  className="mt-6 md:mt-8"
                >
                  <motion.div
                    className="px-6 py-3 bg-red text-white font-bold text-sm md:text-base uppercase tracking-wider border-2 border-red cursor-pointer"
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

      {/* Section 4: Viande des Grisons & Bresaola */}
      <section className="relative h-screen bg-black border-t border-red/20">
        <div className="relative h-full flex">
          {/* Viande des Grisons Side */}
          <motion.div
            className="relative overflow-hidden cursor-pointer"
            initial={{ width: '50%' }}
            animate={{ 
              width: hoveredSection4 === 'viande-grisons' ? '60%' : hoveredSection4 === 'bresaola' ? '40%' : '50%'
            }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            onHoverStart={() => setHoveredSection4('viande-grisons')}
            onHoverEnd={() => setHoveredSection4(null)}
          >
            <video
              ref={viandeGrisons4Ref}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="absolute inset-0 w-full h-full object-cover"
              onLoadedData={(e) => {
                if (e.target.readyState >= 2) {
                  e.target.play().catch(() => {});
                }
              }}
            >
              <source src="/videos/products/viande_grisons/viande_grisons_viandedegrison1.mp4" type="video/mp4" />
            </video>

            <motion.div
              className="absolute inset-0 bg-black"
              animate={{ 
                opacity: hoveredSection4 && hoveredSection4 !== 'viande-grisons' ? 0.7 : hoveredSection4 === 'viande-grisons' ? 0.3 : 0.5
              }}
              transition={{ duration: 0.6 }}
            />

            <motion.div
              className="absolute inset-0 border-2 border-transparent"
              animate={{
                borderColor: hoveredSection4 === 'viande-grisons' ? 'rgba(220, 20, 60, 0.6)' : 'rgba(220, 20, 60, 0)',
              }}
              transition={{ duration: 0.4 }}
            />

            <Link to="/produit/viande-grisons" className="absolute inset-0 flex flex-col items-center justify-center p-4 md:p-8 text-white">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-center"
              >
                <motion.h2
                  className="text-2xl md:text-5xl lg:text-6xl font-display font-bold mb-2 md:mb-4"
                  animate={{
                    scale: hoveredSection4 === 'viande-grisons' ? 1.1 : 1,
                    textShadow: hoveredSection4 === 'viande-grisons' 
                      ? '0 0 30px rgba(220, 20, 60, 0.8)' 
                      : '0 0 10px rgba(220, 20, 60, 0.3)'
                  }}
                  transition={{ duration: 0.4 }}
                >
                  Viande des Grisons
                </motion.h2>

                <motion.p
                  className="text-sm md:text-lg text-white/80 mb-4 md:mb-6"
                  animate={{ opacity: hoveredSection4 === 'viande-grisons' ? 1 : 0.7 }}
                >
                  Bündnerfleisch
                </motion.p>

                <motion.div
                  className="h-px bg-red mx-auto"
                  animate={{ width: hoveredSection4 === 'viande-grisons' ? 200 : 100 }}
                  transition={{ duration: 0.6 }}
                />

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ 
                    opacity: hoveredSection4 === 'viande-grisons' ? 1 : 0,
                    y: hoveredSection4 === 'viande-grisons' ? 0 : 10,
                  }}
                  transition={{ duration: 0.4 }}
                  className="mt-6 md:mt-8"
                >
                  <motion.div
                    className="px-6 py-3 bg-red text-white font-bold text-sm md:text-base uppercase tracking-wider border-2 border-red cursor-pointer"
                    whileHover={{ scale: 1.05, backgroundColor: 'transparent', color: '#dc143c' }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Découvrir
                  </motion.div>
                </motion.div>
              </motion.div>
            </Link>
          </motion.div>

          {/* Bresaola Side */}
          <motion.div
            className="relative overflow-hidden cursor-pointer"
            initial={{ width: '50%' }}
            animate={{ 
              width: hoveredSection4 === 'bresaola' ? '60%' : hoveredSection4 === 'viande-grisons' ? '40%' : '50%'
            }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            onHoverStart={() => setHoveredSection4('bresaola')}
            onHoverEnd={() => setHoveredSection4(null)}
          >
            <video
              ref={bresaola4Ref}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="absolute inset-0 w-full h-full object-cover"
              onLoadedData={(e) => {
                if (e.target.readyState >= 2) {
                  e.target.play().catch(() => {});
                }
              }}
            >
              <source src="/videos/products/bresaola/bresaola_hero.mp4" type="video/mp4" />
            </video>

            <motion.div
              className="absolute inset-0 bg-black"
              animate={{ 
                opacity: hoveredSection4 && hoveredSection4 !== 'bresaola' ? 0.7 : hoveredSection4 === 'bresaola' ? 0.3 : 0.5
              }}
              transition={{ duration: 0.6 }}
            />

            <motion.div
              className="absolute inset-0 border-2 border-transparent"
              animate={{
                borderColor: hoveredSection4 === 'bresaola' ? 'rgba(220, 20, 60, 0.6)' : 'rgba(220, 20, 60, 0)',
              }}
              transition={{ duration: 0.4 }}
            />

            <Link to="/produit/bresaola" className="absolute inset-0 flex flex-col items-center justify-center p-4 md:p-8 text-white">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-center"
              >
                <motion.h2
                  className="text-2xl md:text-5xl lg:text-6xl font-display font-bold mb-2 md:mb-4"
                  animate={{
                    scale: hoveredSection4 === 'bresaola' ? 1.1 : 1,
                    textShadow: hoveredSection4 === 'bresaola' 
                      ? '0 0 30px rgba(220, 20, 60, 0.8)' 
                      : '0 0 10px rgba(220, 20, 60, 0.3)'
                  }}
                  transition={{ duration: 0.4 }}
                >
                  Bresaola
                </motion.h2>

                <motion.p
                  className="text-sm md:text-lg text-white/80 mb-4 md:mb-6"
                  animate={{ opacity: hoveredSection4 === 'bresaola' ? 1 : 0.7 }}
                >
                  Viande des Grisons
                </motion.p>

                <motion.div
                  className="h-px bg-red mx-auto"
                  animate={{ width: hoveredSection4 === 'bresaola' ? 200 : 100 }}
                  transition={{ duration: 0.6 }}
                />

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ 
                    opacity: hoveredSection4 === 'bresaola' ? 1 : 0,
                    y: hoveredSection4 === 'bresaola' ? 0 : 10,
                  }}
                  transition={{ duration: 0.4 }}
                  className="mt-6 md:mt-8"
                >
                  <motion.div
                    className="px-6 py-3 bg-red text-white font-bold text-sm md:text-base uppercase tracking-wider border-2 border-red cursor-pointer"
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
        </div>
      </footer>
    </div>
  );
};

export default Test2Page;
