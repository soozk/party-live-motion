import type { Feel } from '../tokens';

/* 경과 시간 t(ms)를 넣으면 그 순간의 화면을 그립니다. 내부에 상태를 두지 않습니다. */
export interface Effect {
  paint(g: CanvasRenderingContext2D, f: Feel, t: number): void;
  /* 오른쪽 눈 교체 이미지의 회전 (라디안) */
  eyeRotation?(f: Feel, t: number): number;
}
