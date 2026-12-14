// Reveal editorial copy in reading order, including content inserted by project tabs.
export function mountScrollReveal(root) {
  const segmenter = typeof Intl.Segmenter === 'function'
    ? new Intl.Segmenter('zh', {granularity: 'word'}) : null;
  const skip = 'ip-reveal-run,nav,a,button,label,input,select,textarea,svg,script,style,[role="button"],[role="status"],[aria-live],.about-metric-value,.stack-cursor,.flex-carousel,.accordion-gallery,.drift-wall,.reader-copy,.chroma-grid,.ndd-case,.brand-showcase-header,[data-video-status],[contenteditable="true"]';
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const visible = new Map();
  let frame = 0;

  function redraw() {
    if (!frame && !motion.matches && window.studioEntered) frame = requestAnimationFrame(paint);
  }

  function paint(now) {
    frame = 0;
    const viewport = document.documentElement.clientHeight;
    const remaining = Math.max(0, document.documentElement.scrollHeight - viewport - scrollY);
    const positions = Array.from(visible, ([run, state]) => [run, state, run.getBoundingClientRect().top]);
    for (const [run, state, top] of positions) {
      // Clamp the end point so the last line can fully settle at the page bottom.
      const distance = Math.min(160, viewport * .23);
      const start = Math.max(0, viewport - top);
      const progress = Math.min(1, start / Math.max(1, Math.min(distance, start + remaining)));
      if (state.enter === undefined) {
        state.enter = progress >= .98 || !!run.closest('.ribbon-pin,.reader-sidebar');
        state.start = now;
      }
      const amount = state.enter ? Math.min(1, (now - state.start) / 920) : progress;
      if (amount !== state.last) {
        state.last = amount;
        const pieces = run.children;
        const gap = Math.min(.05, .55 / Math.max(1, pieces.length - 1));
        const at = amount * (.5 + (pieces.length - 1) * gap);
        for (let i = 0; i < pieces.length; i++) {
          const t = Math.min(1, Math.max(0, (at - i * gap) / .5));
          pieces[i].style.rotate = t >= .999 ? '' : (3 * (1 - t)) + 'deg';
          pieces[i].style.opacity = t >= .999 ? '' : String(.1 + .9 * t);
          pieces[i].style.filter = t >= .999 ? '' : 'blur(' + (4 * (1 - t)) + 'px)';
        }
      }
      if (state.enter && amount < 1) redraw();
    }
  }

  const visibility = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.set(entry.target, {});
      else visible.delete(entry.target);
    }
    redraw();
  });

  function split(node) {
    const parent = node.parentElement;
    if (!parent || !node.data.trim() || parent.closest(skip)) return;
    const words = segmenter ? Array.from(segmenter.segment(node.data), s => s.segment)
      : node.data.match(/\s+|[\p{Script=Han}]|[^\s\p{Script=Han}]+/gu);
    const run = document.createElement('ip-reveal-run');
    for (const word of words) {
      if (!word.trim()) { run.append(word); continue; }
      const piece = document.createElement('ip-reveal-word');
      piece.textContent = word;
      run.append(piece);
    }
    node.replaceWith(run);
    visibility.observe(run);
  }

  function scan(node) {
    if (node.nodeType === Node.TEXT_NODE) return split(node);
    if (node.nodeType !== Node.ELEMENT_NODE || node.closest(skip)) return;
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    const texts = [];
    while (walker.nextNode()) texts.push(walker.currentNode);
    texts.forEach(split);
  }

  scan(root);
  const options = {childList: true, subtree: true};
  const observer = new MutationObserver(records => {
    observer.disconnect();
    for (const record of records) {
      if (record.target.closest?.(skip)) continue;
      for (const node of record.removedNodes) {
        if (node.nodeType !== Node.ELEMENT_NODE) continue;
        const runs = node.matches('ip-reveal-run') ? [node] : node.querySelectorAll('ip-reveal-run');
        for (const run of runs) { visibility.unobserve(run); visible.delete(run); }
      }
      for (const node of record.addedNodes) if (root.contains(node)) scan(node);
    }
    observer.observe(root, options);
  });
  observer.observe(root, options);
  window.addEventListener('studio:entered', redraw);
  document.addEventListener('scroll', redraw, {passive: true, capture: true});
  window.addEventListener('resize', redraw);
  motion.addEventListener('change', redraw);
}

