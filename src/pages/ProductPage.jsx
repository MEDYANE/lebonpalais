import { motion } from 'framer-motion';

// Components
import AnnouncementBar from '../components/AnnouncementBar';
import Header from '../components/Header';
import ProductHero from '../components/ProductHero';
import ProductSelector from '../components/ProductSelector';
import PlateauBuilder from '../components/PlateauBuilder';
import ProductSpecs from '../components/ProductSpecs';
import Footer from '../components/Footer';

const ProductPage = () => {
  return (
    <div className="ProductPage">
      {/* Announcement Bar */}
      <AnnouncementBar />

      {/* Header */}
      <Header />

      {/* Main Content */}
      <main>
        {/* Product Hero Section */}
        <ProductHero />

        {/* Product Selector Section */}
        <ProductSelector />

        {/* Plateau Builder Section */}
        <PlateauBuilder />

        {/* Product Specs Section */}
        <ProductSpecs />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating premium elements */}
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
    </div>
  );
};

export default ProductPage;
