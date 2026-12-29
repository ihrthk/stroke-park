// ============================================
// 「我的」页：等级、打卡热力图、按进度分发卡片、设置、备份与恢复
// ============================================

import { get, subscribe, levelOf, streak, totalStars, resumeId, setOpt, resetAll, importState } from '../lib/progress';
import { toast, confetti } from '../lib/ui';

export function initMe(): void {
  const pool = document.getElementById('me-pool');
  if (!pool) return;
  const cards = new Map<string, HTMLElement>();
  pool.querySelectorAll<HTMLElement>('[data-work]').forEach((c) => cards.set(c.dataset.id || '', c));

  const text = (s: string, t: string) => document.querySelectorAll<HTMLElement>(s).forEach((e) => (e.textContent = t));
  const show = (s: string, on: boolean) => document.querySelectorAll<HTMLElement>(s).forEach((e) => (e.hidden = !on));

  const keyOf = (offset: number) => {
    const d = new Date();
    d.setDate(d.getDate() - offset);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };

  // 打卡热力图：最近 12 周，每列一周
  const heat = document.getElementById('me-heat');
  if (heat && !heat.childElementCount) {
    const today = new Date().getDay();
    const back = today === 0 ? 7 : today; // 本周还差几天到周日
    const cells = 12 * 7 - (7 - back);
    for (let i = cells - 1; i >= 0; i--) {
      const c = document.createElement('i');
      c.dataset.day = keyOf(i);
      if (i === 0) c.className = 'today';
      heat.appendChild(c);
    }
  }

  const paint = () => {
    const s = get();
    const lv = levelOf(s.xp);
    text('#me-badge', `Lv.${lv.level}`);
    text('#me-title', lv.title);
    text('#me-xp', String(s.xp));
    text('#me-next', lv.max ? '已经是最高等级' : `再得 ${lv.need - lv.into} 经验升到「${levelOf(lv.need + s.xp + 1).title}」`);
    document.querySelectorAll<HTMLElement>('#me-bar').forEach((e) => (e.style.width = `${lv.pct}%`));
    text('#me-streak', String(streak()));
    text('#me-streak-txt', s.days.length ? `一共打卡 ${s.days.length} 天` : '看教程、跟着画、涂色都算打卡');
    const days = new Set(s.days);
    document.querySelectorAll<HTMLElement>('#me-heat i').forEach((c) => c.classList.toggle('on', days.has(c.dataset.day || '')));
    text('#n-stars', String(totalStars()));
    const traced = Object.entries(s.works).filter(([, w]) => w.stars);
    const watched = Object.entries(s.works).filter(([, w]) => w.watched);
    text('#n-trace', String(traced.length));
    text('#n-watch', String(watched.length));
    text('#n-guess', s.guessBest ? `${s.guessBest} / 10` : '0');

    // 把卡片分到各个区块：同一个作品可能同时出现在几个区块里，所以用复制而不是搬动
    const put = (pick: string, ids: string[]) => {
      const box = document.querySelector<HTMLElement>(`[data-pick="${pick}"]`);
      if (!box) return;
      box.replaceChildren();
      ids.forEach((id) => {
        const c = cards.get(id);
        if (!c) return;
        const clone = c.cloneNode(true) as HTMLElement;
        clone.style.display = '';
        box.appendChild(clone);
      });
      show(`#me-${pick}-block`, ids.length > 0);
    };
    const r = resumeId();
    put('resume', r ? [r] : []);
    put('trace', traced.sort((a, b) => (b[1].trace || 0) - (a[1].trace || 0)).map(([id]) => id));
    put('watched', watched.map(([id]) => id));
    put('fav', s.favs);
    show('#me-empty', !s.xp && !s.favs.length && !Object.keys(s.works).length);

    // 设置项
    document.querySelectorAll<HTMLInputElement>('[data-opt]').forEach((i) => (i.checked = Boolean(s.opts[i.dataset.opt as 'sound'])));
    document.querySelectorAll<HTMLButtonElement>('[data-speed-opt]').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.speedOpt) === s.opts.speed)));
  };
  paint();
  subscribe(paint);

  document.querySelectorAll<HTMLInputElement>('[data-opt]').forEach((i) =>
    i.addEventListener('change', () => {
      const k = i.dataset.opt as 'sound' | 'read' | 'grid' | 'bigText';
      setOpt(k, i.checked);
      if (k === 'bigText') { if (i.checked) document.documentElement.dataset.big = '1'; else delete document.documentElement.dataset.big; toast(i.checked ? '已打开大字号' : '已关闭大字号'); }
      if (k === 'read' && i.checked) toast('进入作品页后，每一步都会读出来');
    }),
  );
  document.querySelectorAll<HTMLButtonElement>('[data-speed-opt]').forEach((b) =>
    b.addEventListener('click', () => { setOpt('speed', Number(b.dataset.speedOpt)); paint(); toast(`默认速度 ${b.dataset.speedOpt}x`); }),
  );

  document.getElementById('me-export')?.addEventListener('click', async () => {
    const code = btoa(unescape(encodeURIComponent(JSON.stringify(get()))));
    try { await navigator.clipboard.writeText(code); toast('进度码已复制，去另一台设备粘贴'); }
    catch { toast('复制失败，请允许浏览器访问剪贴板'); }
  });
  document.getElementById('me-restore')?.addEventListener('click', () => {
    const input = document.getElementById('me-import') as HTMLInputElement | null;
    const v = input?.value.trim();
    if (!v) return toast('先把进度码粘贴进来');
    try {
      const obj = JSON.parse(decodeURIComponent(escape(atob(v))));
      if (typeof obj.xp !== 'number') throw new Error('bad');
      importState(obj);
      confetti(90);
      toast('进度已恢复');
    } catch {
      toast('这个进度码看不懂，检查一下有没有复制完整');
    }
  });
  document.getElementById('me-clear')?.addEventListener('click', (e) => {
    const b = e.currentTarget as HTMLButtonElement;
    if (b.dataset.armed) {
      resetAll();
      delete b.dataset.armed;
      b.innerHTML = '清空全部进度';
      toast('已清空，从头再来');
      return;
    }
    b.dataset.armed = '1';
    b.textContent = '确定要清空吗？再点一次就没了';
    setTimeout(() => { if (b.dataset.armed) { delete b.dataset.armed; b.textContent = '清空全部进度'; } }, 4000);
  });
}
