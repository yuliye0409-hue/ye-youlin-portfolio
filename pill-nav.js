// Enhances .stack-filters into a React Bits PillNav (itemStyle="pill", hoverEffect="fill", indicator="dot").

export function mountPillNav(nav) {
  if (!nav || nav.dataset.pillNavMounted) return { dispose: () => {} };
  nav.dataset.pillNavMounted = 'true';
  nav.classList.add('pill-nav');

  const controls = Array.from(nav.children).filter(el => el.matches('button, a'));
  if (!controls.length) return { dispose: () => {} };

  const rim = document.createElement('span');
  rim.className = 'pill-nav__rim';
  rim.setAttribute('aria-hidden', 'true');

  const list = document.createElement('div');
  list.className = 'pill-nav__list';

  const slots = controls.map((el, idx) => {
    const slot = document.createElement('div');
    slot.className = 'pill-nav__slot';
    const isActive = el.classList.contains('active') || idx === 0;
    if (isActive) slot.setAttribute('data-active', '');

    const rawHtml = el.innerHTML;
    el.classList.add('pill-nav__item');
    el.innerHTML =
      `<span class="pill-nav__fill" aria-hidden="true"></span>` +
      `<span class="pill-nav__face">${rawHtml}</span>` +
      `<span class="pill-nav__face-alt" aria-hidden="true">${rawHtml}</span>`;

    const dot = document.createElement('span');
    dot.className = 'pill-nav__dot';
    dot.setAttribute('aria-hidden', 'true');

    slot.append(el, dot);
    list.append(slot);

    const onEnter = () => slot.setAttribute('data-hover', '');
    const onLeave = () => slot.removeAttribute('data-hover');
    slot.addEventListener('pointerenter', onEnter);
    slot.addEventListener('pointerleave', onLeave);
    el.addEventListener('focus', onEnter);
    el.addEventListener('blur', onLeave);

    return { slot, el, onEnter, onLeave };
  });

  nav.replaceChildren(rim, list);

  const measure = () => {
    slots.forEach(({ slot }) => {
      const w = slot.offsetWidth || 130;
      const h = slot.offsetHeight || 34;
      const reach = Math.ceil(2 * Math.sqrt((w / 2) ** 2 + h ** 2)) + 4;
      slot.style.setProperty('--pn-fill', `${reach}px`);
    });
  };

  const ro = new ResizeObserver(measure);
  ro.observe(list);
  requestAnimationFrame(measure);

  return {
    setActive(activeEl) {
      slots.forEach(({ slot, el }) => {
        const isCurrent = el === activeEl;
        if (isCurrent) slot.setAttribute('data-active', '');
        else slot.removeAttribute('data-active');
      });
    },
    dispose() {
      ro.disconnect();
      slots.forEach(({ slot, el, onEnter, onLeave }) => {
        slot.removeEventListener('pointerenter', onEnter);
        slot.removeEventListener('pointerleave', onLeave);
        el.removeEventListener('focus', onEnter);
        el.removeEventListener('blur', onLeave);
      });
    }
  };
}
