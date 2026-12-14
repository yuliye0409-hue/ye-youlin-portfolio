// Vanilla JS port of React Bits DriftWall for the Works Exhibition (展览) stage.

const columnFactor = (index, variance) => {
  const pseudo = ((index * 0.6180339887 + 0.35) % 1) * 2 - 1;
  return 1 + variance * pseudo;
};

export function mountDriftWall(host, options = {}) {
  const {
    items = [],
    columns = 5,
    tileWidth = 200,
    tileHeight = 132,
    gap = 18,
    radius = 14,
    tilt = 16,
    turn = -14,
    roll = 0,
    perspective = 1200,
    depth = 120,
    speed = 42,
    direction = 'up',
    variance = 0.45,
    parallax = 0.6,
    pauseOnHover = false,
    lift = 64,
    fade = 0.6,
    dim = 0.55,
    grayscale = false,
    overlayColor = '#060010',
    onHover,
    onSelect
  } = options;

  if (!host || !items.length) {
    return { setActive: () => {}, nudge: () => {}, dispose: () => {} };
  }

  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

  const container = document.createElement('div');
  container.className = `drift-wall${reduced ? ' drift-wall--reduced' : ''}`;
  container.style.setProperty('--dw-tile-w', `${tileWidth}px`);
  container.style.setProperty('--dw-tile-h', `${tileHeight}px`);
  container.style.setProperty('--dw-gap', `${gap}px`);
  container.style.setProperty('--dw-radius', `${radius}px`);
  container.style.setProperty('--dw-perspective', `${perspective}px`);
  container.style.setProperty('--dw-lift', `${lift}px`);
  container.style.setProperty('--dw-dim', String(dim));
  container.style.setProperty('--dw-gray', grayscale ? '1' : '0');
  container.style.setProperty('--dw-overlay', overlayColor);
  container.style.setProperty('--dw-edge', `${Math.max(0, (1 - fade) * 100)}%`);
  container.setAttribute('role', 'group');
  container.setAttribute('aria-label', '作品展览漂浮画墙');

  const plane = document.createElement('div');
  plane.className = 'drift-wall__plane';
  container.append(plane);
  host.replaceChildren(container);

  let normalizedCols = [];
  let baseVelocities = [];
  const dirSign = direction === 'up' ? 1 : -1;

  function setItemColumns(nextItems) {
    const list = nextItems && nextItems.length ? nextItems : items;
    const cols = Array.from({ length: columns }, () => []);
    list.forEach((item, i) => cols[i % columns].push(item));
    normalizedCols = cols.map(col => (col.length ? col : list.slice(0, 1)));
    baseVelocities = normalizedCols.map((_, c) => {
      const altSign = c % 2 === 0 ? 1 : -1;
      return speed * columnFactor(c, variance) * dirSign * altSign;
    });
  }
  setItemColumns(items);

  let containerHeight = Math.max(host.clientHeight || 600, 360);
  let columnMeta = [];
  let tracks = [];
  let tileNodes = [];
  let offsets = [];
  let velocities = [];
  let wheelBoost = 0;
  let dealProgress = 1;
  let dealApplied = -1;
  let hoveredCol = -1;
  let wallHovered = false;
  let activeTileEl = null;
  let activeTileId = null;
  let running = true;
  let raf = 0;
  let lastTs = null;
  const pointer = { x: 0, y: 0 };
  const pointerDamped = { x: 0, y: 0 };
  const tileItemMap = new Map();

  function buildColumns() {
    const isNarrow = window.matchMedia('(max-width: 800px)').matches;
    const effW = isNarrow ? 148 : tileWidth;
    const effGap = isNarrow ? 12 : gap;

    // Compute exact proportional height per tile so every image is displayed 100% complete
    // while all columns maintain a uniform, tidy width.
    const colTileHeights = normalizedCols.map(col =>
      col.map(item => {
        const ratio = item.width && item.height ? item.width / item.height : tileWidth / tileHeight;
        const clampedRatio = Math.max(0.55, Math.min(2.4, ratio));
        return Math.round(effW / clampedRatio);
      })
    );

    columnMeta = normalizedCols.map((col, c) => {
      const copyHeight = Math.max(
        effW,
        colTileHeights[c].reduce((sum, h) => sum + h + effGap, 0)
      );
      // Enough copies above and below the 3D-tilted viewport so no column ever shows a blank edge.
      const copies = Math.max(3, Math.ceil((containerHeight * 3.4) / copyHeight) + 2);
      return { copyHeight, copies };
    });

    tileItemMap.clear();
    tracks = [];
    tileNodes = [];
    const frag = document.createDocumentFragment();

    normalizedCols.forEach((col, c) => {
      const meta = columnMeta[c];
      const heights = colTileHeights[c];
      const colEl = document.createElement('div');
      colEl.className = 'drift-wall__col';
      const trackEl = document.createElement('div');
      trackEl.className = 'drift-wall__track';

      for (let copyIndex = 0; copyIndex < meta.copies; copyIndex++) {
        col.forEach((item, itemIndex) => {
          const id = `${c}-${copyIndex}-${itemIndex}`;
          const tile = document.createElement('a');
          tile.className = 'drift-wall__tile';
          tile.style.height = `${heights[itemIndex] + effGap}px`;
          tile.href = item.href || '#';
          tile.dataset.tileId = id;
          tile.dataset.col = String(c);
          tile.setAttribute('aria-label', item.title || '查看作品');

          // Deterministic card-deal choreography parameters (staggered wave from ribbon stream into 5 columns)
          const rowNorm = itemIndex / Math.max(1, col.length);
          const delay = (c / Math.max(1, columns)) * 0.34 + rowNorm * 0.24;
          const fromX = (2 - c) * 110 + 180;
          const fromY = -210 - (itemIndex % 5) * 34;
          const fromZ = 160 + (c % 2) * 40;
          const fromRot = -16 + c * 3.5;
          tileNodes.push({ el: tile, delay, fromX, fromY, fromZ, fromRot });

          const inner = document.createElement('span');
          inner.className = 'drift-wall__inner';

          const img = document.createElement('img');
          img.src = item.image;
          img.alt = item.title || '';
          img.loading = 'lazy';
          img.decoding = 'async';
          img.draggable = false;

          const overlay = document.createElement('span');
          overlay.className = 'drift-wall__overlay';
          overlay.setAttribute('aria-hidden', 'true');

          const caption = document.createElement('span');
          caption.className = 'drift-wall__caption';
          caption.setAttribute('aria-hidden', 'true');
          const titleSpan = document.createElement('span');
          titleSpan.textContent = item.title || '';
          caption.append(titleSpan);
          if (item.category) {
            const catSmall = document.createElement('small');
            catSmall.textContent = item.category;
            caption.append(catSmall);
          }

          inner.append(img, overlay, caption);
          tile.append(inner);

          tile.addEventListener('focus', () => activateTile(tile, id, c));
          tile.addEventListener('blur', releaseTile);
          tile.addEventListener('click', e => {
            if (onSelect) {
              e.preventDefault();
              e.stopPropagation();
              // Keyboard Enter activation (mouse/touch clicks are handled reliably via pointerdown/pointerup below)
              if (e.detail === 0) onSelect(item);
            }
          });

          tileItemMap.set(id, item);
          trackEl.append(tile);
        });
      }

      tracks.push(trackEl);
      colEl.append(trackEl);
      frag.append(colEl);
    });

    plane.replaceChildren(frag);
    offsets = columnMeta.map((meta, c) => meta.copyHeight * ((c * 0.37) % 1));
    velocities = normalizedCols.map(() => 0);
    activeTileEl = null;
    activeTileId = null;
    dealApplied = -1;
    applyDealStyles();
  }

  function applyDealStyles() {
    if (dealProgress === dealApplied) return;
    dealApplied = dealProgress;
    if (dealProgress >= 0.999) {
      for (let i = 0; i < tileNodes.length; i++) {
        const el = tileNodes[i].el;
        el.style.opacity = '';
        el.style.transform = '';
      }
      return;
    }
    if (dealProgress <= 0.001) {
      for (let i = 0; i < tileNodes.length; i++) {
        const el = tileNodes[i].el;
        el.style.opacity = '0';
      }
      return;
    }
    for (let i = 0; i < tileNodes.length; i++) {
      const node = tileNodes[i];
      const raw = Math.min(1, Math.max(0, (dealProgress - node.delay) / 0.42));
      const ease = 1 - Math.pow(1 - raw, 3);
      const inv = 1 - ease;
      node.el.style.opacity = raw <= 0.001 ? '0' : String(Math.min(1, raw * 1.45).toFixed(3));
      node.el.style.transform =
        `translate3d(${(node.fromX * inv).toFixed(1)}px, ${(node.fromY * inv).toFixed(1)}px, ${(node.fromZ * inv).toFixed(1)}px) ` +
        `rotateZ(${(node.fromRot * inv).toFixed(2)}deg) scale(${(0.64 + 0.36 * ease).toFixed(3)})`;
    }
  }

  function activateTile(tileEl, id, colIndex) {
    if (activeTileId === id) return;
    activeTileEl?.classList.remove('is-active');
    activeTileEl = tileEl;
    activeTileId = id;
    hoveredCol = colIndex;
    activeTileEl.classList.add('is-active');
    const item = tileItemMap.get(id);
    if (item) onHover?.(item);
  }

  function releaseTile() {
    activeTileEl?.classList.remove('is-active');
    activeTileEl = null;
    activeTileId = null;
    hoveredCol = -1;
    onHover?.(null);
  }

  function applyPlaneTransform(px, py) {
    const dealEase = dealProgress >= 0.999 ? 1 : 1 - Math.pow(1 - Math.max(0, Math.min(1, dealProgress)), 3);
    const inv = 1 - dealEase;
    plane.style.transform =
      `translate(-50%, -50%) scale(${(1.24 - 0.14 * inv).toFixed(3)}) ` +
      `rotateX(${(tilt + py + 10 * inv).toFixed(2)}deg) rotateY(${(turn + px - 10 * inv).toFixed(2)}deg) rotateZ(${(roll - 4 * inv).toFixed(2)}deg) ` +
      `translateZ(${(-depth - 80 * inv).toFixed(1)}px)`;
  }

  function animate(ts) {
    if (!running) {
      raf = 0;
      lastTs = null;
      return;
    }
    if (lastTs === null) lastTs = ts;
    const dt = Math.min(0.05, Math.max(0, (ts - lastTs) / 1000));
    lastTs = ts;

    const maxTilt = parallax * 8;
    const targetX = pointer.x * maxTilt;
    const targetY = -pointer.y * maxTilt;
    const damp = 1 - Math.exp(-dt / 0.12);
    pointerDamped.x += (targetX - pointerDamped.x) * damp;
    pointerDamped.y += (targetY - pointerDamped.y) * damp;
    applyPlaneTransform(pointerDamped.x, pointerDamped.y);

    wheelBoost *= Math.exp(-dt / 0.55);
    if (Math.abs(wheelBoost) < 0.5) wheelBoost = 0;

    if (!reduced) {
      for (let c = 0; c < tracks.length; c++) {
        const meta = columnMeta[c];
        if (!meta) continue;
        const paused = wallHovered && pauseOnHover;
        const factor = paused || hoveredCol === c ? 0 : 1;
        const altSign = c % 2 === 0 ? 1 : -1;
        const target = (baseVelocities[c] + wheelBoost * altSign) * factor;
        const tau = Math.abs(wheelBoost) > 12 ? 0.055 : target === 0 ? 0.16 : 0.28;
        const ease = 1 - Math.exp(-dt / tau);
        velocities[c] += (target - velocities[c]) * ease;
        let next = (offsets[c] ?? 0) + velocities[c] * dt;
        next = ((next % meta.copyHeight) + meta.copyHeight) % meta.copyHeight;
        offsets[c] = next;
        tracks[c].style.transform = `translate3d(0, ${-next - meta.copyHeight}px, 0)`;
      }
    } else {
      for (let c = 0; c < tracks.length; c++) {
        const meta = columnMeta[c];
        if (meta) tracks[c].style.transform = `translate3d(0, ${-(offsets[c] ?? 0) - meta.copyHeight}px, 0)`;
      }
    }

    raf = requestAnimationFrame(animate);
  }

  function startLoop() {
    if (raf || !running) return;
    lastTs = null;
    raf = requestAnimationFrame(animate);
  }

  let pressed = null;
  const onPointerEnter = () => { wallHovered = true; };
  const onPointerDown = e => {
    if (e.button !== undefined && e.button > 0) return;
    const hit = document.elementFromPoint(e.clientX, e.clientY);
    const tile = hit?.closest?.('[data-tile-id]');
    const id = tile && container.contains(tile) ? tile.dataset.tileId : activeTileId;
    const item = id ? tileItemMap.get(id) : null;
    pressed = item ? { item, x: e.clientX, y: e.clientY } : null;
  };
  const onPointerUp = e => {
    if (!pressed) return;
    const currentPressed = pressed;
    pressed = null;
    if (Math.hypot(e.clientX - currentPressed.x, e.clientY - currentPressed.y) < 14) {
      onSelect?.(currentPressed.item);
    }
  };
  const onPointerMove = e => {
    const rect = container.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    if (parallax > 0 && !reduced) {
      pointer.x = (e.clientX - rect.left) / rect.width - 0.5;
      pointer.y = (e.clientY - rect.top) / rect.height - 0.5;
    }
    const hit = document.elementFromPoint(e.clientX, e.clientY);
    const tile = hit?.closest?.('[data-tile-id]');
    if (!tile || !container.contains(tile)) return;
    activateTile(tile, tile.dataset.tileId, Number(tile.dataset.col));
  };
  const onPointerLeave = () => {
    wallHovered = false;
    pressed = null;
    pointer.x = 0;
    pointer.y = 0;
    releaseTile();
  };

  container.addEventListener('pointerenter', onPointerEnter);
  container.addEventListener('pointerdown', onPointerDown);
  container.addEventListener('pointerup', onPointerUp);
  container.addEventListener('pointermove', onPointerMove);
  container.addEventListener('pointerleave', onPointerLeave);

  buildColumns();
  applyPlaneTransform(0, 0);
  startLoop();

  const ro = new ResizeObserver(([entry]) => {
    const h = entry.contentRect.height || 600;
    if (Math.abs(h - containerHeight) > 60) {
      containerHeight = h;
      buildColumns();
    }
  });
  ro.observe(container);

  return {
    setItems(nextItems) {
      releaseTile();
      setItemColumns(nextItems);
      buildColumns();
    },
    setDealProgress(p) {
      const clamped = reduced ? (p > 0.2 ? 1 : 0) : Math.max(0, Math.min(1, p));
      if (Math.abs(clamped - dealProgress) < 0.0005) return;
      dealProgress = clamped;
      applyDealStyles();
    },
    setActive(next) {
      running = Boolean(next);
      if (running) startLoop();
      else {
        cancelAnimationFrame(raf);
        raf = 0;
        lastTs = null;
        releaseTile();
      }
    },
    nudge(deltaY) {
      wheelBoost = Math.max(-760, Math.min(760, wheelBoost + deltaY * 26));
    },
    dispose() {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      container.removeEventListener('pointerenter', onPointerEnter);
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      container.remove();
    }
  };
}
