// Neo-Swiss Klein Blue Editorial PDF edition (v2 — Refined).
// Borrows Image 1's clean Klein Blue + Swiss Grid language with:
// 1. Shenzhen location & restrained compact portrait card
// 2. Authentic official-style vector logos for Hardskill software
// 3. Pure typographic Swiss Directory (no screenshot thumbnails)
// 4. Frameless, full-proportion artwork presentation (no heavy outer boxes)

import { site as resumeProfile } from './site.config.js';

const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[c]));

const e = escapeHtml;
const pad2 = n => String(n).padStart(2, '0');

const icons = {
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.2 4.2"/></svg>`,
  downArrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14m0 0-5-5m5 5 5-5"/></svg>`,
  chevron: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 9.5 12 15l5.5-5.5"/></svg>`,
  user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="8.5" r="3.5"/><path d="M5.5 19.5c1.2-3.2 3.7-4.8 6.5-4.8s5.3 1.6 6.5 4.8"/></svg>`,
  doc: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3.5h7.5L19 8v12.5H7z"/><path d="M14.5 3.5V8H19M10 12h6M10 15.5h4"/></svg>`,
  pen: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 19.5l3.8-.9L18.8 8.1l-2.9-2.9L5.4 15.7z"/><path d="M14 7.1l2.9 2.9"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 6.5 12 13l8.5-6.5"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6.5" y="2.8" width="11" height="18.4" rx="2.2"/><path d="M10.5 17.8h3"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s6.5-5.8 6.5-11a6.5 6.5 0 1 0-13 0c0 5.2 6.5 11 6.5 11z"/><circle cx="12" cy="10" r="2.2"/></svg>`,
  bigArrowSE: `<svg viewBox="0 0 120 120" fill="currentColor" aria-hidden="true"><path d="M22 6 92 76V30h22v84H30V92h46L6 22z"/></svg>`,
  bigArrowNE: `<svg viewBox="0 0 120 120" fill="currentColor" aria-hidden="true"><path d="M6 98 76 28H30V6h84v84H92V44L22 114z"/></svg>`,
  check: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 10.5 8.5 13.5 14.8 7"/></svg>`,
  dot: `<svg viewBox="0 0 20 20" fill="currentColor"><circle cx="10" cy="10" r="3.5"/></svg>`,
};

// Crisp vector brand marks for core design & 3D software
const softwareLogos = [
  {
    name: 'Photoshop',
    svg: `<svg viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="9" fill="#001E36"/>
      <rect x="1.2" y="1.2" width="37.6" height="37.6" rx="7.8" fill="none" stroke="#31A8FF" stroke-opacity=".35" stroke-width="1.2"/>
      <text x="20" y="26.5" text-anchor="middle" fill="#31A8FF" font-family="Poppins,Arial,sans-serif" font-weight="700" font-size="17" letter-spacing="-0.6">Ps</text>
    </svg>`,
  },
  {
    name: 'Illustrator',
    svg: `<svg viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="9" fill="#330000"/>
      <rect x="1.2" y="1.2" width="37.6" height="37.6" rx="7.8" fill="none" stroke="#FF9A00" stroke-opacity=".35" stroke-width="1.2"/>
      <text x="20" y="26.5" text-anchor="middle" fill="#FF9A00" font-family="Poppins,Arial,sans-serif" font-weight="700" font-size="17" letter-spacing="-0.6">Ai</text>
    </svg>`,
  },
  {
    name: 'Figma',
    svg: `<svg viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="9" fill="#1E1E1E"/>
      <g transform="translate(12,7)">
        <path d="M4 0h4v8.67H4A4.33 4.33 0 0 1 4 0Z" fill="#F24E1E"/>
        <path d="M8 0h4a4.33 4.33 0 0 1 0 8.67H8V0Z" fill="#FF7262"/>
        <path d="M4 8.67h4v8.66H4a4.33 4.33 0 0 1 0-8.66Z" fill="#A259FF"/>
        <circle cx="12.33" cy="13" r="4.33" fill="#1ABCFE"/>
        <path d="M4 17.33h4v4.34a4.33 4.33 0 1 1-4-4.34Z" fill="#0ACF83"/>
      </g>
    </svg>`,
  },
  {
    name: 'Blender',
    svg: `<svg viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="9" fill="#FFF7F0"/>
      <rect x="1" y="1" width="38" height="38" rx="8" fill="none" stroke="#EA7600" stroke-opacity=".28" stroke-width="1.2"/>
      <path d="M18.6 10.6c-.7-.5-1.7-.4-2.2.3-.5.7-.4 1.7.3 2.2l3.1 2.3H10.6c-.9 0-1.6.7-1.6 1.6s.7 1.6 1.6 1.6h4.9l-6.1 4.6c-.7.5-.8 1.5-.3 2.2.5.7 1.5.8 2.2.3l4.6-3.5a8.4 8.4 0 1 0 9.6-7.6l-6.9-4Z" fill="#EA7600"/>
      <circle cx="22.8" cy="22.8" r="4.9" fill="#FFFFFF"/>
      <circle cx="22.8" cy="22.8" r="2.8" fill="#265787"/>
    </svg>`,
  },
  {
    name: 'Rhino 3D',
    svg: `<svg viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="9" fill="#18191D"/>
      <path d="M10 26.5c0-6.2 4.6-11.2 10.8-11.2 2.4 0 4.5.7 6.3 2l2.9-3.6c.4-.5 1.2-.2 1.2.4v7.6c0 4.6-3.7 7.8-8.7 7.8H11.5c-.8 0-1.5-.7-1.5-1.5v-1.5Z" fill="#FFFFFF"/>
      <path d="M22.8 18.8h5.2v2.4h-5.2z" fill="#18191D"/>
      <circle cx="22.4" cy="21.4" r="1.4" fill="#1944FF"/>
    </svg>`,
  },
  {
    name: 'KeyShot',
    svg: `<svg viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="9" fill="#0F172A"/>
      <circle cx="20" cy="20" r="11.2" fill="none" stroke="#38BDF8" stroke-width="2.4"/>
      <circle cx="20" cy="20" r="7.2" fill="#0284C7"/>
      <path d="M20 8.8A11.2 11.2 0 0 1 31.2 20H20V8.8Z" fill="#7DD3FC" opacity=".75"/>
      <circle cx="20" cy="20" r="3.4" fill="#FFFFFF"/>
    </svg>`,
  },
  {
    name: 'CorelDRAW',
    svg: `<svg viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="9" fill="#4FA829"/>
      <path d="M20 8.5c-5.4 0-9.2 4.1-9.2 9.4 0 5 4.2 9.7 6.9 12.2h4.6c2.7-2.5 6.9-7.2 6.9-12.2 0-5.3-3.8-9.4-9.2-9.4Z" fill="#FFFFFF"/>
      <path d="M20 8.5c-2.6 0-4.4 4.1-4.4 9.4 0 5 2 9.7 3.4 12.2h2c1.4-2.5 3.4-7.2 3.4-12.2 0-5.3-1.8-9.4-4.4-9.4Z" fill="#4FA829" opacity=".82"/>
      <rect x="17.2" y="31.2" width="5.6" height="2.4" rx="1.2" fill="#FFFFFF"/>
    </svg>`,
  },
  {
    name: 'AI Tools',
    svg: `<svg viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="9" fill="#1944FF"/>
      <path d="M20 9.5 22.8 17.2 30.5 20 22.8 22.8 20 30.5 17.2 22.8 9.5 20 17.2 17.2Z" fill="#FFFFFF"/>
      <circle cx="29.5" cy="11.5" r="2.2" fill="#93C5FD"/>
    </svg>`,
  },
];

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
  if (images.some(a => a.previewCropped || getAspect(a) > 2.15)) return 'long';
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

function printImg(art, cls = '') {
  const primary = `assets/print/${art.id}.jpg`;
  const fallback = art.src || primary;
  return `<img class="${cls}" src="${e(primary)}" data-fallback="${e(fallback)}" onerror="if(this.dataset.fallback&&this.getAttribute('src')!==this.dataset.fallback){this.setAttribute('src',this.dataset.fallback);}" width="${art.width}" height="${art.height}" alt="${e(art.title)}" loading="eager" decoding="async">`;
}

function chunkSquareRemaining(items) {
  const chunks = [];
  let i = 0;
  const n = items.length;
  if (!n) return chunks;
  if (n === 1) return [{ layout: 'single', items }];
  if (n === 2) return [{ layout: 'pair', items }];
  if (n === 3) return [{ layout: 'trio', items }];
  if (n === 4) return [
    { layout: 'pair', items: items.slice(0, 2) },
    { layout: 'pair', items: items.slice(2, 4) },
  ];
  if (n >= 9) {
    const remMod3 = n % 3;
    if (remMod3 === 2) { chunks.push({ layout: 'pair', items: items.slice(0, 2) }); i = 2; }
    else if (remMod3 === 1) {
      chunks.push({ layout: 'pair', items: items.slice(0, 2) });
      chunks.push({ layout: 'pair', items: items.slice(2, 4) });
      i = 4;
    }
    while (i < n) { chunks.push({ layout: 'trio', items: items.slice(i, i + 3) }); i += 3; }
    return chunks;
  }
  while (n - i > 0) {
    const left = n - i;
    if (left === 3) { chunks.push({ layout: 'trio', items: items.slice(i, i + 3) }); i += 3; }
    else { chunks.push({ layout: 'pair', items: items.slice(i, i + 2) }); i += 2; }
  }
  return chunks;
}

function chunkBanners(items) {
  const pages = [];
  const n = items.length;
  if (!n) return pages;
  if (n === 1) return [{ layout: 'banner-hero-1', isFirst: true, items }];
  if (n === 2) return [{ layout: 'banner-hero-2', isFirst: true, items }];
  const firstTake = n === 4 ? 2 : 3;
  pages.push({ layout: firstTake === 3 ? 'banner-hero-3' : 'banner-hero-2', isFirst: true, items: items.slice(0, firstTake) });
  let i = firstTake;
  while (i < n) {
    const left = n - i;
    if (left >= 4 && left !== 5) { pages.push({ layout: 'banner-grid-4', isFirst: false, items: items.slice(i, i + 4) }); i += 4; }
    else if (left === 5) {
      pages.push({ layout: 'banner-grid-3', isFirst: false, items: items.slice(i, i + 3) });
      pages.push({ layout: 'banner-grid-2', isFirst: false, items: items.slice(i + 3, i + 5) });
      i += 5;
    } else if (left === 3) { pages.push({ layout: 'banner-grid-3', isFirst: false, items: items.slice(i, i + 3) }); i += 3; }
    else if (left === 2) { pages.push({ layout: 'banner-grid-2', isFirst: false, items: items.slice(i, i + 2) }); i += 2; }
    else { pages.push({ layout: 'banner-grid-1', isFirst: false, items: items.slice(i, i + 1) }); i += 1; }
  }
  return pages;
}

function chunkPortraits(items) {
  const pages = [];
  const n = items.length;
  if (!n) return pages;
  if (n === 1) return [{ layout: 'portrait-hero-1', isFirst: true, items }];
  if (n % 3 === 0) {
    pages.push({ layout: 'portrait-top-3', isFirst: true, items: items.slice(0, 3) });
    for (let i = 3; i < n; i += 3) pages.push({ layout: 'portrait-grid-3', isFirst: false, items: items.slice(i, i + 3) });
    return pages;
  }
  pages.push({ layout: 'portrait-hero-2', isFirst: true, items: items.slice(0, 2) });
  let i = 2;
  while (i < n) {
    const left = n - i;
    if (left === 2) { pages.push({ layout: 'portrait-grid-2', isFirst: false, items: items.slice(i, i + 2) }); i += 2; }
    else if (left === 4) {
      pages.push({ layout: 'portrait-grid-2', isFirst: false, items: items.slice(i, i + 2) });
      pages.push({ layout: 'portrait-grid-2', isFirst: false, items: items.slice(i + 2, i + 4) });
      i += 4;
    } else { pages.push({ layout: 'portrait-grid-3', isFirst: false, items: items.slice(i, i + 3) }); i += 3; }
  }
  return pages;
}

function renderTopNav(activeTab, pageNo, totalPages) {
  const tabs = [
    { id: 'about', label: 'About me', href: '#ed-about' },
    { id: 'resume', label: 'Resume', href: '#ed-resume' },
    { id: 'work', label: 'Work', href: '#ed-work' },
  ];
  return `<div class="ed-topbar">
    <div class="ed-topbar-left">
      <span class="ed-avatar-dot" aria-hidden="true">Y.</span>
      <nav class="ed-nav-tabs" aria-label="Portfolio sections">
        ${tabs.map(t => `<a class="ed-tab ${activeTab === t.id ? 'is-active' : ''}" href="${t.href}">${t.label}</a>`).join('')}
      </nav>
    </div>
    <div class="ed-topbar-right">
      <span class="ed-pg-badge">${pad2(pageNo)} / ${pad2(totalPages)}</span>
      <span class="ed-icon-circle ${activeTab === 'about' ? 'is-solid' : ''}" aria-hidden="true">${icons.user}</span>
      <span class="ed-icon-circle ${activeTab === 'resume' ? 'is-solid' : ''}" aria-hidden="true">${icons.doc}</span>
      <span class="ed-icon-circle ${activeTab === 'work' ? 'is-solid' : ''}" aria-hidden="true">${icons.pen}</span>
    </div>
  </div>`;
}

// Pure frameless artwork figure: full natural aspect ratio, zero outer box or dark letterbox.
function renderRawArtwork(art, idxInProject, totalInProject, extraClass = '') {
  return `<figure class="ed-art ${extraClass}">
    ${printImg(art, 'ed-art-img')}
    <figcaption class="ed-art-cap">
      <span class="ed-art-idx">${pad2(idxInProject)} / ${pad2(totalInProject)}</span>
      <span>${art.width} × ${art.height} PX</span>
    </figcaption>
  </figure>`;
}

function renderChapterSidebar(project) {
  const shortTitle = project.title.split(' · ')[0];
  const subtitle = project.title.includes(' · ') ? project.title.split(' · ').slice(1).join(' · ') : '';
  return `<aside class="ed-chapter-side">
    <div class="ed-chapter-top">
      <div class="ed-chapter-pills">
        <span class="ed-blue-pill">SERIES ${e(project.number)}</span>
        <span class="ed-outline-pill">${e(project.category)}</span>
      </div>
      <div class="ed-chapter-num">${e(project.number)}</div>
      <h2 class="ed-chapter-title">${e(shortTitle)}</h2>
      ${subtitle ? `<p class="ed-chapter-sub">${e(subtitle)}</p>` : ''}
      <p class="ed-chapter-en">${e(project.english)}</p>
      <p class="ed-chapter-desc">${e(project.description)}</p>
    </div>
    <div class="ed-chapter-bottom">
      <div class="ed-tag-wrap">
        ${(project.tags || []).map((t, i) => `<span class="${i === 0 ? 'ed-tag-blue' : 'ed-tag-line'}">#${e(t)}</span>`).join('')}
      </div>
      <div class="ed-chapter-meta-line">
        <span>VISUALS</span>
        <strong>${pad2(project.images.length)} PLATES · ${formatRatio(project.images[0])}</strong>
      </div>
    </div>
  </aside>`;
}

function renderSectionBar(project, rangeLabel, isFirst = false) {
  const shortTitle = project.title.split(' · ')[0];
  const subtitle = project.title.includes(' · ') ? project.title.split(' · ').slice(1).join(' · ') : '';
  return `<header class="ed-sec-bar">
    <div class="ed-sec-left">
      <span class="ed-blue-pill">${e(project.number)}</span>
      <h2 class="ed-sec-title">${e(shortTitle)}${subtitle ? `<span> · ${e(subtitle)}</span>` : ''}</h2>
      <span class="ed-sec-cat">${e(project.category)}</span>
    </div>
    <div class="ed-sec-right">
      ${isFirst && project.tags?.length ? `<div class="ed-sec-tags">${project.tags.map(t => `<span>#${e(t)}</span>`).join('')}</div>` : ''}
      <span class="ed-range-chip">${e(rangeLabel)}</span>
    </div>
  </header>`;
}

// Frameless long-scroll showcase: complete uninterrupted full page on left + crisp borderless detail strips on right.
function renderLongEditorial(project, art, indexInProject, isFirst) {
  const ratio = getAspect(art);
  const twoSlice = ratio < 3.4;
  const slices = twoSlice
    ? [
        { code: '01', label: '首屏视觉', pos: '50% 0%' },
        { code: '02', label: '页面结构', pos: '50% 100%' },
      ]
    : ratio < 8.0
      ? [
          { code: '01', label: '首屏卖点', pos: '50% 0%' },
          { code: '02', label: '核心表达', pos: '50% 50%' },
          { code: '03', label: '细节场景', pos: '50% 100%' },
        ]
      : [
          { code: '01', label: '首屏卖点', pos: '50% 0%' },
          { code: '02', label: '核心表达', pos: '50% 42%' },
          { code: '03', label: '细节场景', pos: '50% 82%' },
        ];

  return `${renderSectionBar(project, `PLATE ${pad2(indexInProject)} / ${pad2(project.images.length)}`, isFirst)}
  <div class="ed-long-open ${twoSlice ? 'is-two' : 'is-three'}">
    <figure class="ed-long-full">
      <div class="ed-long-label">
        <span class="ed-long-dot"></span>
        <span>FULL PAGE · 100%</span>
      </div>
      <div class="ed-long-full-wrap">
        ${printImg(art, 'ed-long-full-img')}
      </div>
      <figcaption class="ed-art-cap">
        <span class="ed-art-idx">OVERVIEW</span>
        <span>${art.width} × ${art.height}</span>
      </figcaption>
    </figure>
    <div class="ed-long-strips">
      ${slices.map(s => `<figure class="ed-strip">
        <div class="ed-long-label">
          <span class="ed-strip-code">${s.code}</span>
          <span>${s.label}</span>
        </div>
        <div class="ed-strip-media">
          ${printImg(art, 'ed-strip-img').replace('class="ed-strip-img"', `class="ed-strip-img" style="object-position:${s.pos}"`)}
        </div>
      </figure>`).join('')}
    </div>
  </div>`;
}

export function PrintEditorialDocument(site) {
  const projects = (site.projects || []).filter(p => (p.images || []).length > 0);
  const totalArtworks = projects.reduce((sum, p) => sum + p.images.length, 0);
  const edition = site.edition || '2026';
  const portraitSrc = 'assets/profile/ye-youlin-portrait.jpg';
  const experience = resumeProfile.about?.experience || [];
  const metrics = resumeProfile.impact?.metrics || [];

  // Category summary for pure typographic index
  const categorySummary = [];
  for (const p of projects) {
    const found = categorySummary.find(c => c.name === p.category);
    if (found) { found.series += 1; found.works += p.images.length; }
    else categorySummary.push({ name: p.category, series: 1, works: p.images.length });
  }

  // Pass 1: plan all pages so directory page numbers are exact
  const planned = [];
  const tocEntries = [];

  planned.push({ kind: 'cover' });
  planned.push({ kind: 'about', anchorId: 'ed-about' });
  planned.push({ kind: 'resume', anchorId: 'ed-resume' });
  planned.push({ kind: 'index', anchorId: 'ed-work' });

  for (const project of projects) {
    const startPage = planned.length + 1;
    const items = orderedImages(project);
    const type = classifyProject(project);
    tocEntries.push({ project, startPage, count: items.length });

    if (type === 'long') {
      items.forEach((art, idx) => {
        planned.push({
          kind: 'long',
          project,
          art,
          indexInProject: idx + 1,
          isFirst: idx === 0,
          anchorId: idx === 0 ? `ed-chapter-${project.id}` : '',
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
          anchorId: block.isFirst ? `ed-chapter-${project.id}` : '',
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
          anchorId: block.isFirst ? `ed-chapter-${project.id}` : '',
        });
      }
    } else {
      const [hero, ...rest] = items;
      planned.push({
        kind: 'square-hero',
        project,
        art: hero,
        isFirst: true,
        anchorId: `ed-chapter-${project.id}`,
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
        });
      }
    }
  }

  planned.push({ kind: 'outro' });
  const totalPages = planned.length;

  return planned.map((entry, idx) => {
    const pageNo = idx + 1;
    const idAttr = entry.anchorId ? ` id="${e(entry.anchorId)}"` : '';

    if (entry.kind === 'cover') {
      return `<section class="pdf-page ed-page ed-cover-page" data-page="${pageNo}">
        <div class="ed-topbar ed-cover-topbar">
          <div class="ed-topbar-left">
            <span class="ed-avatar-dot" aria-hidden="true">Y.</span>
            <span class="ed-topbar-name">${e(site.name)} · ${e(site.englishName)}</span>
          </div>
          <div class="ed-topbar-right">
            <span class="ed-topbar-subtitle">3C Visual Design Portfolio · Shenzhen</span>
            <span class="ed-icon-plain" aria-hidden="true">${icons.search}</span>
          </div>
        </div>
        <div class="ed-cover-grid">
          <div class="ed-cover-left">
            <div class="ed-cover-studio-tag">
              <span class="ed-blue-pill">${e(site.brandName)}</span>
              <span class="ed-outline-pill">${pad2(projects.length)} SERIES · ${pad2(totalArtworks)} WORKS</span>
            </div>
            <div class="ed-cover-arrow">${icons.bigArrowSE}</div>
            <div class="ed-hashtag-list">
              <div><span>#3D_Rendering</span><span>#Keyboard</span></div>
              <div><span>#Gaming_Mouse</span><span>#Amazon_A+</span></div>
              <div><span>#E-Commerce</span><span>#Brand_Visual</span></div>
              <div><span>#Poster_Design</span><span>#AI_Visual</span></div>
            </div>
          </div>
          <div class="ed-cover-blue-card">
            <div class="ed-blue-top-meta">
              <span>${e(site.role)}</span>
              <span>SHENZHEN · CN</span>
            </div>
            <div class="ed-blue-kinetic" aria-hidden="true">
              <span class="k-row k-1">POR</span>
              <span class="k-row k-2">TFO</span>
              <span class="k-row k-3">LIO</span>
            </div>
            <div class="ed-blue-bottom-row">
              <span class="ed-blue-year">${e(edition)}</span>
              <span class="ed-blue-caption">PRODUCT · VISUAL · SYSTEM</span>
            </div>
          </div>
        </div>
        <div class="ed-cover-bottom">
          <span class="ed-cover-copy">让产品，不止被看见。 — ${e(site.brandName)}</span>
          <a class="ed-see-more" href="#ed-about">
            <span>See More</span>
            <span class="ed-icon-circle" aria-hidden="true">${icons.downArrow}</span>
          </a>
        </div>
      </section>`;
    }

    if (entry.kind === 'about') {
      return `<section class="pdf-page ed-page ed-about-page"${idAttr} data-page="${pageNo}">
        ${renderTopNav('about', pageNo, totalPages)}
        <div class="ed-about-grid">
          <div class="ed-about-left">
            <div class="ed-portrait-compact">
              <img class="ed-portrait-img" src="${e(portraitSrc)}" alt="${e(site.name)}" loading="eager" decoding="async">
              <div class="ed-portrait-scrim"></div>
              <div class="ed-portrait-caption">
                <span>Hello, I'm</span>
                <strong>${e(site.name)} · Youlin</strong>
              </div>
            </div>
            <div class="ed-about-blue-card">
              <div class="ed-loc-badge">${icons.pin}<span>SHENZHEN · 深圳</span></div>
              <div class="ed-philosophy-quote">让产品，<br>不止被看见。</div>
              <p class="ed-philosophy-sub">3C 外设视觉 · 三维渲染 · 跨境品牌体验</p>
            </div>
          </div>

          <div class="ed-about-right">
            <div class="ed-block">
              <div class="ed-block-head">
                <h2>Introduction</h2>
                <span class="ed-icon-circle" aria-hidden="true">${icons.chevron}</span>
              </div>
              <div class="ed-intro-card">
                <div class="ed-intro-top-row">
                  <h3>${e(site.role)} · 坐标深圳</h3>
                  <span class="ed-blue-pill">SHENZHEN, CN</span>
                </div>
                <p>你好，我是${e(site.name)}（${e(site.englishName)}），现坐标深圳。从工业设计本科背景出发，深耕键鼠外设与 3C 消费电子领域，全面统筹跨境电商视觉团队，覆盖 Amazon、独立站官网及多语种站点。擅长以二维视觉、三维产品渲染与 AI 辅助工作流，把产品核心卖点转化为清晰、有辨识度、可高效交付的品牌表达。</p>
                <div class="ed-intro-pills">
                  <span class="ed-tag-blue">产品设计 · 本科</span>
                  <span class="ed-tag-line">3C 硬件与外设</span>
                  <span class="ed-tag-line">2D + 3D + AI 协同</span>
                  <span class="ed-tag-line">设计团队 SOP 建设</span>
                </div>
              </div>
            </div>

            <div class="ed-divider"></div>

            <div class="ed-block">
              <div class="ed-block-head">
                <h2>Get In Touch</h2>
                <span class="ed-icon-circle" aria-hidden="true">${icons.chevron}</span>
              </div>
              <div class="ed-contact-trio">
                <a class="ed-contact-tile is-black" href="mailto:${e(site.email)}">
                  <div class="ed-tile-icon">${icons.mail}</div>
                  <div class="ed-tile-foot">
                    <span>Email</span>
                    <strong>${e(site.email)}</strong>
                  </div>
                </a>
                <div class="ed-contact-tile is-blue">
                  <div class="ed-tile-icon">${icons.phone}</div>
                  <div class="ed-tile-foot">
                    <span>Phone / WeChat</span>
                    <strong>${e(site.phone || '18979956770')}</strong>
                  </div>
                </div>
                <a class="ed-contact-tile is-white" href="https://yuliye0409-hue.github.io/ye-youlin-portfolio/">
                  <div class="ed-tile-monogram">YS</div>
                  <div class="ed-tile-foot">
                    <span>Web Portfolio</span>
                    <strong>yuliye0409-hue.github.io</strong>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>`;
    }

    if (entry.kind === 'resume') {
      const softSkills = [
        { label: '#设计统筹', blue: true },
        { label: '#SOP建设', blue: false },
        { label: '#质量终审', blue: false },
        { label: '#产品思维', blue: false },
        { label: '#团队管理', blue: true },
        { label: '#数据复盘', blue: false },
        { label: '#AI工作流', blue: true },
      ];
      return `<section class="pdf-page ed-page ed-resume-page"${idAttr} data-page="${pageNo}">
        ${renderTopNav('resume', pageNo, totalPages)}
        <div class="ed-resume-cols">
          <div class="ed-resume-col">
            <div class="ed-block-head">
              <h2>Experience</h2>
              <span class="ed-icon-circle" aria-hidden="true">${icons.chevron}</span>
            </div>
            <div class="ed-exp-list">
              ${experience.map(item => {
                const parts = item.date.split('—').map(s => s.trim());
                return `<div class="ed-exp-card">
                  <div class="ed-exp-top">
                    <span class="${item.current ? 'ed-blue-pill' : 'ed-gray-pill'}">${e(item.date)}</span>
                    <span class="ed-exp-status ${item.current ? 'is-live' : ''}" aria-hidden="true">${item.current ? icons.dot : icons.check}</span>
                  </div>
                  <div class="ed-exp-company">${e(item.company)}</div>
                  <div class="ed-exp-role">${e(item.role)}</div>
                  <div class="ed-exp-bar"><span>${e(parts[0] || '')}</span><i></i><span>${e(parts[1] || '')}</span></div>
                </div>`;
              }).join('')}
            </div>
          </div>

          <div class="ed-resume-col ed-resume-mid">
            <div class="ed-mid-block">
              <div class="ed-block-head">
                <h2>Expertise</h2>
                <span class="ed-icon-circle" aria-hidden="true">${icons.chevron}</span>
              </div>
              <p class="ed-expertise-text">3C 外设品牌视觉、Amazon 主图与 A+ 页面、电商详情页、独立站视觉焕新、Blender/Rhino 产品建模渲染、AI 视觉工作流与设计团队 SOP 管理。</p>
            </div>

            <div class="ed-mid-block">
              <div class="ed-block-head">
                <h2>Hardskill</h2>
                <span class="ed-icon-circle" aria-hidden="true">${icons.chevron}</span>
              </div>
              <div class="ed-logo-grid">
                ${softwareLogos.map(tool => `<div class="ed-logo-item">
                  <div class="ed-logo-icon">${tool.svg}</div>
                  <span>${e(tool.name)}</span>
                </div>`).join('')}
              </div>
            </div>

            <div class="ed-mid-block">
              <div class="ed-block-head">
                <h2>Softskill</h2>
                <span class="ed-icon-circle" aria-hidden="true">${icons.chevron}</span>
              </div>
              <div class="ed-softskill-wrap">
                ${softSkills.map(s => `<span class="${s.blue ? 'ed-tag-blue' : 'ed-tag-line'}">${s.label}</span>`).join('')}
              </div>
            </div>
          </div>

          <div class="ed-resume-col">
            <div class="ed-block-head">
              <h2>Education &amp; Impact</h2>
              <span class="ed-icon-circle" aria-hidden="true">${icons.chevron}</span>
            </div>
            <div class="ed-dark-list">
              <div class="ed-dark-card">
                <div class="ed-dark-top">
                  <span class="ed-white-pill">本科 · 工业设计</span>
                  <span class="ed-dark-check" aria-hidden="true">${icons.check}</span>
                </div>
                <div class="ed-dark-sub">江西水利电力大学</div>
                <div class="ed-dark-title">产品设计专业</div>
                <div class="ed-dark-desc">具备工业产品造型、结构与材质理解，奠定 3C 硬件视觉表达基础。</div>
              </div>
              <div class="ed-dark-card is-blue-accent">
                <div class="ed-dark-top">
                  <span class="ed-white-pill">交付提效</span>
                  <span class="ed-dark-check" aria-hidden="true">${icons.check}</span>
                </div>
                <div class="ed-dark-kpi">
                  <div><strong>+${e(metrics[1]?.value || '63.6')}%</strong><span>设计交付效率提升</span></div>
                  <div><strong>+${e(metrics[0]?.value || '89.4')}%</strong><span>运营需求量承接</span></div>
                </div>
                <div class="ed-dark-desc">建立统一需求排期、图片细节规范与多级终审 SOP 闭环。</div>
              </div>
              <div class="ed-dark-card">
                <div class="ed-dark-top">
                  <span class="ed-white-pill">3D + AI 赋能</span>
                  <span class="ed-dark-check" aria-hidden="true">${icons.check}</span>
                </div>
                <div class="ed-dark-kpi">
                  <div><strong>+${e(metrics[2]?.value || '20')}%</strong><span>团队整体人效提升</span></div>
                  <div><strong>+${e(metrics[3]?.value || '0.4')}%</strong><span>单品优化 CRV 提升</span></div>
                </div>
                <div class="ed-dark-desc">推进三维资产复用与 AI 辅助出图落地，稳定支撑跨境上新节奏。</div>
              </div>
            </div>
          </div>
        </div>
      </section>`;
    }

    if (entry.kind === 'index') {
      const dense = tocEntries.length > 10;
      return `<section class="pdf-page ed-page ed-index-page"${idAttr} data-page="${pageNo}">
        ${renderTopNav('work', pageNo, totalPages)}
        <div class="ed-toc-split">
          <div class="ed-toc-left">
            <div class="ed-toc-hero">
              <span class="ed-blue-pill">CONTENTS // ${e(edition)}</span>
              <div class="ed-toc-display">INDEX</div>
              <h2 class="ed-toc-cn">精选作品目录</h2>
              <p class="ed-toc-desc">按 3C 硬件渲染、跨境电商视觉、品牌海报与 AI 视觉探索四大维度梳理，点击目录项可直接跳转对应章节。</p>
            </div>
            <div class="ed-toc-bottom">
              <div class="ed-toc-stats">
                <div class="ed-toc-stat is-blue">
                  <strong>${pad2(projects.length)}</strong>
                  <span>作品系列</span>
                </div>
                <div class="ed-toc-stat is-black">
                  <strong>${pad2(totalArtworks)}</strong>
                  <span>视觉成品</span>
                </div>
              </div>
              <div class="ed-toc-cats">
                ${categorySummary.map(c => `<div><span>${e(c.name)}</span><strong>${pad2(c.series)} 系列 · ${pad2(c.works)} 张</strong></div>`).join('')}
              </div>
            </div>
          </div>

          <div class="ed-toc-right ${dense ? 'is-dense' : ''}">
            <div class="ed-toc-table-head">
              <span>NO.</span>
              <span>COLLECTION / 系列名称</span>
              <span>CATEGORY</span>
              <span class="t-right">COUNT</span>
              <span class="t-right">PAGE</span>
            </div>
            <div class="ed-toc-rows">
              ${tocEntries.map(item => `<a class="ed-toc-row" href="#ed-chapter-${e(item.project.id)}">
                <span class="ed-toc-no">${e(item.project.number)}</span>
                <div class="ed-toc-name">
                  <strong>${e(item.project.title.split(' · ')[0])}</strong>
                  <span>${e(item.project.english)}</span>
                </div>
                <span class="ed-toc-cat-pill">${e(item.project.category)}</span>
                <span class="ed-toc-cnt">${pad2(item.count)} PCS</span>
                <span class="ed-toc-page">P.${pad2(item.startPage)} ↗</span>
              </a>`).join('')}
            </div>
          </div>
        </div>
      </section>`;
    }

    if (entry.kind === 'square-hero') {
      return `<section class="pdf-page ed-page ed-work-page"${idAttr} data-page="${pageNo}">
        ${renderTopNav('work', pageNo, totalPages)}
        <div class="ed-split-open">
          ${renderChapterSidebar(entry.project)}
          <div class="ed-split-raw">
            ${renderRawArtwork(entry.art, 1, entry.project.images.length, 'is-hero-square')}
          </div>
        </div>
      </section>`;
    }

    if (entry.kind === 'square-grid') {
      const endIdx = entry.startIdx + entry.items.length - 1;
      const range = entry.items.length === 1
        ? `PLATE ${pad2(entry.startIdx)} / ${pad2(entry.project.images.length)}`
        : `PLATES ${pad2(entry.startIdx)}–${pad2(endIdx)} / ${pad2(entry.project.images.length)}`;
      return `<section class="pdf-page ed-page ed-work-page" data-page="${pageNo}">
        ${renderTopNav('work', pageNo, totalPages)}
        ${renderSectionBar(entry.project, range, false)}
        <div class="ed-raw-square-grid is-${entry.layout}">
          ${entry.items.map((art, i) => renderRawArtwork(art, entry.startIdx + i, entry.project.images.length)).join('')}
        </div>
      </section>`;
    }

    if (entry.kind === 'banner') {
      const endIdx = entry.startIdx + entry.items.length - 1;
      const range = entry.items.length === 1
        ? `PLATE ${pad2(entry.startIdx)} / ${pad2(entry.project.images.length)}`
        : `PLATES ${pad2(entry.startIdx)}–${pad2(endIdx)} / ${pad2(entry.project.images.length)}`;
      const isThree = entry.layout === 'banner-hero-3' || entry.layout === 'banner-grid-3';
      return `<section class="pdf-page ed-page ed-work-page"${idAttr} data-page="${pageNo}">
        ${renderTopNav('work', pageNo, totalPages)}
        ${renderSectionBar(entry.project, range, entry.isFirst)}
        <div class="ed-raw-banner-stage is-${entry.layout}">
          ${isThree
            ? `<div class="ed-banner-top-row">${renderRawArtwork(entry.items[0], entry.startIdx, entry.project.images.length, 'is-banner-lead')}</div>
               <div class="ed-banner-sub-row">
                 ${renderRawArtwork(entry.items[1], entry.startIdx + 1, entry.project.images.length, 'is-banner-sub')}
                 ${renderRawArtwork(entry.items[2], entry.startIdx + 2, entry.project.images.length, 'is-banner-sub')}
               </div>`
            : entry.items.map((art, i) => renderRawArtwork(art, entry.startIdx + i, entry.project.images.length, 'is-banner-item')).join('')}
        </div>
      </section>`;
    }

    if (entry.kind === 'portrait') {
      const endIdx = entry.startIdx + entry.items.length - 1;
      const range = entry.items.length === 1
        ? `PLATE ${pad2(entry.startIdx)} / ${pad2(entry.project.images.length)}`
        : `PLATES ${pad2(entry.startIdx)}–${pad2(endIdx)} / ${pad2(entry.project.images.length)}`;
      if (entry.layout === 'portrait-hero-2' || entry.layout === 'portrait-hero-1') {
        return `<section class="pdf-page ed-page ed-work-page"${idAttr} data-page="${pageNo}">
          ${renderTopNav('work', pageNo, totalPages)}
          <div class="ed-split-open is-portrait-split">
            ${renderChapterSidebar(entry.project)}
            <div class="ed-raw-portrait-side is-cols-${entry.items.length}">
              ${entry.items.map((art, i) => renderRawArtwork(art, entry.startIdx + i, entry.project.images.length, 'is-portrait-raw')).join('')}
            </div>
          </div>
        </section>`;
      }
      return `<section class="pdf-page ed-page ed-work-page"${idAttr} data-page="${pageNo}">
        ${renderTopNav('work', pageNo, totalPages)}
        ${renderSectionBar(entry.project, range, entry.isFirst)}
        <div class="ed-raw-portrait-grid is-${entry.layout}">
          ${entry.items.map((art, i) => renderRawArtwork(art, entry.startIdx + i, entry.project.images.length, 'is-portrait-raw')).join('')}
        </div>
      </section>`;
    }

    if (entry.kind === 'long') {
      return `<section class="pdf-page ed-page ed-work-page"${idAttr} data-page="${pageNo}">
        ${renderTopNav('work', pageNo, totalPages)}
        ${renderLongEditorial(entry.project, entry.art, entry.indexInProject, entry.isFirst)}
      </section>`;
    }

    // Outro
    return `<section class="pdf-page ed-page ed-outro-page" data-page="${pageNo}">
      ${renderTopNav('about', pageNo, totalPages)}
      <div class="ed-outro-grid">
        <div class="ed-outro-blue">
          <span class="ed-white-pill">SHENZHEN · ${e(edition)}</span>
          <div class="ed-outro-display">THANK<br>YOU.</div>
          <p class="ed-outro-tagline">好设计，从一次沟通开始。<br>期待与你共创更具辨识度的 3C 视觉体验。</p>
        </div>
        <div class="ed-outro-right">
          <div class="ed-outro-top">
            <div class="ed-outro-heading">
              <span class="ed-outline-pill">READY FOR COLLABORATION</span>
              <h2>Get In Touch</h2>
            </div>
            <div class="ed-outro-arrow">${icons.bigArrowNE}</div>
          </div>
          <div class="ed-outro-contacts">
            <a class="ed-contact-tile is-black" href="mailto:${e(site.email)}">
              <div class="ed-tile-icon">${icons.mail}</div>
              <div class="ed-tile-foot"><span>Email</span><strong>${e(site.email)}</strong></div>
            </a>
            <div class="ed-contact-tile is-white">
              <div class="ed-tile-icon is-dark">${icons.phone}</div>
              <div class="ed-tile-foot"><span>Phone / WeChat</span><strong>${e(site.phone || '18979956770')}</strong></div>
            </div>
            <a class="ed-contact-tile is-blue" href="https://yuliye0409-hue.github.io/ye-youlin-portfolio/">
              <div class="ed-tile-monogram is-light">YS</div>
              <div class="ed-tile-foot"><span>Online Portfolio</span><strong>yuliye0409-hue.github.io/ye-youlin-portfolio</strong></div>
            </a>
          </div>
          <div class="ed-outro-meta">
            <span>${e(site.name)} · ${e(site.englishName)} · 深圳</span>
            <span>${pad2(projects.length)} SERIES · ${pad2(totalArtworks)} VISUALS · ${pad2(totalPages)} PAGES</span>
          </div>
        </div>
      </div>
    </section>`;
  }).join('');
}
