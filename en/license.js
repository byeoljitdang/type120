/* Byeoljitdang Type 120 — Gumroad license key verification (master: src/license.js)
   ─────────────────────────────────────────────────────────────
   build_en.py turns this file into two versions:
     · dist/license.js  → production (no test-key branch or wording)
     · (optional) demo build → includes the test key
   - The Gumroad verify API (https://api.gumroad.com/v2/licenses/verify)
     returns access-control-allow-origin: *, so it can be checked straight from the browser with no server.
   - Request body: product_id, license_key, increment_uses_count=true
     · The first check on a new device counts as one use (the same device is not re-checked because of the localStorage record).
     · Gumroad's UI has no use-limit field, so app code checks data.uses (the running count after this check)
       and blocks beyond 3 (from the 4th device on) with code:"limit" = one key, three devices.
     · When Gumroad answers success:false ("... used too many times"), the same message is shown.
   - On success localStorage stores { unlocked, key, via, at, product_id } so the next visit opens right away.
   - This file never touches the DOM; validate_en.py loads it in quickjs as is.
   ───────────────────────────────────────────────────────────── */
(function (root) {
  "use strict";

  var MSG = {
    empty: "Please enter your license key.",
    invalid: "That key doesn't match. Check the key from your receipt and try again.",
    limit: "This license key has used up its device activations (3 devices max). Email elijah.ignis@gmail.com with your order number and we'll help you get it open again.",
    refunded: "This key belongs to a purchase that was refunded or cancelled, so it can't be used.",
    
    not_configured: "The Gumroad product isn't connected yet. Please contact Byeoljitdang (elijah.ignis@gmail.com).",
    network: "Couldn't verify because of a network error. Check your connection and press again.",
    server: "The Gumroad verification server isn't responding right now. Try again in a moment."
  };
  var DEFAULT_VERIFY_URL = "https://api.gumroad.com/v2/licenses/verify";
  var DEFAULT_STORE_KEY = "byj_mbti_solo_en_v1";

  function cfgOf(o) { return (o && o.config) || root.BYJ_CONFIG || {}; }
  function norm(k) { return String(k == null ? "" : k).trim().toUpperCase(); }
  function storeOf(o) { return (o && o.storage) || root.localStorage || null; }
  function nowOf(o) { return (o && typeof o.now === "function") ? o.now() : Date.now(); }
  function storeKey(cfg) { return cfg.LICENSE_STORAGE_KEY || DEFAULT_STORE_KEY; }

  

  /* Read the stored unlock record (null if none) */
  function readRecord(o) {
    var st = storeOf(o);
    if (!st) return null;
    try {
      var raw = st.getItem(storeKey(cfgOf(o)));
      if (!raw) return null;
      var rec = JSON.parse(raw);
      if (rec && rec.unlocked === true && rec.key) return rec;
    } catch (e) { /* ignore corrupted values */ }
    return null;
  }
  function isUnlocked(o) { return !!readRecord(o); }
  function clearRecord(o) {
    var st = storeOf(o);
    if (!st) return;
    try { st.removeItem(storeKey(cfgOf(o))); } catch (e) { /* ignore */ }
  }

  /* Read the ?key=XXXX value from the address (small parser that works without URLSearchParams) */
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

  /* Does Gumroad say the uses are used up? */
  function isLimitMessage(m) {
    return /used too many times|too many uses|no remaining uses|usage limit/i.test(String(m || ""));
  }

  /* Judge the Gumroad response: pass if success===true and not refunded, cancelled, or disputed */
  function evaluate(data) {
    if (!data || data.success !== true) {
      if (data && isLimitMessage(data.message)) return { ok: false, code: "limit", message: MSG.limit };
      return { ok: false, code: "invalid", message: MSG.invalid };
    }
    var p = data.purchase || {};
    if (p.refunded === true || p.chargebacked === true || p.disputed === true) {
      return { ok: false, code: "refunded", message: MSG.refunded };
    }
    /* 3-device limit — after increment_uses_count=true, uses includes this check.
       From the 4th device on, don't open (non-numbers like undefined pass). */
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
      /* Gumroad answers a missing key with 404 + {success:false, message} → key mismatch / over limit */
      if (r.data && typeof r.data.success === "boolean") return evaluate(r.data);
      if (!r.ok) return { ok: false, code: "server", message: MSG.server };
      return { ok: false, code: "server", message: MSG.server };
    }, function () {
      return { ok: false, code: "network", message: MSG.network };
    });
  }

  /* Try to unlock with one key. On success, store it. */
  function unlockWithKey(rawKey, o) {
    o = o || {};
    var cfg = cfgOf(o);
    var key = norm(rawKey);
    var storage = storeOf(o);
    if (!key) return Promise.resolve({ ok: false, code: "empty", message: MSG.empty });

    function save(rec, r) {
      try { if (storage) storage.setItem(storeKey(cfg), JSON.stringify(rec)); } catch (e) { /* even if saving fails, this session is open */ }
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
