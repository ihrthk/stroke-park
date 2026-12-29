// ============================================
// 闯关页脚本：根据本地进度标出每关状态
// ============================================

import { get, subscribe } from '../lib/progress';

export function initQuest(): void {
  const items = Array.from(document.querySelectorAll<HTMLElement>('[data-quest]'));
  if (!items.length) return;

  const paint = () => {
    const works = get().works;
    let passed = 0;
    let next: HTMLElement | null = null;
    for (const el of items) {
      const ids = (el.dataset.ids || '').split(',').filter(Boolean);
      let ok = 0;
      el.querySelectorAll<HTMLElement>('[data-qwork]').forEach((a) => {
        const stars = works[a.dataset.qwork || '']?.stars || 0;
        a.classList.toggle('is-done', stars > 0);
        let got = a.querySelector('.got');
        if (!got) { got = document.createElement('span'); got.className = 'got'; a.appendChild(got); }
        got.textContent = '★'.repeat(stars);
        if (stars > 0) ok++;
      });
      const done = ok === ids.length && ids.length > 0;
      if (done) passed++;
      el.classList.toggle('is-passed', done);
      el.classList.toggle('is-doing', !done && ok > 0);
      const state = el.querySelector('[data-qstate]');
      if (state) state.textContent = done ? '已通过' : ok > 0 ? `进行中 ${ok}/${ids.length}` : '还没开始';
      if (!done && !next && ok > 0) next = el;
    }
    const firstOpen = items.find((el) => !el.classList.contains('is-passed')) ?? null;
    const target = next || firstOpen;
    const bar = document.getElementById('q-bar');
    if (bar) bar.style.width = `${(passed / items.length) * 100}%`;
    const p = document.getElementById('q-passed');
    if (p) p.textContent = String(passed);
    const n = document.getElementById('q-next');
    const c = document.getElementById('q-continue') as HTMLAnchorElement | null;
    if (target) {
      if (n) n.textContent = next ? `第 ${next.querySelector('.q-no')?.textContent} 关做到一半了` : `下一关：第 ${firstOpen?.querySelector('.q-no')?.textContent} 关`;
      if (c) { c.href = `#${target.id}`; const first = target.querySelector<HTMLAnchorElement>('[data-qwork]'); if (first) c.dataset.href = first.href; }
    } else {
      if (n) n.textContent = '全部通关，太厉害了！';
    }
    if (c) {
      // 已经开始的关：按钮直接跳到第一个还没拿星的作品
      const todo = target ? Array.from(target.querySelectorAll<HTMLAnchorElement>('[data-qwork]')).find((a) => !a.classList.contains('is-done')) : null;
      const go = next ? todo : null;
      c.onclick = (e) => { if (go) { e.preventDefault(); location.href = go.href; } };
    }
  };
  paint();
  subscribe(paint);
}
