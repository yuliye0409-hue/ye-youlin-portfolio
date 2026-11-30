// Mobile 9:16 Vertical Edition of the Neo-Swiss Klein Blue Portfolio PDF.
// Zero box-shadow / zero alpha / zero SoftMask for 100% iOS PDFKit & WeChat parity.
// Data-driven from portfolio.config.js & site.config.js; auto-syncs future works.

import { site as resumeProfile } from './site.config.js';

const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[c]));

const e = escapeHtml;
const pad2 = n => String(n).padStart(2, '0');

const icons = {
  downArrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14m0 0-5-5m5 5 5-5"/></svg>`,
  chevron: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 9.5 12 15l5.5-5.5"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 6.5 12 13l8.5-6.5"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6.5" y="2.8" width="11" height="18.4" rx="2.2"/><path d="M10.5 17.8h3"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s6.5-5.8 6.5-11a6.5 6.5 0 1 0-13 0c0 5.2 6.5 11 6.5 11z"/><circle cx="12" cy="10" r="2.2"/></svg>`,
  bigArrowSE: `<svg viewBox="0 0 120 120" fill="currentColor" aria-hidden="true"><path d="M22 6 92 76V30h22v84H30V92h46L6 22z"/></svg>`,
  check: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 10.5 8.5 13.5 14.8 7"/></svg>`,
  dot: `<svg viewBox="0 0 20 20" fill="currentColor"><circle cx="10" cy="10" r="3.5"/></svg>`,
};

// 100% opaque solid-hex software vector logos (zero stroke-opacity/opacity)
const softwareLogos = [
  { name: 'Photoshop', svg: `<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="9" fill="#001E36"/><rect x="1.2" y="1.2" width="37.6" height="37.6" rx="7.8" fill="none" stroke="#14588a" stroke-width="1.2"/><text x="20" y="26.5" text-anchor="middle" fill="#31A8FF" font-family="Poppins,Arial,sans-serif" font-weight="700" font-size="17" letter-spacing="-0.6">Ps</text></svg>` },
  { name: 'Illustrator', svg: `<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="9" fill="#330000"/><rect x="1.2" y="1.2" width="37.6" height="37.6" rx="7.8" fill="none" stroke="#7a3e00" stroke-width="1.2"/><text x="20" y="26.5" text-anchor="middle" fill="#FF9A00" font-family="Poppins,Arial,sans-serif" font-weight="700" font-size="17" letter-spacing="-0.6">Ai</text></svg>` },
  { name: 'Figma', svg: `<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="9" fill="#1E1E1E"/><g transform="translate(12,7)"><path d="M4 0h4v8.67H4A4.33 4.33 0 0 1 4 0Z" fill="#F24E1E"/><path d="M8 0h4a4.33 4.33 0 0 1 0 8.67H8V0Z" fill="#FF7262"/><path d="M4 8.67h4v8.66H4a4.33 4.33 0 0 1 0-8.66Z" fill="#A259FF"/><circle cx="12.33" cy="13" r="4.33" fill="#1ABCFE"/><path d="M4 17.33h4v4.34a4.33 4.33 0 1 1-4-4.34Z" fill="#0ACF83"/></g></svg>` },
  { name: 'Blender', svg: `<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="9" fill="#FFF7F0"/><rect x="1" y="1" width="38" height="38" rx="8" fill="none" stroke="#f5cfb0" stroke-width="1.2"/><path d="M18.6 10.6c-.7-.5-1.7-.4-2.2.3-.5.7-.4 1.7.3 2.2l3.1 2.3H10.6c-.9 0-1.6.7-1.6 1.6s.7 1.6 1.6 1.6h4.9l-6.1 4.6c-.7.5-.8 1.5-.3 2.2.5.7 1.5.8 2.2.3l4.6-3.5a8.4 8.4 0 1 0 9.6-7.6l-6.9-4Z" fill="#EA7600"/><circle cx="22.8" cy="22.8" r="4.9" fill="#FFFFFF"/><circle cx="22.8" cy="22.8" r="2.8" fill="#265787"/></svg>` },
  { name: 'Rhino 3D', svg: `<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="9" fill="#18191D"/><path d="M10 26.5c0-6.2 4.6-11.2 10.8-11.2 2.4 0 4.5.7 6.3 2l2.9-3.6c.4-.5 1.2-.2 1.2.4v7.6c0 4.6-3.7 7.8-8.7 7.8H11.5c-.8 0-1.5-.7-1.5-1.5v-1.5Z" fill="#FFFFFF"/><path d="M22.8 18.8h5.2v2.4h-5.2z" fill="#18191D"/><circle cx="22.4" cy="21.4" r="1.4" fill="#1944FF"/></svg>` },
  { name: 'KeyShot', svg: `<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="9" fill="#0F172A"/><circle cx="20" cy="20" r="11.2" fill="none" stroke="#38BDF8" stroke-width="2.4"/><circle cx="20" cy="20" r="7.2" fill="#0284C7"/><path d="M20 8.8A11.2 11.2 0 0 1 31.2 20H20V8.8Z" fill="#59b9e6"/><circle cx="20" cy="20" r="3.4" fill="#FFFFFF"/></svg>` },
  { name: 'CorelDRAW', svg: `<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="9" fill="#4FA829"/><path d="M20 8.5c-5.4 0-9.2 4.1-9.2 9.4 0 5 4.2 9.7 6.9 12.2h4.6c2.7-2.5 6.9-7.2 6.9-12.2 0-5.3-3.8-9.4-9.2-9.4Z" fill="#FFFFFF"/><path d="M20 8.5c-2.6 0-4.4 4.1-4.4 9.4 0 5 2 9.7 3.4 12.2h2c1.4-2.5 3.4-7.2 3.4-12.2 0-5.3-1.8-9.4-4.4-9.4Z" fill="#63b541"/><rect x="17.2" y="31.2" width="5.6" height="2.4" rx="1.2" fill="#FFFFFF"/></svg>` },
  { name: 'AI Tools', svg: `<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="9" fill="#1944FF"/><path d="M20 9.5 22.8 17.2 30.5 20 22.8 22.8 20 30.5 17.2 22.8 9.5 20 17.2 17.2Z" fill="#FFFFFF"/><circle cx="29.5" cy="11.5" r="2.2" fill="#93C5FD"/></svg>` },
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

function printImg(art, cls = '') {
  const primary = `assets/print/${art.id}.jpg`;
  const fallback = art.src || primary;
  return `<img class="${cls}" src="${e(primary)}" data-fallback="${e(fallback)}" onerror="if(this.dataset.fallback&&this.getAttribute('src')!==this.dataset.fallback){this.setAttribute('src',this.dataset.fallback);}" width="${art.width}" height="${art.height}" alt="${e(art.title)}" loading="eager" decoding="async">`;
}

function chunkMobileBanners(items) {
  const pages = [];
  const n = items.length;
  let i = 0;
  while (i < n) {
    const left = n - i;
    if (left === 4) {
      pages.push(items.slice(i, i + 2));
      pages.push(items.slice(i + 2, i + 4));
      i += 4;
    } else if (left >= 3) {
      pages.push(items.slice(i, i + 3));
      i += 3;
    } else {
      pages.push(items.slice(i, i + left));
      i += left;
    }
  }
  return pages;
}

function renderMobileTopNav(activeTab, pageNo, totalPages) {
  const tabs = [
    { id: 'about', label: 'About', href: '#mob-about' },
    { id: 'resume', label: 'Resume', href: '#mob-resume' },
    { id: 'work', label: 'Work', href: '#mob-work' },
  ];
  return `<div class="mob-topbar">
    <div class="mob-top-left">
      <span class="mob-avatar" aria-hidden="true">Y.</span>
      <nav class="mob-tabs">
        ${tabs.map(t => `<a class="mob-tab ${activeTab === t.id ? 'is-active' : ''}" href="${t.href}">${t.label}</a>`).join('')}
      </nav>
    </div>
    <span class="mob-pg-num">${pad2(pageNo)} / ${pad2(totalPages)}</span>
  </div>`;
}

function renderMobileChapterHead(project, rangeLabel, isFirst = false) {
  const shortTitle = project.title.split(' · ')[0];
  const subtitle = project.title.includes(' · ') ? project.title.split(' · ').slice(1).join(' · ') : '';
  if (isFirst) {
    return `<header class="mob-ch-head">
      <div class="mob-ch-top">
        <span class="mob-blue-pill">SERIES ${e(project.number)}</span>
        <span class="mob-outline-pill">${e(project.category)}</span>
        <span class="mob-range-pill">${e(rangeLabel)}</span>
      </div>
      <h2>${e(shortTitle)}${subtitle ? `<span> · ${e(subtitle)}</span>` : ''}</h2>
      <p>${e(project.description)}</p>
      <div class="mob-ch-tags">${(project.tags || []).map((t, i) => `<span class="${i === 0 ? 'mob-tag-blue' : 'mob-tag-line'}">#${e(t)}</span>`).join('')}</div>
    </header>`;
  }
  return `<header class="mob-sec-mini">
    <div class="mob-mini-left">
      <span class="mob-blue-pill">${e(project.number)}</span>
      <strong>${e(shortTitle)}</strong>
    </div>
    <span class="mob-range-pill">${e(rangeLabel)}</span>
  </header>`;
}

function renderMobileRawArt(art, idx, total, extraClass = '') {
  return `<figure class="mob-art ${extraClass}">
    ${printImg(art, 'mob-art-img')}
    <figcaption class="mob-art-cap">
      <span class="mob-art-idx">${pad2(idx)} / ${pad2(total)}</span>
      <span>${art.width} × ${art.height} PX</span>
    </figcaption>
  </figure>`;
}

export function PrintMobileDocument(site) {
  const projects = (site.projects || []).filter(p => (p.images || []).length > 0);
  const totalArtworks = projects.reduce((sum, p) => sum + p.images.length, 0);
  const edition = site.edition || '2026';
  const portraitSrc = 'assets/profile/ye-youlin-portrait-bw.jpg';
  const experience = resumeProfile.about?.experience || [];
  const metrics = resumeProfile.impact?.metrics || [];

  const planned = [];
  const tocEntries = [];

  planned.push({ kind: 'cover' });
  planned.push({ kind: 'about', anchorId: 'mob-about' });
  planned.push({ kind: 'resume-exp', anchorId: 'mob-resume' });
  planned.push({ kind: 'resume-skills' });
  planned.push({ kind: 'index', anchorId: 'mob-work' });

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
          anchorId: idx === 0 ? `mob-ch-${project.id}` : '',
        });
      });
    } else if (type === 'banner') {
      let cursor = 1;
      chunkMobileBanners(items).forEach((chunk, ci) => {
        planned.push({
          kind: 'banner',
          project,
          items: chunk,
          startIdx: cursor,
          isFirst: ci === 0,
          anchorId: ci === 0 ? `mob-ch-${project.id}` : '',
        });
        cursor += chunk.length;
      });
    } else if (type === 'portrait') {
      // Full-screen vertical poster/AI visual (1 per phone page!)
      items.forEach((art, idx) => {
        planned.push({
          kind: 'portrait',
          project,
          art,
          indexInProject: idx + 1,
          isFirst: idx === 0,
          anchorId: idx === 0 ? `mob-ch-${project.id}` : '',
        });
      });
    } else {
      // Square 1:1 renders: Page 1 = Chapter Head + 1 large hero, then 2 stacked per page (or 1 large feature if odd)
      const [hero, ...rest] = items;
      planned.push({
        kind: 'square-hero',
        project,
        art: hero,
        isFirst: true,
        anchorId: `mob-ch-${project.id}`,
      });
      for (let i = 0; i < rest.length; i += 2) {
        const chunk = rest.slice(i, i + 2);
        planned.push({
          kind: 'square-stack',
          project,
          items: chunk,
          startIdx: i + 2,
          isFirst: false,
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
      return `<section class="pdf-page mob-page mob-cover-page" data-page="${pageNo}">
        <div class="mob-topbar">
          <div class="mob-top-left">
            <span class="mob-avatar" aria-hidden="true">Y.</span>
            <span class="mob-cover-name">${e(site.name)} · ${e(site.englishName)}</span>
          </div>
          <span class="mob-outline-pill">MOBILE EDITION</span>
        </div>

        <div class="mob-cover-blue">
          <div class="mob-blue-top">
            <span>${e(site.role)}</span>
            <span>SHENZHEN · CN</span>
          </div>
          <div class="mob-cover-kinetic" aria-hidden="true">
            <span class="mk-1">POR</span>
            <span class="mk-2">TFO</span>
            <span class="mk-3">LIO</span>
          </div>
          <div class="mob-blue-foot">
            <span class="mob-cover-year">${e(edition)}</span>
            <span class="mob-cover-sub">3C VISUAL SYSTEM</span>
          </div>
        </div>

        <div class="mob-cover-lower">
          <div class="mob-cover-mid-row">
            <div class="mob-cover-pills">
              <span class="mob-blue-pill">${e(site.brandName)}</span>
              <span class="mob-outline-pill">${pad2(projects.length)} SERIES · ${pad2(totalArtworks)} WORKS</span>
            </div>
            <div class="mob-arrow-se">${icons.bigArrowSE}</div>
          </div>
          <div class="mob-hash-rows">
            <div><span>#3D_Rendering</span><span>#Keyboard</span></div>
            <div><span>#Gaming_Mouse</span><span>#Amazon_A+</span></div>
            <div><span>#E-Commerce</span><span>#Brand_Visual</span></div>
            <div><span>#Poster_Design</span><span>#AI_Visual</span></div>
          </div>
        </div>

        <div class="mob-cover-bottom">
          <span>让产品，不止被看见。</span>
          <a class="mob-see-more" href="#mob-about"><span>See More</span><span class="mob-circle-ic">${icons.downArrow}</span></a>
        </div>
      </section>`;
    }

    if (entry.kind === 'about') {
      return `<section class="pdf-page mob-page"${idAttr} data-page="${pageNo}">
        ${renderMobileTopNav('about', pageNo, totalPages)}
        <div class="mob-about-top">
          <div class="mob-portrait-box">
            <img class="mob-portrait-img" src="${e(portraitSrc)}" alt="${e(site.name)}" loading="eager" decoding="async">
            <div class="mob-portrait-cap">
              <span>Hello, I'm</span>
              <strong>${e(site.name)}</strong>
            </div>
          </div>
          <div class="mob-about-blue">
            <div class="mob-loc-chip">${icons.pin}<span>深圳</span></div>
            <div class="mob-phil-txt">让产品，<br>不止被看见。</div>
            <span class="mob-phil-sub">3C 视觉 · 三维渲染</span>
          </div>
        </div>

        <div class="mob-card-section">
          <div class="mob-sec-h"><h2>Introduction</h2><span class="mob-circle-ic">${icons.chevron}</span></div>
          <div class="mob-intro-box">
            <div class="mob-intro-head">
              <h3>${e(site.role)} · 坐标深圳</h3>
              <span class="mob-blue-pill">SHENZHEN</span>
            </div>
            <p>你好，我是${e(site.name)}（${e(site.englishName)}），现坐标深圳。从工业设计本科背景出发，深耕键鼠外设与 3C 消费电子领域，全面统筹跨境电商视觉团队，覆盖 Amazon、独立站及多语种站点。以二维视觉、三维渲染与 AI 工作流连接产品与增长。</p>
            <div class="mob-ch-tags">
              <span class="mob-tag-blue">产品设计 · 本科</span>
              <span class="mob-tag-line">2D + 3D + AI</span>
              <span class="mob-tag-line">团队 SOP 建设</span>
            </div>
          </div>
        </div>

        <div class="mob-card-section">
          <div class="mob-sec-h"><h2>Get In Touch</h2><span class="mob-circle-ic">${icons.chevron}</span></div>
          <div class="mob-contact-stack">
            <a class="mob-contact-row is-black" href="mailto:${e(site.email)}">
              <span class="mob-c-ic">${icons.mail}</span>
              <div><span>Email</span><strong>${e(site.email)}</strong></div>
            </a>
            <div class="mob-contact-row is-blue">
              <span class="mob-c-ic">${icons.phone}</span>
              <div><span>Phone / WeChat</span><strong>${e(site.phone || '18979956770')}</strong></div>
            </div>
            <a class="mob-contact-row is-white" href="https://yuliye0409-hue.github.io/ye-youlin-portfolio/">
              <span class="mob-c-mono">YS</span>
              <div><span>Web Portfolio</span><strong>yuliye0409-hue.github.io</strong></div>
            </a>
          </div>
        </div>
      </section>`;
    }

    if (entry.kind === 'resume-exp') {
      return `<section class="pdf-page mob-page"${idAttr} data-page="${pageNo}">
        ${renderMobileTopNav('resume', pageNo, totalPages)}
        <div class="mob-sec-h"><h2>Experience</h2><span class="mob-circle-ic">${icons.chevron}</span></div>
        <div class="mob-exp-stack">
          ${experience.map(item => `<div class="mob-exp-card">
            <div class="mob-exp-top">
              <span class="${item.current ? 'mob-blue-pill' : 'mob-gray-pill'}">${e(item.date)}</span>
              <span class="mob-exp-dot ${item.current ? 'is-live' : ''}">${item.current ? icons.dot : icons.check}</span>
            </div>
            <div class="mob-exp-co">${e(item.company)}</div>
            <div class="mob-exp-role">${e(item.role)}</div>
          </div>`).join('')}
        </div>

        <div class="mob-sec-h mob-mt"><h2>Education</h2><span class="mob-circle-ic">${icons.chevron}</span></div>
        <div class="mob-dark-card">
          <div class="mob-exp-top">
            <span class="mob-white-pill">本科 · 工业设计</span>
            <span class="mob-dark-ck">${icons.check}</span>
          </div>
          <div class="mob-dark-co">江西水利电力大学</div>
          <div class="mob-dark-title">产品设计专业</div>
          <p class="mob-dark-desc">具备工业产品造型、结构与材质理解，奠定 3C 硬件视觉表达基础。</p>
        </div>
      </section>`;
    }

    if (entry.kind === 'resume-skills') {
      const softSkills = [
        { label: '#设计统筹', blue: true }, { label: '#SOP建设', blue: false },
        { label: '#质量终审', blue: false }, { label: '#产品思维', blue: false },
        { label: '#团队管理', blue: true }, { label: '#数据复盘', blue: false },
        { label: '#AI工作流', blue: true },
      ];
      return `<section class="pdf-page mob-page" data-page="${pageNo}">
        ${renderMobileTopNav('resume', pageNo, totalPages)}
        <div class="mob-sec-h"><h2>Hardskill</h2><span class="mob-circle-ic">${icons.chevron}</span></div>
        <div class="mob-logo-grid">
          ${softwareLogos.map(t => `<div class="mob-logo-item"><div class="mob-logo-ic">${t.svg}</div><span>${e(t.name)}</span></div>`).join('')}
        </div>

        <div class="mob-sec-h mob-mt"><h2>Softskill</h2><span class="mob-circle-ic">${icons.chevron}</span></div>
        <div class="mob-ch-tags">
          ${softSkills.map(s => `<span class="${s.blue ? 'mob-tag-blue' : 'mob-tag-line'}">${s.label}</span>`).join('')}
        </div>

        <div class="mob-sec-h mob-mt"><h2>Impact &amp; Results</h2><span class="mob-circle-ic">${icons.chevron}</span></div>
        <div class="mob-kpi-stack">
          <div class="mob-dark-card is-blue">
            <div class="mob-exp-top"><span class="mob-white-pill">交付提效</span><span class="mob-dark-ck">${icons.check}</span></div>
            <div class="mob-kpi-pair">
              <div><strong>+${e(metrics[1]?.value || '63.6')}%</strong><span>设计交付效率提升</span></div>
              <div><strong>+${e(metrics[0]?.value || '89.4')}%</strong><span>运营需求量承接</span></div>
            </div>
            <p class="mob-dark-desc">建立统一需求排期、图片细节规范与多级终审 SOP 闭环。</p>
          </div>
          <div class="mob-dark-card">
            <div class="mob-exp-top"><span class="mob-white-pill">3D + AI 赋能</span><span class="mob-dark-ck">${icons.check}</span></div>
            <div class="mob-kpi-pair">
              <div><strong>+${e(metrics[2]?.value || '20')}%</strong><span>团队整体人效提升</span></div>
              <div><strong>+${e(metrics[3]?.value || '0.4')}%</strong><span>单品优化 CRV 提升</span></div>
            </div>
            <p class="mob-dark-desc">推进三维资产复用与 AI 辅助出图落地，稳定支撑跨境上新节奏。</p>
          </div>
        </div>
      </section>`;
    }

    if (entry.kind === 'index') {
      const dense = tocEntries.length > 10;
      return `<section class="pdf-page mob-page"${idAttr} data-page="${pageNo}">
        ${renderMobileTopNav('work', pageNo, totalPages)}
        <div class="mob-idx-top">
          <div>
            <span class="mob-blue-pill">CONTENTS // ${e(edition)}</span>
            <div class="mob-idx-big">INDEX</div>
          </div>
          <div class="mob-idx-nums">
            <div class="mob-idx-stat is-blue"><strong>${pad2(projects.length)}</strong><span>系列</span></div>
            <div class="mob-idx-stat is-black"><strong>${pad2(totalArtworks)}</strong><span>作品</span></div>
          </div>
        </div>
        <div class="mob-toc-head"><span>NO.</span><span>COLLECTION</span><span>COUNT</span><span>PAGE</span></div>
        <div class="mob-toc-list ${dense ? 'is-dense' : ''}">
          ${tocEntries.map(item => `<a class="mob-toc-row" href="#mob-ch-${e(item.project.id)}">
            <span class="mob-toc-no">${e(item.project.number)}</span>
            <div class="mob-toc-name">
              <strong>${e(item.project.title.split(' · ')[0])}</strong>
              <span>${e(item.project.category)}</span>
            </div>
            <span class="mob-toc-cnt">${pad2(item.count)} PCS</span>
            <span class="mob-toc-pg">P.${pad2(item.startPage)}</span>
          </a>`).join('')}
        </div>
      </section>`;
    }

    if (entry.kind === 'square-hero') {
      return `<section class="pdf-page mob-page"${idAttr} data-page="${pageNo}">
        ${renderMobileTopNav('work', pageNo, totalPages)}
        ${renderMobileChapterHead(entry.project, `01 / ${pad2(entry.project.images.length)}`, true)}
        <div class="mob-stage-center">
          ${renderMobileRawArt(entry.art, 1, entry.project.images.length, 'is-sq-hero')}
        </div>
      </section>`;
    }

    if (entry.kind === 'square-stack') {
      const endIdx = entry.startIdx + entry.items.length - 1;
      const range = entry.items.length === 1
        ? `${pad2(entry.startIdx)} / ${pad2(entry.project.images.length)}`
        : `${pad2(entry.startIdx)}–${pad2(endIdx)} / ${pad2(entry.project.images.length)}`;
      return `<section class="pdf-page mob-page" data-page="${pageNo}">
        ${renderMobileTopNav('work', pageNo, totalPages)}
        ${renderMobileChapterHead(entry.project, range, false)}
        <div class="mob-sq-stack is-n-${entry.items.length}">
          ${entry.items.map((art, i) => renderMobileRawArt(art, entry.startIdx + i, entry.project.images.length, entry.items.length === 1 ? 'is-sq-hero' : 'is-sq-pair')).join('')}
        </div>
      </section>`;
    }

    if (entry.kind === 'banner') {
      const endIdx = entry.startIdx + entry.items.length - 1;
      const range = `${pad2(entry.startIdx)}–${pad2(endIdx)} / ${pad2(entry.project.images.length)}`;
      return `<section class="pdf-page mob-page"${idAttr} data-page="${pageNo}">
        ${renderMobileTopNav('work', pageNo, totalPages)}
        ${renderMobileChapterHead(entry.project, range, entry.isFirst)}
        <div class="mob-banner-stack">
          ${entry.items.map((art, i) => renderMobileRawArt(art, entry.startIdx + i, entry.project.images.length, 'is-mob-banner')).join('')}
        </div>
      </section>`;
    }

    if (entry.kind === 'portrait') {
      const range = `${pad2(entry.indexInProject)} / ${pad2(entry.project.images.length)}`;
      return `<section class="pdf-page mob-page"${idAttr} data-page="${pageNo}">
        ${renderMobileTopNav('work', pageNo, totalPages)}
        ${renderMobileChapterHead(entry.project, range, entry.isFirst)}
        <div class="mob-stage-center mob-portrait-stage">
          ${renderMobileRawArt(entry.art, entry.indexInProject, entry.project.images.length, 'is-mob-portrait')}
        </div>
      </section>`;
    }

    if (entry.kind === 'long') {
      const ratio = getAspect(entry.art);
      const range = `${pad2(entry.indexInProject)} / ${pad2(entry.project.images.length)}`;
      if (ratio < 3.0) {
        // E.g. independent website 1800x4001 -> show 100% complete full-screen vertical view!
        return `<section class="pdf-page mob-page"${idAttr} data-page="${pageNo}">
          ${renderMobileTopNav('work', pageNo, totalPages)}
          ${renderMobileChapterHead(entry.project, range, entry.isFirst)}
          <div class="mob-stage-center mob-portrait-stage">
            ${renderMobileRawArt(entry.art, entry.indexInProject, entry.project.images.length, 'is-mob-portrait')}
          </div>
        </section>`;
      }
      const pos2 = ratio < 8.0 ? '50% 62%' : '50% 48%';
      return `<section class="pdf-page mob-page"${idAttr} data-page="${pageNo}">
        ${renderMobileTopNav('work', pageNo, totalPages)}
        ${renderMobileChapterHead(entry.project, range, entry.isFirst)}
        <div class="mob-long-grid">
          <div class="mob-long-full">
            <span class="mob-strip-lbl"><i class="mob-dot-b"></i>100%</span>
            <div class="mob-long-full-wrap">${printImg(entry.art, 'mob-long-full-img')}</div>
          </div>
          <div class="mob-long-cuts">
            <div class="mob-cut">
              <span class="mob-strip-lbl"><b>01</b>首屏卖点</span>
              <div class="mob-cut-view">${printImg(entry.art, 'mob-cut-img').replace('class="mob-cut-img"', 'class="mob-cut-img" style="object-position:50% 0%"')}</div>
            </div>
            <div class="mob-cut">
              <span class="mob-strip-lbl"><b>02</b>核心细节</span>
              <div class="mob-cut-view">${printImg(entry.art, 'mob-cut-img').replace('class="mob-cut-img"', `class="mob-cut-img" style="object-position:${pos2}"`)}</div>
            </div>
          </div>
        </div>
      </section>`;
    }

    // Mobile Outro
    return `<section class="pdf-page mob-page" data-page="${pageNo}">
      ${renderMobileTopNav('about', pageNo, totalPages)}
      <div class="mob-outro-blue">
        <span class="mob-white-pill">SHENZHEN · ${e(edition)}</span>
        <div class="mob-outro-big">THANK<br>YOU.</div>
        <p>好设计，从一次沟通开始。<br>期待与你共创更具辨识度的 3C 视觉体验。</p>
      </div>
      <div class="mob-contact-stack mob-mt">
        <a class="mob-contact-row is-black" href="mailto:${e(site.email)}">
          <span class="mob-c-ic">${icons.mail}</span>
          <div><span>Email</span><strong>${e(site.email)}</strong></div>
        </a>
        <div class="mob-contact-row is-blue">
          <span class="mob-c-ic">${icons.phone}</span>
          <div><span>Phone / WeChat</span><strong>${e(site.phone || '18979956770')}</strong></div>
        </div>
        <a class="mob-contact-row is-white" href="https://yuliye0409-hue.github.io/ye-youlin-portfolio/">
          <span class="mob-c-mono">YS</span>
          <div><span>Web Portfolio</span><strong>yuliye0409-hue.github.io/ye-youlin-portfolio</strong></div>
        </a>
      </div>
      <div class="mob-outro-foot">
        <span>${e(site.name)} · 深圳</span>
        <span>${pad2(projects.length)} SERIES · ${pad2(totalArtworks)} VISUALS</span>
      </div>
    </section>`;
  }).join('');
}
