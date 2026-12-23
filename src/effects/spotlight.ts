import { IMG } from '../assets';
import { clamp, easeOf } from '../easing';
import { HOLD, OUT, type Feel } from '../tokens';
import { CHAT, FONT } from './chat';
import type { Effect } from './types';

const BODY = 'rgb(164,242,100)';

/* 웃음: 세 번씩 두 차례 들썩이고 웃는 얼굴로 멈춤 */
function laugh(f: Feel, t: number) {
  const s = t - f.d1 - f.d2 * 0.6,
    end = f.d1 + f.d2 + f.st * 2 + HOLD;
  if (s < 0 || t > end) return null;
  const u = s / f.d3!,
    c = u < 7.6 ? u % 4.6 : 9;
  return {
    on: clamp(s / 90),
    y: c < 3 ? Math.sin((c % 1) * Math.PI) : 0,
    r: c < 3 ? (Math.floor(c) % 2 ? 1 : -1) * Math.sin((c % 1) * Math.PI) : 0,
  };
}
type Laugh = NonNullable<ReturnType<typeof laugh>>;

function face(g: CanvasRenderingContext2D, L: Laugh | null) {
  if (!L) {
    g.save();
    g.beginPath();
    g.moveTo(102, 477);
    g.arc(145, 477, 43, Math.PI, 0);
    g.moveTo(205, 477);
    g.arc(248, 477, 43, Math.PI, 0);
    g.moveTo(222.5, 498);
    g.ellipse(196.7, 498, 25.8, 31.5, 0, 0, Math.PI);
    g.clip();
    g.drawImage(IMG.green, 0, 0, 393, 852);
    g.restore();
    return;
  }
  g.save();
  g.translate(196.5, 480 - L.y * 9);
  g.rotate(L.r * 0.035);
  g.lineCap = g.lineJoin = 'round';
  for (const m of [-1, 1]) {
    g.save();
    g.translate(m * 51.5, -4);
    g.fillStyle = '#fff';
    g.beginPath();
    g.arc(0, 0, 43, Math.PI, 0);
    g.quadraticCurveTo(0, -13 - L.y * 5, -43, 0);
    g.fill();
    g.strokeStyle = '#121214';
    g.lineWidth = 10;
    g.beginPath();
    g.moveTo(-23, -13);
    g.quadraticCurveTo(0, -41 - L.y * 3, 23, -13);
    g.stroke();
    g.restore();
  }
  const h = 25 + L.y * 17,
    w = 31 + L.y * 3;
  g.translate(0, 15);
  g.beginPath();
  g.moveTo(-w, 0);
  g.quadraticCurveTo(0, 7, w, 0);
  g.bezierCurveTo(w, h * 1.25, -w, h * 1.25, -w, 0);
  g.closePath();
  g.fillStyle = '#121214';
  g.strokeStyle = '#121214';
  g.lineWidth = 6;
  g.stroke();
  g.fill();
  g.clip();
  g.fillStyle = '#ff5f9e';
  g.beginPath();
  g.ellipse(0, h * 1.02, w * 0.62, h * 0.42, 0, 0, 7);
  g.fill();
  g.restore();
}

const BEAMS: [number, number, number, number][] = [
  [0, 0.2, 0.62, -0.3],
  [-0.3, 0.03, 0.4, -0.62],
  [0.3, 0.045, 0.4, 0.62],
];

export const spotlight: Effect = {
  paint(g, f, t) {
    const e = easeOf(f.e),
      end = f.d1 + f.d2 + f.st * 2 + HOLD,
      o = 1 - clamp((t - end) / OUT),
      pin = e(t / f.d1),
      L = laugh(f, t);
    if (L) {
      /* 몸 들썩임: 댓글 위쪽(y 225~600)만 세로로 늘였다 줄임 */
      const i = IMG.green,
        z = i.naturalWidth / 393,
        h = 375 * (1 + L.y * 0.022);
      g.fillStyle = '#121214';
      g.fillRect(0, 225, 393, 60);
      g.drawImage(i, 0, 225 * z, 393 * z, 375 * z, 0, 600 - h, 393, h);
      g.fillStyle = BODY;
      g.fillRect(96, 424, 200, 112);
    }
    /* 빛줄기 3개: 넓은 중심광과 가는 보조광 */
    BEAMS.forEach(([to, h, al, from], i) => {
      const q = (t - f.d1 - i * f.st) / f.d2;
      if (q <= 0) return;
      const a = from + (to - from) * e(q),
        len = 640,
        w = h * (0.35 + 0.65 * e(q));
      g.save();
      g.globalAlpha = al * o * clamp(q * 2.2);
      g.translate(197, -24);
      g.rotate(-a);
      const G = g.createLinearGradient(0, 0, 0, len);
      G.addColorStop(0, '#fffff000');
      G.addColorStop(0.22, '#fdfdd2cc');
      G.addColorStop(0.72, '#ecff86');
      G.addColorStop(1, '#ecff8600');
      g.fillStyle = G;
      g.beginPath();
      g.moveTo(-3, 0);
      g.lineTo(3, 0);
      g.lineTo(Math.tan(w) * len, len);
      g.lineTo(-Math.tan(w) * len, len);
      g.fill();
      g.restore();
    });
    face(g, L); /* 표정은 빛 위에 그려 또렷하게 유지 */
    if (t > 0) {
      /* 상단 고정 댓글 */
      g.save();
      g.globalAlpha = clamp((t / f.d1) * 2) * o;
      g.translate(197, 372 + (1 - pin) * 36);
      const s = 0.86 + 0.14 * pin;
      g.scale(s, s);
      g.fillStyle = '#fff';
      g.beginPath();
      g.roundRect(-108, -22, 216, 44, 22);
      g.fill();
      g.drawImage(IMG.avatars, 112, 0, 56, 56, -100, -14, 28, 28);
      g.fillStyle = '#121214';
      g.font = '700 16px ' + FONT;
      g.textBaseline = 'middle';
      g.fillText(CHAT[0][0], -62, 1);
      g.fillStyle = '#ff5f9e';
      g.beginPath();
      g.arc(90, 0, 4, 0, 7);
      g.fill();
      g.restore();
    }
  },
};
