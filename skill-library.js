import catalogue from './library-content.js';
import {escapeHtml as e} from './portfolio.components.js';

export const skillPage = {id:'skill', title:'技能书房'};
const source = 'https://yuliye0409-hue.github.io/the-skill-library/';
const sections = {skills:'技能', workflows:'工作流', projects:'项目', articles:'手记'};
const external = (url,label) => `<a href="${e(new URL(url,source).href)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
const list = items => items.map(item=>`<li>${e(item)}</li>`).join('');

function detail(type,item) {
  if(type==='skills') return `<p>${e(item.overview)}</p><h3>使用步骤</h3><ol>${list(item.steps)}</ol>
    <h3>起始提示词</h3><pre tabindex="0">${e(item.prompt)}</pre>
    <div class="library-actions"><button type="button" data-copy-skill="${e(item.id)}">复制提示词</button>
    ${external(item.source,'SKILL.md')}${external(item.download,'下载 ZIP')}</div>
    ${item.note ? `<p>${e(item.note)}</p>` : ''}`;
  if(type==='articles') return item.sections.map(s=>`<h3>${e(s.heading)}</h3><p>${e(s.text)}</p>`).join('');
  if(type==='projects') return `<p>${e(item.detail)}</p><ul>${list(item.features)}</ul><div class="library-actions">
    ${external(item.links.repository,'GitHub')}${item.links.demo ? external(item.links.demo,'打开项目') : ''}
    ${item.links.download ? external(item.links.download,'下载 ZIP') : ''}</div>`;
  return `<div class="library-actions">${item.skills.map(id=>`<button type="button" data-select-skill="${e(id)}">${e(catalogue.skills.find(s=>s.id===id).title)} ↗</button>`).join('')}</div>`;
}

export function mountSkillLibrary(root, announce) {
  root.innerHTML = `<section class="stack-project-page light-section skill-library" aria-labelledby="project-title">
    <div class="library-wrap"><header class="library-heading"><div><p class="eyebrow">THE SKILL LIBRARY</p>
    <h1 id="project-title">技能书房</h1></div>${external(source,'访问原站')}</header>
    <div class="library-columns"><aside><nav aria-label="技能书房目录">${Object.entries(sections).map(([key,label])=>
      `<button type="button" data-library-section="${key}">${label}<small>${catalogue[key].length}</small></button>`).join('')}</nav></aside>
    <div class="library-content"><input type="search" aria-label="搜索当前目录" placeholder="搜索当前目录"><div class="library-rows"></div></div></div></div>
    </section>`;
  const library=root.firstElementChild;
  const rows=library.querySelector('.library-rows'),search=library.querySelector('input');
  let section='skills';
  function render() {
    const query=search.value.trim().toLowerCase();
    const matches=catalogue[section].filter(item=>[item.title,item.name,item.description,item.excerpt,...item.tags||[]].filter(Boolean).join(' ').toLowerCase().includes(query));
    library.querySelectorAll('[data-library-section]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.librarySection===section)));
    rows.innerHTML=matches.map(item=>`<details data-library-id="${e(item.id)}"><summary>
      <span class="library-meta">${e(item.subtitle || item.category || item.type || item.tags.join(' / '))}</span>
      <strong>${e(item.name || item.title)}</strong><span class="library-summary">${e(item.description || item.excerpt)}</span>
      <i aria-hidden="true">＋</i></summary><div class="library-detail">${detail(section,item)}</div></details>`).join('') || '<p role="status">没有找到匹配内容。</p>';
  }
  library.addEventListener('click',async ev=>{
    const control=ev.target.closest('button');
    if(!control)return;
    if(control.dataset.copySkill){
      const prompt=catalogue.skills.find(s=>s.id===control.dataset.copySkill).prompt;
      try{await navigator.clipboard.writeText(prompt);announce('已复制提示词');}
      catch{announce('请选中提示词文本复制');}
      return;
    }
    section=control.dataset.librarySection || 'skills';
    search.value='';render();
    if(control.dataset.selectSkill){
      const selected=rows.querySelector('[data-library-id="'+control.dataset.selectSkill+'"]');
      selected.open=true;selected.querySelector('summary').focus();
    }
  });
  search.addEventListener('input',render);
  render();
}
