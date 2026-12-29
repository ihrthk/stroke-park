// ============================================
// 作品页脚本：看着画 / 跟着画 / 涂一涂 / 写一写
// ============================================

import type { Step, Work } from '../data/kit';
import { Player } from '../lib/player';
import { mountBoard, targetPoints, uncovered, score, starsOf, verdictOf, type Board, type TraceMode } from '../lib/trace';
import { mountPainter, CRAYONS, type Painter } from '../lib/paint';
import { get, setOpt, setStep, markWatched, recordTrace, recordPaint, subscribe } from '../lib/progress';
import { toast, confetti, speak, stopSpeak, canSpeak, ding, tada, unlockAudio } from '../lib/ui';
import { BASE } from '../lib/base';

type El<T extends HTMLElement = HTMLElement> = T | null;
const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document): El<T> =>
  r.querySelector<T>(s);
const $$ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document): T[] =>
  Array.from(r.querySelectorAll<T>(s));
const setIcon = (button: HTMLElement, on: boolean) => button.setAttribute('aria-pressed', String(on));

export function initDraw(): void {
  const dataEl = $('#work-data');
  const svg = $('#player') as SVGSVGElement | null;
  if (!dataEl || !svg) return;
  const work = JSON.parse(dataEl.textContent || '{}') as Work;
  const steps = work.steps;
  const id = work.id;
  document.addEventListener('pointerdown', unlockAudio, { once: true });

  // ----------------------------------------
  // 标签切换
  // ----------------------------------------
  const tabs = $$('.tab');
  const panels = $$('.panel');
  const shown: Record<string, () => void> = {};
  let curTab = 'watch';

  const showTab = (name: string, push = false) => {
    if (!$(`#panel-${name}`)) return;
    curTab = name;
    tabs.forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tab === name)));
    panels.forEach((p) => (p.hidden = p.id !== `panel-${name}`));
    if (name === 'watch') void player.play();
    else stopSpeak();
    shown[name]?.();
    // 网址后面带上当前玩法，方便分享后直接打开这一页
    if (push) history.replaceState(null, '', name === 'watch' ? location.pathname + location.search : `#${name}`);
  };

  tabs.forEach((b) => b.addEventListener('click', () => showTab(b.dataset.tab || 'watch', true)));
  $$('[data-goto]').forEach((b) => b.addEventListener('click', () => showTab(b.dataset.goto || 'trace', true)));

  // ----------------------------------------
  // 看着画
  // ----------------------------------------
  const tipEl = $('#step-tip'), detailEl = $('#step-detail'), nowEl = $('#step-now');
  const figEl = $('#step-fig'), barEl = $('#step-progress'), badge = $('#done-badge');
  const playBtn = $<HTMLButtonElement>('[data-cmd="toggle"]');
  const cells = $$('.step-cell');
  let lastP = 0;
  const txt = (sel: string, t: string) => { const e = $(sel); if (e) e.textContent = t; };

  const player = new Player(svg, steps, {
    autoplay: true,
    speed: get().opts.speed,
    grid: get().opts.grid,
    ghost: get().opts.ghost,
    hold: async (s: Step) => {
      const sp = get().opts;
      if (sp.read && canSpeak()) {
        await speak(`${s.tip}。${s.detail ?? ''}`, 0.95 * sp.speed);
        return 400;
      }
      return s.detail ? 2300 : 1500;
    },
  });

  const paintStep = (i: number) => {
    const s = steps[i];
    if (tipEl) tipEl.textContent = s.tip;
    if (detailEl) detailEl.textContent = s.detail || '';
    if (nowEl) nowEl.textContent = `第 ${i + 1} 步`;
    if (figEl && cells[i]) figEl.innerHTML = cells[i].querySelector('svg')?.outerHTML ?? '';
    cells.forEach((c, k) => {
      c.classList.toggle('is-cur', k === i);
      c.classList.toggle('is-done', k < i);
    });
    txt('#m-step-now', `第 ${i + 1} 步`);
    txt('#m-tip', s.tip);
    // 只让步骤条自己横向滚动，不要带动整个页面
    const strip = $('#steps-strip'), cell = cells[i];
    if (strip && cell) {
      const target = cell.getBoundingClientRect().left - strip.getBoundingClientRect().left + strip.scrollLeft - (strip.clientWidth - cell.offsetWidth) / 2;
      strip.scrollTo({ left: Math.max(0, target), behavior: 'smooth' });
    }
    setStep(id, i + 1);
  };

  player.on('step', (i: number) => {
    if (badge) badge.hidden = true;
    paintStep(i);
    if (barEl) barEl.style.width = '0%';
    lastP = 0;
    if (get().opts.read && canSpeak() && !document.hidden) void speak(`${steps[i].tip}。${steps[i].detail ?? ''}`, 0.95);
  });
  player.on('state', (playing: boolean) => playBtn?.setAttribute('data-playing', String(playing)));
  player.on('progress', (p: number) => {
    if (barEl) barEl.style.width = `${(p * 100).toFixed(1)}%`;
    if (p >= 1 && lastP < 1) ding();
    lastP = p;
  });
  player.on('done', () => {
    if (badge) badge.hidden = false;
    tada();
    confetti(110);
    const gained = markWatched(id);
    if (gained) toast(`+${gained} 经验，看完了「${work.name}」`);
    paintRec();
  });

  cells.forEach((c) => c.addEventListener('click', () => player.goTo(Number(c.dataset.step), true)));

  $$('[data-speed]').forEach((b) =>
    b.addEventListener('click', () => {
      const v = Number(b.dataset.speed);
      player.setSpeed(v);
      setOpt('speed', v);
      $$('[data-speed]').forEach((x) => setIcon(x, x === b));
    }),
  );
  $$('[data-speed]').forEach((x) => setIcon(x, Number(x.dataset.speed) === get().opts.speed));

  const toggles: Record<string, (on: boolean) => void> = {
    grid: (on) => player.setGrid(on),
    ghost: (on) => player.setGhost(on),
    sound: () => void 0,
    read: (on) => {
      if (!canSpeak()) {
        toast('这个浏览器不支持朗读');
        setOpt('read', false);
        $$('[data-toggle="read"]').forEach((x) => setIcon(x, false));
        return;
      }
      if (on) void speak(`${steps[player.step].tip}。${steps[player.step].detail ?? ''}`);
      else stopSpeak();
    },
  };
  $$('[data-toggle]').forEach((b) => {
    const k = b.dataset.toggle || '';
    setIcon(b, k === 'sound' ? get().opts.sound : Boolean(get().opts[k as 'grid' | 'ghost' | 'read']));
    b.addEventListener('click', () => {
      const on = b.getAttribute('aria-pressed') !== 'true';
      setOpt(k as 'grid' | 'ghost' | 'read' | 'sound', on);
      $$(`[data-toggle="${k}"]`).forEach((x) => setIcon(x, on));
      toggles[k]?.(on);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (curTab !== 'watch') return;
    const t = e.target as HTMLElement;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SUMMARY' || t.isContentEditable)) return;
    if (t && (t.tagName === 'BUTTON' || t.tagName === 'A') && (e.key === ' ' || e.key === 'Enter')) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); player.next(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); player.prev(); }
    else if (e.key === ' ') { e.preventDefault(); player.toggle(); }
  });

  document.addEventListener('click', async (e) => {
    const cmd = (e.target as HTMLElement).closest<HTMLElement>('[data-cmd]');
    if (cmd) {
      unlockAudio();
      const c = cmd.dataset.cmd;
      if (c === 'toggle') player.toggle();
      else if (c === 'prev') player.prev();
      else if (c === 'next') player.next();
      else if (c === 'replay') player.replay();
      return;
    }
    const share = (e.target as HTMLElement).closest<HTMLElement>('[data-share]');
    if (share) {
      const u = location.href.split('#')[0];
      const d = { title: `${work.name}简笔画 - 一笔画 Stroke Park`, text: `${work.desc}，${steps.length} 步画完`, url: u };
      if (navigator.share) { try { await navigator.share(d); return; } catch { /* 用户取消 */ } }
      try { await navigator.clipboard.writeText(u); toast('链接已复制'); } catch { toast('复制失败，请复制地址栏里的网址'); }
      return;
    }
    const pr = (e.target as HTMLElement).closest<HTMLElement>('[data-print]');
    if (pr) {
      stopSpeak();
      // 把步骤小图复制到打印区
      $$('[data-print-fig]').forEach((ph) => {
        const i = Number(ph.dataset.printFig);
        ph.innerHTML = cells[i]?.querySelector('svg')?.outerHTML ?? '';
      });
      const cls = `print-${pr.dataset.print}`;
      document.body.classList.add(cls);
      const clean = () => document.body.classList.remove(cls);
      window.addEventListener('afterprint', clean, { once: true });
      setTimeout(() => window.print(), 60);
      return;
    }
    const dl = (e.target as HTMLElement).closest<HTMLElement>('[data-dl]');
    if (dl) void download(dl.dataset.dl === 'png' ? 'png' : 'svg');
  });

  // ----------------------------------------
  // 下载线稿
  // ----------------------------------------
  const svgMarkup = () => {
    const src = $('#print-color .art');
    if (!src) return '';
    const c = src.cloneNode(true) as SVGSVGElement;
    c.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    c.setAttribute('width', '1200');
    c.setAttribute('height', '1200');
    c.setAttribute('class', '');
    c.style.setProperty('--ink', '#22252e');
    c.removeAttribute('role');
    const bg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    bg.setAttribute('width', '100');
    bg.setAttribute('height', '100');
    bg.setAttribute('fill', '#fff');
    c.insertBefore(bg, c.firstChild);
    return new XMLSerializer().serializeToString(c);
  };

  const save = (href: string, name: string) => {
    const a = document.createElement('a');
    a.href = href;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  async function download(kind: 'svg' | 'png') {
    const name = `一笔画-${work.name}`;
    const raw = svgMarkup();
    if (!raw) return;
    if (kind === 'svg') {
      save(URL.createObjectURL(new Blob([raw], { type: 'image/svg+xml;charset=utf-8' })), `${name}.svg`);
      return;
    }
    try {
      const href = URL.createObjectURL(new Blob([raw], { type: 'image/svg+xml;charset=utf-8' }));
      const img = new Image();
      img.src = href;
      await img.decode();
      const cv = document.createElement('canvas');
      cv.width = cv.height = 1200;
      cv.getContext('2d')!.drawImage(img, 0, 0, 1200, 1200);
      URL.revokeObjectURL(href);
      cv.toBlob((b) => b && save(URL.createObjectURL(b), `${name}.png`), 'image/png');
    } catch {
      toast('下载失败，换 SVG 试试');
    }
  }

  // ----------------------------------------
  // 我的记录
  // ----------------------------------------
  const paintRec = () => {
    const w = get().works[id];
    txt('#rec-watched', w?.watched ? `看过 ${w.watched} 次` : '还没看过');
    txt('#rec-trace', w?.stars ? `${'★'.repeat(w.stars)} 最好 ${w.trace} 分` : w?.trace ? `最好 ${w.trace} 分` : '还没画过');
    txt('#rec-paint', w?.painted ? `涂过 ${w.painted} 次` : '还没涂过');
  };
  subscribe(paintRec);
  paintRec();

  // ----------------------------------------
  // 跟着画
  // ----------------------------------------
  const guide = $('#trace-guide') as SVGSVGElement | null;
  const stage = $('#trace-stage');
  const hint = $('#trace-hint'), pos = $('#trace-pos');
  const scoreCard = $('#score-card');
  const NS = 'http://www.w3.org/2000/svg';
  const targets = steps.map((s) => targetPoints([s]));
  const allTargets = targetPoints(steps);
  let board: Board | null = null;
  let tmode: TraceMode = 'copy';
  let tStep = 0;
  let mark = 0; // 当前这一笔开始时已有的落笔点数
  let doneAll = false;

  const pathEl = (d: string, cls: string, fill?: string) => {
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', d);
    p.setAttribute('class', cls);
    if (fill) { p.setAttribute('fill', fill); p.setAttribute('fill-bg', '1'); }
    return p;
  };

  const renderGuide = (miss?: number[][]) => {
    if (!guide) return;
    guide.replaceChildren();
    // 之前跳过、没亲手画的步骤显示成墨线；亲手画过的留给孩子自己的蓝色笔迹
    for (let k = 0; k < tStep; k++) if (!(k in drawn)) guide.appendChild(pathEl(steps[k].d, 'g-done', steps[k].fill ? 'var(--ink)' : undefined));
    if (tmode === 'copy' && tStep < steps.length) {
      guide.appendChild(pathEl(steps[tStep].d, 'g-cur'));
      const c = document.createElementNS(NS, 'circle');
      const p = targets[tStep][0];
      c.setAttribute('cx', String(p[0])); c.setAttribute('cy', String(p[1])); c.setAttribute('r', '2.6');
      c.setAttribute('class', 'g-start');
      guide.appendChild(c);
    }
    if (tmode === 'blind') guide.classList.add('is-reveal'); else guide.classList.remove('is-reveal');
    for (const m of miss || []) {
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('cx', String(m[0])); c.setAttribute('cy', String(m[1])); c.setAttribute('r', '1.5');
      c.setAttribute('class', 'g-miss');
      guide.appendChild(c);
    }
  };
  const drawn: Record<number, boolean> = {};

  const setHidden = (sel: string, v: boolean) => { const e = $(sel); if (e) e.hidden = v; };
  const setHint = (t: string) => { if (hint) hint.textContent = t; };
  const setPos = () => { if (pos) pos.textContent = tmode === 'copy' ? `第 ${tStep + 1} 笔 / 共 ${steps.length} 笔` : `不看底稿 · 自由画`; };

  /** compact：变成贴在底部的小横幅，不挡住孩子的画（盲画时要和底稿对比） */
  const showScore = (r: { score: number; coverage: number; accuracy: number }, nextLabel: string, compact = false) => {
    if (!scoreCard) return;
    scoreCard.hidden = false;
    scoreCard.classList.toggle('is-compact', compact);
    const n = starsOf(r.score);
    txt('#score-num', String(r.score));
    txt('#score-stars', '★'.repeat(n) + '☆'.repeat(3 - n));
    txt('#score-verdict', verdictOf(r.score));
    txt('#trace-next-label', nextLabel);
    const cov = $<HTMLElement>('#bar-cov'), acc = $<HTMLElement>('#bar-acc');
    if (cov) cov.style.width = '0%';
    if (acc) acc.style.width = '0%';
    txt('#pct-cov', `${Math.round(r.coverage * 100)}%`);
    txt('#pct-acc', `${Math.round(r.accuracy * 100)}%`);
    setTimeout(() => {
      if (cov) cov.style.width = `${Math.round(r.coverage * 100)}%`;
      if (acc) acc.style.width = `${Math.round(r.accuracy * 100)}%`;
    }, 80);
    if (hint) hint.hidden = true;
  };
  const hideScore = () => { if (scoreCard) scoreCard.hidden = true; if (hint) hint.hidden = false; };

  const tScores: number[] = [];
  const onStroke = () => {
    if (!board || doneAll) return;
    if (tmode === 'blind') { setHint(board.count ? '画好了就点下面的「我画好了」' : '先想一想从哪一笔开始'); return; }
    const mine = board.points().slice(mark);
    const pass = (scoreValue: number) => {
      drawn[tStep] = true;
      tScores[tStep] = scoreValue;
      ding();
      tStep++;
      mark = board!.points().length;
      renderGuide();
      setPos();
      if (tStep >= steps.length) finishTrace();
      else setHint(scoreValue >= 85 ? `${scoreValue} 分，画得真好！下一笔：${steps[tStep].tip}` : `这一笔 ${scoreValue} 分，过了！下一笔：${steps[tStep].tip}`);
    };
    // 要涂黑的小点（眼睛、鼻头）没有线可描：在起点上画一下就算过
    if (!targets[tStep].length) { if (mine.length) pass(95); return; }
    const r = score(mine, targets[tStep]);
    if (r.score >= 50) {
      pass(r.score);
    } else if (board.count) {
      const miss = uncovered(mine, targets[tStep]);
      // 漏掉的地方太多就不标了，免得一片红；标一部分提示孩子补哪里
      renderGuide(miss.length < 40 ? miss : miss.filter((_, i) => i % 3 === 0));
      setHint(mine.length < 6 ? '沿着浅色的线，一笔画下来' : miss.length ? '红点的地方还没画到，补一补' : '很好，再描一小段就过了');
    }
  };

  const finishTrace = () => {
    if (!board || doneAll) return;
    doneAll = true;
    const avg = tmode === 'copy'
      ? Math.round(tScores.reduce((a, b) => a + b, 0) / Math.max(1, tScores.length))
      : score(board.points(), allTargets).score;
    const r = tmode === 'copy' ? { score: avg, coverage: 1, accuracy: avg / 100 } : score(board.points(), allTargets);
    const compact = tmode === 'blind';
    if (compact && guide) { guide.classList.add('is-reveal'); guide.style.display = ''; }
    const rec = recordTrace(id, r.score);
    confetti(130);
    tada();
    if (rec.gained) toast(`+${rec.gained} 经验`);
    paintRec();
    showScore(r, '去涂色', compact);
  };

  const resetTrace = () => {
    doneAll = false;
    tStep = 0;
    mark = 0;
    tScores.length = 0;
    for (const k in drawn) delete drawn[k];
    board?.clear();
    hideScore();
    renderGuide();
    setPos();
    setHint(tmode === 'copy' ? '沿着浅色的线，一笔画下来' : '不看底稿，照右上角的小图自己画');
  };

  const setTMode = (m: TraceMode) => {
    tmode = m;
    $$('[data-tmode]').forEach((b) => setIcon(b, b.dataset.tmode === m));
    if (guide) guide.style.display = m === 'blind' && !doneAll ? 'none' : '';
    setHidden('#trace-ref', m !== 'blind');
    setHidden('#trace-skip', m === 'blind');
    setHidden('#trace-finish', m !== 'blind');
    resetTrace();
  };

  shown.trace = () => {
    if (!board && stage) {
      board = mountBoard(stage, onStroke);
      renderGuide();
      setPos();
    }
  };
  setTMode('copy');

  $$('[data-tmode]').forEach((b) => b.addEventListener('click', () => setTMode((b.dataset.tmode as TraceMode) || 'copy')));
  document.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-tcmd]');
    if (!b || !board) return;
    const c = b.dataset.tcmd;
    if (c === 'undo') { if (doneAll) resetTrace(); else board.undo(); }
    else if (c === 'clear') resetTrace();
    else if (c === 'retry') resetTrace();
    else if (c === 'skip') {
      if (doneAll) return;
      tStep++;
      mark = board!.points().length;
      renderGuide();
      setPos();
      if (tStep >= steps.length) {
        // 全靠跳过就没有成绩，把完整的样子亮出来
        doneAll = true;
        board.clear();
        for (let i = 0; i < steps.length; i++) delete drawn[i];
        tStep = steps.length;
        renderGuide();
        setHint('这是完整的样子，试着自己画一遍吧');
      } else setHint(`下一笔：${steps[tStep].tip}`);
    } else if (c === 'next') {
      if (doneAll) showTab('paint', true);
    } else if (c === 'finish') finishTrace();
  });

  // ----------------------------------------
  // 涂一涂
  // ----------------------------------------
  const palette = $('#palette');
  const custom = $<HTMLInputElement>('#custom-color');
  let painter: Painter | null = null;
  let firstFill = true;
  CRAYONS.forEach((c) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'swatch';
    b.style.setProperty('--c', c);
    b.dataset.color = c;
    b.setAttribute('aria-label', `颜色 ${c}`);
    b.setAttribute('aria-pressed', String(c === CRAYONS[3]));
    palette?.insertBefore(b, $<HTMLElement>('.swatch.custom', palette));
  });
  const pickColor = (c: string) => {
    painter?.setColor(c);
    $$('.swatch', palette!).forEach((x) => setIcon(x, x.dataset.color === c));
    $('[data-pcmd="eraser"]') && setIcon($('[data-pcmd="eraser"]')!, false);
  };
  palette?.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('.swatch');
    if (b && b.dataset.color) pickColor(b.dataset.color);
  });
  custom?.addEventListener('input', () => {
    const v = custom.value;
    const box = custom.closest<HTMLElement>('.swatch');
    box?.style.setProperty('--custom', v);
    painter?.setColor(v);
    $$('.swatch', palette!).forEach((x) => setIcon(x, x === box));
    $('[data-pcmd="eraser"]') && setIcon($('[data-pcmd="eraser"]')!, false);
  });
  shown.paint = () => {
    if (!painter) {
      const card = $('#paint-card')!;
      painter = mountPainter(card, work, () => {
        if (firstFill) { firstFill = false; const g = recordPaint(id); if (g) toast(`+${g} 经验`); paintRec(); }
      });
    }
  };
  document.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-pcmd]');
    if (!b || !painter) return;
    const c = b.dataset.pcmd;
    if (c === 'undo') painter.undo();
    else if (c === 'clear') { painter.clear(); toast('已经清空，重新涂吧'); }
    else if (c === 'eraser') {
      const on = b.getAttribute('aria-pressed') !== 'true';
      painter.setEraser(on);
      setIcon(b, on);
      if (on) $$('.swatch', palette!).forEach((x) => setIcon(x, false));
      else pickColor(CRAYONS[3]);
    } else if (c === 'save') {
      const u = painter.exportPng();
      if (u) save(u, `一笔画-我涂的${work.name}.png`);
    }
  });

  // ----------------------------------------
  // 写一写（汉字笔顺）
  // ----------------------------------------
  const writers = new Map<string, { animateCharacter: () => void; quiz: (o: object) => void; cancelQuiz: () => void; updateDimensions: (d: object) => void }>();
  const loadHanzi = `${BASE}/hanzi/`;
  const setupChar = async (target: HTMLElement) => {
    const ch = target.dataset.char || '';
    const size = Math.max(120, Math.round(target.getBoundingClientRect().width || 220));
    const { default: HanziWriter } = await import('hanzi-writer');
    if (writers.has(ch)) { writers.get(ch)!.updateDimensions({ width: size, height: size }); return; }
    const w = HanziWriter.create(target, ch, {
      width: size,
      height: size,
      padding: 8,
      charDataLoader: (c, onLoad, onError) => {
        fetch(`${loadHanzi}${encodeURIComponent(c)}.json`)
          .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
          .then(onLoad, onError);
      },
      strokeColor: '#22252e',
      radicalColor: '#1683e7',
      outlineColor: '#d6cfc0',
      highlightColor: '#ffc94d',
      drawingColor: '#2f6fed',
      drawingWidth: 5,
      strokeAnimationSpeed: 1,
      delayBetweenStrokes: 280,
      showOutline: true,
      showCharacter: true,
    });
    writers.set(ch, w);
  };
  shown.hanzi = () => { $$('.hanzi-target').forEach((t) => void setupChar(t)); };
  let rz = 0;
  window.addEventListener('resize', () => {
    clearTimeout(rz);
    rz = window.setTimeout(() => { if (curTab === 'hanzi') $$('.hanzi-target').forEach((t) => void setupChar(t)); }, 250);
  });
  document.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-hcmd]');
    const w = b && writers.get(b.dataset.char || '');
    if (!b || !w) return;
    if (b.dataset.hcmd === 'animate') w.animateCharacter();
    else w.quiz({
      onMistake: () => toast('顺着浅色的线写，再来一次'),
      onComplete: () => { confetti(60); ding(); toast('写对了！'); },
    });
  });

  // ----------------------------------------
  // 进来时按网址打开对应位置
  // ----------------------------------------
  paintStep(0);
  const applyHash = () => {
    const h = location.hash.slice(1);
    const m = /^step-(\d+)$/.exec(h);
    if (m && steps[Number(m[1]) - 1]) { showTab('watch'); player.goTo(Number(m[1]) - 1, true); }
    else if (['trace', 'paint', 'hanzi'].includes(h) && shown[h]) showTab(h);
  };
  applyHash();
  window.addEventListener('hashchange', applyHash);
  if (!/^#step-/.test(location.hash)) setTimeout(() => { if (!player.playing && player.progress === 0) void player.play(); }, 700);
}
