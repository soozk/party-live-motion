import { IMG } from './assets';
import { chat } from './effects/chat';
import { confetti } from './effects/confetti';
import { heart } from './effects/heart';
import { spotlight } from './effects/spotlight';
import type { Effect } from './effects/types';
import { total, type Feel, type MotionSet, type SetId } from './tokens';

/* 구현된 효과만 등록합니다 */
const EFFECTS: Partial<Record<SetId, Effect>> = { heart, confetti, spot: spotlight };

export const hasEffect = (id: SetId): boolean => id in EFFECTS;

const EYE: [number, number, number] = [248, 469, 44.5];

export interface Phone {
  el: HTMLButtonElement;
  cv: HTMLCanvasElement;
  S: MotionSet;
  f: Feel;
  t: number; // 효과 경과 시간
  ct: number; // 댓글 경과 시간 (효과와 별개로 계속 흐름)
  run: boolean;
  seen: boolean;
  vis: boolean;
  loop: boolean; // 첫 화면의 단독 반복
}

export function draw(P: Phone): void {
  const { cv, S, f, t } = P,
    w = Math.round(cv.clientWidth * Math.min(devicePixelRatio || 1, 2));
  if (!w) return;
  if (cv.width !== w) {
    cv.width = w;
    cv.height = Math.round((w * 852) / 393);
  }
  const g = cv.getContext('2d')!,
    k = w / 393;
  g.setTransform(k, 0, 0, k, 0, 0);
  const b = IMG[S.base],
    a = S.alt ? IMG[S.alt] : null,
    T = total(S, f),
    fx = EFFECTS[S.id];
  if (b?.naturalWidth) g.drawImage(b, 0, 0, 393, 852);
  chat(g, P.ct);
  if (!fx || t <= 0 || t >= T) return;
  if (a?.naturalWidth && t < T * 0.86) {
    /* 오른쪽 눈만 표정 화면으로 교체 */
    g.save();
    g.beginPath();
    g.arc(EYE[0], EYE[1], EYE[2], 0, 7);
    g.clip();
    const r = fx.eyeRotation?.(f, t) ?? 0;
    if (r) {
      g.translate(EYE[0], EYE[1]);
      g.rotate(r);
      g.translate(-EYE[0], -EYE[1]);
    }
    g.drawImage(a, 0, 0, 393, 852);
    g.restore();
  }
  fx.paint(g, f, t);
}
