/* 별짓당 MBTI식 성격유형 120 — 검로드 라이선스 키 검증 (마스터: src/license.js)
   ─────────────────────────────────────────────────────────────
   build.py 가 이 파일에서 두 가지를 만듭니다.
     · 루트 license.js  → 프로덕션 (테스트 키 분기·문구 없음)
     · 별도 검수용 폴더 → 내부 시연·검수용 (테스트 키 허용)
   - 검로드 verify API(https://api.gumroad.com/v2/licenses/verify)는
     access-control-allow-origin: * 를 반환해서 서버 없이 브라우저에서 바로 확인됩니다.
   - 요청 본문: product_id, license_key, increment_uses_count=true
     · 새 기기에서 처음 확인할 때 1회 사용으로 집계된다(같은 기기는 localStorage 기록으로 다시 확인하지 않음).
     · 검로드 UI에는 사용 횟수 제한 필드가 없어서, 응답의 data.uses(증가 후 누적 횟수)를
       앱 코드에서 검사해 3회를 넘으면(4번째 기기부터) code:"limit"으로 막는다 = 키 1개당 기기 3대.
     · 검로드가 success:false("... used too many times")로 답하는 경우도 같은 안내로 바꿔 보여 준다.
   - 성공하면 localStorage에 { unlocked, key, via, at, product_id } 를 저장해 다시 열 때 바로 열립니다.
   - 이 파일은 DOM을 건드리지 않습니다. validate_pro.py 가 quickjs 로 그대로 불러 시험합니다.
   ───────────────────────────────────────────────────────────── */
(function (root) {
  "use strict";

  var MSG = {
    empty: "라이선스 키를 입력해 주세요.",
    invalid: "키가 맞지 않아요. 받은 키를 다시 확인해 주세요.",
    limit: "이 라이선스 키는 기기 활성화 횟수(최대 3대)를 다 썼어요. 주문번호와 함께 elijah.ignis@gmail.com으로 연락해 주시면 확인 후 다시 열 수 있게 도와드립니다.",
    refunded: "환불되거나 취소된 구매의 키라 사용할 수 없어요.",
    
    not_configured: "검로드 상품 연결 전이에요. 별짓당(elijah.ignis@gmail.com)에 문의해 주세요.",
    network: "네트워크 오류로 확인하지 못했어요. 연결을 확인하고 다시 눌러 주세요.",
    server: "검로드 확인 서버가 잠시 응답하지 않아요. 잠시 뒤 다시 눌러 주세요."
  };
  var DEFAULT_VERIFY_URL = "https://api.gumroad.com/v2/licenses/verify";
  var DEFAULT_STORE_KEY = "byj_mbti_solo_v1";

  function cfgOf(o) { return (o && o.config) || root.BYJ_CONFIG || {}; }
  function norm(k) { return String(k == null ? "" : k).trim().toUpperCase(); }
  function storeOf(o) { return (o && o.storage) || root.localStorage || null; }
  function nowOf(o) { return (o && typeof o.now === "function") ? o.now() : Date.now(); }
  function storeKey(cfg) { return cfg.LICENSE_STORAGE_KEY || DEFAULT_STORE_KEY; }

  

  /* 저장된 잠금 해제 기록 읽기 (없으면 null) */
  function readRecord(o) {
    var st = storeOf(o);
    if (!st) return null;
    try {
      var raw = st.getItem(storeKey(cfgOf(o)));
      if (!raw) return null;
      var rec = JSON.parse(raw);
      if (rec && rec.unlocked === true && rec.key) return rec;
    } catch (e) { /* 손상된 값은 무시 */ }
    return null;
  }
  function isUnlocked(o) { return !!readRecord(o); }
  function clearRecord(o) {
    var st = storeOf(o);
    if (!st) return;
    try { st.removeItem(storeKey(cfgOf(o))); } catch (e) { /* 무시 */ }
  }

  /* 주소의 ?key=XXXX 값 읽기 (URLSearchParams 없이 동작하는 작은 파서) */
  function parseKeyFromSearch(search) {
    var s = String(search == null ? "" : search);
    var qi = s.indexOf("?");
    if (qi >= 0) s = s.slice(qi + 1);
    var hi = s.indexOf("#");
    if (hi >= 0) s = s.slice(0, hi);
    var parts = s.split("&");
    for (var i = 0; i < parts.length; i++) {
      if (!parts[i]) continue;
      var eq = parts[i].indexOf("=");
      var name = eq < 0 ? parts[i] : parts[i].slice(0, eq);
      var val = eq < 0 ? "" : parts[i].slice(eq + 1);
      if (name === "key") {
        try { return decodeURIComponent(val.replace(/\+/g, " ")).trim(); }
        catch (e) { return val.trim(); }
      }
    }
    return "";
  }

  /* 검로드가 "사용 횟수를 다 썼다"고 답하는지 */
  function isLimitMessage(m) {
    return /used too many times|too many uses|no remaining uses|usage limit/i.test(String(m || ""));
  }

  /* 검로드 응답 판정: success===true 이고 환불·취소·분쟁이 아니면 통과 */
  function evaluate(data) {
    if (!data || data.success !== true) {
      if (data && isLimitMessage(data.message)) return { ok: false, code: "limit", message: MSG.limit };
      return { ok: false, code: "invalid", message: MSG.invalid };
    }
    var p = data.purchase || {};
    if (p.refunded === true || p.chargebacked === true || p.disputed === true) {
      return { ok: false, code: "refunded", message: MSG.refunded };
    }
    /* 기기 3대 한도 — increment_uses_count=true 요청 뒤의 uses 는 이번 확인까지 포함한 누적 횟수.
       4번째 기기부터는 열지 않는다(undefined 등 숫자가 아니면 통과). */
    if (typeof data.uses === "number" && data.uses > 3) {
      return { ok: false, code: "limit", message: MSG.limit };
    }
    return { ok: true, code: "ok", via: "gumroad" };
  }

  function verifyWithGumroad(key, fetchFn, cfg) {
    cfg = cfg || cfgOf(null);
    var pid = String(cfg.GUMROAD_PRODUCT_ID || "").trim();
    if (!pid) {
      return Promise.resolve({
        ok: false, code: "not_configured",
         message: MSG.not_configured, 
        
      });
    }
    if (typeof fetchFn !== "function") return Promise.resolve({ ok: false, code: "network", message: MSG.network });
    var url = cfg.GUMROAD_VERIFY_URL || DEFAULT_VERIFY_URL;
    var body = "product_id=" + encodeURIComponent(pid) +
               "&license_key=" + encodeURIComponent(key) +
               "&increment_uses_count=true";
    var init = {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded", "Accept": "application/json" },
      body: body
    };
    var p;
    try { p = fetchFn(url, init); } catch (e) { return Promise.resolve({ ok: false, code: "network", message: MSG.network }); }
    return Promise.resolve(p).then(function (res) {
      if (!res) return { ok: false, code: "network", message: MSG.network };
      return Promise.resolve()
        .then(function () { return res.json(); })
        .then(function (data) { return { status: res.status, ok: !!res.ok, data: data }; },
              function () { return { status: res.status, ok: !!res.ok, data: null }; });
    }).then(function (r) {
      /* 검로드는 없는 키에 404 + {success:false, message} 를 돌려준다 → 키 불일치/횟수 초과로 안내 */
      if (r.data && typeof r.data.success === "boolean") return evaluate(r.data);
      if (!r.ok) return { ok: false, code: "server", message: MSG.server };
      return { ok: false, code: "server", message: MSG.server };
    }, function () {
      return { ok: false, code: "network", message: MSG.network };
    });
  }

  /* 키 하나로 잠금 해제 시도. 성공 시 storage에 저장한다. */
  function unlockWithKey(rawKey, o) {
    o = o || {};
    var cfg = cfgOf(o);
    var key = norm(rawKey);
    var storage = storeOf(o);
    if (!key) return Promise.resolve({ ok: false, code: "empty", message: MSG.empty });

    function save(rec, r) {
      try { if (storage) storage.setItem(storeKey(cfg), JSON.stringify(rec)); } catch (e) { /* 저장 실패해도 이번 세션은 열림 */ }
      r.record = rec;
      return r;
    }

    

    var fetchFn;
    if (o && Object.prototype.hasOwnProperty.call(o, "fetch")) fetchFn = o.fetch;
    else fetchFn = (typeof root.fetch === "function") ? function (u, i) { return root.fetch(u, i); } : null;

    return verifyWithGumroad(key, fetchFn, cfg).then(function (r) {
      if (r.ok) {
        return save(
          { unlocked: true, key: key, via: "gumroad", at: nowOf(o), product_id: cfg.GUMROAD_PRODUCT_ID || "" },
          r
        );
      }
      return r;
    });
  }

  var api = {
    MSG: MSG, norm: norm,
    
    readRecord: readRecord, isUnlocked: isUnlocked, clearRecord: clearRecord,
    parseKeyFromSearch: parseKeyFromSearch, isLimitMessage: isLimitMessage, evaluate: evaluate,
    verifyWithGumroad: verifyWithGumroad, unlockWithKey: unlockWithKey
  };
  root.BYJLicense = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
