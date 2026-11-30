import { createRequire } from 'node:module';
import { mkdir, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { ensurePrintArtwork } from './prepare-print-artwork.mjs';

const require = createRequire(import.meta.url);

function loadModule(names) {
  for (const name of names.filter(Boolean)) {
    try { return require(name); } catch {}
  }
  return null;
}

const playwright = loadModule([
  process.env.PLAYWRIGHT_PATH,
  'playwright',
  'C:/Users/Admin/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright',
]);
if (!playwright) throw new Error('Playwright not found. Install playwright or set PLAYWRIGHT_PATH.');

const sharp = loadModule([
  process.env.SHARP_PATH,
  'sharp',
  'C:/Users/Admin/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp',
]);

const { chromium } = playwright;
const root = fileURLToPath(new URL('../', import.meta.url));
const port = Number(process.env.PDF_PORT || 4181);
const renderPreview = process.env.PDF_PREVIEW !== '0';
const styleArg = process.argv.find(a => a.startsWith('--style='))?.split('=')[1];
const pdfStyle = styleArg || process.env.PDF_STYLE || 'editorial';
const isEditorial = pdfStyle !== 'tech';

// Automatically sync print artwork for any newly added or updated portfolio images.
await ensurePrintArtwork();

const server = spawn(process.execPath, ['server.mjs'], {
  cwd: root,
  env: { ...process.env, PORT: String(port) },
  stdio: 'ignore',
  windowsHide: true,
});

async function launchBrowser() {
  try {
    return await chromium.launch({ headless: true, channel: 'chrome' });
  } catch {
    return await chromium.launch({ headless: true });
  }
}

let browser;
try {
  let ready = false;
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${port}`);
      if (r.ok) { ready = true; break; }
    } catch {}
    await new Promise(r => setTimeout(r, 150));
  }
  if (!ready) throw new Error('PDF preview server did not become ready.');

  browser = await launchBrowser();
  const page = await browser.newPage({ viewport: { width: 1123, height: 794 }, deviceScaleFactor: 1.5 });
  const failures = [];
  page.on('pageerror', error => failures.push(error.message));

  const query = isEditorial ? '?export=pdf' : '?export=pdf&style=tech';
  await page.goto(`http://127.0.0.1:${port}/${query}`, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => window.portfolioReady === true);
  await page.evaluate(async () => {
    await document.fonts.ready;
    const imgs = [...document.querySelectorAll('.pdf-page img')];
    await Promise.all(imgs.map(img => (
      img.complete
        ? img.decode().catch(() => {})
        : new Promise(resolve => {
            img.addEventListener('load', () => img.decode().catch(() => {}).finally(resolve), { once: true });
            img.addEventListener('error', resolve, { once: true });
          })
    )));
  });

  if (failures.length) throw new Error(failures.join('\n'));
  const count = await page.locator('.pdf-page').count();
  const broken = await page.locator('.pdf-page img').evaluateAll(
    imgs => imgs.filter(i => !i.complete || i.naturalWidth === 0).length
  );
  if (broken) throw new Error(`${broken} images failed to load.`);

  const defaultName = isEditorial ? 'yuli-studio-portfolio-2026.pdf' : 'selected-works-tech.pdf';
  const outName = process.env.PDF_OUT || defaultName;
  const outPdf = path.join(root, 'output', 'pdf', outName);
  await mkdir(path.dirname(outPdf), { recursive: true });
  await page.pdf({
    path: outPdf,
    format: 'A4',
    landscape: true,
    printBackground: true,
    preferCSSPageSize: true,
    displayHeaderFooter: false,
    tagged: true,
  });

  const pdfStat = await stat(outPdf);

  if (renderPreview) {
    await mkdir(path.join(root, 'artifacts'), { recursive: true });
    const prefix = isEditorial ? 'editorial' : 'pdf';
    const sampleIndices = isEditorial
      ? [...new Set([0, 1, 2, 3, 4, 8, 11, 16, 21, 25, 30, 35, count - 1])].filter(i => i >= 0 && i < count)
      : [...new Set([0, 1, 2, 6, 9, 14, 19, 23, 28, 30, 33, count - 1])].filter(i => i >= 0 && i < count);
    for (const i of sampleIndices) {
      await page.locator('.pdf-page').nth(i).screenshot({
        path: path.join(root, 'artifacts', `${prefix}-layout-${i + 1}.png`),
      });
    }

    // Build a full contact sheet of every page when sharp is available
    if (sharp) {
      const cols = 4;
      const rows = Math.ceil(count / cols);
      const tw = 360;
      const th = 254;
      const gap = 14;
      const pad = 18;
      const composites = [];
      for (let i = 0; i < count; i++) {
        const buf = await page.locator('.pdf-page').nth(i).screenshot({ type: 'jpeg', quality: 84 });
        const thumb = await sharp(buf).resize(tw, th, { fit: 'fill' }).toBuffer();
        const col = i % cols;
        const row = Math.floor(i / cols);
        composites.push({ input: thumb, left: pad + col * (tw + gap), top: pad + row * (th + gap) });
      }
      await sharp({
        create: {
          width: pad * 2 + cols * tw + (cols - 1) * gap,
          height: pad * 2 + rows * th + (rows - 1) * gap,
          channels: 3,
          background: isEditorial ? { r: 226, g: 228, b: 233 } : { r: 22, g: 26, b: 34 },
        },
      })
        .composite(composites)
        .jpeg({ quality: 88 })
        .toFile(path.join(root, 'artifacts', `${prefix}-contact-sheet.jpg`));
    }
  }

  console.log(JSON.stringify({
    style: pdfStyle,
    pdf: `output/pdf/${outName}`,
    sizeMB: Number((pdfStat.size / 1048576).toFixed(2)),
    pages: count,
    images: await page.locator('.pdf-page img').count(),
    brokenImages: broken,
  }));
} finally {
  if (browser) await browser.close();
  server.kill();
}
