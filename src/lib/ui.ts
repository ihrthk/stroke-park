// ============================================
// 小部件：轻提示、撒花、朗读、音效
// ============================================
import { get } from './progress';

let toastWrap: HTMLElement | null = null;

/** 顶部轻提示，2.4 秒后消失 */
export function toast(text: string, ms = 2400): void {
  toastWrap = toastWrap || document.getElementById('toast-wrap');
  if (!toastWrap) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = text;
  toastWrap.appendChild(el);
  setTimeout(() => {
    el.classList.add('is-leaving');
    setTimeout(() => el.remove(), 300);
  }, ms);
  while (toastWrap.children.length > 3) toastWrap.firstElementChild?.remove();
}

// ----------------------------------------
// 撒花
// ----------------------------------------
const COLORS = ['#ff6b4a', '#ffc94d', '#2ec4b6', '#8b6cf6', '#ff8fab', '#4d9de0'];
let confettiCv: HTMLCanvasElement | null = null;

/** 在整个窗口上撒一把彩纸 */
export function confetti(count = 120): void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!confettiCv) {
    confettiCv = document.createElement('canvas');
    confettiCv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:300;';
    document.body.appendChild(confettiCv);
  }
  const cv = confettiCv;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const W = window.innerWidth, H = window.innerHeight;
  cv.width = W * dpr; cv.height = H * dpr;
  const ctx = cv.getContext('2d');
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const parts = Array.from({ length: count }, () => {
    const side = Math.random() < 0.6;
    return {
      x: W / 2 + (Math.random() - 0.5) * W * 0.3,
      y: H * 0.42,
      vx: (Math.random() - 0.5) * 16,
      vy: -Math.random() * 15 - 5,
      w: 6 + Math.random() * 7,
      h: 4 + Math.random() * 6,
      a: Math.random() * Math.PI,
      va: (Math.random() - 0.5) * 0.4,
      c: COLORS[(Math.random() * COLORS.length) | 0],
      round: !side && Math.random() < 0.5,
    };
  });
  const t0 = performance.now();
  const tick = (t: number) => {
    const k = (t - t0) / 1000;
    ctx.clearRect(0, 0, W, H);
    let alive = 0;
    for (const p of parts) {
      p.vy += 0.45;
      p.vx *= 0.985;
      p.x += p.vx; p.y += p.vy; p.a += p.va;
      if (p.y < H + 20) {
        alive++;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.a);
        ctx.globalAlpha = Math.max(0, 1 - k / 2.4);
        ctx.fillStyle = p.c;
        if (p.round) { ctx.beginPath(); ctx.arc(0, 0, p.w / 2.4, 0, Math.PI * 2); ctx.fill(); }
        else ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.a * 2)));
        ctx.restore();
      }
    }
    if (alive && k < 2.6) requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, W, H);
  };
  requestAnimationFrame(tick);
}

// ----------------------------------------
// 朗读
// ----------------------------------------
let voice: SpeechSynthesisVoice | null = null;
let picking: Promise<void> | null = null;

function pickVoice(): Promise<void> {
  if (picking) return picking;
  picking = new Promise((resolve) => {
    const synth = window.speechSynthesis;
    if (!synth) return resolve();
    const choose = () => {
      const all = synth.getVoices();
      voice =
        all.find((v) => /^zh[-_]CN$/i.test(v.lang) && /xiaoxiao|xiaoyi|huihui|tingting|meijia|female|女/i.test(v.name)) ||
        all.find((v) => /^zh[-_]CN$/i.test(v.lang)) ||
        all.find((v) => /^zh/i.test(v.lang)) ||
        null;
      resolve();
    };
    choose();
    if (!synth.getVoices().length) synth.addEventListener('voiceschanged', choose, { once: true });
  });
  return picking;
}

export const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

/** 朗读一句话，读完（或读不了）后结束 */
export function speak(text: string, rate = 1): Promise<void> {
  const synth = window.speechSynthesis;
  if (!synth || !text.trim()) return Promise.resolve();
  synth.cancel();
  return pickVoice().then(
    () =>
      new Promise<void>((resolve) => {
        const u = new SpeechSynthesisUtterance(text.replace(/[「」“”]/g, ''));
        u.lang = 'zh-CN';
        u.rate = Math.max(0.6, Math.min(1.6, rate));
        if (voice) u.voice = voice;
        let done = false;
        const fin = () => { if (!done) { done = true; resolve(); } };
        u.onend = fin;
        u.onerror = fin;
        // 兜底：有些浏览器在页面切到后台时既不触发 onend 也不触发 onerror
        setTimeout(fin, Math.max(3000, text.length * 420 / rate));
        synth.speak(u);
      }),
  );
}

export function stopSpeak(): void {
  window.speechSynthesis?.cancel();
}

// ----------------------------------------
// 音效：用浏览器自带的合成器做两个小声音，不需要音频文件
// ----------------------------------------
let ac: AudioContext | null = null;

function tone(freq: number, at: number, dur = 0.22, gain = 0.09) {
  const t = ac!.currentTime + at;
  const o = ac!.createOscillator();
  const g = ac!.createGain();
  o.type = 'sine';
  o.frequency.setValueAtTime(freq, t);
  o.frequency.exponentialRampToValueAtTime(freq * 1.5, t + dur * 0.4);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(ac!.destination);
  o.start(t);
  o.stop(t + dur + 0.02);
}

/** 浏览器规定：用户碰过页面之后才允许出声 */
export function unlockAudio(): void {
  try {
    ac = ac || new AudioContext();
    if (ac.state === 'suspended') void ac.resume();
  } catch {
    ac = null;
  }
}

/** 画完一笔：叮 */
export function ding(): void {
  if (!get().opts.sound) return;
  try {
    unlockAudio();
    if (!ac || ac.state !== 'running') return;
    tone(880, 0);
  } catch {
    /* 出不了声就算了 */
  }
}

/** 整张画完：叮叮叮 */
export function tada(): void {
  if (!get().opts.sound) return;
  try {
    unlockAudio();
    if (!ac || ac.state !== 'running') return;
    tone(660, 0, 0.26);
    tone(880, 0.12, 0.26);
    tone(1320, 0.24, 0.4);
  } catch {
    /* 出不了声就算了 */
  }
}
