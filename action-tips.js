// A single tooltip also works for cards replaced when a season or project changes.
const tip = document.createElement('span');
tip.className = 'action-tooltip';
tip.setAttribute('aria-hidden', 'true');
let current;
let timer;

function hide() {
  clearTimeout(timer);
  current = null;
  tip.remove();
}

function show(event) {
  if (event.pointerType === 'touch') return;
  const control = event.target.closest('[data-tip],[data-ip-zoom],.reader-stage,.landscape-card');
  if (!control) return hide();
  if (current === control) return;
  hide();
  current = control;
  timer = setTimeout(() => {
    if (!control.isConnected) return hide();
    tip.textContent = control.dataset.tip || '放大查看';
    const anchor = control.querySelector('.ip-zoom-badge,.icon-copy') || control;
    const rect = anchor.getBoundingClientRect();
    (control.closest('dialog[open],.studio-entry') || document.body).append(tip);
    tip.style.left = Math.max(6, Math.min(innerWidth - tip.offsetWidth - 8,
      rect.left + (rect.width - tip.offsetWidth) / 2)) + 'px';
    tip.style.top = (rect.top > tip.offsetHeight + 10 ? rect.top - tip.offsetHeight - 6 :
      Math.min(innerHeight - tip.offsetHeight - 6, rect.bottom + 6)) + 'px';
  }, event.type === 'focusin' ? 0 : 360);
}

document.addEventListener('pointerover', show);
document.addEventListener('focusin', show);
document.addEventListener('pointerout', e => { if (!current?.contains(e.relatedTarget)) hide(); });
document.addEventListener('focusout', hide);
document.addEventListener('click', hide, true);
document.addEventListener('scroll', hide, {passive: true, capture: true});
document.addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });
window.addEventListener('resize', hide);
