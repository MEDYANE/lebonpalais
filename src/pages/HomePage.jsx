import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

// Components
import AnnouncementBar from '../components/AnnouncementBar';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import Timeline from '../components/Timeline';
import SavoirFaire from '../components/SavoirFaire';
import ValuesSection from '../components/ValuesSection';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

// Loading animation component
const LoadingScreen = () => {
  return (
    <motion.div
      className="fixed inset-0 z-50 bg-ivory flex items-center justify-center"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <div className="text-center">
        <motion.div
          className="relative mb-8"
          animate={{
            scale: [1, 1.05, 1],
            opacity: [0.8, 1, 0.8]
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <h1 className="text-4xl md:text-5xl font-display font-bold text-charcoal">
            LE BON PALAIS
          </h1>
          <div className="w-32 h-0.5 bg-laiton mx-auto mt-4" />
        </motion.div>
        
        <motion.p
          className="text-charcoal/70 font-medium"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          Chargement de l'expérience...
        </motion.p>

        {/* Loading dots */}
        <div className="flex justify-center space-x-2 mt-6">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 bg-laiton rounded-full"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.2,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
      </div>

      {/* Zellige pattern background */}
      <div className="absolute inset-0 zellige-pattern opacity-10" />
    </motion.div>
  );
};

const HomePage = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time for premium experience
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="HomePage">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <LoadingScreen key="loading" />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Announcement Bar */}
            <AnnouncementBar />
            
            {/* Header */}
            <Header />
            
            {/* Main Content */}
            <main>
              {/* Hero Section */}
              <HeroSection />
              
              {/* Timeline Section */}
              <Timeline />
              
              {/* Savoir-Faire Section */}
              <SavoirFaire />
              
              {/* Values Section */}
              <ValuesSection />
              
              {/* CTA Section */}
              <CTASection />
            </main>
            
            {/* Footer */}
            <Footer />

            {/* Golden thread connecting all sections */}
            <motion.div
              className="fixed left-4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-laiton/30 to-transparent z-30 hidden lg:block"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 2, delay: 1, ease: "easeOut" }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating premium elements */}
      {!isLoading && (
        <>
          <motion.div
            className="fixed top-1/3 right-8 w-1 h-1 bg-laiton/40 rounded-full z-20 hidden lg:block"
            animate={{
              scale: [1, 1.8, 1],
              opacity: [0.4, 0.8, 0.4]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
          
          <motion.div
            className="fixed bottom-1/4 left-12 w-2 h-2 border border-champagne/30 rounded-full z-20 hidden lg:block"
            animate={{ rotate: 360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          />
        </>
      )}
    </div>
  );
};

export default HomePage;
