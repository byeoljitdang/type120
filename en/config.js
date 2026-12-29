/* Byeoljitdang Type 120 — English edition deployment config (master: src/config.js)
   ─────────────────────────────────────────────────────────────
   build_en.py strips the DEV-only blocks for the production build in dist/.
   The only file to touch at launch:
   1) After creating the Gumroad EN product, put its product ID in GUMROAD_PRODUCT_ID
      (the code in the product edit URL, or the product_id from the Gumroad API).
   2) Set GUMROAD_URL to that product's URL (the "Buy SOLO on Gumroad" button on the result screen).
   3) SHARE_URL is already the planned live address (https://byeoljitdang.com/en/); it shows on the share card.
   ※ No secret keys or tokens go in this file. License checks use only the public Gumroad verify API.
   ───────────────────────────────────────────────────────────── */
window.BYJ_CONFIG = {
  /* Gumroad EN product ID — from the product's Content tab → License key block (draft: type-120-solo-en) */
  GUMROAD_PRODUCT_ID: "5FPkyvRSaydcGeBNb0y6jw==",
  GUMROAD_VERIFY_URL: "https://api.gumroad.com/v2/licenses/verify",
  /* Confirmed Gumroad EN slug: type-120-solo-en (with UTM) */
  GUMROAD_URL: "https://byeoljitdang.gumroad.com/l/type-120-solo-en?utm_source=type120_en&utm_medium=app&utm_campaign=type120_en_launch",

  

  LICENSE_STORAGE_KEY: "byj_mbti_solo_en_v1",

  PRICE_TEXT: "$7.99",
  PRICE_NOTE: "Price in USD. Digital product — no refunds after purchase.",

  SHARE_URL: "https://byeoljitdang.com/en/",

  CONTACT_EMAIL: "elijah.ignis@gmail.com",
  FREE_TOP_FACETS: 2
};
