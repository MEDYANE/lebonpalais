import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { Building, Heart, Check, AlertCircle, Shield, Send } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation.jsx';
import logoImg from '../assets/images/logo.webp';

const FormField = ({
  label,
  type = 'text',
  required = false,
  value,
  onChange,
  error,
  options = null,
  placeholder = '',
  rows = null
}) => {
  const { t } = useTranslation();

  const fieldId = label.toLowerCase().replace(/\s+/g, '-');

  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <label
        htmlFor={fieldId}
        className="block text-sm font-semibold text-white mb-2"
      >
        {label}
        {required && <span className="text-red ml-1">*</span>}
      </label>

      {type === 'select' ? (
        <motion.select
          id={fieldId}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full px-4 py-3 bg-black-light/80 border rounded-lg text-white transition-all duration-300 focus:outline-none focus:border-red ${error ? 'border-red' : 'border-pierre/30'
            }`}
          whileFocus={{ scale: 1.02 }}
        >
          <option value="">{placeholder}</option>
          {options?.map((option, index) => (
            <option key={index} value={option.value}>
              {option.label}
            </option>
          ))}
        </motion.select>
      ) : type === 'textarea' ? (
        <motion.textarea
          id={fieldId}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={rows || 4}
          className={`w-full px-4 py-3 bg-black-light/80 border rounded-lg text-white placeholder:text-white/50 transition-all duration-300 focus:outline-none focus:border-red resize-none ${error ? 'border-red' : 'border-pierre/30'
            }`}
          whileFocus={{ scale: 1.01 }}
        />
      ) : (
        <motion.input
          id={fieldId}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full px-4 py-3 bg-black-light/80 border rounded-lg text-white placeholder:text-white/50 transition-all duration-300 focus:outline-none focus:border-red ${error ? 'border-red' : 'border-pierre/30'
            }`}
          whileFocus={{ scale: 1.02 }}
        />
      )}

      {/* Error message */}
      {error && (
        <motion.div
          className="flex items-center space-x-2 mt-2 text-red text-sm"
          initial={{ opacity: 0, x: -10 }}
          animate={{
            opacity: 1,
            x: 0,
            rotate: [0, 1, -1, 0] // Micro-shake
          }}
          transition={{
            opacity: { duration: 0.3 },
            x: { duration: 0.3 },
            rotate: { duration: 0.5, times: [0, 0.2, 0.8, 1] }
          }}
        >
          <AlertCircle size={16} />
          <span>{error}</span>
        </motion.div>
      )}
    </motion.div>
  );
};

const ContactForm = ({ formType, isActive, formData, setFormData, onSubmit, isSubmitting, submitStatus }) => {
  const { t } = useTranslation();

  const establishmentTypes = [
    { value: 'restaurant', label: t('contact.forms.establishment.restaurant') || 'Restaurant' },
    { value: 'hotel', label: t('contact.forms.establishment.hotel') || 'Hôtel' },
    { value: 'traiteur', label: t('contact.forms.establishment.catering') || 'Traiteur' },
    { value: 'grossiste', label: t('contact.forms.establishment.wholesale') || 'Grossiste' },
    { value: 'autre', label: t('contact.forms.establishment.other') || 'Autre' }
  ];

  const volumeOptions = [
    { value: '5-20', label: '5-20 kg/mois' },
    { value: '20-50', label: '20-50 kg/mois' },
    { value: '50-100', label: '50-100 kg/mois' },
    { value: '100+', label: '100+ kg/mois' }
  ];

  const regions = [
    { value: 'idf', label: 'Île-de-France' },
    { value: 'paca', label: 'PACA' },
    { value: 'aura', label: 'Auvergne-Rhône-Alpes' },
    { value: 'occitanie', label: 'Occitanie' },
    { value: 'autre', label: t('contact.forms.region.other') || 'Autre région' }
  ];

  const howDidYouHear = [
    { value: 'search', label: t('contact.forms.howHeard.search') || 'Recherche internet' },
    { value: 'social', label: t('contact.forms.howHeard.social') || 'Réseaux sociaux' },
    { value: 'recommendation', label: t('contact.forms.howHeard.recommendation') || 'Recommandation' },
    { value: 'press', label: t('contact.forms.howHeard.press') || 'Presse' },
    { value: 'autre', label: t('contact.forms.howHeard.other') || 'Autre' }
  ];

  return (
    <motion.div
      className={`${isActive ? 'block' : 'hidden'}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }}
      transition={{ duration: 0.4 }}
    >
      <div className="bg-gradient-to-br from-black-light to-black-light rounded-xl p-8 grain-texture relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 zellige-pattern opacity-5" />

        {/* Form legend */}
        <motion.div
          className="text-center mb-8 relative z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="text-xl font-display font-semibold text-white mb-2">
            {formType === 'pro'
              ? (t('contact.forms.pro.title') || 'Espace Professionnels')
              : (t('contact.forms.gourmet.title') || 'Espace Gourmets')
            }
          </h3>
          <p className="text-white/70 text-sm">
            {formType === 'pro'
              ? (t('contact.forms.pro.legend') || 'Dites-nous votre établissement et vos volumes.')
              : (t('contact.forms.gourmet.legend') || 'Partagez votre envie; on vous répond.')
            }
          </p>
        </motion.div>

        <form onSubmit={onSubmit} className="space-y-6 relative z-10">
          {formType === 'pro' ? (
            // Professional form fields
            <>
              <FormField
                label={t('contact.forms.pro.establishmentName') || 'Nom de l\'établissement'}
                required
                value={formData.establishmentName || ''}
                onChange={(value) => setFormData(prev => ({ ...prev, establishmentName: value }))}
                placeholder={t('contact.forms.pro.establishmentPlaceholder') || 'Nom de votre restaurant, hôtel...'}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  label={t('contact.forms.common.firstName') || 'Prénom'}
                  required
                  value={formData.firstName || ''}
                  onChange={(value) => setFormData(prev => ({ ...prev, firstName: value }))}
                  placeholder={t('contact.forms.common.firstNamePlaceholder') || 'Votre prénom'}
                />
                <FormField
                  label={t('contact.forms.common.lastName') || 'Nom'}
                  required
                  value={formData.lastName || ''}
                  onChange={(value) => setFormData(prev => ({ ...prev, lastName: value }))}
                  placeholder={t('contact.forms.common.lastNamePlaceholder') || 'Votre nom'}
                />
              </div>

              <FormField
                label={t('contact.forms.pro.email') || 'Email professionnel'}
                type="email"
                required
                value={formData.email || ''}
                onChange={(value) => setFormData(prev => ({ ...prev, email: value }))}
                placeholder={t('contact.forms.pro.emailPlaceholder') || 'contact@votrerestaurant.com'}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  label={t('contact.forms.pro.establishmentType') || 'Type d\'établissement'}
                  type="select"
                  value={formData.establishmentType || ''}
                  onChange={(value) => setFormData(prev => ({ ...prev, establishmentType: value }))}
                  options={establishmentTypes}
                  placeholder={t('contact.forms.pro.selectType') || 'Sélectionnez votre type'}
                />
                <FormField
                  label={t('contact.forms.pro.volume') || 'Volume mensuel estimé'}
                  type="select"
                  value={formData.volume || ''}
                  onChange={(value) => setFormData(prev => ({ ...prev, volume: value }))}
                  options={volumeOptions}
                  placeholder={t('contact.forms.pro.selectVolume') || 'Sélectionnez un volume'}
                />
              </div>

              <FormField
                label={t('contact.forms.common.message') || 'Message'}
                type="textarea"
                value={formData.message || ''}
                onChange={(value) => setFormData(prev => ({ ...prev, message: value }))}
                placeholder={t('contact.forms.pro.messagePlaceholder') || 'Décrivez votre projet, vos besoins...'}
                rows={4}
              />

              {/* Option dégustation */}
              <motion.label
                className="flex items-center space-x-3 cursor-pointer"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <motion.input
                  type="checkbox"
                  checked={formData.requestTasting || false}
                  onChange={(e) => setFormData(prev => ({ ...prev, requestTasting: e.target.checked }))}
                  className="sr-only"
                />
                <motion.div
                  className={`w-5 h-5 border-2 rounded flex items-center justify-center ${formData.requestTasting ? 'bg-red border-red' : 'border-pierre/50'
                    }`}
                  animate={{
                    backgroundColor: formData.requestTasting ? '#DC143C' : 'transparent',
                    borderColor: formData.requestTasting ? '#DC143C' : 'rgba(26, 26, 26, 0.5)'
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {formData.requestTasting && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Check size={12} className="text-white" />
                    </motion.div>
                  )}
                </motion.div>
                <span className="text-white font-medium">
                  {t('contact.forms.pro.requestTasting') || 'Demander une dégustation gratuite'}
                </span>
              </motion.label>
            </>
          ) : (
            // Gourmet form fields
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  label={t('contact.forms.common.firstName') || 'Prénom'}
                  required
                  value={formData.firstName || ''}
                  onChange={(value) => setFormData(prev => ({ ...prev, firstName: value }))}
                  placeholder={t('contact.forms.common.firstNamePlaceholder') || 'Votre prénom'}
                />
                <FormField
                  label={t('contact.forms.common.lastName') || 'Nom'}
                  required
                  value={formData.lastName || ''}
                  onChange={(value) => setFormData(prev => ({ ...prev, lastName: value }))}
                  placeholder={t('contact.forms.common.lastNamePlaceholder') || 'Votre nom'}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  label={t('contact.forms.gourmet.email') || 'Email'}
                  type="email"
                  required
                  value={formData.email || ''}
                  onChange={(value) => setFormData(prev => ({ ...prev, email: value }))}
                  placeholder={t('contact.forms.gourmet.emailPlaceholder') || 'votre@email.com'}
                />
                <FormField
                  label={t('contact.forms.gourmet.phone') || 'Téléphone'}
                  type="tel"
                  value={formData.phone || ''}
                  onChange={(value) => setFormData(prev => ({ ...prev, phone: value }))}
                  placeholder={t('contact.forms.gourmet.phonePlaceholder') || '+33 6 12 34 56 78'}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  label={t('contact.forms.gourmet.region') || 'Région'}
                  type="select"
                  value={formData.region || ''}
                  onChange={(value) => setFormData(prev => ({ ...prev, region: value }))}
                  options={regions}
                  placeholder={t('contact.forms.gourmet.selectRegion') || 'Sélectionnez votre région'}
                />
                <FormField
                  label={t('contact.forms.gourmet.howHeard') || 'Comment nous avez-vous connu ?'}
                  type="select"
                  value={formData.howHeard || ''}
                  onChange={(value) => setFormData(prev => ({ ...prev, howHeard: value }))}
                  options={howDidYouHear}
                  placeholder={t('contact.forms.gourmet.selectHow') || 'Sélectionnez une option'}
                />
              </div>

              <FormField
                label={t('contact.forms.common.message') || 'Message'}
                type="textarea"
                value={formData.message || ''}
                onChange={(value) => setFormData(prev => ({ ...prev, message: value }))}
                placeholder={t('contact.forms.gourmet.messagePlaceholder') || 'Parlez-nous de vos goûts, vos questions...'}
                rows={4}
              />

              {/* Option informations */}
              <motion.label
                className="flex items-center space-x-3 cursor-pointer"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <motion.input
                  type="checkbox"
                  checked={formData.receiveInfo || false}
                  onChange={(e) => setFormData(prev => ({ ...prev, receiveInfo: e.target.checked }))}
                  className="sr-only"
                />
                <motion.div
                  className={`w-5 h-5 border-2 rounded flex items-center justify-center ${formData.receiveInfo ? 'bg-red-dark border-red-dark' : 'border-pierre/50'
                    }`}
                  animate={{
                    backgroundColor: formData.receiveInfo ? '#808000' : 'transparent',
                    borderColor: formData.receiveInfo ? '#808000' : 'rgba(26, 26, 26, 0.5)'
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {formData.receiveInfo && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Check size={12} className="text-white" />
                    </motion.div>
                  )}
                </motion.div>
                <span className="text-white font-medium">
                  {t('contact.forms.gourmet.receiveInfo') || 'Recevoir des informations'}
                </span>
              </motion.label>
            </>
          )}

          {/* RGPD Consent */}
          <motion.div
            className="border-t border-pierre/30 pt-6 mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <div className="flex items-start space-x-3 mb-6">
              <Shield size={16} className="text-red-dark mt-1 flex-shrink-0" />
              <p className="text-white/70 text-sm leading-relaxed">
                {t('contact.forms.rgpd') || 'En envoyant ce formulaire, vous acceptez notre'}{' '}
                <a href="#" className="text-red hover:underline font-medium">
                  {t('contact.forms.privacy') || 'Politique de confidentialité'}
                </a>.
              </p>
            </div>

            {/* Submit button */}
            <motion.button
              type="submit"
              disabled={isSubmitting}
              className={`w-full flex items-center justify-center space-x-3 py-4 px-6 rounded-lg font-semibold transition-all duration-300 ${isSubmitting
                  ? 'bg-charcoal/50 text-white/50 cursor-not-allowed'
                  : formType === 'pro'
                    ? 'bg-red hover:bg-red/90 text-white'
                    : 'bg-red hover:bg-red/90 text-white'
                }`}
              whileHover={!isSubmitting ? { scale: 1.02 } : {}}
              whileTap={!isSubmitting ? { scale: 0.98 } : {}}
            >
              {isSubmitting ? (
                <>
                  <motion.div
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  />
                  <span>{t('contact.forms.sending') || 'Envoi en cours...'}</span>
                </>
              ) : (
                <>
                  <Send size={20} />
                  <span>
                    {formType === 'pro'
                      ? (t('contact.forms.pro.submit') || 'Demander une dégustation gratuite')
                      : (t('contact.forms.gourmet.submit') || 'Recevoir des informations')
                    }
                  </span>
                </>
              )}
            </motion.button>

            {/* Submit status */}
            {submitStatus && (
              <motion.div
                className={`mt-4 p-4 rounded-lg flex items-center space-x-3 ${submitStatus.type === 'success'
                    ? 'bg-red-dark/10 text-red-dark'
                    : 'bg-red/10 text-red'
                  }`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                {submitStatus.type === 'success' ? (
                  <Check size={20} />
                ) : (
                  <AlertCircle size={20} />
                )}
                <span className="font-medium">{submitStatus.message}</span>
              </motion.div>
            )}
          </motion.div>

          {/* Helper tip */}
          <motion.div
            className="mt-6 p-4 bg-red/5 border border-red/20 rounded-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <p className="text-white/70 text-sm text-center">
              💡 {formType === 'pro'
                ? (t('contact.forms.pro.tip') || 'Plus vous précisez les volumes, plus notre devis sera rapide.')
                : (t('contact.forms.gourmet.tip') || 'Servez à température ambiante pour révéler les arômes.')
              }
            </p>
          </motion.div>
        </form>
      </div>
    </motion.div>
  );
};

const ContactForms = () => {
  const sectionRef = useRef(null);
  const [activeTab, setActiveTab] = useState('pro');
  const [proFormData, setProFormData] = useState({});
  const [gourmetFormData, setGourmetFormData] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const { t } = useTranslation();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  const handleSubmit = async (e, formType) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus({
        type: 'success',
        message: t('contact.forms.success') || 'Merci ! Nous revenons vers vous sous 24h ouvrées.'
      });
    }, 2000);
  };

  const tabs = [
    {
      id: 'pro',
      name: t('contact.forms.pro.tab') || 'Espace Professionnels',
      icon: <Building size={20} className="text-red" />,
      description: t('contact.forms.pro.description') || 'Pour restaurants, hôtels, traiteurs'
    },
    {
      id: 'gourmet',
      name: t('contact.forms.gourmet.tab') || 'Espace Gourmets',
      icon: <Heart size={20} className="text-red" />,
      description: t('contact.forms.gourmet.description') || 'Pour particuliers passionnés'
    }
  ];

  return (
    <section
      ref={sectionRef}
      id="contact-forms"
      className="relative py-24 bg-gradient-to-b from-charcoal via-creme to-black-light overflow-hidden"
    >
      {/* Background with parallax */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 zellige-pattern opacity-8"
      />

      <div className="container-max section-padding relative z-10">
        {/* Section header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Logo */}
          <motion.div
            className="flex justify-center mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <motion.img
              src={logoImg}
              alt="Le Bon Palais Logo"
              className="h-16 w-auto"
              whileHover={{
                filter: "drop-shadow(0 0 20px rgba(220, 20, 60, 0.4))",
                scale: 1.05
              }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>

          <h2 className="text-3xl md:text-4xl lg:text-display font-display font-bold text-white mb-6">
            {t('contact.forms.title') || 'Formulaires de Contact'}
          </h2>

          <motion.div
            className="w-24 h-1 bg-red mx-auto"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          />
        </motion.div>

        {/* Tabs */}
        <motion.div
          className="flex justify-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="flex bg-black-light/80 backdrop-blur-sm border border-pierre/30 rounded-xl p-2">
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                className={`flex items-center space-x-3 px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${activeTab === tab.id
                    ? 'bg-red text-white shadow-lg'
                    : 'text-white hover:bg-charcoal/20'
                  }`}
                onClick={() => setActiveTab(tab.id)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                animate={{
                  backgroundColor: activeTab === tab.id ? '#DC143C' : 'transparent'
                }}
                transition={{ duration: 0.3 }}
              >
                {tab.icon}
                <div className="text-left">
                  <div className="font-semibold">{tab.name}</div>
                  <div className="text-xs opacity-80">{tab.description}</div>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Forms */}
        <motion.div
          className="max-w-2xl mx-auto"
          layout
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <ContactForm
            formType="pro"
            isActive={activeTab === 'pro'}
            formData={proFormData}
            setFormData={setProFormData}
            onSubmit={(e) => handleSubmit(e, 'pro')}
            isSubmitting={isSubmitting}
            submitStatus={submitStatus}
          />

          <ContactForm
            formType="gourmet"
            isActive={activeTab === 'gourmet'}
            formData={gourmetFormData}
            setFormData={setGourmetFormData}
            onSubmit={(e) => handleSubmit(e, 'gourmet')}
            isSubmitting={isSubmitting}
            submitStatus={submitStatus}
          />
        </motion.div>

        {/* Form help links */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <a href="/faq" className="text-white/60 hover:text-red transition-colors duration-300 font-medium">
              {t('contact.forms.helpLinks.faq') || 'FAQ'}
            </a>
            <a href="#" className="text-white/60 hover:text-red transition-colors duration-300 font-medium">
              {t('contact.forms.helpLinks.guide') || 'Guide d\'utilisation'}
            </a>
            <a href="#" className="text-white/60 hover:text-red transition-colors duration-300 font-medium">
              {t('contact.forms.helpLinks.privacy') || 'Confidentialité'}
            </a>
          </div>

          <motion.div
            className="mt-4 flex items-center justify-center space-x-2 text-white/50 text-xs"
            animate={{ opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <Shield size={12} />
            <span>{t('contact.forms.security') || 'Données chiffrées & sécurisées'}</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <motion.div
        className="absolute top-1/3 left-8 w-3 h-3 bg-red/40 rounded-full"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.4, 0.8, 0.4]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
    </section>
  );
};

export default ContactForms;
