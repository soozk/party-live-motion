import { rng } from './easing';
import { COUNT } from './tokens';

/* 같은 배치를 세 느낌이 함께 쓰므로 차이는 토큰 값에서만 생깁니다 */

/* 하트: 터진 직후의 자리 [x, y, 너비, 색 번호] (393×852 화면 좌표) */
export const MINT = ['#56ffd9', '#6affe0', '#8dffe6', '#a0ffea', '#abffec', '#c8fff4', '#dcfff7', '#f2fffc'];
const SEEDS: [number, number, number, number][] = [[116,220,12,2],[105,268,11,2],[264,248,20,5],[273,335,16,4],[335,328,20,5],[161,398,20,1],[146,410,24,4],[83,437,36,3],[272,391,13,7],[331,408,27,6],[372,427,13,3],[24,462,14,4],[280,450,24,5],[250,479,17,4],[174,525,19,1],[255,514,14,2],[338,519,29,1],[289,541,13,3],[307,551,19,0],[162,554,15,3],[182,574,10,1],[111,586,16,6],[130,625,24,1],[289,616,26,2],[202,660,21,5],[329,674,23,7],[107,713,30,3],[184,709,30,0],[52,330,22,2],[210,300,15,3],[338,226,14,1],[44,250,17,5],[190,232,22,0],[66,552,18,2],[360,590,16,4],[230,612,14,6]];

export interface HeartPos {
  x: number;
  y: number;
  w: number;
  c: string;
  f: number; // 낙하 거리
  sw: number; // 좌우 흔들림
  p: number; // 흔들림 위상
}

const r1 = rng(7);
export const HEARTS: HeartPos[] = SEEDS.map(([x, y, w, c]) => ({
  x: x + (x - 197) * 0.06,
  y: y - 105,
  w,
  c: MINT[c],
  f: 120 + r1() * 130,
  sw: (r1() - 0.5) * 30,
  p: r1() * 6,
}));

/* 파티클: 양옆에서 폭죽처럼 터져 화면 전체로 퍼진 뒤 떨어짐.
   화면을 9×10칸으로 나눠 한 칸에 한 장씩 보내므로 가운데로 몰리지 않음. z가 클수록 가깝고, 크고, 빨리 떨어짐 */
export interface Paper {
  ox: number; oy: number; tx: number; ty: number;
  s: number; f: number; w: number; p: number; r: number; rv: number; fv: number; k: number; c: string;
}
const r2 = rng(21);
const PAPER_COLORS = ['#3ff0ad', '#5fd6de', '#0f9a94', '#c06fc0', '#ff8fd0', '#3d4c8c', '#7a3f94'];
export const PAPER: Paper[] = Array.from({ length: COUNT.confetti }, (_, i) => {
  const j = (i * 37) % 90,
    tx = -14 + ((j % 9) + r2()) * 421 / 9,
    ty = 14 + (Math.floor(j / 9) + r2()) * 46,
    L = r2() < 0.72 - (tx / 393) * 0.44,
    h = r2(),
    z = h < 0.7 ? 0.65 + r2() * 0.35 : h < 0.94 ? 1.1 + r2() * 0.4 : 1.9 + r2() * 0.5;
  return {
    ox: L ? -14 : 407, oy: 600, tx, ty,
    s: 11.5 * z,
    f: 200 + 230 * z * (0.8 + r2() * 0.4),
    w: (tx - 196) * 0.22 + (r2() - 0.5) * 60,
    p: r2() * 6, r: r2() * 6, rv: (r2() - 0.5) * 7, fv: 9 + r2() * 12,
    k: r2() < 0.28 ? 0.32 : 0.74,
    c: PAPER_COLORS[(r2() * 7) | 0],
  };
});
