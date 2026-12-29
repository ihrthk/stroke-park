// ============================================
// 首页脚本：今日一画循环预览、我的状态条
// ============================================

import { Player } from '../lib/player';
import { get, levelOf, streak, subscribe, resumeId } from '../lib/progress';
import { url, workUrl } from '../lib/base';
import type { Step } from '../data/kit';

export function initHome(): void {
  const dataEl = document.getElementById('home-data');
  const svg = document.getElementById('hero-player') as SVGSVGElement | null;
  if (dataEl && svg) {
    const data = JSON.parse(dataEl.textContent || '{}') as { today: Step[]; names: Record<string, { n: string; d: number }> };
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const player = new Player(svg, data.today, { autoplay: true, loop: true, hold: () => 900 });
    const start = () => { if (calm) player.showAll(); else void player.play(); };
    // 滚出屏幕就暂停，省电
    const io = new IntersectionObserver((es) => {
      for (const e of es) {
        if (!e.isIntersecting) player.pause();
        else if (!calm) void player.play();
      }
    }, { threshold: 0.15 });
    io.observe(svg);
    setTimeout(start, 500);
  }

  const paint = () => {
    const s = get();
    const lv = levelOf(s.xp);
    const set = (sel: string, t: string) => document.querySelectorAll<HTMLElement>(sel).forEach((e) => (e.textContent = t));
    set('[data-level]', `Lv.${lv.level} ${lv.title}`);
    set('[data-level-txt]', lv.max ? '已经是最高等级啦' : `再得 ${lv.need - lv.into} 经验升到下一级`);
    document.querySelectorAll<HTMLElement>('[data-level-bar]').forEach((e) => (e.style.width = `${lv.pct}%`));
    set('[data-streak]', String(streak()));
    set('[data-streak-txt]', s.days.length ? (s.days.at(-1) === localToday() ? '今天已经打卡，继续保持' : '今天画一张，别断了吗') : '今天画一张，开始记录');
    const r = resumeId();
    const link = document.querySelector<HTMLAnchorElement>('[data-resume]');
    if (link && r && data.names[r]) {
      link.href = url(workUrl(r));
      set('[data-resume-title]', '接着画上次那个');
      set('[data-resume-sub]', `${data.names[r].n} · ${data.names[r].d} 步`);
    }
  };
  const localToday = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };
  const data = (document.getElementById('home-data')?.textContent ? JSON.parse(document.getElementById('home-data')!.textContent || '{}') : { names: {} }) as { names: Record<string, { n: string; d: number }> };
  paint();
  subscribe(paint);
}
