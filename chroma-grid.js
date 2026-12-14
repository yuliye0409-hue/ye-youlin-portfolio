// Vanilla JS port of React Bits ChromaGrid for the 4-card 页面焕新 showcase.

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function falloffStops(softness) {
  const core = clamp(1 - softness, 0, 0.95);
  const stops = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    const u = clamp((t - core) / Math.max(0.0001, 1 - core), 0, 1);
    const alpha = 1 - u * u * u * (u * (u * 6 - 15) + 10);
    stops.push(`rgba(0, 0, 0, ${alpha.toFixed(3)}) ${(t * 100).toFixed(1)}%`);
  }
  return stops.join(', ');
}

export function mountChromaGrid(host, options = {}) {
  const {
    items = [],
    columns = 4,
    gap = 16,
    radius = 260,
    softness = 0.6,
    damping = 0.45,
    fadeOut = 0.6,
    grayscale = 1,
    dim = 0.12,
    glow = 0.5,
    borderGlow = 1,
    aspectRatio = '2 / 1',
    contain = false,
    bento = false,
    cardRadius = 20,
    onSelect
  } = options;

  if (!host || !items.length) return { dispose: () => {} };

  const root = document.createElement('div');
  root.className = `chroma-grid${contain ? ' is-contain' : ''}${bento ? ' is-bento' : ''}`;
  root.style.setProperty('--chroma-cols', String(Math.max(1, Math.round(columns))));
  root.style.setProperty('--chroma-gap', `${Math.max(0, gap)}px`);
  root.style.setProperty('--chroma-r', `${Math.max(20, radius)}px`);
  root.style.setProperty('--chroma-stops', falloffStops(clamp(softness, 0, 1)));
  root.style.setProperty('--chroma-gray', String(clamp(grayscale, 0, 1)));
  root.style.setProperty('--chroma-dim', String(clamp(dim, 0, 0.9)));
  root.style.setProperty('--chroma-glow', String(clamp(glow, 0, 1)));
  root.style.setProperty('--chroma-border', String(clamp(borderGlow, 0, 1)));
  root.style.setProperty('--chroma-fade', `${Math.max(0, fadeOut)}s`);
  root.style.setProperty('--chroma-ratio', aspectRatio);
  root.style.setProperty('--chroma-radius', `${Math.max(0, cardRadius)}px`);

  const inner = document.createElement('div');
  inner.className = 'chroma-grid-inner';

  items.forEach((item, index) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'chroma-card landscape-card';
    card.setAttribute('data-chroma-area', '');
    card.style.setProperty('--chroma-accent', item.accent || '#ffffff');
    card.setAttribute('aria-label', `放大查看 ${item.title || ''}`);

    const wash = document.createElement('span');
    wash.className = 'chroma-wash';
    wash.setAttribute('aria-hidden', 'true');

    const media = document.createElement('div');
    media.className = 'chroma-media';
    media.setAttribute('data-chroma-area', '');

    const mono = document.createElement('img');
    mono.className = 'chroma-mono';
    mono.src = item.image;
    mono.alt = item.alt || item.title || '';
    mono.loading = 'eager';
    mono.decoding = 'async';

    const color = document.createElement('img');
    color.className = 'chroma-color';
    color.src = item.image;
    color.alt = '';
    color.setAttribute('aria-hidden', 'true');
    color.loading = 'eager';
    color.decoding = 'async';

    const mediaRim = document.createElement('span');
    mediaRim.className = 'chroma-media-rim';
    mediaRim.setAttribute('aria-hidden', 'true');
    media.append(mono, color, mediaRim);

    const info = document.createElement('div');
    info.className = 'chroma-info';
    if (item.title) {
      const title = document.createElement('span');
      title.className = 'chroma-title';
      title.textContent = item.title;
      info.append(title);
    }
    if (item.subtitle) {
      const subtitle = document.createElement('span');
      subtitle.className = 'chroma-subtitle';
      subtitle.textContent = item.subtitle;
      info.append(subtitle);
    }

    const cardRim = document.createElement('span');
    cardRim.className = 'chroma-card-rim';
    cardRim.setAttribute('aria-hidden', 'true');

    const cardGlow = document.createElement('span');
    cardGlow.className = 'chroma-card-glow';
    cardGlow.setAttribute('aria-hidden', 'true');

    card.append(wash, media, info, cardRim, cardGlow);
    card.addEventListener('click', () => onSelect?.(item, index, card));
    inner.append(card);
  });

  root.append(inner);
  host.replaceChildren(root);

  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const state = { x: 0, y: 0, tx: 0, ty: 0, power: 0, target: 0, primed: false };
  let raf = 0;
  let last = 0;

  const place = () => {
    const box = root.getBoundingClientRect();
    root.querySelectorAll('[data-chroma-area]').forEach(node => {
      const rect = node.getBoundingClientRect();
      node.style.setProperty('--chroma-ox', `${rect.left - box.left}px`);
      node.style.setProperty('--chroma-oy', `${rect.top - box.top}px`);
    });
  };

  const frame = now => {
    raf = 0;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
    last = now;
    const follow = reduce ? 1 : 1 - Math.exp(-dt / Math.max(0.01, damping * 0.32));
    state.x += (state.tx - state.x) * follow;
    state.y += (state.ty - state.y) * follow;
    const span = state.target > state.power ? 0.1 : Math.max(0.02, fadeOut * 0.35);
    state.power += (state.target - state.power) * (reduce ? 1 : 1 - Math.exp(-dt / span));
    root.style.setProperty('--chroma-x', `${state.x.toFixed(2)}px`);
    root.style.setProperty('--chroma-y', `${state.y.toFixed(2)}px`);
    root.style.setProperty('--chroma-power', state.power.toFixed(4));
    const settled =
      Math.abs(state.tx - state.x) < 0.1 &&
      Math.abs(state.ty - state.y) < 0.1 &&
      Math.abs(state.target - state.power) < 0.002;
    if (settled) {
      state.power = state.target;
      root.style.setProperty('--chroma-power', state.power.toFixed(4));
      last = 0;
    } else {
      raf = requestAnimationFrame(frame);
    }
  };

  const wake = () => {
    if (!raf) raf = requestAnimationFrame(frame);
  };

  const onMove = event => {
    const box = root.getBoundingClientRect();
    state.tx = event.clientX - box.left;
    state.ty = event.clientY - box.top;
    if (!state.primed || state.power < 0.02) {
      state.x = state.tx;
      state.y = state.ty;
      state.primed = true;
    }
    state.target = 1;
    wake();
  };

  const onLeave = () => {
    state.target = 0;
    wake();
  };

  const resizeObserver = new ResizeObserver(place);
  resizeObserver.observe(root);
  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerdown', onMove);
  root.addEventListener('pointerleave', onLeave);
  root.addEventListener('pointercancel', onLeave);
  requestAnimationFrame(place);

  return {
    dispose() {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerdown', onMove);
      root.removeEventListener('pointerleave', onLeave);
      root.removeEventListener('pointercancel', onLeave);
      root.remove();
    }
  };
}
