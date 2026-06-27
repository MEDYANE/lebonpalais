import { motion, useReducedMotion } from 'framer-motion';
import { GoldCorners } from './CatalogueDecor';
import { catalogueContactClosing, coverContent } from '../../data/catalogueContent';
import { cat } from './catalogueType';

const labelClass =
  'font-body text-[10px] font-semibold uppercase tracking-[0.45em] text-lux-gold sm:text-xs';

export default function CatalogueContactClosing() {
  const reduce = useReducedMotion();

  return (
    <section
      className="relative z-10 flex min-h-[100dvh] snap-start snap-always flex-col items-center justify-center bg-lux-panel px-6 py-20 sm:py-24"
      aria-label={catalogueContactClosing.title}
    >
      <GoldCorners className="!inset-4 sm:!inset-6 md:!inset-10" />

      <div className="relative z-10 flex w-full max-w-lg flex-col items-center text-center">
        <motion.h2
          className="font-body text-sm font-medium uppercase tracking-[0.5em] text-white sm:text-base"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {catalogueContactClosing.title}
        </motion.h2>

        <div className="mt-16 flex w-full flex-col gap-12 sm:mt-20 sm:gap-14">
          {catalogueContactClosing.blocks.map((block, i) => (
            <motion.div
              key={block.id}
              className="flex flex-col items-center gap-3"
              initial={reduce ? false : { opacity: 0, y: 10 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <p className={labelClass}>{block.label}</p>
              <div className="h-px w-12 bg-lux-gold/60 sm:w-16" />
              {block.href ? (
                <a
                  href={block.href}
                  className="font-display break-all text-lg text-white underline-offset-4 transition-colors hover:text-lux-gold sm:text-xl md:text-2xl"
                  target={
                    typeof block.href === 'string' && block.href.startsWith('http')
                      ? '_blank'
                      : undefined
                  }
                  rel={
                    typeof block.href === 'string' && block.href.startsWith('http')
                      ? 'noopener noreferrer'
                      : undefined
                  }
                >
                  {block.value}
                </a>
              ) : (
                <p className="font-display text-lg text-white sm:text-xl md:text-2xl">
                  {block.value}
                </p>
              )}
            </motion.div>
          ))}
        </div>

        <motion.p
          className={`${cat.fine} mt-20 max-w-md text-lux-gold/70`}
          initial={reduce ? false : { opacity: 0 }}
          whileInView={reduce ? undefined : { opacity: 1 }}
          viewport={{ once: true }}
        >
          {coverContent.footerFine}
        </motion.p>
      </div>
    </section>
  );
}
