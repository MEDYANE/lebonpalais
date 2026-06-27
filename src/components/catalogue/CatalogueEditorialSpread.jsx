import { Link } from 'react-router-dom';
import { GoldDivider } from './CatalogueDecor';
import CatalogueSplitShell from './CatalogueSplitShell';
import { cat } from './catalogueType';

function renderBodyParagraphs(paragraphs) {
  return paragraphs.map((p, i) => {
    const parts = p.split(/(\*\*[^*]+\*\*)/g);
    return (
      <p key={i} className={`${cat.body} ${i > 0 ? 'mt-4' : ''}`}>
        {parts.map((part, j) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <strong key={j} className={cat.strong}>
                {part.slice(2, -2)}
              </strong>
            );
          }
          return part;
        })}
      </p>
    );
  });
}

/** Même grille & hiérarchie typographique que les fiches produit. */
export default function CatalogueEditorialSpread({ page }) {
  const hasIntro = Boolean(page.intro?.trim());
  const hasItalic = Boolean(page.titleItalic?.trim());
  const hasLeadQuote = Boolean(page.leadQuote?.trim());

  const bodyBlocks = Array.isArray(page.body)
    ? page.body.filter(Boolean)
    : page.body
      ? [page.body]
      : [];
  const [firstBody, ...otherBodies] = bodyBlocks;

  const imageBadge =
    page.imageCaption || page.imageAlt ? (
      <div className="absolute bottom-6 right-6 z-10 max-w-[min(100vw-3rem,22rem)] bg-lux-gold px-5 py-4 text-left shadow-xl sm:bottom-8 sm:right-8 md:px-6 md:py-5">
        {page.imageAlt ? (
          <p className="font-body text-[10px] font-semibold uppercase leading-snug tracking-wider text-black/80 sm:text-xs">
            {page.imageAlt}
          </p>
        ) : null}
        {page.imageCaption ? (
          <p
            className={`font-body text-sm italic leading-snug text-black sm:text-base md:text-lg ${page.imageAlt ? 'mt-2' : ''}`}
          >
            {page.imageCaption}
          </p>
        ) : null}
      </div>
    ) : null;

  return (
    <CatalogueSplitShell
      ariaLabel={page.title}
      imageSrc={page.image}
      imageAlt={page.title}
      imageClassName={page.imageGrayscale ? 'grayscale contrast-[1.05]' : ''}
      imageFit={page.imageContain ? 'contain' : 'cover'}
      footerRight={imageBadge}
    >
      <header className="flex flex-col gap-3">
        <p className={cat.eyebrow}>{page.categoryLine}</p>
        {hasIntro ? <p className={cat.deck}>{page.intro}</p> : null}
        <h2
          className={`${page.titleUppercase ? cat.titleUpper : cat.title} mt-1`}
        >
          {page.title}
        </h2>
        {hasItalic ? <p className={cat.subtitle}>{page.titleItalic}</p> : null}
      </header>

      {hasLeadQuote ? (
        <>
          <GoldDivider thickLine className="my-0 max-w-xl lg:max-w-2xl" />
          <blockquote className={`${cat.quote} border-none p-0`}>
            {page.leadQuote}
          </blockquote>
        </>
      ) : (
        <GoldDivider thickLine className="my-0 max-w-xl lg:max-w-2xl" />
      )}

      {firstBody ? (
        <div className="flex flex-col gap-3">
          <h3 className={cat.label}>{page.essenceLabel || 'L’essence'}</h3>
          <div>{renderBodyParagraphs([firstBody])}</div>
        </div>
      ) : null}

      {otherBodies.length > 0 ? (
        <div className="flex flex-col gap-3">
          <h3 className={cat.label}>{page.profilLabel || 'Profil sensoriel'}</h3>
          <div>{renderBodyParagraphs(otherBodies)}</div>
        </div>
      ) : null}

      {page.footerQuote ? (
        <div className={cat.callout}>
          <p className={cat.label}>{page.calloutLabel || 'Accord du connaisseur'}</p>
          <p className={`${cat.body} mt-4`}>{page.footerQuote}</p>
        </div>
      ) : null}

      {page.footnote ? (
        <div>
          <div className="h-px w-16 bg-white/25 sm:w-20" />
          <p
            className={`${cat.fine} mt-4 normal-case tracking-normal text-white/50 sm:text-xs`}
          >
            {page.footnote}
          </p>
        </div>
      ) : null}

      {page.linkTo ? (
        <Link to={page.linkTo} className={`${cat.cta} mt-2 w-fit`}>
          {page.linkLabel || 'En savoir plus →'}
        </Link>
      ) : null}
    </CatalogueSplitShell>
  );
}
