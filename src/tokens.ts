/* 모션 토큰: 화면, 타임라인 막대, 표시되는 숫자는 모두 이 파일만 읽습니다.
   값만 바꾸면 세 가지가 함께 바뀝니다. */

export type EaseName = 'ease-out' | 'ease-in-out' | 'expo-out' | 'back-out';
export type SetId = 'heart' | 'confetti' | 'spot';

export const EASE: Record<EaseName, [number, number, number, number]> = {
  'ease-out': [0, 0, 0.2, 1],
  'ease-in-out': [0.65, 0, 0.35, 1],
  'back-out': [0.34, 1.56, 0.64, 1],
  'expo-out': [0.16, 1, 0.3, 1],
};
/* 하트와 색종이의 낙하 */
export const EASE_FALL: [number, number, number, number] = [0.4, 0, 0.8, 0.9];

export interface Feel {
  d1: number; // heart/confetti: motion-burst, spot: motion-pop
  d2: number; // heart/confetti: motion-fall,  spot: motion-light
  d3?: number; // spot: motion-laugh
  st: number; // motion-stagger
  e: EaseName;
}

export interface MotionSet {
  id: SetId;
  title: string;
  desc: string;
  reason: string; // 선택 이유. 선택한 느낌 이름은 화면에서 강조
  color: string;
  base: string; // 기본 화면 이미지
  alt: string | null; // 표정 교체 이미지
  pick: number; // 선택안의 인덱스
  labels: [string, string, string?]; // d1, d2, d3의 토큰 이름
  feels: [Feel, Feel, Feel];
}

export const NAMES = ['경쾌하게', '차분하게', '탄력 있게'] as const;

export const SETS: MotionSet[] = [
  {
    id: 'heart',
    title: '하트 폭죽',
    desc: '노래 하이라이트에 터지는 하트 폭죽 인터랙션',
    reason: "노래가 가장 고조되는 순간이라, 튀어 오르는 느낌의 '탄력 있게'를 선택했습니다.",
    color: 'var(--mint)',
    base: 'mint',
    alt: 'mintSwirl',
    pick: 2,
    labels: ['motion-burst', 'motion-fall'],
    feels: [
      { d1: 240, d2: 1200, st: 4, e: 'ease-out' },
      { d1: 900, d2: 3000, st: 24, e: 'ease-in-out' },
      { d1: 420, d2: 2600, st: 10, e: 'back-out' },
    ],
  },
  {
    id: 'confetti',
    title: '파티클',
    desc: '파티 라이브 분위기에 맞는 파티클 인터랙션',
    reason: "파티의 들뜬 분위기가 바로 전해지도록, 빠르게 터지는 '경쾌하게'를 선택했습니다.",
    color: 'var(--lime)',
    base: 'lime',
    alt: 'limeWink',
    pick: 0,
    labels: ['motion-burst', 'motion-fall'],
    feels: [
      { d1: 320, d2: 3000, st: 3, e: 'expo-out' },
      { d1: 1100, d2: 3600, st: 12, e: 'ease-in-out' },
      { d1: 480, d2: 2000, st: 5, e: 'back-out' },
    ],
  },
  {
    id: 'spot',
    title: '스포트라이트',
    desc: '내가 쓴 댓글이 화면에 떠오르면 스포트라이트를 받는 인터랙션',
    reason: "내 댓글이 주목받는 순간을 충분히 느끼도록, 조명이 천천히 켜지는 '차분하게'를 선택했습니다.",
    color: 'var(--green)',
    base: 'green',
    alt: null,
    pick: 1,
    labels: ['motion-pop', 'motion-light', 'motion-laugh'],
    feels: [
      { d1: 180, d2: 260, st: 30, d3: 110, e: 'ease-out' },
      { d1: 400, d2: 1000, st: 140, d3: 170, e: 'ease-in-out' },
      { d1: 360, d2: 640, st: 80, d3: 140, e: 'back-out' },
    ],
  },
];

/* 토큰 표에 없는 보조 값: 스포트라이트 유지 시간, 사라짐 시간 */
export const HOLD = 1000;
export const OUT = 450;
/* 입자 개수 */
export const COUNT = { heart: 36, confetti: 90 } as const;

/* 재생 길이와 반복 시점에만 사용 */
export const total = (S: MotionSet, f: Feel): number =>
  S.id === 'spot'
    ? f.d1 + f.d2 + f.st * 2 + HOLD + OUT
    : f.st * COUNT[S.id] + f.d1 + f.d2;

/* 타임라인 막대: 두 구간의 합 (total과 별개) */
export const barLength = (f: Feel): number => f.d1 + f.d2;
export const barMax = (S: MotionSet): number => Math.max(...S.feels.map(barLength));

/* 재생 전 정지 장면의 시각 */
export const stillTime = (S: MotionSet, f: Feel): number =>
  S.id === 'spot'
    ? f.d1 + f.d2 * 0.6 + (f.d3 ?? 0) * 5.1
    : f.d1 + f.st * COUNT[S.id] * 0.5 + f.d2 * 0.22;

/* 나란히 비교하는 묶음은 가장 긴 느낌이 끝난 뒤 함께 다시 시작 */
export const groupTotal = (S: MotionSet): number => Math.max(...S.feels.map((f) => total(S, f)));
