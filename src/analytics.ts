import * as amplitude from '@amplitude/analytics-browser';

const API_KEY = '60e284cbd84055b6dc7c223fe2913e21';
const HOST = 'party-live-motion.vercel.app';
const SKIP = 'party-motion-skip-analytics';

/* 방문자 수만 셉니다. 실패하거나 차단돼도 페이지 동작에는 영향이 없습니다. */
export function initAnalytics(): void {
  try {
    if (location.hostname !== HOST) return;
    /* ?me=1로 열면 그 브라우저는 앞으로 기록하지 않음 */
    if (new URLSearchParams(location.search).get('me') === '1') localStorage.setItem(SKIP, '1');
    if (localStorage.getItem(SKIP)) return;
    amplitude.init(API_KEY, {
      serverZone: 'US',
      fetchRemoteConfig: false,
      autocapture: {
        pageViews: { trackHistoryChanges: 'pathOnly' },
        sessions: false,
        formInteractions: false,
        fileDownloads: false,
        elementInteractions: false,
        attribution: false,
        frustrationInteractions: false,
        networkTracking: false,
        webVitals: false,
        pageUrlEnrichment: false,
      },
    });
  } catch {
    /* 무시 */
  }
}
