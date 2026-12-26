import { hasEffect } from './render';
import { barMax, NAMES, SETS } from './tokens';

const $ = (id: string) => document.getElementById(id)!;

const phone = (si: number, fi: number, loop: boolean) =>
  `<button class="phone" data-s="${si}" data-f="${fi}" ${loop ? 'data-loop' : ''} aria-label="${SETS[si].title} ${NAMES[fi]} 다시 보기"><canvas></canvas></button>`;

/* 선택 이유: 선택한 느낌 이름만 굵은 흰색으로 강조 */
const why = (S: (typeof SETS)[number]): string => S.reason.replace(NAMES[S.pick], `<b>${NAMES[S.pick]}</b>`);

export function buildPage(): void {
  const shown = SETS.map((S, i) => ({ S, i })).filter(({ S }) => hasEffect(S.id));

  $('trio').innerHTML = shown
    .map(({ S, i }) => `<figure>${phone(i, S.pick, true)}<figcaption>${S.title}</figcaption></figure>`)
    .join('');

  $('nav').innerHTML = shown.map(({ S }) => `<a href="#${S.id}">${S.title}</a>`).join('');

  $('secs').innerHTML = shown
    .map(({ S, i }) => {
      const mx = barMax(S),
        row = (k: string, v: string | number) => `<div><dt>${k}</dt><dd>${v}</dd></div>`;
      return (
        `<section class="band sec" id="${S.id}" style="--c:${S.color}"><div class="top"><h2>${S.title}</h2><p>${S.desc}</p><p>${why(S)}</p></div><div class="feels">` +
        S.feels
          .map(
            (f, j) => `<figure class="feel${j === S.pick ? ' on' : ''}">${phone(i, j, false)}<figcaption><div class="name">${NAMES[j]}${j === S.pick ? '<span>선택</span>' : ''}</div>
  <div class="tl" aria-hidden="true"><i style="width:${(f.d1 / mx) * 100}%"></i><i style="width:${(f.d2 / mx) * 100}%"></i></div>
  <dl class="vals">${row(S.labels[0], f.d1 + 'ms') + row(S.labels[1], f.d2 + 'ms') + (f.d3 ? row(S.labels[2]!, f.d3 + 'ms') : '') + row('motion-stagger', f.st + 'ms') + row('easing', f.e)}</dl></figcaption></figure>`,
          )
          .join('') +
        '</div></section>'
      );
    })
    .join('');
}

/* 지금 보고 있는 섹션의 메뉴에 aria-current 표시. 메뉴와 섹션이 만들어진 뒤에 호출 */
export function trackCurrentSection(): void {
  const links = [...document.querySelectorAll<HTMLAnchorElement>('.bar nav a')],
    secs = links.map((a) => document.querySelector<HTMLElement>(a.getAttribute('href')!)!);
  const mark = () => {
    const y = innerHeight * 0.35;
    let k = -1;
    secs.forEach((x, i) => {
      if (x.getBoundingClientRect().top <= y) k = i;
    });
    links.forEach((a, i) => (i === k ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  };
  addEventListener('scroll', mark, { passive: true });
  addEventListener('resize', mark);
  mark();

  /* 메뉴를 눌러도 주소 끝에 #이 붙지 않게 이동 */
  links.forEach((l, i) =>
    l.addEventListener('click', (e) => {
      e.preventDefault();
      secs[i].scrollIntoView();
    }),
  );
  /* 새로고침하면 항상 맨 위에서 시작 */
  history.scrollRestoration = 'manual';
  const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  if (nav?.type === 'reload') {
    history.replaceState(null, '', location.pathname + location.search);
    scrollTo(0, 0);
    addEventListener('load', () => scrollTo(0, 0));
  }
}
