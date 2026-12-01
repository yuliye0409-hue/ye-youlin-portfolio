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
const requestedStyle = styleArg || process.env.PDF_STYLE || 'both';

const targets = requestedStyle === 'both'
  ? ['editorial', 'mobile']
  : [requestedStyle];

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

async function buildOne(browser, style) {
  const isMobile = style === 'mobile';
  const isTech = style === 'tech';
  const viewport = isMobile
    ? { width: 454, height: 806 }
    : { width: 1123, height: 794 };
  // Capture Desktop at 2.2x (~2470px wide) & Mobile at 2x (~908px wide) so stitched JPGs are Retina-sharp
  const page = await browser.newPage({ viewport, deviceScaleFactor: isMobile ? 2 : 2.2 });
  const failures = [];
  page.on('pageerror', error => failures.push(error.message));

  const query = isMobile ? '?export=pdf&style=mobile' : isTech ? '?export=pdf&style=tech' : '?export=pdf';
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
  if (broken) throw new Error(`${broken} images failed to load (${style}).`);

  const defaultName = isMobile
    ? 'yuli-studio-portfolio-2026-mobile.pdf'
    : isTech
      ? 'selected-works-tech.pdf'
      : 'yuli-studio-portfolio-2026.pdf';
  const outName = (targets.length === 1 && process.env.PDF_OUT) ? process.env.PDF_OUT : defaultName;
  const outPdf = path.join(root, 'output', 'pdf', outName);
  await mkdir(path.dirname(outPdf), { recursive: true });

  const pdfOptions = isMobile
    ? { path: outPdf, width: '120mm', height: '213.3mm', printBackground: true, preferCSSPageSize: true, displayHeaderFooter: false, tagged: true }
    : { path: outPdf, format: 'A4', landscape: true, printBackground: true, preferCSSPageSize: true, displayHeaderFooter: false, tagged: true };
  await page.pdf(pdfOptions);

  const pdfStat = await stat(outPdf);

  // Capture each page once at high quality so we can stitch ultra-sharp HD JPGs (<20MB) & optional contact sheet
  const needJpg = !isTech && Boolean(sharp);
  const pageBuffers = [];
  if (needJpg || (renderPreview && sharp)) {
    for (let i = 0; i < count; i++) {
      const buf = await page.locator('.pdf-page').nth(i).screenshot({ type: 'jpeg', quality: 95 });
      pageBuffers.push(buf);
    }
  }

  let outJpgRel = null;
  let jpgSizeMB = null;
  if (needJpg) {
    const outJpgName = outName.replace(/\.pdf$/i, '.jpg');
    const outJpg = path.join(root, 'output', 'pdf', outJpgName);
    const gap = isMobile ? 10 : 16;
    const pad = isMobile ? 14 : 24;
    const aspect = viewport.height / viewport.width;
    // Maximize resolution up to JPEG's 65535px vertical spec ceiling (~2360px wide Desktop, ~686px wide Mobile)
    const targetW = isMobile ? 900 : 2400;
    const maxSafeW = Math.floor((64800 - pad * 2 - (count - 1) * gap) / (count * aspect));
    const pw = Math.min(targetW, maxSafeW);
    const ph = Math.round(pw * aspect);
    const totalH = pad * 2 + count * ph + (count - 1) * gap;
    const composites = [];
    for (let i = 0; i < count; i++) {
      const resized = await sharp(pageBuffers[i])
        .resize(pw, ph, { fit: 'fill', kernel: sharp.kernel.lanczos3 })
        .sharpen({ sigma: 0.45 })
        .toBuffer();
      composites.push({ input: resized, left: pad, top: pad + i * (ph + gap) });
    }
    const baseCanvas = sharp({
      create: {
        width: pw + pad * 2,
        height: totalH,
        channels: 3,
        background: { r: 226, g: 228, b: 233 },
      },
      limitInputPixels: false,
    }).composite(composites);

    // Encode at maximum crispness (4:4:4 chroma for razor-sharp text) while strictly keeping file size <= 19.2 MB
    const profiles = [
      { quality: 94, chromaSubsampling: '4:4:4', mozjpeg: true },
      { quality: 90, chromaSubsampling: '4:4:4', mozjpeg: true },
      { quality: 88, chromaSubsampling: '4:2:0', mozjpeg: true },
      { quality: 84, chromaSubsampling: '4:2:0', mozjpeg: true },
      { quality: 78, chromaSubsampling: '4:2:0', mozjpeg: true },
    ];
    let jpgStat = null;
    for (const opts of profiles) {
      await baseCanvas.clone().jpeg(opts).toFile(outJpg);
      jpgStat = await stat(outJpg);
      if (jpgStat.size <= 19.2 * 1048576) break;
    }
    outJpgRel = `output/pdf/${outJpgName}`;
    jpgSizeMB = Number((jpgStat.size / 1048576).toFixed(2));
  }

  if (renderPreview) {
    await mkdir(path.join(root, 'artifacts'), { recursive: true });
    const prefix = isMobile ? 'mobile-pdf' : isTech ? 'pdf' : 'editorial';
    const sampleIndices = isMobile
      ? [...new Set([0, 1, 2, 3, 4, 5, 13, 27, 36, 41, count - 1])].filter(i => i >= 0 && i < count)
      : [...new Set([0, 1, 2, 3, 4, 11, 21, count - 1])].filter(i => i >= 0 && i < count);
    for (const i of sampleIndices) {
      await page.locator('.pdf-page').nth(i).screenshot({
        path: path.join(root, 'artifacts', `${prefix}-layout-${i + 1}.png`),
      });
    }

    if (sharp) {
      const cols = isMobile ? 6 : 4;
      const rows = Math.ceil(count / cols);
      const tw = isMobile ? 210 : 360;
      const th = isMobile ? 373 : 254;
      const gap = 12;
      const pad = 16;
      const composites = [];
      for (let i = 0; i < count; i++) {
        const buf = pageBuffers[i] || await page.locator('.pdf-page').nth(i).screenshot({ type: 'jpeg', quality: 84 });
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
          background: isTech ? { r: 22, g: 26, b: 34 } : { r: 226, g: 228, b: 233 },
        },
      })
        .composite(composites)
        .jpeg({ quality: 86 })
        .toFile(path.join(root, 'artifacts', `${prefix}-contact-sheet.jpg`));
    }
  }

  const imageCount = await page.locator('.pdf-page img').count();
  await page.close();
  return {
    style,
    pdf: `output/pdf/${outName}`,
    sizeMB: Number((pdfStat.size / 1048576).toFixed(2)),
    jpg: outJpgRel,
    jpgSizeMB,
    pages: count,
    images: imageCount,
    brokenImages: broken,
  };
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
  const results = [];
  for (const style of targets) {
    results.push(await buildOne(browser, style));
  }
  console.log(JSON.stringify(results.length === 1 ? results[0] : results));
} finally {
  if (browser) await browser.close();
  server.kill();
}
