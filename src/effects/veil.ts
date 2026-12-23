import { clamp } from '../easing';

/* 댓글 영역(y 600 아래)에서는 옅어져 글을 가리지 않음 */
export const veil = (y: number): number => clamp((640 - y) / 70);
