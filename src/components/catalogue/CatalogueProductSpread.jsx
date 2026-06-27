import { Link } from 'react-router-dom';
import { GoldDivider } from './CatalogueDecor';
import CatalogueSplitShell from './CatalogueSplitShell';
import { cat } from './catalogueType';

export default function CatalogueProductSpread({ product }) {
  const priceBadge = (
    <div className="absolute bottom-6 right-6 z-10 bg-lux-gold px-6 py-4 text-center shadow-xl sm:bottom-8 sm:right-8 md:px-7 md:py-5">
      <p className={cat.price}>{product.priceMain}</p>
      {product.priceUnit ? (
        <p className={cat.priceUnit}>{product.priceUnit}</p>
      ) : null}
    </div>
  );

  return (
    <CatalogueSplitShell
      ariaLabel={product.title}
      imageSrc={product.image}
      imageAlt={product.title}
      footerRight={priceBadge}
    >
      <header className="flex flex-col gap-3">
        <p className={cat.eyebrow}>{product.categoryLine}</p>
        <p className={cat.deck}>{product.intro}</p>
        <h2 className={`${cat.title} mt-1`}>{product.title}</h2>
        <p className={cat.subtitle}>{product.titleItalic}</p>
      </header>

      <GoldDivider thickLine className="my-0 max-w-xl lg:max-w-2xl" />

      <div className="flex flex-col gap-3">
        <h3 className={cat.label}>L’essence</h3>
        <p className={cat.body}>{product.essence}</p>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className={cat.label}>Profil sensoriel</h3>
        <p className={cat.body}>{product.profil}</p>
      </div>

      <div className={cat.callout}>
        <p className={cat.label}>Accord du connaisseur</p>
        <p className={`${cat.body} mt-4`}>{product.accord}</p>
      </div>

      <div>
        <div className="h-px w-16 bg-white/25 sm:w-20" />
        <p
          className={`${cat.fine} mt-4 normal-case tracking-normal text-white/50 sm:text-xs`}
        >
          {product.servingNote ||
            'Sortir du réfrigérateur 15 min avant de servir'}
        </p>
      </div>

      <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
        <Link to={product.path} className={`${cat.cta} w-fit`}>
          {product.linkLabel ||
            (product.path === '/nous-contacter'
              ? 'Nous contacter →'
              : 'Voir la fiche produit →')}
        </Link>
        {product.secondaryPath ? (
          <Link to={product.secondaryPath} className={`${cat.cta} w-fit`}>
            {product.secondaryLinkLabel || 'Autre déclinaison →'}
          </Link>
        ) : null}
      </div>
    </CatalogueSplitShell>
  );
}
