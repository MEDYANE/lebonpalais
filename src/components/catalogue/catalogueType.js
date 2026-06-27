/**
 * Système typographique unique pour tout le catalogue.
 *
 * Règle : Inter (`font-body`) pour tout le fonctionnel (labels, corps, boutons).
 * Playfair (`font-display`) pour l’émotionnel (titres, italiques d’accroche, citations, prix).
 */

export const cat = {
  /** Caps + or — catégorie, kicker, Benslimane, etc. */
  eyebrow:
    'font-body text-xs sm:text-sm font-semibold uppercase tracking-[0.28em] text-lux-gold',

  /** Intro sous l’eyebrow (gris, lisible) */
  deck: 'font-body text-sm sm:text-base md:text-lg text-white/60 leading-relaxed',

  /** Paragraphes de contenu */
  body: 'font-body text-sm sm:text-base md:text-lg text-white/72 leading-relaxed',

  /** Couverture : phrase principale plus présente */
  lead: 'font-body text-base sm:text-lg md:text-xl text-white/90 leading-relaxed',

  /** L’ESSENCE, PROFIL SENSORIEL, ACCORD… */
  label:
    'font-body text-[11px] sm:text-xs font-semibold uppercase tracking-[0.32em] text-lux-gold',

  /** Mentions légaires / micro-texte */
  fine: 'font-body text-[10px] sm:text-xs uppercase tracking-[0.2em] text-white/40',

  /** Légende sous photo */
  caption:
    'font-body text-xs sm:text-sm italic leading-snug text-white/88 [text-wrap:balance]',

  /** Titres principaux (produits, sections) — phrase case */
  title:
    'font-display text-3xl font-semibold capitalize leading-[1.08] text-white sm:text-4xl md:text-5xl lg:text-6xl',

  /** Titres éditoriaux tout en caps */
  titleUpper:
    'font-display text-3xl font-semibold uppercase tracking-[0.1em] leading-[1.08] text-white sm:text-4xl md:text-5xl lg:text-6xl',

  /** Sous-titre or italique (Façon Serrano, tagline couverture…) */
  subtitle:
    'font-display text-xl italic leading-snug text-lux-gold sm:text-2xl md:text-3xl',

  /** Citation longue (bloc) */
  quote:
    'font-display text-lg italic leading-snug text-white sm:text-xl md:text-2xl',

  /** Citation or (clôture de section) */
  quoteGold:
    'font-display text-base italic leading-relaxed text-lux-gold sm:text-lg md:text-xl',

  /** Bandeau type 100% NATUREL */
  shout:
    'font-body text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-white',

  /** Lien rouge catalogue */
  cta: 'font-body text-sm sm:text-base font-bold uppercase tracking-[0.16em] text-red transition-colors hover:text-red-light',

  btnPrimary:
    'inline-flex items-center justify-center gap-2 rounded-full bg-red px-5 py-2.5 font-body text-xs font-bold uppercase tracking-wider text-white sm:px-6 sm:py-3 sm:text-sm',

  btnOutline:
    'inline-flex items-center justify-center gap-2 rounded-full border border-lux-gold/50 px-5 py-2.5 font-body text-xs font-bold uppercase tracking-wider text-lux-gold sm:px-6 sm:py-3 sm:text-sm',

  /** Prix (badge or) */
  price: 'font-display text-2xl font-bold text-black sm:text-3xl md:text-4xl',

  priceUnit:
    'mt-1 font-body text-[10px] font-semibold uppercase tracking-wider text-black/80 sm:text-xs',

  /** Encadré accord */
  callout:
    'border-l-[5px] border-lux-gold bg-white/[0.05] px-5 py-6 sm:px-6 sm:py-7 md:px-7 md:py-8',

  strong: 'font-semibold text-white',

  /** Pied de page catalogue */
  footerNote: 'font-body text-xs sm:text-sm text-white/48 leading-relaxed',
};
