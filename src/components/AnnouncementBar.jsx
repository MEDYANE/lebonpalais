import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useTranslation } from '../hooks/useTranslation.jsx';

const AnnouncementBar = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : -20 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-oxblood/95 backdrop-blur-sm"
    >
      <div className="container-max section-padding">
        <div className="flex items-center justify-center py-3">
          <motion.p 
            className="text-ivory text-sm md:text-base font-medium tracking-wide text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.4 }}
          >
{t('announcement')}
          </motion.p>
          
          {/* Subtle golden glint effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-laiton/20 to-transparent"
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ 
              delay: 2, 
              duration: 2, 
              ease: "easeInOut",
              repeat: Infinity,
              repeatDelay: 8
            }}
            style={{ width: '30%' }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default AnnouncementBar;
