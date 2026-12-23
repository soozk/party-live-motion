import { clamp, easeOf, fall } from '../easing';
import { PAPER } from '../layout';
import type { Effect } from './types';
import { veil } from './veil';

export const confetti: Effect = {
  paint(g, f, t) {
    const e = easeOf(f.e);
    PAPER.forEach((p, i) => {
      const q = t - i * f.st;
      if (q <= 0) return;
      const b = e(q / f.d1),
        k = clamp((q - f.d1 * 0.6) / (f.d2 + f.d1 * 0.4));
      if (k >= 1) return;
      const x = p.ox + (p.tx - p.ox) * b + p.w * k + Math.sin(p.p + k * 8) * 14 * k,
        y = p.oy + (p.ty - p.oy) * b + p.f * fall(k);
      g.globalAlpha = clamp((1 - k) / 0.25) * (0.2 + 0.8 * veil(y)) * clamp(q / 40);
      g.save();
      g.translate(x, y);
      g.fillStyle = p.c;
      g.rotate(p.r + (b * 0.6 + k) * p.rv);
      g.scale(1, Math.cos(p.p + (b * 0.4 + k) * p.fv));
      g.transform(1, 0, 0.25, 1, 0, 0);
      g.fillRect(-p.s / 2, (-p.s * p.k) / 2, p.s, p.s * p.k);
      g.restore();
    });
    g.globalAlpha = 1;
  },
};
