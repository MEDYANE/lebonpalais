import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import FloatingMenu from '../components/FloatingMenu';
import CatalogueEditorialSpread from '../components/catalogue/CatalogueEditorialSpread';
import { editorialPages } from '../data/catalogueContent';

export default function MotFondateursPage() {
  const page = editorialPages.find((item) => item.id === 'founders');
  if (!page) return null;

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-black">
      <FloatingMenu />

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-1/2 -right-1/4 h-[80vw] w-[80vw] rounded-full bg-red/10 blur-[120px]"
          animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.4, 0.25] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -bottom-1/3 -left-1/4 h-[60vw] w-[60vw] rounded-full bg-lux-gold/5 blur-[100px]"
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.12, 0.22, 0.12] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <Link to="/">
        <motion.button
          type="button"
          className="fixed z-50 flex h-10 w-10 items-center justify-center rounded-full bg-red/90 shadow-2xl backdrop-blur-md sm:h-12 sm:w-12 md:h-14 md:w-14 top-[max(0.5rem,env(safe-area-inset-top))] left-[max(0.5rem,env(safe-area-inset-left))] sm:left-8 sm:top-8"
          whileHover={{ scale: 1.08, boxShadow: '0 0 30px rgba(220, 20, 60, 0.5)' }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          aria-label="Retour à l’accueil"
        >
          <ArrowLeft className="h-5 w-5 shrink-0 text-white" strokeWidth={2.25} />
        </motion.button>
      </Link>

      <main className="relative z-10 w-full font-body text-white antialiased">
        <CatalogueEditorialSpread page={page} />
      </main>
    </div>
  );
}
