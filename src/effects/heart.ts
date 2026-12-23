import { clamp, easeOf, fall } from '../easing';
import { HEARTS } from '../layout';
import { veil } from './veil';
import { COUNT } from '../tokens';
import type { Effect } from './types';

/* 픽셀 하트: 1.3px 격자에 찍어 가장자리가 계단처럼 보이게 함 */
const PX = 1.3;
const SPR: Record<string, HTMLCanvasElement> = {};
const PATH = 'M50 100C40 86 0 62 0 27C0 9 12 0 26 0C39 0 47 8 50 20C53 8 61 0 74 0C88 0 100 9 100 27C100 62 60 86 50 100Z';

const sprite = (w: number, c: string): HTMLCanvasElement =>
  (SPR[w + c] ||= (() => {
    const n = Math.max(11, Math.round(w / PX) | 1),
      m = Math.round(n * 1.08),
      v = document.createElement('canvas');
    v.width = n;
    v.height = m;
    const g = v.getContext('2d')!,
      P = new Path2D(PATH);
    g.fillStyle = c;
    for (let y = 0; y < m; y++)
      for (let x = 0; x < n; x++) if (g.isPointInPath(P, ((x + 0.5) / n) * 100, ((y + 0.5) / m) * 100)) g.fillRect(x, y, 1, 1);
    return v;
  })());

export const heart: Effect = {
  paint(g, f, t) {
    const e = easeOf(f.e);
    g.imageSmoothingEnabled = false;
    HEARTS.forEach((p, i) => {
      const q = t - ((i * 17) % COUNT.heart) * f.st;
      if (q <= 0) return;
      const b = e(q / f.d1),
        k = clamp((q - f.d1 * 0.7) / (f.d2 + f.d1 * 0.3));
      if (k >= 1) return;
      const x = 197 + (p.x - 197) * b + Math.sin(p.p + k * 5) * p.sw * k,
        y = 530 + (p.y - 530) * b + p.f * fall(k),
        v = sprite(p.w, p.c),
        z = PX * (0.4 + 0.6 * b);
      g.globalAlpha = 0.92 * clamp((1 - k) / 0.4) * veil(y) * clamp(q / 60);
      g.drawImage(v, x - (v.width * z) / 2, y - (v.height * z) / 2, v.width * z, v.height * z);
    });
    g.globalAlpha = 1;
    g.imageSmoothingEnabled = true;
  },
  eyeRotation: (f, t) => ((t / f.d1) * 1.1) / (1 + t / 900),
};
