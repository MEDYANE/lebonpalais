import { motion } from 'framer-motion';

const PUBLIC_IMAGES_RE = /^\/images\//;

export function isPublicImageOptimizable(src) {
  return (
    typeof src === 'string' &&
    PUBLIC_IMAGES_RE.test(src) &&
    /\.(png|jpe?g)$/i.test(src)
  );
}

function stripRasterExt(src) {
  return src.replace(/\.(png|jpe?g)$/i, '');
}

/**
 * AVIF + WebP + fallback PNG/JPEG pour tout chemin /images/… (fichiers générés par scripts/optimize-public-assets.mjs).
 */
export function OptimizedImg({
  src,
  alt,
  className,
  loading,
  fetchPriority,
  decoding = 'async',
  ...rest
}) {
  if (!isPublicImageOptimizable(src)) {
    return (
      <img
        src={src}
        alt={alt}
        className={className}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding={decoding}
        {...rest}
      />
    );
  }
  const base = stripRasterExt(src);
  return (
    <picture className="contents">
      <source srcSet={`${base}.avif`} type="image/avif" />
      <source srcSet={`${base}.webp`} type="image/webp" />
      <img
        src={src}
        alt={alt}
        className={className}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding={decoding}
        {...rest}
      />
    </picture>
  );
}

/**
 * Comme OptimizedImg mais avec motion.img (hover, reveal, etc.).
 */
export function OptimizedMotionImg(props) {
  const {
    src,
    alt,
    className,
    loading,
    fetchPriority,
    decoding = 'async',
    ...motionProps
  } = props;

  const imgProps = {
    src,
    alt,
    className,
    loading,
    fetchPriority,
    decoding,
  };

  if (!isPublicImageOptimizable(src)) {
    return <motion.img {...imgProps} {...motionProps} />;
  }

  const base = stripRasterExt(src);
  return (
    <picture className="contents">
      <source srcSet={`${base}.avif`} type="image/avif" />
      <source srcSet={`${base}.webp`} type="image/webp" />
      <motion.img {...imgProps} {...motionProps} />
    </picture>
  );
}

export default OptimizedImg;
