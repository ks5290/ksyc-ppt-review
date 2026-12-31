/* ============================================================
 * KSYC 세일링 PPT 오류 검증 뷰어 — 설정 파일 (config.js)
 * ------------------------------------------------------------
 * 검수 자료 두 가지(강의 PPT · 세일링 핸드북)를 한 뷰어에서 전환합니다.
 *   1) API_URL            ← Apps Script 웹 앱 배포 주소 (…/exec)
 *   2) DECKS              ← 검수 자료 목록 (표시 이름·쪽수·이미지 경로)
 *   3) SLIDE_COUNT 등     ← 기본 자료(강의 PPT) 하위 호환 값
 *
 * API_URL이 비어 있으면 '데모 모드'로 동작합니다.
 *   (아무 초대코드나 넣으면 로컬 슬라이드 이미지를 표시하고,
 *    열람 로그·오류 제보는 서버로 보내지 않습니다.)
 * ============================================================ */
window.KSYC_CONFIG = {
  // ① Apps Script > 배포 > 웹 앱 주소 (https://script.google.com/macros/s/…/exec)
  API_URL: 'https://script.google.com/macros/s/AKfycbw-YpUBSTGODe_3r_kUCQpt50P_nZy6f2_ZlZ7ZcnG-5ZJTHpovK3uHJdmzvm2MoEZSmA/exec',

  // ② 기본 자료(강의 PPT v12.5 · 137장) — 하위 호환용
  SLIDE_COUNT: 137,
  SLIDE_URL_PATTERN: 'slides/slide-{n:3}.webp',
  VERSION: 'v12.5',
  TITLE: '세일링 입문 (Sailing Lessons for Beginners)',
  SUBTITLE: 'KSYC 오류 검증용 뷰어 · v12.5 · 137슬라이드 · 검수 전용',

  // ③ 검수 자료 전환기 (탭 순서대로 표시)
  DECKS: [
    {
      id: 'ppt',
      tab: '강의 PPT v12.5 (137장)',
      title: '세일링 입문 (Sailing Lessons for Beginners)',
      version: 'v12.5',
      count: 137,
      pattern: 'slides/slide-{n:3}.webp',
      unit: '장',
      pageWord: '슬라이드',
      reportLead: '슬라이드',
      reportTail: '',
      reportPrefix: '',
      subtitle: 'KSYC 오류 검증용 뷰어 · 강의 PPT v12.5 · 137슬라이드 · 검수 전용'
    },
    {
      id: 'textbook',
      tab: '세일링 핸드북 v8.3 (96쪽)',
      title: '세일링 핸드북 v8.3',
      version: 'v8.3',
      count: 96,
      portrait: true,
      pattern: 'slides-textbook/{n:3}.webp',
      unit: '쪽',
      pageWord: '쪽',
      reportLead: '세일링 핸드북 v8.3',
      reportTail: '쪽',
      reportPrefix: '[핸드북 v8.3]',
      subtitle: 'KSYC 오류 검증용 뷰어 · 세일링 핸드북 v8.3 · 96쪽 · 검수 전용'
    }
  ]
};
