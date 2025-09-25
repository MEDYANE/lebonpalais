import { motion } from 'framer-motion';

// Components
import AnnouncementBar from '../components/AnnouncementBar';
import Header from '../components/Header';
import ContactHero from '../components/ContactHero';
import ContactInfo from '../components/ContactInfo';
import ContactForms from '../components/ContactForms';
import LocationHours from '../components/LocationHours';
import SocialFollow from '../components/SocialFollow';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

const ContactPage = () => {
  return (
    <div className="ContactPage">
      {/* Announcement Bar */}
      <AnnouncementBar />
      
      {/* Header */}
      <Header />
      
      {/* Main Content */}
      <main>
        {/* Contact Hero Section */}
        <ContactHero />
        
        {/* Contact Info Section */}
        <ContactInfo />
        
        {/* Contact Forms Section */}
        <ContactForms />
        
        {/* Location & Hours Section */}
        <LocationHours />
        
        {/* Social Follow Section */}
        <SocialFollow />
        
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

export default ContactPage;
