import { motion, useReducedMotion } from 'framer-motion';
import { GoldCorners } from './CatalogueDecor';
import { collectionPriceGrid } from '../../data/catalogueContent';
import { cat } from './catalogueType';

function GoldDividerDiamond({ className = '' }) {
  return (
    <div className={`relative mx-auto my-6 w-full max-w-xs ${className}`}>
      <div className="h-px w-full bg-lux-gold/50" />
      <span
        className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-lux-gold ring-4 ring-lux-panel"
        aria-hidden
      />
    </div>
  );
}

function PriceCard({ item, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: index * 0.04, duration: 0.45 }}
      className="border border-lux-gold/15 bg-white/[0.02] px-4 py-4 sm:px-5 sm:py-5"
    >
      <h3 className="font-display text-lg font-semibold text-white sm:text-xl md:text-2xl">
        {item.name}
      </h3>
      <p className="mt-2 font-body text-xs font-medium text-lux-gold/90 sm:text-sm">
        {item.specialty}
      </p>
      <div className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-0">
        <span className="font-display text-2xl font-semibold text-white sm:text-3xl">
          {item.price}
        </span>
        <span className="font-body text-sm font-medium text-lux-gold sm:text-base">Dh</span>
        <span className="font-body text-xs text-lux-gold/80 sm:text-sm">{item.unit}</span>
      </div>
    </motion.article>
  );
}

export default function CatalogueCollectionGrid() {
  const reduce = useReducedMotion();
  const [leftCol, rightCol] = collectionPriceGrid.columns;

  return (
    <section
      className="relative z-10 flex min-h-[100dvh] snap-start snap-always flex-col justify-center bg-lux-panel px-4 py-20 sm:px-8 sm:py-24"
      aria-label={collectionPriceGrid.title}
    >
      <GoldCorners className="!inset-4 sm:!inset-6 md:!inset-10" />

      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <motion.div
          className="text-center"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="font-display text-xs font-normal uppercase tracking-[0.45em] text-lux-gold sm:text-sm">
            {collectionPriceGrid.title}
          </p>
          <GoldDividerDiamond className="max-w-sm" />
          <p className="font-display text-5xl font-semibold text-white sm:text-6xl md:text-7xl">
            {collectionPriceGrid.year}
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10 lg:gap-14">
          <div className="flex flex-col gap-5 sm:gap-6">
            {leftCol.map((item, i) => (
              <PriceCard key={item.name} item={item} index={i} />
            ))}
          </div>
          <div className="flex flex-col gap-5 sm:gap-6">
            {rightCol.map((item, i) => (
              <PriceCard key={item.name} item={item} index={i + 4} />
            ))}
          </div>
        </div>

        <motion.p
          className={`${cat.quoteGold} mx-auto mt-14 max-w-2xl text-center text-sm sm:text-base md:text-lg`}
          initial={reduce ? false : { opacity: 0 }}
          whileInView={reduce ? undefined : { opacity: 1 }}
          viewport={{ once: true }}
        >
          {collectionPriceGrid.disclaimer}
        </motion.p>
      </div>
    </section>
  );
}
