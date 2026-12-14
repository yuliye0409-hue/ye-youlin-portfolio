import { escapeHtml as e } from './portfolio.components.js';
import { IpCaseStudyContent, mountIpCaseStudy } from './ip-case-study.js';

const NUANDUDU_CHAPTERS = [
  { id: 'ndd-story', num: '01', label: '品牌叙事', range: [0, 4], desc: '暖光情绪封面、县城慢食定位、手作宣言与三时食光摄影。' },
  { id: 'ndd-vi', num: '02', label: '标志与色彩', range: [4, 8], desc: '砖红图形公式、三形态锁标、食材色彩体系与复古编辑海报。' },
  { id: 'ndd-symbol', num: '03', label: '超级符号', range: [8, 12], desc: '蒸饺超级符号基因解构、无缝连续底纹、相框容器与周边延展。' },
  { id: 'ndd-pack', num: '04', label: '包装与物料', range: [12, 16], desc: '2.0 包装全家福、手提袋、蒸饺盒、热汤粉碗、炒粉盒与佐料三宝。' },
  { id: 'ndd-space', num: '05', label: 'IP 与空间', range: [16, 20], desc: '胖饺毛绒 IP、人物手作交互、4.5m 复古门头与 35㎡ 慢食空间。' },
];

function NuanduduDeckContent(project) {
  const slides = project?.images || [];
  const chaptersHtml = NUANDUDU_CHAPTERS.map(ch => {
    const groupSlides = slides.slice(ch.range[0], ch.range[1]);
    return `
      <section class="ndd-chapter" id="${ch.id}">
        <header class="ndd-chapter-head">
          <div class="ndd-chapter-meta">
            <span class="ndd-chapter-num">${ch.num}</span>
            <h3>${e(ch.label)}</h3>
          </div>
          <p>${e(ch.desc)}</p>
        </header>
        <div class="ndd-slides">
          ${groupSlides.map((slide, offset) => {
            const idx = ch.range[0] + offset;
            const numStr = String(idx + 1).padStart(2, '0');
            return `
              <figure class="ndd-slide-card">
                <button type="button" class="ndd-slide-btn" data-ndd-slide="${idx}" aria-label="放大查看第 ${numStr} 页：${e(slide.title)}">
                  <img src="${e(slide.src)}" alt="${e(slide.title)}" width="1920" height="1080" loading="${idx < 2 ? 'eager' : 'lazy'}" decoding="async">
                  <span class="ndd-slide-zoom" aria-hidden="true">放大查看 · ${numStr} / ${String(slides.length).padStart(2, '0')}</span>
                </button>
              </figure>
            `;
          }).join('')}
        </div>
      </section>
    `;
  }).join('');

  return `
    <article class="ndd-case" data-brand-deck="nuandudu-brand">
      <header class="ndd-hero">
        <div class="ndd-hero-top">
          <p class="ndd-eyebrow">BRAND REBRANDING PROPOSAL · 20 PAGES FULL-BLEED</p>
          <h2>暖嘟嘟 2.0 · 完整品牌全案提案</h2>
          <p class="ndd-lead">一碗热粉一笼饺，暖嘟嘟吃饱饱。以砖红、蜂蜜黄与米白构筑县城慢食点心小馆的完整视觉体系，涵盖品牌策略、定制字标、超级符号、全套包装、毛绒 IP 与 35㎡ 空间落地。</p>
        </div>
        <div class="ndd-hero-bar">
          <div class="ndd-tags">
            <span>餐饮品牌全案</span>
            <span>VI 视觉规范</span>
            <span>包装与周边</span>
            <span>IP 与 35㎡ 空间</span>
          </div>
          <nav class="ndd-jump" aria-label="暖嘟嘟章节跳转">
            ${NUANDUDU_CHAPTERS.map(ch => `<button type="button" data-ndd-jump="${ch.id}"><span>${ch.num}</span>${e(ch.label)}</button>`).join('')}
          </nav>
        </div>
      </header>
      <div class="ndd-chapters">
        ${chaptersHtml}
      </div>
    </article>
  `;
}

export function BrandShowcasePage(site, page) {
  const projects = page.projects || [];
  const ip = projects.find(p => p.id === 'emotian-keycaps');
  const nuandudu = projects.find(p => p.id === 'nuandudu-brand');
  return `
    <section class="stack-project-page light-section brand-showcase-page" data-brand-showcase aria-labelledby="project-title">
      <div class="brand-showcase-header">
        <div class="stack-project-top">
          <a href="#work" class="back-to-work">← ${e(site.brandName)} / 作品展览</a>
          <span>BRAND VISUALS · ${String(projects.length).padStart(2, '0')} PROJECTS</span>
        </div>
        <div class="brand-showcase-bar">
          <h1 id="project-title">${e(page.title)}</h1>
          <nav class="chapter-index brand-tabs" aria-label="品牌视觉项目切换">
            ${projects.map((p, idx) => `<button type="button" data-brand-tab="${e(p.id)}" aria-pressed="${idx === 0 ? 'true' : 'false'}" class="${idx === 0 ? 'active' : ''}">${e(p.title.split(' · ')[0])}</button>`).join('')}
          </nav>
        </div>
      </div>
      ${ip ? `<div class="brand-panel" data-brand-panel="emotian-keycaps">${IpCaseStudyContent({ standalone: false })}</div>` : ''}
      ${nuandudu ? `<div class="brand-panel" data-brand-panel="nuandudu-brand" hidden>${NuanduduDeckContent(nuandudu)}</div>` : ''}
    </section>
  `;
}

export function mountBrandShowcase(root, page, { announce, openGallery }) {
  const section = root.querySelector('[data-brand-showcase]');
  if (!section) return null;

  const projects = page.projects || [];
  const nuandudu = projects.find(p => p.id === 'nuandudu-brand');
  const tabs = [...section.querySelectorAll('[data-brand-tab]')];
  const panels = [...section.querySelectorAll('[data-brand-panel]')];
  let activeId = projects[0]?.id || 'emotian-keycaps';
  let unmountIp = null;

  function syncIpMount() {
    const ipPanel = section.querySelector('[data-brand-panel="emotian-keycaps"]');
    if (!ipPanel) return;
    if (activeId === 'emotian-keycaps') {
      if (!unmountIp) {
        unmountIp = mountIpCaseStudy(ipPanel, { announce, openGallery });
      }
    } else if (unmountIp) {
      unmountIp();
      unmountIp = null;
    }
  }

  function selectProject(id, shouldScroll = false) {
    const target = projects.find(p => p.id === id) ? id : projects[0]?.id;
    if (!target) return;
    activeId = target;
    section.dataset.activeBrand = target;
    tabs.forEach(btn => {
      const isCurrent = btn.dataset.brandTab === target;
      btn.classList.toggle('active', isCurrent);
      btn.setAttribute('aria-pressed', String(isCurrent));
    });
    panels.forEach(panel => {
      const isCurrent = panel.dataset.brandPanel === target;
      panel.hidden = !isCurrent;
    });
    syncIpMount();
    if (shouldScroll) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  function onClick(ev) {
    const tab = ev.target.closest('[data-brand-tab]');
    if (tab) {
      selectProject(tab.dataset.brandTab, true);
      return;
    }
    const jump = ev.target.closest('[data-ndd-jump]');
    if (jump) {
      const targetEl = section.querySelector('#' + jump.dataset.nddJump);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }
    const slideBtn = ev.target.closest('[data-ndd-slide]');
    if (slideBtn && nuandudu?.images?.length) {
      const idx = Number(slideBtn.dataset.nddSlide) || 0;
      openGallery(nuandudu.images, idx, slideBtn);
    }
  }

  section.addEventListener('click', onClick);
  selectProject(activeId, false);

  return {
    selectProject,
    dispose() {
      section.removeEventListener('click', onClick);
      unmountIp?.();
      unmountIp = null;
    },
  };
}
