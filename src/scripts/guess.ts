// ============================================
// 猜一猜：动画一笔一笔画，越早猜对分越高
// ============================================

import { Player } from '../lib/player';
import { confetti, ding, toast, tada } from '../lib/ui';
import { addXp, get, recordGuess } from '../lib/progress';
import { workUrl, url } from '../lib/base';

interface Item { id: string; name: string; steps: { d: string; tip: string; fill?: boolean; dash?: boolean }[]; options: string[] }
const PER_ROUND = 10;

const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s);
const show = (el: HTMLElement | null, on: boolean) => el && (el.hidden = !on);

export function initGuess(): void {
  const dataEl = $('#guess-data');
  const svg = $('#guess-player') as SVGSVGElement | null;
  if (!dataEl || !svg) return;
  const bank = JSON.parse(dataEl.textContent || '[]') as Item[];
  if (!bank.length) return;

  let player: Player | null = null;
  let queue: Item[] = [];
  let item: Item | null = null;
  let idx = 0, score = 0, correct = 0, wrong = 0, locked = true;
  let timer = 0;

  const text = (s: string, t: string) => { const e = $(s); if (e) e.textContent = t; };

  const stop = () => { player?.destroy(); player = null; clearTimeout(timer); };

  const next = () => {
    if (idx >= queue.length) return settle();
    item = queue[idx];
    wrong = 0;
    locked = false;
    text('#g-step', `第 ${idx + 1} / ${queue.length} 题`);
    text('#g-score', String(score));
    text('#g-feedback', '');
    text('#g-pen', '');
    show($('#g-result'), false);
    show($('#g-options'), true);
    show($('#g-skip'), true);
    const btns = Array.from(document.querySelectorAll<HTMLButtonElement>('.g-opt'));
    btns.forEach((b, i) => {
      b.textContent = item!.options[i] || '';
      b.disabled = false;
      b.classList.remove('is-right', 'is-wrong');
      b.hidden = i >= item!.options.length;
    });
    stop();
    player = new Player(svg, item.steps, {
      autoplay: true,
      hold: () => 1000,
    });
    // 笔尖下面显示当前在画什么（不剧透答案，只显示第几笔）
    player.on('step', (i: number, n: number) => text('#g-pen', `第 ${i + 1} 笔 / 共 ${n} 笔`));
    player.on('done', () => { if (!locked) reveal(null); });
  };

  const reveal = (pick: string | null) => {
    if (!item || locked) return;
    locked = true;
    player?.pause();
    const btns = Array.from(document.querySelectorAll<HTMLButtonElement>('.g-opt'));
    btns.forEach((b) => {
      b.disabled = true;
      if (b.textContent === item!.name) b.classList.add('is-right');
    });
    if (pick === item.name) {
      const left = item.steps.length - 1 - (player?.step ?? 0);
      const gain = 10 + Math.max(0, left) * 2;
      score += gain;
      correct++;
      text('#g-score', String(score));
      text('#g-feedback', `答对了！是${item.name}  +${gain} 分`);
      ding();
      confetti(50);
    } else {
      text('#g-feedback', pick ? `猜错了，再看看` : `没猜出来，这是${item.name}`);
      text('#g-pen', item.name);
    }
    timer = window.setTimeout(() => { idx++; next(); }, pick === item.name ? 1600 : 2600);
  };

  const settle = () => {
    stop();
    show($('#g-options'), false);
    show($('#g-skip'), false);
    text('#g-pen', '');
    text('#g-feedback', '');
    const best = recordGuess(correct);
    // 刷新纪录且答对一半以上，给一点经验；不然可以反复刷分
    if (best && correct >= PER_ROUND / 2) { addXp(10); toast('+10 经验，新纪录！'); }
    text('#g-correct', String(correct));
    text('#g-total', String(score));
    text('#g-best', best ? '新纪录！' : `最佳纪录：一轮答对 ${get().guessBest} 题`);
    const learn = $('#g-learn');
    if (learn) {
      learn.innerHTML = '';
      for (const it of queue) {
        const a = document.createElement('a');
        a.href = url(workUrl(it.id));
        a.innerHTML = `<span>学画${it.name}</span><span aria-hidden="true">→</span>`;
        learn.appendChild(a);
      }
    }
    show($('#g-result'), true);
    if (correct >= PER_ROUND * 0.7) { confetti(150); tada(); toast('太厉害了！'); }
  };

  const start = () => {
    stop();
    queue = [...bank].sort(() => Math.random() - 0.5).slice(0, PER_ROUND);
    idx = 0; score = 0; correct = 0;
    show($('#g-start'), false);
    next();
  };

  $('#g-go')?.addEventListener('click', start);
  $('#g-again')?.addEventListener('click', start);
  $('#g-skip')?.addEventListener('click', () => { if (player && !player.finished) player.goTo(player.steps.length - 1, true); else reveal(null); });
  $('#g-options')?.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('.g-opt');
    if (!b || locked || b.disabled) return;
    if (b.textContent === item!.name) reveal(item!.name);
    else {
      wrong++;
      b.disabled = true;
      b.classList.add('is-wrong');
      score = Math.max(0, score - 2);
      text('#g-score', String(score));
      if (wrong >= 3) reveal(b.textContent);
    }
  });
  // 这个页面没有底部「开始」以外的入口，进来就提示一下
  text('#g-best', `题库里一共 ${bank.length} 种东西`);
}
