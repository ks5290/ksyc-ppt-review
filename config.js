/* ============================================================
 * KSYC 세일링 PPT 오류 검증 뷰어 — 설정 파일 (config.js)
 * ------------------------------------------------------------
 * 최종 슬라이드를 꽂을 때는 아래 3줄만 바꾸면 됩니다.
 *   1) API_URL            ← Apps Script 웹 앱 배포 주소 (…/exec)
 *   2) SLIDE_COUNT        ← 슬라이드 수 (최종 137)
 *   3) SLIDE_URL_PATTERN  ← 이미지 경로 규칙
 *
 * API_URL이 비어 있으면 '데모 모드'로 동작합니다.
 *   (아무 초대코드나 넣으면 로컬 슬라이드(slides/slide-001.webp …)를 표시하고,
 *    열람 로그·오류 제보는 서버로 보내지 않습니다.)
 * ============================================================ */
window.KSYC_CONFIG = {
  // ① Apps Script > 배포 > 웹 앱 주소 (https://script.google.com/macros/s/…/exec)
  API_URL: 'https://script.google.com/macros/s/AKfycbw-YpUBSTGODe_3r_kUCQpt50P_nZy6f2_ZlZ7ZcnG-5ZJTHpovK3uHJdmzvm2MoEZSmA/exec',

  // ② 슬라이드 수 (v12.3 · 137장)
  SLIDE_COUNT: 137,

  // ③ 이미지 주소 패턴
  //    {n}   → 1, 2, 3 …
  //    {n:3} → 001, 002, 003 …
  //    예) 'slides/slide-{n:3}.webp'  →  slides/slide-001.webp … slides/slide-137.webp
  SLIDE_URL_PATTERN: 'slides/slide-{n:3}.webp',

  // 표시용 문구
  VERSION: 'v12.3',
  TITLE: '세일링 입문 (Sailing Lessons for Beginners)',
  SUBTITLE: 'KSYC 오류 검증용 뷰어 · v12.3 · 137슬라이드 · 검수 전용'
};
