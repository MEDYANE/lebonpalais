import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { Package, Building, Utensils, Star, ChevronDown, ChevronUp, Link, Copy, HelpCircle } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation.jsx';

const FAQItem = ({ faq, index, isOpen, onToggle, searchQuery }) => {
  const { t } = useTranslation();
  const [linkCopied, setLinkCopied] = useState(false);

  const highlightText = (text, query) => {
    if (!query) return text;
    const regex = new RegExp(`(${query})`, 'gi');
    return text.replace(regex, '<mark class="bg-laiton/20 text-charcoal">$1</mark>');
  };

  const copyLink = () => {
    const url = `${window.location.origin}${window.location.pathname}#faq-${faq.id}`;
    navigator.clipboard.writeText(url);
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 2000);
  };

  return (
    <motion.div
      id={`faq-${faq.id}`}
      className="relative border border-pierre/30 rounded-xl overflow-hidden grain-texture"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true, margin: "-50px" }}
    >
      <motion.button
        className="w-full p-6 text-left flex items-center justify-between hover:bg-pierre/10 transition-all duration-300"
        onClick={() => onToggle(faq.id)}
        animate={{
          backgroundColor: isOpen ? '#F7F3E9' : '#F8F6F0'
        }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex-1 pr-4">
          <motion.h3
            className="text-lg md:text-xl font-display font-semibold text-charcoal mb-2"
            animate={{
              textShadow: isOpen ? '0 0 8px rgba(184, 134, 11, 0.15)' : '0 0 0 rgba(184, 134, 11, 0)'
            }}
            transition={{ duration: 0.3 }}
            dangerouslySetInnerHTML={{ 
              __html: highlightText(faq.question, searchQuery) 
            }}
          />
          
          {/* Preview answer */}
          <motion.p
            className="text-charcoal/60 text-sm"
            animate={{
              opacity: isOpen ? 0.8 : 0.6
            }}
            transition={{ duration: 0.3 }}
          >
            {faq.preview}
          </motion.p>
        </div>

        <div className="flex items-center space-x-3">
          {/* Copy link div (not button to avoid nesting) */}
          <motion.div
            className="p-2 text-charcoal/40 hover:text-laiton transition-colors duration-300 cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              copyLink();
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {linkCopied ? (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="text-olive"
              >
                <Copy size={16} />
              </motion.div>
            ) : (
              <Link size={16} />
            )}
          </motion.div>

          {/* Chevron */}
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown size={20} className="text-laiton" />
          </motion.div>
        </div>
      </motion.button>

      {/* Answer content */}
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ 
          height: isOpen ? 'auto' : 0,
          opacity: isOpen ? 1 : 0
        }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="overflow-hidden"
      >
        <div className="px-6 pb-6 border-t border-pierre/20">
          <motion.div
            className="pt-6"
            initial={{ y: -20 }}
            animate={{ y: isOpen ? 0 : -20 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <motion.p
              className="text-charcoal/80 leading-relaxed mb-4"
              dangerouslySetInnerHTML={{ 
                __html: highlightText(faq.answer, searchQuery) 
              }}
            />
            
            {/* Tags */}
            {faq.tags && (
              <div className="flex flex-wrap gap-2 mt-4">
                {faq.tags.map((tag, i) => (
                  <motion.span
                    key={i}
                    className="bg-laiton/10 text-laiton text-xs font-medium px-3 py-1 rounded-full"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: isOpen ? 1 : 0, scale: 1 }}
                    transition={{ duration: 0.3, delay: i * 0.1 }}
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </motion.div>

      {/* Decorative corner */}
      <motion.div
        className="absolute top-4 right-4 w-6 h-6 border-r border-t border-laiton/20"
        animate={{
          borderColor: isOpen ? '#B8860B' : 'rgba(184, 134, 11, 0.2)'
        }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
};

const CategoryFilter = ({ category, isActive, onSelect, count }) => {
  const { t } = useTranslation();

  const getCategoryIcon = (cat) => {
    switch(cat) {
      case 'produit': return <Package size={18} className="text-laiton" />;
      case 'b2b': return <Building size={18} className="text-oxblood" />;
      case 'utilisation': return <Utensils size={18} className="text-tabac" />;
      default: return <Star size={18} className="text-champagne" />;
    }
  };

  return (
    <motion.button
      className={`flex items-center space-x-2 px-4 py-2 rounded-full font-medium transition-all duration-300 ${
        isActive
          ? 'bg-laiton text-white shadow-lg'
          : 'bg-ivory/80 text-charcoal hover:bg-pierre/20'
      }`}
      onClick={() => onSelect(category)}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      animate={{
        boxShadow: isActive 
          ? '0 0 15px rgba(184, 134, 11, 0.3)' 
          : '0 0 0 rgba(184, 134, 11, 0)'
      }}
      transition={{ duration: 0.3 }}
    >
      {getCategoryIcon(category)}
      <span>{t(`faq.categories.${category}`) || category}</span>
      {count > 0 && (
        <motion.span
          className={`text-xs px-2 py-0.5 rounded-full ${
            isActive ? 'bg-white/20' : 'bg-laiton/10 text-laiton'
          }`}
          animate={{ scale: isActive ? 1.1 : 1 }}
          transition={{ duration: 0.2 }}
        >
          {count}
        </motion.span>
      )}
    </motion.button>
  );
};

const FAQCategories = ({ 
  faqs, 
  searchQuery, 
  selectedCategory, 
  onCategorySelect, 
  openItems, 
  onToggleItem 
}) => {
  const sectionRef = useRef(null);
  const { t } = useTranslation();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  const categories = ['tous', 'produit', 'b2b', 'utilisation'];
  
  const filteredFaqs = selectedCategory === 'tous' 
    ? faqs 
    : faqs.filter(faq => faq.category === selectedCategory);

  const searchFilteredFaqs = searchQuery 
    ? filteredFaqs.filter(faq => 
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : filteredFaqs;

  const getCategoryCount = (cat) => {
    if (cat === 'tous') return faqs.length;
    return faqs.filter(faq => faq.category === cat).length;
  };

  return (
    <section 
      ref={sectionRef}
      id="faq-categories"
      className="relative py-24 bg-gradient-to-b from-creme via-ivory to-pierre overflow-hidden"
    >
      {/* Background with parallax */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 zellige-pattern opacity-8"
      />

      <div className="container-max section-padding relative z-10">
        {/* Category filters */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {categories.map((category, index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <CategoryFilter
                category={category}
                isActive={selectedCategory === category}
                onSelect={onCategorySelect}
                count={getCategoryCount(category)}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Results info */}
        {searchQuery && (
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <p className="text-charcoal/70">
              <span className="font-semibold">{searchFilteredFaqs.length}</span> {t('faq.search.resultsFor') || 'résultats pour'} 
              <span className="font-medium text-laiton ml-1">"{searchQuery}"</span>
            </p>
          </motion.div>
        )}

        {/* FAQ Items */}
        <motion.div
          className="max-w-4xl mx-auto space-y-4"
          layout
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          {searchFilteredFaqs.map((faq, index) => (
            <FAQItem
              key={faq.id}
              faq={faq}
              index={index}
              isOpen={openItems.includes(faq.id)}
              onToggle={onToggleItem}
              searchQuery={searchQuery}
            />
          ))}
        </motion.div>

        {/* Empty state */}
        {searchFilteredFaqs.length === 0 && (
          <motion.div
            className="text-center py-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <HelpCircle size={48} className="text-charcoal/30 mx-auto mb-4" />
            <h3 className="text-xl font-display font-semibold text-charcoal mb-3">
              {t('faq.search.noResults') || 'Aucun résultat'}
            </h3>
            <p className="text-charcoal/60 mb-6">
              {t('faq.search.tryDifferent') || 'Essayez d\'autres mots-clés ou parcourez les catégories.'}
            </p>
            
            <div className="flex flex-wrap justify-center gap-2">
              <span className="text-charcoal/50 text-sm mr-2">
                {t('faq.search.suggestions.try') || 'Essayez'} :
              </span>
              {['halal', 'affinage', 'DLC'].map((suggestion, i) => (
                <motion.button
                  key={suggestion}
                  className="bg-pierre/20 hover:bg-laiton/10 text-charcoal/70 hover:text-laiton px-3 py-1 rounded-full text-sm transition-colors duration-300"
                  whileHover={{ scale: 1.05 }}
                >
                  {suggestion}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Fil d'or connecteur */}
      <motion.div
        className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-laiton/30 to-transparent"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        viewport={{ once: true }}
      />

      {/* Decorative elements */}
      <motion.div
        className="absolute top-1/4 right-8 w-3 h-3 bg-laiton/40 rounded-full"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.4, 0.8, 0.4]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
    </section>
  );
};

export default FAQCategories;
