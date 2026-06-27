/** Cadres & séparateurs style catalogue print */
import { cat } from './catalogueType';

export function GoldCorners({ className = '' }) {
  return (
    <div
      className={`pointer-events-none absolute inset-3 sm:inset-5 md:inset-8 text-lux-gold ${className}`}
      aria-hidden
    >
      <span className="absolute left-0 top-0 h-8 w-8 border-l border-t border-current opacity-90 sm:h-10 sm:w-10" />
      <span className="absolute right-0 top-0 h-8 w-8 border-r border-t border-current opacity-90 sm:h-10 sm:w-10" />
      <span className="absolute bottom-0 left-0 h-8 w-8 border-b border-l border-current opacity-90 sm:h-10 sm:w-10" />
      <span className="absolute bottom-0 right-0 h-8 w-8 border-b border-r border-current opacity-90 sm:h-10 sm:w-10" />
    </div>
  );
}

export function GoldDivider({ className = '', thickLine = false }) {
  return (
    <div className={`relative mx-auto my-6 w-full max-w-md ${className}`}>
      <div className={`w-full bg-lux-gold/45 ${thickLine ? 'h-0.5' : 'h-px'}`} />
      <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lux-gold ring-4 ring-lux-panel sm:h-2.5 sm:w-2.5" />
    </div>
  );
}

/** @deprecated Préférer `cat.eyebrow` depuis catalogueType.js */
export function SectionKicker({ children }) {
  return <p className={cat.eyebrow}>{children}</p>;
}

/** @deprecated Préférer `cat.label` depuis catalogueType.js */
export function SectionLabel({ children }) {
  return <h3 className={`${cat.label} mt-6`}>{children}</h3>;
}
