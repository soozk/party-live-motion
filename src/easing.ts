import { EASE, EASE_FALL, type EaseName } from './tokens';

export const bez =
  ([a, b, c, d]: readonly [number, number, number, number]) =>
  (x: number): number => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let lo = 0,
      hi = 1,
      t = x;
    for (let i = 0; i < 22; i++) {
      t = (lo + hi) / 2;
      const v = 3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t * t * c + t ** 3;
      v < x ? (lo = t) : (hi = t);
    }
    return 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * d + t ** 3;
  };

export const clamp = (v: number): number => Math.max(0, Math.min(1, v));
export const fall = bez(EASE_FALL);
export const easeOf = (name: EaseName) => bez(EASE[name]);

/* 시드 고정 난수: 세 느낌이 같은 입자 배치를 쓰게 함 */
export const rng = (s: number) => () => {
  s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
