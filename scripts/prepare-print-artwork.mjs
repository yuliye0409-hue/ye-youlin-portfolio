import { createRequire } from 'node:module';
import { mkdir, readdir, readFile, stat, unlink } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const require = createRequire(import.meta.url);
function loadSharp() {
  const candidates = [
    process.env.SHARP_PATH,
    'sharp',
    'C:/Users/Admin/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp',
  ].filter(Boolean);
  for (const candidate of candidates) {
    try { return require(candidate); } catch {}
  }
  return null;
}

export async function ensurePrintArtwork({ force = false } = {}) {
  const root = fileURLToPath(new URL('../', import.meta.url));
  const list = JSON.parse(await readFile(path.join(root, 'artwork.manifest.json'), 'utf8'));
  const printDir = path.join(root, 'assets', 'print');
  await mkdir(printDir, { recursive: true });

  // Clean up any stale print JPEGs that were removed from artwork.manifest.json
  const activeNames = new Set(list.map(a => `${a.id}.jpg`));
  let removed = 0;
  try {
    const existing = await readdir(printDir);
    for (const file of existing) {
      if (file.endsWith('.jpg') && !activeNames.has(file)) {
        await unlink(path.join(printDir, file));
        removed++;
      }
    }
  } catch {}

  const sharp = loadSharp();
  if (!sharp) {
    console.log('sharp unavailable; skipping print JPEG pre-generation (PDF renderer will fall back to original assets/work files).');
    return { prepared: 0, total: list.length, skipped: list.length, removed };
  }

  let prepared = 0;
  for (const art of list) {
    const srcPath = path.join(root, art.src);
    const outPath = path.join(printDir, `${art.id}.jpg`);
    let needsBuild = force;
    if (!needsBuild) {
      try {
        const [srcStat, outStat] = await Promise.all([stat(srcPath), stat(outPath)]);
        if (srcStat.mtimeMs > outStat.mtimeMs || outStat.size === 0) needsBuild = true;
      } catch {
        needsBuild = true;
      }
    }
    if (needsBuild) {
      const h = Number(art.height) || 1600;
      const isUltraLong = h > 4500;
      const isMediumLong = h > 3500 && h <= 4500;
      const maxWidth = isUltraLong ? 840 : isMediumLong ? 1100 : 1360;
      const quality = isUltraLong ? 74 : isMediumLong ? 78 : 80;
      await sharp(srcPath)
        .resize({ width: maxWidth, withoutEnlargement: true })
        .flatten({ background: '#0d1118' })
        .jpeg({ quality, mozjpeg: true })
        .toFile(outPath);
      prepared++;
    }
  }
  return { prepared, total: list.length, skipped: list.length - prepared, removed };
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  const force = process.argv.includes('--force');
  const result = await ensurePrintArtwork({ force });
  console.log(`Prepared ${result.prepared}/${result.total} print images (${result.skipped} up to date, ${result.removed} stale removed).`);
}
