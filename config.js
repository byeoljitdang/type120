/* 별짓당 MBTI식 성격유형 120 — 배포 설정 (마스터: src/config.js)
   ─────────────────────────────────────────────────────────────
   build.py 가 이 파일에서 두 가지를 만듭니다.
     · 루트 config.js  → 프로덕션 (테스트 키 없음)
     · 별도 검수용 폴더 → 내부 시연·검수용 (테스트 키·미리보기 포함)
   처음 배포할 때 손볼 곳은 이 파일 하나입니다.
   1) 검로드 상품을 만든 뒤 GUMROAD_PRODUCT_ID 에 상품 ID를 넣습니다.
      (검로드 상품 편집 화면 주소창의 코드, 또는 Gumroad API로 확인하는 product_id)
   2) GUMROAD_URL 을 그 상품 주소로 바꿉니다. (결과 화면의 '검로드에서 SOLO 구매하기' 버튼)
   3) SHARE_URL 에 배포 주소를 넣으면 결과 이미지·공유 안내에 표시됩니다. 비어 있으면 [검사 링크 자리].
   ※ 비밀 키·토큰은 이 파일에 넣지 않습니다. 라이선스 확인은 Gumroad 공개 verify API만 씁니다.
   ───────────────────────────────────────────────────────────── */
window.BYJ_CONFIG = {
  GUMROAD_PRODUCT_ID: "70EH7cqhy_xjc7465cGOwA==",
  GUMROAD_VERIFY_URL: "https://api.gumroad.com/v2/licenses/verify",
  GUMROAD_URL: "https://byeoljitdang.gumroad.com/l/personality-120-solo-kr?utm_source=type120&utm_medium=app&utm_campaign=mbti120_launch",

  

  LICENSE_STORAGE_KEY: "byj_mbti_solo_v1",

  PRICE_NOW_KR: 9900,
  PRICE_NOTE: "런칭 종료일은 확정 전이며, 종료 시 상품 페이지에 미리 안내합니다.",

  SHARE_URL: "https://byeoljitdang.com/",

  CONTACT_EMAIL: "elijah.ignis@gmail.com",
  FREE_TOP_FACETS: 2
};
