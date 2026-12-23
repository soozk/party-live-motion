import { draw, type Phone } from './render';
import { groupTotal, SETS, stillTime, total } from './tokens';

export function initPlayer(): void {
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const PH: Phone[] = [...document.querySelectorAll<HTMLButtonElement>('.phone')].map((el) => {
    const S = SETS[+el.dataset.s!],
      f = S.feels[+el.dataset.f!];
    return { el, cv: el.firstElementChild as HTMLCanvasElement, S, f, t: stillTime(S, f), ct: 0, run: false, seen: false, vis: false, loop: 'loop' in el.dataset };
  });

  let rate = 1,
    last = 0,
    raf = 0;

  /* t만 증가시키는 루프: 4배 느리게 보기는 rate만 바꿉니다 */
  const tick = (n: number) => {
    const dt = Math.min(n - last, 50) * rate;
    last = n;
    let on = false;
    for (const P of PH) {
      if (!P.run || !P.vis) continue;
      P.t += dt;
      P.ct += dt;
      /* 비교 묶음은 가장 긴 느낌이 끝나면 함께 다시 시작 */
      const T = P.loop ? total(P.S, P.f) : groupTotal(P.S);
      if (P.t > T + 700) P.t = 0;
      draw(P);
      on = true;
    }
    raf = on ? requestAnimationFrame(tick) : 0;
  };
  const go = () => {
    if (!raf) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  };
  const play = (P: Phone) => {
    P.t = 0;
    P.run = true;
    P.seen = true;
    go();
  };

  /* 화면 밖 캔버스는 그리지 않음 */
  const io = new IntersectionObserver(
    (es) => {
      for (const e of es) {
        const P = PH.find((p) => p.el === e.target)!;
        P.vis = e.isIntersecting;
        if (P.vis) {
          draw(P);
          if (!P.seen && !still) play(P);
          else if (P.run) go();
        }
      }
    },
    { threshold: 0.25 },
  );
  const ro = new ResizeObserver(() => PH.forEach((P) => P.vis && draw(P)));

  PH.forEach((P) => {
    draw(P);
    io.observe(P.el);
    ro.observe(P.cv);
    /* 같은 비교 묶음을 동시에 재생 */
    P.el.onclick = () => (P.loop ? play(P) : PH.filter((q) => !q.loop && q.S === P.S).forEach(play));
  });

  const all = document.getElementById('all')!;
  all.onclick = () => {
    PH.filter((P) => P.vis).forEach(play);
    if (!PH.some((P) => P.vis)) document.querySelector('.sec')?.scrollIntoView();
  };
  const slow = document.getElementById('slow')!;
  slow.onclick = () => {
    const v = slow.getAttribute('aria-checked') !== 'true';
    slow.setAttribute('aria-checked', String(v));
    rate = v ? 0.25 : 1;
    PH.filter((P) => P.vis).forEach(play);
  };
}
