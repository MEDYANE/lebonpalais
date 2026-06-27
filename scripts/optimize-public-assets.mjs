/**
 * Génère .webp + .avif à côté de chaque PNG/JPEG dans public/ et src/assets/images,
 * et réencode les MP4 (H.264, sans audio, max largeur 1920, faststart).
 *
 * Usage : node scripts/optimize-public-assets.mjs
 * Requis : ffmpeg dans le PATH
 */
import sharp from 'sharp';
import fs from 'fs';
import { readdir } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { spawnSync } from 'child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');

const IMAGE_EXT = new Set(['.png', '.jpg', '.jpeg']);

async function walk(dir, files = []) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const e of entries) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === 'node_modules' || e.name === 'dist') continue;
      await walk(p, files);
    } else files.push(p);
  }
  return files;
}

async function optimizeRasterImage(absPath) {
  const ext = path.extname(absPath).toLowerCase();
  if (!IMAGE_EXT.has(ext)) return;
  const dir = path.dirname(absPath);
  const base = path.basename(absPath, ext);
  const webpPath = path.join(dir, `${base}.webp`);
  const avifPath = path.join(dir, `${base}.avif`);

  await sharp(absPath)
    .rotate()
    .webp({ quality: 82, effort: 6 })
    .toFile(webpPath);
  await sharp(absPath)
    .rotate()
    .avif({ quality: 52, effort: 6 })
    .toFile(avifPath);
  console.log('image:', path.relative(root, absPath));
}

function optimizeMp4Sync(absPath) {
  const tmp = `${absPath}.opt.tmp.mp4`;
  const vf = 'scale=min(1920\\,iw):-2';
  const r = spawnSync(
    'ffmpeg',
    [
      '-y',
      '-i',
      absPath,
      '-an',
      '-c:v',
      'libx264',
      '-crf',
      '26',
      '-preset',
      'medium',
      '-movflags',
      '+faststart',
      '-vf',
      vf,
      tmp,
    ],
    { encoding: 'utf8' }
  );
  if (r.status !== 0 || !fs.existsSync(tmp)) {
    console.warn('ffmpeg skip:', path.relative(root, absPath));
    return;
  }
  const before = fs.statSync(absPath).size;
  const after = fs.statSync(tmp).size;
  if (after < before * 1.02) {
    fs.renameSync(tmp, absPath);
    console.log(
      `video: ${path.relative(root, absPath)} (${(before / 1e6).toFixed(1)} → ${(after / 1e6).toFixed(1)} MB)`
    );
  } else {
    fs.unlinkSync(tmp);
    console.log('video keep (not smaller):', path.relative(root, absPath));
  }
}

async function main() {
  const ffmpegCheck = spawnSync('ffmpeg', ['-version'], { encoding: 'utf8' });
  if (ffmpegCheck.status !== 0) {
    console.error('ffmpeg introuvable. Installez-le (ex. brew install ffmpeg).');
    process.exit(1);
  }

  const publicDir = path.join(root, 'public');
  const assetsDir = path.join(root, 'src', 'assets', 'images');

  const publicFiles = fs.existsSync(publicDir) ? await walk(publicDir) : [];
  const assetFiles = fs.existsSync(assetsDir) ? await walk(assetsDir) : [];

  console.log('— Images (webp + avif) —');
  for (const f of publicFiles) {
    const ext = path.extname(f).toLowerCase();
    if (IMAGE_EXT.has(ext)) await optimizeRasterImage(f);
  }
  for (const f of assetFiles) {
    const ext = path.extname(f).toLowerCase();
    if (IMAGE_EXT.has(ext)) await optimizeRasterImage(f);
  }

  console.log('— Vidéos (MP4) —');
  for (const f of publicFiles) {
    if (path.extname(f).toLowerCase() === '.mp4') optimizeMp4Sync(f);
  }

  console.log('Terminé.');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
