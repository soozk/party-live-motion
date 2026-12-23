import { IMG } from '../assets';
import { bez, clamp } from '../easing';
import { EASE } from '../tokens';

/* 라이브 댓글: [내용, 프로필, 다음 댓글까지의 시간]
   새 댓글이 아래에서 올라오고 위쪽은 옅어지며 사라집니다. 효과의 반복과 상관없이 끊기지 않습니다. */
export const CHAT: [string, number, number][] = [['여기 노래 선곡 좋다',2,1500],['다음 노래 뭐지',1,1100],['이 노래 오랜만이다',0,1700],['지금 분위기 최고',3,1000],['저도 이 노래 좋아해요',1,1400],['플레이리스트 공유해 주세요',0,1900],['신청곡도 받나요?',3,1200],['다 아는 노래네',2,900],['오늘 여기서 살아야지',1,1600],['한 곡만 더 들려주세요',0,1300]];
const RISE = 360;
const CYCLE = CHAT.reduce((a, c) => a + c[2], 0);
export const FONT = '"Pretendard Variable",Pretendard,"Noto Sans KR","Noto Sans CJK KR",sans-serif';
const riseEase = bez(EASE['ease-out']);

export function chat(g: CanvasRenderingContext2D, ct: number): void {
  let t = ct % CYCLE,
    n = 0;
  while (t >= CHAT[n][2]) t -= CHAT[n++][2];
  const u = riseEase(t / RISE);
  g.save();
  g.beginPath();
  g.rect(0, 590, 393, 182);
  g.clip();
  g.textBaseline = 'middle';
  g.font = '400 16px ' + FONT;
  for (let i = 0; i < 5; i++) {
    const c = CHAT[(n - i + CHAT.length * 2) % CHAT.length],
      y = 749 - (i - 1 + u) * 40;
    g.globalAlpha = clamp((y - 592) / 58) * (i ? 1 : u);
    if (IMG.avatars?.naturalWidth) g.drawImage(IMG.avatars, c[1] * 56, 0, 56, 56, 20, y - 14, 28, 28);
    g.fillStyle = '#fff';
    g.fillText(c[0], 61, y + 1);
  }
  g.restore();
}
