// Dynamic 3C hardware-style PDF portfolio renderer.
// Automatically adapts to any projects or artworks added to portfolio.config.js / artwork.js.

const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[c]));

const e = escapeHtml;
const pad2 = n => String(n).padStart(2, '0');

function getAspect(art) {
  const w = Number(art?.width) || 1600;
  const h = Number(art?.height) || 1600;
  return h / w;
}

function classifyProject(project) {
  const images = project.images || [];
  if (!images.length) return 'square';
  const ratios = images.map(getAspect);
  const maxRatio = Math.max(...ratios);
  const minRatio = Math.min(...ratios);
  const hasLong = images.some(a => a.previewCropped || getAspect(a) > 2.15);
  if (hasLong) return 'long';
  if (maxRatio <= 0.68) return 'banner';
  if (minRatio >= 1.32) return 'portrait';
  return 'square';
}

function orderedImages(project) {
  const list = [...(project.images || [])];
  if (!project.cover) return list;
  const idx = list.findIndex(a => a.id === project.cover.id);
  if (idx > 0) {
    const [cover] = list.splice(idx, 1);
    list.unshift(cover);
  }
  return list;
}

function formatRatio(art) {
  const w = Number(art?.width) || 1;
  const h = Number(art?.height) || 1;
  const r = w / h;
  if (Math.abs(r - 1) < 0.05) return '1:1';
  if (r > 1) return `${r.toFixed(2)}:1`;
  return `1:${(h / w).toFixed(1)}`;
}

function formatSpecs(project) {
  const imgs = project.images || [];
  if (!imgs.length) return '00 VISUALS';
  const first = imgs[0];
  const sameSize = imgs.every(a => a.width === first.width && a.height === first.height);
  const dim = sameSize ? `${first.width}×${first.height} PX` : `${first.width}W SERIES`;
  return `${pad2(imgs.length)} VISUALS · ${formatRatio(first)} · ${dim}`;
}

function chunkSquareRemaining(items) {
  const chunks = [];
  let i = 0;
  const n = items.length;
  if (n === 0) return chunks;
  if (n === 1) return [{ layout: 'single', items }];
  if (n === 2) return [{ layout: 'pair', items }];
  if (n === 3) return [{ layout: 'trio', items }];
  if (n === 4) return [
    { layout: 'pair', items: items.slice(0, 2) },
    { layout: 'pair', items: items.slice(2, 4) },
  ];
  // For larger collections (>=5), give a spacious 2-up spread first, then clean 3-up/2-up rhythm with zero orphans.
  if (n >= 9) {
    const remMod3 = n % 3;
    if (remMod3 === 2) {
      chunks.push({ layout: 'pair', items: items.slice(0, 2) });
      i = 2;
    } else if (remMod3 === 1) {
      chunks.push({ layout: 'pair', items: items.slice(0, 2) });
      chunks.push({ layout: 'pair', items: items.slice(2, 4) });
      i = 4;
    }
    while (i < n) {
      chunks.push({ layout: 'trio', items: items.slice(i, i + 3) });
      i += 3;
    }
    return chunks;
  }
  // 5..8 items: mix pairs and a closing trio if odd, so zero orphans ever appear.
  while (n - i > 0) {
    const left = n - i;
    if (left === 3) {
      chunks.push({ layout: 'trio', items: items.slice(i, i + 3) });
      i += 3;
    } else {
      chunks.push({ layout: 'pair', items: items.slice(i, i + 2) });
      i += 2;
    }
  }
  return chunks;
}

function chunkBanners(items) {
  const pages = [];
  if (!items.length) return pages;
  const n = items.length;
  // First page: chapter header + 1 full-width hero + 2 secondary (if n >= 3)
  if (n === 1) {
    pages.push({ layout: 'banner-hero-1', isFirst: true, items: items.slice(0, 1) });
    return pages;
  }
  if (n === 2) {
    pages.push({ layout: 'banner-hero-2', isFirst: true, items: items.slice(0, 2) });
    return pages;
  }
  const firstTake = n === 4 ? 2 : 3;
  pages.push({
    layout: firstTake === 3 ? 'banner-hero-3' : 'banner-hero-2',
    isFirst: true,
    items: items.slice(0, firstTake),
  });
  let i = firstTake;
  while (i < n) {
    const left = n - i;
    if (left >= 4 && left !== 5) {
      pages.push({ layout: 'banner-grid-4', isFirst: false, items: items.slice(i, i + 4) });
      i += 4;
    } else if (left === 5) {
      pages.push({ layout: 'banner-grid-3', isFirst: false, items: items.slice(i, i + 3) });
      pages.push({ layout: 'banner-grid-2', isFirst: false, items: items.slice(i + 3, i + 5) });
      i += 5;
    } else if (left === 3) {
      pages.push({ layout: 'banner-grid-3', isFirst: false, items: items.slice(i, i + 3) });
      i += 3;
    } else if (left === 2) {
      pages.push({ layout: 'banner-grid-2', isFirst: false, items: items.slice(i, i + 2) });
      i += 2;
    } else {
      pages.push({ layout: 'banner-grid-1', isFirst: false, items: items.slice(i, i + 1) });
      i += 1;
    }
  }
  return pages;
}

function chunkPortraits(items) {
  const pages = [];
  const n = items.length;
  if (!n) return pages;
  if (n === 1) {
    pages.push({ layout: 'portrait-hero-1', isFirst: true, items });
    return pages;
  }
  if (n % 3 === 0) {
    pages.push({ layout: 'portrait-top-3', isFirst: true, items: items.slice(0, 3) });
    for (let i = 3; i < n; i += 3) {
      pages.push({ layout: 'portrait-grid-3', isFirst: false, items: items.slice(i, i + 3) });
    }
    return pages;
  }
  // n % 3 === 1 or 2 -> Page 1 uses side chapter panel + 2 posters
  pages.push({ layout: 'portrait-hero-2', isFirst: true, items: items.slice(0, 2) });
  let i = 2;
  while (i < n) {
    const left = n - i;
    if (left === 2) {
      pages.push({ layout: 'portrait-grid-2', isFirst: false, items: items.slice(i, i + 2) });
      i += 2;
    } else if (left === 4) {
      pages.push({ layout: 'portrait-grid-2', isFirst: false, items: items.slice(i, i + 2) });
      pages.push({ layout: 'portrait-grid-2', isFirst: false, items: items.slice(i + 2, i + 4) });
      i += 4;
    } else {
      pages.push({ layout: 'portrait-grid-3', isFirst: false, items: items.slice(i, i + 3) });
      i += 3;
    }
  }
  return pages;
}

function pickCoverHero(site) {
  const all = site.artwork || [];
  // Prefer a sleek dark hardware widescreen render for the flagship 3C cover
  const preferred = all.find(a => a.id === 'campaign-banners-16')
    || all.find(a => a.id === 'campaign-banners-19')
    || all.find(a => getAspect(a) < 0.65)
    || site.projects?.[0]?.cover
    || all[0];
  return preferred;
}

function pickCoverPreviews(site, heroId) {
  const picks = [];
  for (const p of (site.projects || [])) {
    if (p.cover && p.cover.id !== heroId && getAspect(p.cover) <= 1.3) {
      picks.push({ project: p, art: p.cover });
    }
    if (picks.length >= 3) break;
  }
  return picks;
}

function printImg(art, cls = '') {
  const primary = `assets/print/${art.id}.jpg`;
  const fallback = art.src || primary;
  return `<img class="${cls}" src="${e(primary)}" data-fallback="${e(fallback)}" onerror="if(this.dataset.fallback&&this.getAttribute('src')!==this.dataset.fallback){this.setAttribute('src',this.dataset.fallback);}" width="${art.width}" height="${art.height}" alt="${e(art.title)}" loading="eager" decoding="async">`;
}

function renderPlate(art, idxInProject, totalInProject, extraClass = '') {
  return `<figure class="pdf-plate ${extraClass}">
    <div class="pdf-plate-frame">
      <span class="pdf-tick pdf-tick-tl" aria-hidden="true"></span>
      <span class="pdf-tick pdf-tick-br" aria-hidden="true"></span>
      ${printImg(art, 'pdf-plate-img')}
    </div>
    <figcaption class="pdf-plate-meta">
      <span class="pdf-mono">PLATE ${pad2(idxInProject)} / ${pad2(totalInProject)}</span>
      <span class="pdf-mono pdf-meta-dim">${art.width} × ${art.height} PX · ${formatRatio(art)}</span>
    </figcaption>
  </figure>`;
}

function renderChapterSidebar(project) {
  const shortTitle = project.title.split(' · ')[0];
  const subtitle = project.title.includes(' · ') ? project.title.split(' · ').slice(1).join(' · ') : '';
  return `<aside class="pdf-chapter-panel">
    <div class="pdf-chapter-top">
      <div class="pdf-chapter-code">
        <span class="pdf-chapter-num">${e(project.number)}</span>
        <span class="pdf-badge">${e(project.category)}</span>
      </div>
      <div class="pdf-accent-bar" aria-hidden="true"></div>
      <p class="pdf-en-tag">${e(project.english)}</p>
      <h2 class="pdf-chapter-title">${e(shortTitle)}</h2>
      ${subtitle ? `<p class="pdf-chapter-sub">${e(subtitle)}</p>` : ''}
      <p class="pdf-chapter-desc">${e(project.description)}</p>
    </div>
    <div class="pdf-chapter-foot">
      <div class="pdf-tags">
        ${(project.tags || []).map(t => `<span>${e(t)}</span>`).join('')}
      </div>
      <div class="pdf-spec-box">
        <div><span>COLLECTION</span><strong>SERIES ${e(project.number)}</strong></div>
        <div><span>SPECIFICATION</span><strong>${e(formatSpecs(project))}</strong></div>
      </div>
    </div>
  </aside>`;
}

function renderProjectHeader(project, rangeLabel, isFirst = false) {
  const shortTitle = project.title.split(' · ')[0];
  const subtitle = project.title.includes(' · ') ? project.title.split(' · ').slice(1).join(' · ') : project.description;
  return `<header class="pdf-sec-head ${isFirst ? 'is-chapter-head' : ''}">
    <div class="pdf-sec-head-left">
      <span class="pdf-sec-num">${e(project.number)}</span>
      <div class="pdf-sec-titles">
        <div class="pdf-sec-eyebrow">
          <span>${e(project.category)}</span>
          <span class="pdf-dot-sep" aria-hidden="true">·</span>
          <span>${e(project.english)}</span>
        </div>
        <h2>${e(shortTitle)}${subtitle ? `<span class="pdf-sec-sub"> / ${e(subtitle)}</span>` : ''}</h2>
      </div>
    </div>
    <div class="pdf-sec-head-right">
      ${isFirst && project.tags?.length ? `<div class="pdf-head-tags">${project.tags.map(t => `<span>${e(t)}</span>`).join('')}</div>` : ''}
      <span class="pdf-range-pill pdf-mono">${e(rangeLabel)}</span>
    </div>
  </header>`;
}

function renderLongShowcase(project, art, indexInProject, isFirst) {
  const ratio = getAspect(art);
  const twoSlice = ratio < 3.4;
  const slices = twoSlice
    ? [
        { code: '01', label: 'ABOVE THE FOLD / 首屏视觉', pos: '50% 0%' },
        { code: '02', label: 'GRID & SYSTEM / 页面结构', pos: '50% 100%' },
      ]
    : ratio < 8.0
      ? [
          { code: '01', label: 'HERO VISUAL / 首屏卖点', pos: '50% 0%' },
          { code: '02', label: 'CORE FEATURES / 核心表达', pos: '50% 50%' },
          { code: '03', label: 'DETAIL & SCENE / 细节场景', pos: '50% 100%' },
        ]
      : [
          { code: '01', label: 'HERO VISUAL / 首屏卖点', pos: '50% 0%' },
          { code: '02', label: 'CORE FEATURES / 核心表达', pos: '50% 42%' },
          { code: '03', label: 'DETAIL & SCENE / 细节场景', pos: '50% 82%' },
        ];

  const header = renderProjectHeader(
    project,
    `PLATE ${pad2(indexInProject)} / ${pad2(project.images.length)}`,
    isFirst
  );

  return `${header}
  <div class="pdf-long-stage ${twoSlice ? 'is-two-slice' : 'is-three-slice'}">
    <div class="pdf-long-rail">
      <div class="pdf-rail-head">
        <span class="pdf-mono">FULL SCROLL</span>
        <span class="pdf-mono pdf-cyan">100%</span>
      </div>
      <div class="pdf-rail-body">
        <div class="pdf-rail-ruler" aria-hidden="true">
          <span>00%</span><span>50%</span><span>100%</span>
        </div>
        <div class="pdf-rail-img-wrap">
          ${printImg(art, 'pdf-rail-img')}
        </div>
      </div>
      <div class="pdf-rail-foot pdf-mono">
        <span>${art.width}×${art.height} PX</span>
        <span>${formatRatio(art)}</span>
      </div>
    </div>
    <div class="pdf-long-slices">
      ${slices.map(slice => `<figure class="pdf-slice-card">
        <div class="pdf-slice-bar">
          <span class="pdf-mono pdf-cyan">${slice.code}</span>
          <span class="pdf-slice-label">${slice.label}</span>
          <span class="pdf-slice-dots" aria-hidden="true"><i></i><i></i><i></i></span>
        </div>
        <div class="pdf-slice-viewport">
          ${printImg(art, 'pdf-slice-img')}
        </div>
      </figure>`.replace('class="pdf-slice-img"', `class="pdf-slice-img" style="object-position:${slice.pos}"`)).join('')}
    </div>
  </div>`;
}

export function PrintDocument(site) {
  const projects = (site.projects || []).filter(p => (p.images || []).length > 0);
  const totalArtworks = projects.reduce((sum, p) => sum + p.images.length, 0);
  const coverHero = pickCoverHero(site);
  const coverPreviews = pickCoverPreviews(site, coverHero?.id);

  // Pass 1: plan all pages so Table of Contents has exact starting page numbers & total pages.
  const planned = [];
  const tocEntries = [];

  // Page 1: Cover
  planned.push({ kind: 'cover', breadcrumb: 'COVER // EDITION ' + (site.edition || '2026') });

  // Page 2: Overview & Auto-Synced Contents
  planned.push({ kind: 'overview', breadcrumb: '00 // PROFILE & INDEX' });

  for (const project of projects) {
    const startPage = planned.length + 1;
    const items = orderedImages(project);
    const type = classifyProject(project);
    tocEntries.push({
      project,
      startPage,
      count: items.length,
    });

    const breadcrumb = `${project.number} // ${project.title.split(' · ')[0]}`;

    if (type === 'long') {
      items.forEach((art, idx) => {
        planned.push({
          kind: 'long',
          project,
          art,
          indexInProject: idx + 1,
          isFirst: idx === 0,
          anchorId: idx === 0 ? `pdf-chapter-${project.id}` : '',
          breadcrumb,
        });
      });
    } else if (type === 'banner') {
      let cursor = 1;
      for (const block of chunkBanners(items)) {
        const startIdx = cursor;
        cursor += block.items.length;
        planned.push({
          kind: 'banner',
          project,
          layout: block.layout,
          isFirst: block.isFirst,
          items: block.items,
          startIdx,
          anchorId: block.isFirst ? `pdf-chapter-${project.id}` : '',
          breadcrumb,
        });
      }
    } else if (type === 'portrait') {
      let cursor = 1;
      for (const block of chunkPortraits(items)) {
        const startIdx = cursor;
        cursor += block.items.length;
        planned.push({
          kind: 'portrait',
          project,
          layout: block.layout,
          isFirst: block.isFirst,
          items: block.items,
          startIdx,
          anchorId: block.isFirst ? `pdf-chapter-${project.id}` : '',
          breadcrumb,
        });
      }
    } else {
      // Square / 3D Product Renders: Page 1 = Chapter Split + Flagship Cover, then balanced pairs/trios.
      const [hero, ...rest] = items;
      planned.push({
        kind: 'square-hero',
        project,
        art: hero,
        isFirst: true,
        anchorId: `pdf-chapter-${project.id}`,
        breadcrumb,
      });
      let cursor = 2;
      for (const block of chunkSquareRemaining(rest)) {
        const startIdx = cursor;
        cursor += block.items.length;
        planned.push({
          kind: 'square-grid',
          project,
          layout: block.layout,
          items: block.items,
          startIdx,
          breadcrumb,
        });
      }
    }
  }

  // Final Page: Outro
  planned.push({ kind: 'outro', breadcrumb: 'END // COLLABORATION' });

  const totalPages = planned.length;
  const edition = site.edition || String(new Date().getFullYear());
  const portfolioUrl = 'https://yuliye0409-hue.github.io/ye-youlin-portfolio/';

  const wrapPage = (pageNo, content, cls = '', breadcrumb = '', anchorId = '') => {
    const pct = ((pageNo / totalPages) * 100).toFixed(1);
    const idAttr = anchorId ? ` id="${e(anchorId)}"` : '';
    return `<section class="pdf-page ${cls}"${idAttr} data-page="${pageNo}">
      <div class="pdf-chrome-top">
        <div class="pdf-chrome-brand">
          <span class="pdf-brand-mark">${e(site.brandName || 'Yuli Studio')}</span>
          <span class="pdf-chrome-sep">/</span>
          <span>3C VISUAL PORTFOLIO</span>
        </div>
        <div class="pdf-chrome-center pdf-mono">${e(breadcrumb)}</div>
        <div class="pdf-chrome-right pdf-mono">
          <span>EDITION ${e(edition)}</span>
          <span class="pdf-status-dot" aria-hidden="true"></span>
        </div>
      </div>
      <div class="pdf-stage">${content}</div>
      <div class="pdf-chrome-bottom">
        <span class="pdf-mono">${e(site.englishName || 'YE YOULIN')} · 3C PRODUCT &amp; VISUAL SYSTEM</span>
        <div class="pdf-progress-track" aria-hidden="true"><span style="width:${pct}%"></span></div>
        <span class="pdf-counter pdf-mono"><strong>${pad2(pageNo)}</strong> / ${pad2(totalPages)}</span>
      </div>
    </section>`;
  };

  // Pass 2: Render HTML for every planned page.
  return planned.map((entry, idx) => {
    const pageNo = idx + 1;

    if (entry.kind === 'cover') {
      const coverHtml = `
        <div class="pdf-cover-bg">
          ${coverHero ? printImg(coverHero, 'pdf-cover-hero-img') : ''}
          <div class="pdf-cover-scrim"></div>
          <div class="pdf-grid-overlay" aria-hidden="true"></div>
        </div>
        <div class="pdf-cover-inner">
          <div class="pdf-cover-main">
            <div class="pdf-cover-kicker pdf-mono">
              <span class="pdf-status-dot" aria-hidden="true"></span>
              <span>3C HARDWARE · E-COMMERCE VISUAL · 3D &amp; AI</span>
            </div>
            <h1 class="pdf-cover-title">让产品，<br><span>不止被看见。</span></h1>
            <p class="pdf-cover-en">PRECISION VISUAL ARCHITECTURE FOR PERIPHERALS &amp; GLOBAL BRANDS</p>
            <div class="pdf-cover-author">
              <strong>${e(site.name)}</strong>
              <span>${e(site.englishName)}</span>
              <span class="pdf-dot-sep">·</span>
              <span>${e(site.role)}</span>
            </div>
          </div>
          ${coverPreviews.length ? `<div class="pdf-cover-strip" aria-hidden="true">
            ${coverPreviews.map((item, i) => `<div class="pdf-cover-thumb">
              <span class="pdf-mono">0${i + 1}</span>
              ${printImg(item.art, '')}
            </div>`).join('')}
          </div>` : ''}
        </div>
        <div class="pdf-cover-specs">
          <div><span class="pdf-mono">01 / ARCHIVE</span><strong>${pad2(projects.length)} SERIES · ${pad2(totalArtworks)} VISUALS</strong></div>
          <div><span class="pdf-mono">02 / DISCIPLINE</span><strong>3D RENDER · AMAZON A+ · BRAND</strong></div>
          <div><span class="pdf-mono">03 / PIPELINE</span><strong>BLENDER · RHINO · PS · AI</strong></div>
          <div><span class="pdf-mono">04 / EDITION</span><strong>PORTFOLIO ${e(edition)}</strong></div>
        </div>`;
      return wrapPage(pageNo, coverHtml, 'pdf-cover-page', entry.breadcrumb);
    }

    if (entry.kind === 'overview') {
      const denseToc = tocEntries.length > 9;
      const overviewHtml = `<div class="pdf-overview-grid">
        <div class="pdf-overview-left">
          <div class="pdf-kicker-line pdf-mono"><span class="pdf-cyan">00</span> // BEHIND THE DESIGN</div>
          <h2 class="pdf-overview-title">懂产品的细节，<br><span>也懂视觉的分寸。</span></h2>
          <p class="pdf-overview-bio">你好，我是${e(site.name)}，现任${e(site.role)}。从工业设计出发，聚焦键鼠外设与 3C 消费电子领域，以二维视觉、三维渲染与 AI 辅助协同，构建从单品卖点到全球化品牌体验的完整视觉体系。</p>
          <div class="pdf-kpi-grid">
            <div class="pdf-kpi-card">
              <span class="pdf-mono">COLLECTIONS</span>
              <strong>${pad2(projects.length)}</strong>
              <small>精选作品系列</small>
            </div>
            <div class="pdf-kpi-card">
              <span class="pdf-mono">DELIVERABLES</span>
              <strong>${pad2(totalArtworks)}</strong>
              <small>高精视觉作品</small>
            </div>
            <div class="pdf-kpi-card">
              <span class="pdf-mono">EFFICIENCY</span>
              <strong>+63.6<em>%</em></strong>
              <small>交付效率 · SOP 协同</small>
            </div>
            <div class="pdf-kpi-card">
              <span class="pdf-mono">WORKFLOW</span>
              <strong class="is-text">2D / 3D / AI</strong>
              <small>全链路视觉赋能</small>
            </div>
          </div>
          <div class="pdf-cap-list">
            <div><span class="pdf-mono pdf-cyan">01</span><strong>品牌与电商视觉</strong><span class="pdf-mono pdf-cap-tags">AMAZON A+ · 详情页 · 独立站</span></div>
            <div><span class="pdf-mono pdf-cyan">02</span><strong>三维建模与渲染</strong><span class="pdf-mono pdf-cap-tags">BLENDER · RHINO · KEYSHOT</span></div>
            <div><span class="pdf-mono pdf-cyan">03</span><strong>团队协同与 AI 提效</strong><span class="pdf-mono pdf-cap-tags">SOP 规范 · 终审 · AI WORKFLOW</span></div>
          </div>
        </div>
        <div class="pdf-overview-right">
          <div class="pdf-toc-panel ${denseToc ? 'is-dense' : ''}">
            <div class="pdf-toc-head">
              <div>
                <span class="pdf-mono pdf-cyan">INDEX</span>
                <h3>精选作品目录</h3>
              </div>
              <span class="pdf-mono pdf-toc-note">${pad2(projects.length)} SERIES / ${pad2(totalPages)} PAGES</span>
            </div>
            <div class="pdf-toc-list">
              ${tocEntries.map(item => `<a class="pdf-toc-row" href="#pdf-chapter-${e(item.project.id)}">
                <span class="pdf-toc-num pdf-mono">${e(item.project.number)}</span>
                <div class="pdf-toc-info">
                  <strong>${e(item.project.title.split(' · ')[0])}</strong>
                  <span>${e(item.project.english)}</span>
                </div>
                <span class="pdf-toc-cat">${e(item.project.category)}</span>
                <span class="pdf-toc-cnt pdf-mono">${pad2(item.count)} PCS</span>
                <span class="pdf-toc-pg pdf-mono">P.${pad2(item.startPage)}</span>
              </a>`).join('')}
            </div>
          </div>
        </div>
      </div>`;
      return wrapPage(pageNo, overviewHtml, 'pdf-overview-page', entry.breadcrumb);
    }

    if (entry.kind === 'square-hero') {
      const html = `<div class="pdf-split-stage">
        ${renderChapterSidebar(entry.project)}
        <div class="pdf-split-media">
          ${renderPlate(entry.art, 1, entry.project.images.length, 'pdf-plate-hero')}
        </div>
      </div>`;
      return wrapPage(pageNo, html, 'pdf-work-page', entry.breadcrumb, entry.anchorId);
    }

    if (entry.kind === 'square-grid') {
      const endIdx = entry.startIdx + entry.items.length - 1;
      const range = entry.items.length === 1
        ? `PLATE ${pad2(entry.startIdx)} / ${pad2(entry.project.images.length)}`
        : `PLATES ${pad2(entry.startIdx)}–${pad2(endIdx)} / ${pad2(entry.project.images.length)}`;
      const html = `${renderProjectHeader(entry.project, range, false)}
        <div class="pdf-square-grid is-${entry.layout}">
          ${entry.items.map((art, i) => renderPlate(art, entry.startIdx + i, entry.project.images.length)).join('')}
        </div>`;
      return wrapPage(pageNo, html, 'pdf-work-page', entry.breadcrumb);
    }

    if (entry.kind === 'banner') {
      const endIdx = entry.startIdx + entry.items.length - 1;
      const range = entry.items.length === 1
        ? `PLATE ${pad2(entry.startIdx)} / ${pad2(entry.project.images.length)}`
        : `PLATES ${pad2(entry.startIdx)}–${pad2(endIdx)} / ${pad2(entry.project.images.length)}`;
      const html = `${renderProjectHeader(entry.project, range, entry.isFirst)}
        <div class="pdf-banner-grid is-${entry.layout}">
          ${entry.items.map((art, i) => renderPlate(art, entry.startIdx + i, entry.project.images.length, i === 0 && (entry.layout === 'banner-hero-3' || entry.layout === 'banner-grid-3') ? 'is-span-2' : '')).join('')}
        </div>`;
      return wrapPage(pageNo, html, 'pdf-work-page', entry.breadcrumb, entry.anchorId);
    }

    if (entry.kind === 'portrait') {
      const endIdx = entry.startIdx + entry.items.length - 1;
      const range = entry.items.length === 1
        ? `PLATE ${pad2(entry.startIdx)} / ${pad2(entry.project.images.length)}`
        : `PLATES ${pad2(entry.startIdx)}–${pad2(endIdx)} / ${pad2(entry.project.images.length)}`;
      if (entry.layout === 'portrait-hero-2' || entry.layout === 'portrait-hero-1') {
        const html = `<div class="pdf-split-stage is-portrait-split">
          ${renderChapterSidebar(entry.project)}
          <div class="pdf-portrait-side-grid is-cols-${entry.items.length}">
            ${entry.items.map((art, i) => renderPlate(art, entry.startIdx + i, entry.project.images.length)).join('')}
          </div>
        </div>`;
        return wrapPage(pageNo, html, 'pdf-work-page', entry.breadcrumb, entry.anchorId);
      }
      const html = `${renderProjectHeader(entry.project, range, entry.isFirst)}
        <div class="pdf-portrait-grid is-${entry.layout}">
          ${entry.items.map((art, i) => renderPlate(art, entry.startIdx + i, entry.project.images.length)).join('')}
        </div>`;
      return wrapPage(pageNo, html, 'pdf-work-page', entry.breadcrumb, entry.anchorId);
    }

    if (entry.kind === 'long') {
      const html = renderLongShowcase(entry.project, entry.art, entry.indexInProject, entry.isFirst);
      return wrapPage(pageNo, html, 'pdf-work-page pdf-long-page', entry.breadcrumb, entry.anchorId);
    }

    // Outro
    const outroHtml = `
      <div class="pdf-grid-overlay" aria-hidden="true"></div>
      <div class="pdf-outro-layout">
        <div class="pdf-outro-left">
          <div class="pdf-kicker-line pdf-mono"><span class="pdf-cyan">END</span> // THE NEXT GOOD IDEA</div>
          <h2 class="pdf-outro-title">好设计，<br><span>从一次沟通开始。</span></h2>
          <p class="pdf-outro-sub">期待与你探讨 3C 硬件视觉、跨境品牌体验与三维数字化工作流。</p>
          <div class="pdf-outro-contacts">
            <a class="pdf-contact-row" href="mailto:${e(site.email)}">
              <span class="pdf-mono">EMAIL</span>
              <strong>${e(site.email)} ↗</strong>
            </a>
            ${site.phone ? `<div class="pdf-contact-row">
              <span class="pdf-mono">PHONE</span>
              <strong>${e(site.phone)}</strong>
            </div>` : ''}
            <a class="pdf-contact-row" href="${e(portfolioUrl)}">
              <span class="pdf-mono">WEB PORTFOLIO</span>
              <strong>yuliye0409-hue.github.io/ye-youlin-portfolio ↗</strong>
            </a>
          </div>
        </div>
        <div class="pdf-outro-card">
          <div class="pdf-outro-card-top">
            <span class="pdf-mono pdf-cyan">SPEC CARD // ${e(edition)}</span>
            <span class="pdf-status-dot" aria-hidden="true"></span>
          </div>
          <div class="pdf-outro-brand">${e(site.brandName || 'Yuli Studio')}</div>
          <div class="pdf-outro-person">${e(site.name)} · ${e(site.englishName)}</div>
          <div class="pdf-outro-role">${e(site.role)}</div>
          <div class="pdf-outro-metrics">
            <div><span class="pdf-mono">SERIES</span><strong>${pad2(projects.length)}</strong></div>
            <div><span class="pdf-mono">VISUALS</span><strong>${pad2(totalArtworks)}</strong></div>
            <div><span class="pdf-mono">PAGES</span><strong>${pad2(totalPages)}</strong></div>
          </div>
          <div class="pdf-outro-foot pdf-mono">PRODUCT · VISUAL · SYSTEM · ${e(edition)}</div>
        </div>
      </div>`;
    return wrapPage(pageNo, outroHtml, 'pdf-outro-page', entry.breadcrumb);
  }).join('');
}
