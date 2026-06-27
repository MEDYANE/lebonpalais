import { motion, useReducedMotion } from 'framer-motion';
import { OptimizedMotionImg } from '../OptimizedImage';

/**
 * Même grille 50/50 que les fiches produit : texte à gauche, image pleine hauteur à droite.
 */
export default function CatalogueSplitShell({
  ariaLabel,
  children,
  imageSrc,
  imageAlt,
  imageClassName = '',
  /** `contain` = photo entière visible (bandes si besoin), `cover` = remplit la zone (peut rogner) */
  imageFit = 'cover',
  footerRight = null,
}) {
  const reduce = useReducedMotion();

  return (
    <section
      className="relative z-10 min-h-[100dvh] snap-start snap-always bg-lux-panel"
      aria-label={ariaLabel}
    >
      <div className="mx-auto grid min-h-[100dvh] max-w-[1600px] grid-cols-1 lg:grid-cols-2">
        <div className="order-2 flex flex-col justify-center px-5 py-14 sm:px-8 lg:order-1 lg:px-14 xl:px-20 lg:py-16">
          <motion.div
            className="flex max-w-2xl flex-col gap-10 lg:max-w-none xl:max-w-3xl"
            initial={reduce ? false : { opacity: 0, x: -28 }}
            whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
            viewport={{ amount: 0.25, once: true }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            {children}
          </motion.div>
        </div>

        <div
          className={`relative order-1 min-h-[42vh] lg:order-2 lg:min-h-[100dvh] ${imageFit === 'contain' ? 'bg-black' : ''}`}
        >
          <OptimizedMotionImg
            src={imageSrc}
            alt={imageAlt}
            className={`absolute inset-0 h-full w-full ${imageFit === 'contain' ? 'object-contain object-center' : 'object-cover'} ${imageClassName}`}
            initial={reduce ? false : { opacity: 0, x: 20 }}
            whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
            viewport={{ amount: 0.2, once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/50 lg:bg-gradient-to-l" />
          {footerRight}
        </div>
      </div>
    </section>
  );
}
