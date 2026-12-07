import {escapeHtml as e} from './portfolio.components.js';
import {categoryPages} from './portfolio.config.js';
import {IpCaseStudyContent} from './ip-case-study.js';

export function StackWork(s){
  const groups = s.filters.slice(1).map(category => ({ category, projects: s.projects.filter(p => p.category === category) }));
  const directory = groups.flatMap(group => group.projects);
  return `<section id="work" class="stack-work light-section" aria-labelledby="stack-heading"><div class="stack-shell" data-stack-shell><canvas class="stack-canvas" tabindex="0" aria-keyshortcuts="ArrowLeft ArrowRight" aria-label="三维作品卡片堆叠，使用滚轮、拖拽或左右方向键浏览"></canvas><div class="stack-heading stack-chrome"><p class="eyebrow">01 / SELECTED WORKS</p><h2 id="stack-heading">换个角度，<br>走近作品。</h2><p class="stack-subtitle">${s.projects.length} COLLECTIONS / ${s.artwork.length} VISUALS</p></div><div class="stack-preview stack-chrome" aria-hidden="true"><img src="${e(s.projects[0].cover.thumbnail)}" alt=""></div><div class="stack-cursor" aria-hidden="true"></div><nav class="stack-index" aria-label="作品项目目录" hidden>${directory.map(p=>`<a class="stack-project-link" href="#work/${e(p.id)}" data-stack-project="${e(p.id)}"><span>${e(p.number)}</span><strong>${e(p.title.split(' · ')[0])}</strong><span>${e(p.category)}</span><span>↗</span></a>`).join('')}</nav><nav class="stack-filters stack-chrome" aria-label="作品板块"><button data-stack-filter="${e(s.filters[0])}" class="active">${e(s.filters[0])}<sup>${directory.length}</sup></button>${categoryPages.map(page => `<a class="project-open" href="#work/${page.id}">${e(page.title)}<sup>${String(page.projects.length).padStart(2,'0')}</sup></a>`).join('')}</nav><div class="stack-bottom stack-chrome"><div class="stack-guide"><span class="stack-guide-symbol" aria-hidden="true">↔</span><p>滚轮 / 拖拽，探索作品<br><span>点击卡片，展开完整项目</span></p></div><div class="stack-mode" role="group" aria-label="作品浏览模式"><button data-stack-mode="overview" aria-pressed="true" class="active">展览</button><button data-stack-mode="index" aria-pressed="false">目录</button></div></div><button type="button" data-enter-about class="stack-exit stack-chrome" aria-controls="about-phase" aria-expanded="false">继续了解 · 关于我 <span>↓</span></button><div class="stack-fallback" hidden><p>当前设备以静态展览呈现作品。</p>${groups.map(({ category, projects }) => `<h3>${e(category)}</h3><div>${projects.map(p=>`<a class="project-open" href="#work/${e(p.id)}"><img src="${e(p.cover.thumbnail)}" width="${p.cover.width}" height="${p.cover.height}" alt="${e(p.title.split(' · ')[0])}"><span>${e(p.title.split(' · ')[0])} ↗</span></a>`).join('')}</div>`).join('')}</div></div></section>`;
}

export function StackProjectPage(site, page) {
  const projects = page.projects || [page];
  const ip = projects.find(p => p.id === 'emotian-keycaps');
  const details = projects.find(p => p.id === 'product-pages');
  if (ip && projects.length === 1) {
    return `<section class="stack-project-page light-section" data-project="emotian-keycaps" aria-labelledby="project-title">
      <div class="stack-project-top"><a href="#work" class="back-to-work">← Yuli Studio / 作品展览</a><span>${e(ip.number)} / IP 设计</span></div>
      ${IpCaseStudyContent({standalone:true})}
    </section>`;
  }
  return `<section class="stack-project-page category-page light-section" aria-labelledby="project-title">
    <div class="stack-project-top"><a href="#work" class="back-to-work">← ${e(site.brandName)} / 作品展览</a></div>
    <div class="art-reader">
      <aside class="reader-sidebar">
        <h1 id="project-title">${e(page.title)}</h1>
        <nav class="chapter-index" aria-label="本页项目">${projects.map(p => `<button type="button" data-chapter="${e(p.id)}">${e(p.title.split(' · ')[0])}</button>`).join('')}</nav>
        <div class="reader-copy"><p class="eyebrow"></p><h2></h2><p class="reader-description"></p></div>
        ${details ? `<nav class="chapter-index product-series" aria-label="国内平台详情页系列" hidden>${details.images.map(art => `<button type="button" data-series="${e(art.id)}">${e(art.title)}</button>`).join('')}</nav>` : ''}
      </aside>
      <div class="reader-deck">
        <div class="landscape-scroll" role="region" aria-label="横版作品" tabindex="0" hidden></div>
        <button type="button" class="reader-stage" aria-label="放大当前图片"></button>

      </div>
    </div>
    ${ip ? `<details class="reader-case"><summary>展开完整 IP 设计案例</summary>${IpCaseStudyContent(ip)}</details>` : ''}
  </section>`;
}
