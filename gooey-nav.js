/* The links own navigation and focus. This layer only paints the liquid highlight. */
export function mountGooeyNav(nav) {
  const links = Array.from(nav.querySelectorAll(':scope > a[href^="#"]'));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const layer = document.createElement('span');
  layer.className = 'gooey-surface';
  layer.setAttribute('aria-hidden', 'true');
  const filterId = 'nav-liquid-' + (nav.id || 'desktop');
  // Merge nearby droplets into a single white silhouette.
  layer.innerHTML = `<svg width="0" height="0" aria-hidden="true"><defs>
    <filter id="${filterId}" x="-50%" y="-80%" width="200%" height="260%" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceAlpha" stdDeviation="2.5"/>
      <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 19 -8"/>
    </filter></defs></svg>`;
  const fluid = document.createElement('span');
  fluid.className = 'gooey-fluid';
  fluid.style.filter = 'url(#' + filterId + ')';
  const pill = document.createElement('span');
  pill.className = 'gooey-pill';
  fluid.append(pill);
  layer.append(fluid);
  nav.prepend(layer);
  nav.classList.add('gooey-nav');

  let selected = links[0];
  let activation = null;
  let shown = null;
  function move(target, animate = true, replay = false) {
    if (!target || !nav.offsetWidth) { shown = null; return; }
    if (shown === target && animate && !replay) return;
    const from = pill.getBoundingClientRect();
    const previous = shown;
    shown = target;
    pill.getAnimations().forEach(animation => animation.cancel());
    fluid.querySelectorAll('.gooey-drop').forEach(drop => drop.remove());
    Object.assign(pill.style, {
      left: target.offsetLeft + 'px', top: target.offsetTop + 'px',
      width: target.offsetWidth + 'px', height: target.offsetHeight + 'px'
    });
    if (!animate || !previous || reduced.matches) return;
    const to = pill.getBoundingClientRect();
    const dx = from.left - to.left + (from.width - to.width) / 2;
    const dy = from.top - to.top + (from.height - to.height) / 2;
    const pulse = pill.animate([
      {transform:`translate(${dx}px,${dy}px) scale(1)`},
      {transform:`translate(${dx * .94}px,${dy * .94}px) scale(.72,.87)`,offset:.18},
      {transform:`translate(${dx * .55}px,${dy * .55}px) scale(.16,.26)`,offset:.43},
      {transform:'scale(.28,.52)',offset:.60},
      {transform:'scale(1.14,.83)',offset:.79},
      {transform:'scale(.95,1.06)',offset:.9}, {transform:'none'}
    ], {duration:760,easing:'ease-in-out'});
    for (let i = 0; i < 15; i++) {
      const drop = document.createElement('i');
      drop.className = 'gooey-drop';
      drop.style.left = target.offsetLeft + target.offsetWidth / 2 + 'px';
      drop.style.top = target.offsetTop + target.offsetHeight / 2 + 'px';
      fluid.append(drop);
      const theta = i * Math.PI * 2 / 15;
      const x = Math.cos(theta) * Math.min(48,target.offsetWidth * .65);
      const y = Math.sin(theta) * Math.min(29,target.offsetHeight * .74);
      const travel = drop.animate([
        {transform:`translate(${dx + x * .2}px,${dy}px) scale(.1)`},
        {transform:`translate(${dx * .62 + x}px,${dy * .62 + y}px) scale(${.62 + (i % 4) * .14})`,offset:.43},
        {transform:`translate(${x * .32}px,${y * .38}px) scale(.83)`,offset:.72},
        {transform:'scale(.08)'}
      ], {duration:560 + i * 12,easing:'ease-in-out'});
      travel.onfinish = () => drop.remove();
    }
    return pulse;
  }

  function settle() {
    activation = null;
    move(selected, false);
  }
  nav.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!links.includes(link)) return;
    activation = link;
    const pulse = move(link, true, true);
    if (pulse) pulse.onfinish = () => {
      activation = null;
      move(selected);
    };
    else activation = null;
  });
  if (nav.hasAttribute('hidden')) {
    new MutationObserver(settle).observe(nav, {attributes:true, attributeFilter:['hidden']});
  }
  new ResizeObserver(settle).observe(nav);
  reduced.addEventListener('change', settle);
  return hash => {
    const next = links.find(link => link.hash === hash);
    if (!next || next === selected && selected.hasAttribute('aria-current')) return;
    selected = next;
    links.forEach(link => {
      link.classList.toggle('is-current', link === selected);
      if (link === selected) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
    if (!activation) move(selected);
  };
}
