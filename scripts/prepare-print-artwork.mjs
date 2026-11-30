import { createRequire } from 'node:module';
import { mkdir, readFile, stat } from 'node:fs/promises';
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

  const sharp = loadSharp();
  if (!sharp) {
    console.log('sharp unavailable; skipping print JPEG pre-generation (PDF renderer will fall back to original assets/work files).');
    return { prepared: 0, total: list.length, skipped: list.length };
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
      await sharp(srcPath)
        .flatten({ background: '#0d1118' })
        .jpeg({ quality: 88, mozjpeg: true })
        .toFile(outPath);
      prepared++;
    }
  }
  return { prepared, total: list.length, skipped: list.length - prepared };
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  const force = process.argv.includes('--force');
  const result = await ensurePrintArtwork({ force });
  console.log(`Prepared ${result.prepared}/${result.total} print images (${result.skipped} up to date).`);
}
