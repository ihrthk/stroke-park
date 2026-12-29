// ============================================
// 全站脚本：收藏按钮、卡片上的学习状态角标
// ============================================
import { get, subscribe, toggleFav, totalStars } from './progress';
import { toast } from './ui';

function paint(): void {
  const s = get();
  document.querySelectorAll<HTMLElement>('[data-fav]').forEach((b) => {
    const on = s.favs.includes(b.dataset.fav || '');
    b.setAttribute('aria-pressed', String(on));
    b.setAttribute('aria-label', on ? '取消收藏' : '收藏');
    const svg = b.querySelector('svg');
    if (svg) {
      svg.style.fill = on ? 'currentColor' : 'none';
    }
  });
  document.querySelectorAll<HTMLElement>('[data-status]').forEach((el) => {
    const host = el.closest<HTMLElement>('[data-work]');
    const w = host ? s.works[host.dataset.id || ''] : undefined;
    if (!w || !(w.stars || w.watched)) { el.hidden = true; return; }
    el.hidden = false;
    el.classList.toggle('done', !!w.stars);
    el.textContent = w.stars ? `已画 ${'★'.repeat(w.stars)}` : '看过';
  });
  document.querySelectorAll<HTMLElement>('[data-total-stars]').forEach((el) => {
    el.textContent = String(totalStars());
  });
}

export function initSite(): void {
  paint();
  subscribe(paint);
  document.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-fav]');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    const on = toggleFav(btn.dataset.fav || '');
    toast(on ? '已收藏，在「我的」里能找到' : '已取消收藏');
  });
}
