import { motion } from 'framer-motion';
import { ArrowLeft, Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { SITE_ADDRESS, whatsappChatUrl } from '../data/catalogueContent';
import { Link } from 'react-router-dom';
import logoImg from '../assets/images/logo.webp';
import FloatingMenu from '../components/FloatingMenu';

const ContactSimplePage = () => {
  return (
    <div className="relative w-full min-h-screen bg-black">
      {/* Floating Menu with Logo */}
      <FloatingMenu />

      {/* Back Button */}
      <Link to="/">
        <motion.button
          className="fixed z-50 flex h-10 w-10 items-center justify-center rounded-full bg-red/90 shadow-2xl backdrop-blur-md sm:h-12 sm:w-12 md:h-14 md:w-14 top-[max(0.5rem,env(safe-area-inset-top))] left-[max(0.5rem,env(safe-area-inset-left))]"
          whileHover={{ 
            scale: 1.1,
            boxShadow: "0 0 30px rgba(220, 20, 60, 0.6)"
          }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <ArrowLeft className="h-5 w-5 shrink-0 text-white" strokeWidth={2.25} />
        </motion.button>
      </Link>

      {/* Content */}
      <section className="relative px-4 pb-24 pt-24 sm:px-6 sm:pb-32 sm:pt-28 md:py-32">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="h-px w-24 bg-red mx-auto mb-8" />
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-display font-bold text-white mb-4 px-2 text-balance sm:px-0">
              Contact
            </h1>
            <p className="text-xl text-white/60">Nous sommes à votre écoute</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Phone className="w-12 h-12 text-red mx-auto mb-6" />
              <p className="text-white/40 text-sm uppercase tracking-wider mb-3">Téléphone</p>
              <a 
                href="tel:+212661132824" 
                className="text-xl md:text-2xl text-white hover:text-red transition-colors block"
              >
                +212 661-132824
              </a>
              <a 
                href="tel:+212661703785" 
                className="text-xl md:text-2xl text-white hover:text-red transition-colors block mt-2"
              >
                +212 661-703785
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
            >
              <MessageCircle className="w-12 h-12 text-[#25D366] mx-auto mb-6" />
              <p className="text-white/40 text-sm uppercase tracking-wider mb-3">WhatsApp</p>
              <a
                href={whatsappChatUrl(
                  'Bonjour, je vous contacte depuis le site Le Bon Palais.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xl md:text-2xl text-white hover:text-[#25D366] transition-colors block"
              >
                +212 6 61 46 45 88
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
                href="mailto:contact@lebonpalais.com" 
                className="text-xl md:text-2xl text-white hover:text-red transition-colors block break-all"
              >
                contact@lebonpalais.com
              </a>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <MapPin className="w-12 h-12 text-red mx-auto mb-6" />
              <p className="text-white/40 text-sm uppercase tracking-wider mb-3">Adresse</p>
              <p className="mx-auto max-w-md text-lg leading-snug text-white sm:text-xl md:text-2xl">
                {SITE_ADDRESS}
              </p>
              <p className="mt-2 text-sm text-white/50">Casablanca, Maroc</p>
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




