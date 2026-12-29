// ============================================
// 作品浏览器：在浏览器里即时筛选、排序
// ============================================

const norm = (s: string) => s.toLowerCase().replace(/\s+/g, '');

export function initBrowser(): void {
  document.querySelectorAll<HTMLElement>('[data-browser]').forEach((root) => {
    const grid = root.querySelector<HTMLElement>('[data-grid]');
    if (!grid) return;
    const cards = Array.from(grid.querySelectorAll<HTMLElement>('[data-work]'));
    const search = root.querySelector<HTMLInputElement>('[data-search]');
    const sort = root.querySelector<HTMLSelectElement>('[data-sort]');
    const count = root.querySelector<HTMLElement>('[data-count]');
    const empty = root.querySelector<HTMLElement>('[data-empty]');
    const tagRow = root.querySelector<HTMLElement>('[data-group="tag"]');
    const useTags = root.dataset.tags === '1';
    const state: { diff: string; cat: string; tag: string; q: string; sort: string } = {
      diff: '', cat: '', tag: '', q: '', sort: 'easy',
    };
    const show = (el: HTMLElement | null, on: boolean) => el && (el.hidden = !on);
    const press = (group: string, value: string) =>
      root.querySelectorAll<HTMLElement>(`[data-filter="${group}"]`).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.value === value)));

    const matches = (c: HTMLElement, skipTag = false) =>
      (state.diff === '' || c.dataset.diff === state.diff) &&
      (state.cat === '' || c.dataset.cat === state.cat) &&
      (skipTag || state.tag === '' || (c.dataset.tags || '').split(',').includes(state.tag)) &&
      (state.q === '' || norm(c.dataset.name || '').includes(state.q));

    const title = (c: HTMLElement) => c.dataset.title || '';

    const apply = () => {
      const q = search?.value.trim() ?? '';
      state.q = norm(q);
      const hit = cards.filter((c) => matches(c));
      // 标签选项：从当前难度、分类下筛出来的作品里收集
      if (tagRow && useTags) {
        const tally = new Map<string, number>();
        cards.filter((c) => matches(c, true)).forEach((c) =>
          (c.dataset.tags || '').split(',').filter(Boolean).forEach((t) => tally.set(t, (tally.get(t) || 0) + 1)),
        );
        const cur = state.tag;
        const tags = [...tally.entries()].filter(([t]) => t !== cur).sort((x, y) => y[1] - x[1]).slice(0, 14);
        if (cur) tags.unshift([cur, tally.get(cur) ?? 0]);
        tagRow.replaceChildren();
        tagRow.hidden = tags.length === 0;
        for (const [t, n] of tags) {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'chip';
          b.dataset.filter = 'tag';
          b.dataset.value = t;
          b.setAttribute('aria-pressed', String(t === cur));
          b.innerHTML = `${t} <span class="n">${n}</span>`;
          tagRow.appendChild(b);
        }
      }
      for (const c of cards) c.style.display = hit.includes(c) ? '' : 'none';
      const sorted = [...hit];
      if (state.sort === 'hard') sorted.sort((a, b) => +b.dataset.diff! - +a.dataset.diff! || +b.dataset.steps! - +a.dataset.steps!);
      else if (state.sort === 'steps') sorted.sort((a, b) => +a.dataset.steps! - +b.dataset.steps! || +a.dataset.diff! - +b.dataset.diff!);
      else if (state.sort === 'name') sorted.sort((a, b) => title(a).localeCompare(title(b), 'zh'));
      else sorted.sort((a, b) => +a.dataset.idx! - +b.dataset.idx!);
      sorted.forEach((c) => grid.appendChild(c));
      if (count) count.textContent = String(hit.length);
      show(empty, hit.length === 0);
    };
    root.addEventListener('click', (e) => {
      const chip = (e.target as HTMLElement).closest<HTMLElement>('[data-filter]');
      if (chip) {
        const g = chip.dataset.filter || '';
        state[g as 'diff' | 'cat' | 'tag'] = chip.dataset.value || '';
        if (g !== 'tag') state.tag = '';
        press(g, state[g as 'diff' | 'cat' | 'tag']);
        apply();
        return;
      }
      if ((e.target as HTMLElement).closest('[data-reset]')) {
        state.diff = state.cat = state.tag = '';
        if (search) search.value = '';
        press('diff', ''); press('cat', '');
        apply();
      }
    });
    let t = 0;
    search?.addEventListener('input', () => {
      clearTimeout(t);
      t = window.setTimeout(apply, 120);
    });
    sort?.addEventListener('change', () => { state.sort = sort.value; apply(); });
    apply();
  });
}
