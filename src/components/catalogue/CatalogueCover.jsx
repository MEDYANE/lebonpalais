import { motion } from 'framer-motion';
import logoImg from '../../assets/images/logo.webp';
import { GoldCorners, GoldDivider } from './CatalogueDecor';
import { coverContent } from '../../data/catalogueContent';

export default function CatalogueCover() {
  return (
    <section
      className="relative z-10 flex min-h-[100dvh] snap-start snap-always flex-col items-center justify-center px-5 py-20 sm:px-8 sm:py-24 md:py-28"
      aria-label="Couverture du catalogue"
    >
      <GoldCorners className="!inset-3 sm:!inset-5 md:!inset-8" />

      <motion.div
        className="relative z-10 flex w-full max-w-4xl flex-col items-center text-center lg:max-w-5xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.img
          src={logoImg}
          alt="Le Bon Palais — charcuterie artisanale"
          className="mb-10 h-32 w-auto sm:mb-12 sm:h-40 md:h-48 lg:h-56 xl:h-64"
          whileHover={{ scale: 1.02 }}
        />

        <p className="font-display text-2xl italic leading-snug text-lux-gold sm:text-3xl md:text-4xl lg:text-5xl">
          {coverContent.tagline}
        </p>

        <GoldDivider className="my-10 max-w-md sm:my-12 md:max-w-lg" />

        <div className="flex w-full flex-col gap-5 sm:gap-6 md:gap-8">
          <p className="font-body text-xl leading-relaxed text-white/92 sm:text-2xl md:text-3xl lg:text-4xl lg:leading-snug">
            {coverContent.line1}
          </p>
          <p className="font-body text-lg leading-relaxed text-white/65 sm:text-xl md:text-2xl lg:text-3xl">
            {coverContent.line2}
          </p>
        </div>

        <p className="mt-12 max-w-3xl font-body text-sm font-bold uppercase tracking-[0.16em] text-white sm:mt-14 sm:text-base md:mt-16 md:text-lg">
          {coverContent.highlights}
        </p>

        <GoldDivider className="my-12 max-w-md sm:my-14 md:max-w-lg" />

        <p className="font-display text-lg italic leading-relaxed text-lux-gold sm:text-xl md:text-2xl lg:text-3xl">
          {coverContent.footerGold}
        </p>
        <p className="mt-5 max-w-2xl font-body text-xs uppercase tracking-[0.2em] text-white/45 sm:mt-6 sm:text-sm md:text-base">
          {coverContent.footerFine}
        </p>

        <p className="mt-16 font-body text-xs uppercase tracking-[0.35em] text-lux-gold/75 sm:mt-20 sm:text-sm">
          Faites défiler
        </p>
        <span
          className="mt-3 font-display text-3xl text-lux-gold/75 motion-safe:animate-bounce sm:text-4xl"
          aria-hidden
        >
          ↓
        </span>
      </motion.div>
    </section>
  );
}
