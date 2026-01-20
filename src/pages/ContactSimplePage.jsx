import { motion } from 'framer-motion';
import { ArrowLeft, Phone, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import logoImg from '../assets/images/logo.png';

const ContactSimplePage = () => {
  return (
    <div className="relative w-full min-h-screen bg-black">
      {/* Back Button */}
      <Link to="/">
        <motion.button
          className="fixed top-8 left-8 z-50 w-14 h-14 bg-red/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-2xl"
          whileHover={{ 
            scale: 1.1,
            boxShadow: "0 0 30px rgba(220, 20, 60, 0.6)"
          }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <ArrowLeft size={24} className="text-white" />
        </motion.button>
      </Link>

      {/* Content */}
      <section className="relative py-32 px-6">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="h-px w-24 bg-red mx-auto mb-8" />
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-4">
              Contact
            </h1>
            <p className="text-xl text-white/60">Nous sommes à votre écoute</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Phone className="w-12 h-12 text-red mx-auto mb-6" />
              <p className="text-white/40 text-sm uppercase tracking-wider mb-3">Téléphone</p>
              <a 
                href="tel:+212XXXXXXXX" 
                className="text-2xl text-white hover:text-red transition-colors block"
              >
                +212 5XX XX XX XX
              </a>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Mail className="w-12 h-12 text-red mx-auto mb-6" />
              <p className="text-white/40 text-sm uppercase tracking-wider mb-3">Email</p>
              <a 
                href="mailto:contact@lebonpalais.ma" 
                className="text-2xl text-white hover:text-red transition-colors block break-all"
              >
                contact@lebonpalais.ma
              </a>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <MapPin className="w-12 h-12 text-red mx-auto mb-6" />
              <p className="text-white/40 text-sm uppercase tracking-wider mb-3">Adresse</p>
              <p className="text-2xl text-white">Casablanca, Maroc</p>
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
            © 2024 Le Bon Palais. Tous droits réservés.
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

export default ContactSimplePage;




