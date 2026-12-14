import {sliceHeights} from './reader-slices.js';
import {coverHeights} from './reader-covers.js';
import {mountFlexCarousel} from './flex-carousel.js';
import {mountChromaGrid} from './chroma-grid.js';

export function mountArtworkReader(root, page, openGallery) {
  const viewer = root.querySelector('.art-reader');
  if (!viewer) return null;
  const projects = page.projects || [page];
  const originals = projects.flatMap(p => p.images);
  const slides = originals.flatMap((art, originalIndex) => {
    const ext = art.group === 'product-pages' || art.group === 'visual-upgrade' || art.group === 'amazon-aplus' ? '.jpg' : '.webp';
    const heights = art.group === 'amazon-aplus' ? null : sliceHeights[art.id];
    if (heights) {
      return heights.map((height, idx) => ({
        ...art, originalIndex, height, src: 'assets/reader/' + art.id + '-' + (idx + 1) + ext
      }));
    }
    const coverHeight = coverHeights[art.id];
    return [{...art, originalIndex, height: coverHeight || art.height,
      src: coverHeight ? 'assets/reader-covers/' + art.id + ext : art.src}];
  });
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const stage = viewer.querySelector('.reader-stage');
  const series = viewer.querySelector('.product-series');
  let current = -1;
  let chapter;
  let animation;
  const scroller = viewer.querySelector('.landscape-scroll');
  const flexWrap = viewer.querySelector('.flex-carousel-wrap');
  let flexCarousel = null;
  let flexKey = '';
  let chromaGrid = null;
  let chromaKey = '';
  let rangeStart = -1;
  let rangeEnd = -1;
  function wide(index) {
    const slide = slides[index];
    // 页面焕新 (visual-upgrade) & Amazon A+ (amazon-aplus) use the 4-column ChromaGrid row.
    return Boolean(slide && (slide.group === 'visual-upgrade' || slide.group === 'amazon-aplus'));
  }
  function portrait(index) {
    const slide = slides[index];
    return Boolean(slide && slide.group !== 'visual-upgrade' && slide.group !== 'amazon-aplus');
  }
  function disposeFlex() {
    flexCarousel?.dispose();
    flexCarousel = null;
    flexKey = '';
  }
  function disposeChroma() {
    chromaGrid?.dispose();
    chromaGrid = null;
    chromaKey = '';
    scroller.classList.remove('is-chroma');
  }
  function buildFlex(index) {
    const slide = slides[index];
    const isSeriesGroup = slide.group === 'product-pages' || slide.group === 'amazon-aplus';
    const key = isSeriesGroup ? slide.id : slide.group;
    const indices = [];
    for (let i = 0; i < slides.length; i++) {
      const s = slides[i];
      if (!portrait(i)) continue;
      if (isSeriesGroup ? s.id === slide.id : s.group === slide.group) {
        indices.push(i);
      }
    }
    const localStart = Math.max(0, indices.indexOf(index));
    if (flexCarousel && flexKey === key) {
      flexCarousel.goTo(localStart);
      return;
    }
    flexKey = key;
    const groupLabel = chapter ? chapter.title.split(' · ')[0] : '';
    const aplusIndex = slide.group === 'amazon-aplus'
      ? Math.max(1, (chapter?.images || []).findIndex(img => img.id === slide.id) + 1)
      : 0;
    const items = indices.map(slideIdx => {
      const art = slides[slideIdx];
      const displayLabel = slide.group === 'product-pages'
        ? `${groupLabel} · ${art.title}`
        : slide.group === 'amazon-aplus'
          ? `${groupLabel} · 系列 ${String(aplusIndex).padStart(2, '0')}`
          : groupLabel;
      return {
        src: art.src,
        alt: displayLabel,
        title: displayLabel,
        subtitle: '',
        width: art.width,
        height: art.height,
        slideIndex: slideIdx,
        originalIndex: art.originalIndex
      };
    });
    const isAplus = slide.group === 'amazon-aplus';
    if (flexCarousel) {
      flexCarousel.setFocusOnClick(!isAplus);
      flexCarousel.setItems(items, localStart);
    } else {
      flexCarousel = mountFlexCarousel(flexWrap, {
        items,
        preset: 'liquid',
        intro: 'rise',
        cardHeight: 0.5,
        gap: 12,
        squeeze: 0.2,
        focusOnClick: !isAplus,
        captions: true,
        onChange: (_idx, item) => {
          if (item) current = item.slideIndex;
        },
        onSelect: (_idx, item) => {
          if (item && slides[item.slideIndex]?.group === 'amazon-aplus') {
            openGallery(originals, item.originalIndex, flexWrap);
          }
        },
        onOpenOriginal: (_idx, item) => {
          if (item) openGallery(originals, item.originalIndex, flexWrap);
        }
      });
      if (localStart > 0) flexCarousel.goTo(localStart, true);
    }
  }
  function scrollToCard(index, behavior = 'instant') {
    const slot = scroller.children[index - rangeStart];
    if (slot) scroller.scrollTo({top: slot.offsetTop - scroller.firstElementChild.offsetTop, behavior});
  }
  let turnFrame = 0;
  let lastWheelEvent = -Infinity;
  function cancelTurn() {
    cancelAnimationFrame(turnFrame);
    turnFrame = 0;
    lastWheelEvent = -Infinity;
  }
  scroller.addEventListener('wheel', event => {
    if (event.ctrlKey || !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    if (turnFrame || event.timeStamp - lastWheelEvent < 180) {
      lastWheelEvent = event.timeStamp;
      event.preventDefault();
      return;
    }
    const target = current + Math.sign(event.deltaY);
    if (target < rangeStart || target > rangeEnd) return;
    event.preventDefault();
    lastWheelEvent = event.timeStamp;
    const start = scroller.scrollTop;
    const destination = scroller.children[target - rangeStart].offsetTop - scroller.firstElementChild.offsetTop;
    const began = performance.now();
    function advance(now) {
      if (!scroller.isConnected || scroller.hidden) { cancelTurn(); return; }
      const t = reducedMotion.matches ? 1 : Math.min(1, (now - began) / 800);
      scroller.scrollTop = start + (destination - start) * t * t * (3 - 2 * t);
      turnFrame = t < 1 ? requestAnimationFrame(advance) : 0;
    }
    turnFrame = requestAnimationFrame(advance);
  }, {passive:false});
  scroller.addEventListener('pointerdown', cancelTurn);
  function buildStack(index) {
    cancelTurn();
    if (index < rangeStart || index > rangeEnd) {
      rangeStart = rangeEnd = index;
      while (wide(rangeStart - 1) && slides[rangeStart - 1].group === slides[index].group) rangeStart--;
      while (wide(rangeEnd + 1) && slides[rangeEnd + 1].group === slides[index].group) rangeEnd++;
      const cards = [];
      for (let i = rangeStart; i <= rangeEnd; i++) {
        const art = slides[i];
        const slot = document.createElement('div');
        slot.className = 'landscape-slot';
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'landscape-card';
        button.setAttribute('aria-label', '放大' + art.title);
        const img = new Image(art.width, art.height);
        img.loading = i === index ? 'eager' : 'lazy';
        img.src = art.src;
        img.alt = art.title;
        button.append(img);
        button.onclick = () => {
          current = i;
          openGallery(originals, art.originalIndex, button);
        };
        slot.append(button);
        cards.push(slot);
      }
      scroller.replaceChildren(...cards);
    }
    scrollToCard(index);
  }
  function buildChroma(index) {
    const group = slides[index].group;
    if (chromaGrid && chromaKey === group) return;
    disposeChroma();
    chromaKey = group;
    cancelTurn();
    rangeStart = rangeEnd = index;
    while (wide(rangeStart - 1) && slides[rangeStart - 1].group === group) rangeStart--;
    while (wide(rangeEnd + 1) && slides[rangeEnd + 1].group === group) rangeEnd++;
    const isAplus = group === 'amazon-aplus';
    const accents = isAplus
      ? ['#ff8b4c', '#ff7eb6', '#6ea8ff', '#a98bff']
      : ['#6ea8ff', '#ff8b4c', '#7ec8e3', '#8bd49a'];
    const subtitles = isAplus
      ? ['Amazon A+ · 机械键盘系列', 'Amazon A+ · 桌面外设系列', 'Amazon A+ · 跨境品牌叙事', 'Amazon A+ · 场景卖点表达']
      : ['独立站 · 首页焕新', 'Amazon · 品牌旗舰店', 'Amazon · 商务办公', 'Amazon · 清新办公'];
    const items = [];
    for (let i = rangeStart; i <= rangeEnd; i++) {
      const art = slides[i];
      const localIdx = i - rangeStart;
      items.push({
        image: art.src,
        title: isAplus ? `Amazon A+ · 系列 ${String(localIdx + 1).padStart(2, '0')}` : art.title,
        subtitle: subtitles[localIdx] || (isAplus ? 'Amazon A+' : '页面焕新'),
        accent: accents[localIdx % accents.length],
        slideIndex: i,
        originalIndex: art.originalIndex
      });
    }
    scroller.classList.add('is-chroma');
    chromaGrid = mountChromaGrid(scroller, {
      items,
      columns: isAplus ? 3 : 4,
      radius: 260,
      aspectRatio: '2 / 1',
      bento: isAplus,
      onSelect: (item, _idx, cardEl) => {
        current = item.slideIndex;
        openGallery(originals, item.originalIndex, cardEl);
      }
    });
  }
  function paintStack() {
    if (scroller.hidden || !scroller.clientHeight || scroller.classList.contains('is-chroma')) return;
    const slots = Array.from(scroller.children);
    const y = scroller.scrollTop;
    if (!slots.length) return;
    const start = slots[0].offsetTop;
    const dimensions = slots.map(slot => [slot.offsetTop - start, slot.offsetHeight, slot.firstElementChild.offsetHeight]);
    for (let i = 0; i < slots.length; i++) {
      const slot = slots[i];
      const [top, height, cardHeight] = dimensions[i];
      const pinned = Math.max(0, y - top);
      const progress = pinned / height;
      slot.style.transform = 'translateY(' + pinned + 'px)';
      if (top <= y + 1) current = rangeStart + i;
      const hasNext = i + 1 < slots.length;
      const depth = hasNext ? Math.min(3, progress) : 0;
      // The slot includes the gap below the image. Fade only once the next card overlaps.
      const overlap = hasNext && cardHeight > 0
        ? Math.min(1, Math.max(0, (pinned - (height - cardHeight)) / cardHeight))
        : 0;
      const card = slot.firstElementChild;
      card.style.setProperty('--overlap', overlap);
      // Keep one receding edge visible until another card joins the stack.
      const next = dimensions[i + 1];
      const secondOverlap = i + 2 < slots.length && next[2] > 0
        ? Math.min(1, Math.max(0, (y - next[0] - next[1] + next[2]) / next[2]))
        : 0;
      const opacity = (1 - .62 * overlap * overlap) * (1 - secondOverlap);
      card.style.opacity = opacity;
      card.style.visibility = opacity === 0 ? 'hidden' : '';
      card.style.setProperty('--depth', reducedMotion.matches ? 0 : depth);
    }
  }
  scroller.addEventListener('scroll', paintStack, {passive:true});
  new ResizeObserver(paintStack).observe(scroller);
  function show(index) {
    if (!slides[index] || index === current) return;
    const direction = index > current ? 1 : -1;
    current = index;
    const slide = slides[index];
    if (series) {
      series.hidden = slide.group !== 'product-pages';
      if (!series.hidden) {
        for (const button of series.querySelectorAll('[data-series]')) {
          button.setAttribute('aria-pressed', String(button.dataset.series === slide.id));
        }
      }
    }
    if (chapter?.id !== slide.group) {
      chapter = projects.find(p => p.id === slide.group);
      viewer.querySelector('h2').textContent = chapter.title;
      viewer.querySelector('.reader-description').textContent = chapter.description;
      viewer.querySelector('.eyebrow').textContent = chapter.english;
      viewer.querySelectorAll('[data-chapter]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.chapter === chapter.id)));
    }
    const aspect = slide.width / slide.height;
    const layout = wide(index) ? 'landscape' : portrait(index) ? 'flex' : 'fan';
    viewer.classList.toggle('is-flex', layout === 'flex');
    viewer.classList.toggle('is-landscape-unified', layout === 'landscape');
    stage.hidden = layout !== 'fan';
    scroller.hidden = layout !== 'landscape';
    if (flexWrap) flexWrap.hidden = layout !== 'flex';
    if (layout === 'landscape') { disposeFlex(); buildChroma(index); return; }
    disposeChroma();
    if (layout === 'flex' && flexWrap) { buildFlex(index); return; }
    disposeFlex();
    stage.dataset.layout = layout;
    stage.style.setProperty('--card-aspect', aspect);
    const layers = [];
    const positions = [index, index + 1, index + 2, index + 3];
    for (const [depth, position] of positions.entries()) {
      const art = slides[position];
      if (!art) continue;
      const img = new Image(art.width, art.height);
      img.src = art.src;
      img.alt = depth ? '' : art.title;
      img.className = 'reader-layer depth-' + depth;
      layers.push(img);
    }
    stage.replaceChildren(...layers);
    const img = layers[0];
    animation?.cancel();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      animation = img.animate([{transform:`translateY(${direction * 20}px) scale(.954)`,opacity:1},{transform:'none',opacity:1}],{duration:260,easing:'ease-out'});
    }
  }
  function selectProject(id) { show(slides.findIndex(slide => slide.group === id)); }
  series?.addEventListener('click', event => {
    const button = event.target.closest('[data-series]');
    if (button) show(slides.findIndex(slide => slide.id === button.dataset.series));
  });
  show(0);
  let swiped = false;
  stage.addEventListener('click', () => {
    if (!swiped) openGallery(originals, slides[current].originalIndex, stage);
    swiped = false;
  });
  viewer.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (flexWrap && !flexWrap.hidden) return;
    if (['ArrowLeft','ArrowRight'].includes(event.key)) {
      event.preventDefault();
      show(current + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  let drag;
  stage.addEventListener('pointerdown', event => {
    swiped = false;
    if (stage.dataset.layout !== 'fan' || event.button !== 0 || !event.isPrimary) return;
    animation?.cancel();
    drag = {x:event.clientX, y:event.clientY, time:event.timeStamp, id:event.pointerId, img:stage.firstElementChild};
    stage.setPointerCapture(event.pointerId);
  });
  stage.addEventListener('pointermove', event => {
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (Math.hypot(dx,dy) > 6) swiped = true;
    if (!swiped || reducedMotion.matches) return;
    const tilt = Math.max(-18, Math.min(18, dx / 9));
    drag.img.style.transform = 'perspective(800px) translate(' + dx + 'px,' + dy + 'px) rotateY(' + tilt + 'deg) rotate(' + tilt / 2 + 'deg)';
  });
  function release(event) {
    if (!drag || drag.id !== event.pointerId) return;
    const {img,x,y,time} = drag;
    drag = null;
    const distance = Math.hypot(event.clientX-x,event.clientY-y);
    const flick = distance > 20 && distance / Math.max(1,event.timeStamp-time) > .65;
    if (event.type === 'pointerup' && (distance > 90 || flick)) {
      swiped = true;
      show(current + 1 < slides.length ? current + 1 : 0);
    } else {
      const transform = img.style.transform;
      img.style.transform = '';
      if (transform && !reducedMotion.matches) img.animate([{transform},{transform:'none'}],{duration:220,easing:'ease-out'});
    }
  }
  stage.addEventListener('pointerup', release);
  stage.addEventListener('pointercancel', release);
  let start;
  stage.addEventListener('touchstart', event => {
    swiped = false;
    start = stage.dataset.layout !== 'fan' && event.touches.length === 1 ? event.touches[0] : null;
  }, {passive:true});
  stage.addEventListener('touchend', event => {
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      show(current + (dx < 0 ? 1 : -1));
      swiped = true;
    }
    start = null;
  }, {passive:true});
  let lastWheel = 0;
  let distance = 0;
  let turned = false;
  stage.addEventListener('wheel', event => {
    if (event.ctrlKey || !event.deltaY) return;
    const now = performance.now();
    if (now - lastWheel > 180) { distance = 0; turned = false; }
    lastWheel = now;
    const step = Math.sign(event.deltaY);
    if (!turned && !slides[current + step]) return;
    event.preventDefault();
    distance += event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1);
    if (!turned && Math.abs(distance) >= 24) {
      show(current + Math.sign(distance));
      turned = true;
    }
  }, {passive:false});
  function restoreOriginal(index) {
    if (slides[current].originalIndex !== index) show(slides.findIndex(item => item.originalIndex === index));
  }
  return {selectProject, restoreOriginal, dispose: () => { disposeFlex(); disposeChroma(); }};
}
