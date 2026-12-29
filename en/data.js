/* Byeoljitdang Type 120 — data assembly and scoring
   - Full test: the original 120 items (4 axes × 5 facets × 6 items)
   - Quick test: 40 items selected from the full 120 (4 axes × 5 facets × 2 items: one leading-letter + one trailing-letter item each)
   Scoring is identical for both tests.
   Response v: 1 = very close to A … 3 = right in the middle … 5 = very close to B
   Item d = +1 means A is the leading letter (E·S·T·J); d = -1 means B is the leading letter.
   An item gives the leading letter 1..5 points.
   The midpoint of an axis total is item count × 3; when the sum equals the midpoint, the last non-3 answer decides the side.
   Facets follow the same rule (facet item count × 3 is the midpoint). Answer only "3" everywhere and the leading letter wins → zero unresolved ties. */
(function () {
  const T = window.MBTI_T, F = window.MBTI_F, ST = window.MBTI_ST;
  const X = Object.assign({}, window.MBTI_X1, window.MBTI_X2, window.MBTI_X3, window.MBTI_X4);
  const Q = window.MBTI_Q;
  const CODES = ["ISTJ","ISFJ","INFJ","INTJ","ISTP","ISFP","INFP","INTP","ESTP","ESFP","ENFP","ENTP","ESTJ","ESFJ","ENFJ","ENTJ"];
  const TABS = ["basic","work","love","mar","biz","hl"];
  const AX_N_FULL = 30, FAC_N_FULL = 6, FAC_PER = 5;

  // Completeness check: log anything missing to the console and keep going.
  try {
    const miss = [];
    for (const c of CODES) {
      if (!T[c] || !X[c]) { miss.push(c); continue; }
      for (const tab of TABS) {
        const o = X[c][tab];
        if (!o) { miss.push(c + "." + tab); continue; }
        for (const k in o) {
          const v = o[k];
          const empty = (typeof v === "string") ? !v.trim() : (Array.isArray(v) ? (v.length === 0 || v.some(s => !String(s).trim())) : !v);
          if (empty) miss.push(c + "." + tab + "." + k);
        }
      }
    }
    if (miss.length) console.warn("Type120 data missing:", miss.join(", "));
  } catch (e) { /* a failed check never blocks the app */ }

  /* Quick test 40 items — indices into the full 120 items.
     Axis order (0 E·I → 1 S·N → 2 T·F → 3 J·P); per facet [1 leading-letter item + 1 trailing-letter item].
     The pair is flipped on odd/even facets so A/B directions don't pile up on one side.
     Q40[i] keeps a·f·d from the original, so the scorer only needs the item count for the midpoint. */
  const QUICK_IDX = [
    0, 5, 9, 6, 12, 16, 22, 18, 24, 28,             /* 0 · E·I  (facets 0–4) */
    30, 34, 39, 36, 42, 47, 52, 48, 54, 57,         /* 1 · S·N  (facets 0–4) */
    60, 63, 70, 66, 72, 76, 83, 78, 84, 88,         /* 2 · T·F  (facets 0–4) */
    90, 95, 99, 96, 102, 105, 111, 108, 114, 117    /* 3 · J·P  (facets 0–4) */
  ];
  const Q40 = QUICK_IDX.map(function (i) { return Q[i]; });

  /* Upgrade 80 items — the remaining indices of the full 120 not used in the quick 40 (ascending).
     Used after the quick test for "answer only 80 more and upgrade to the 120-item report".
     Each axis leaves 20 items (30−10), each facet 4 (6−2). */
  const UPG_IDX = [];
  for (let i = 0; i < Q.length; i++) { if (QUICK_IDX.indexOf(i) < 0) UPG_IDX.push(i); }

  /* Copy the 40 quick answers into a 120-slot array (rest null). Returns a new array. */
  function mergeUpgradeAnswers(quickAnswers) {
    if (!quickAnswers || quickAnswers.length !== QUICK_IDX.length) return null;
    const full = new Array(Q.length).fill(null);
    for (let k = 0; k < QUICK_IDX.length; k++) {
      const v = quickAnswers[k];
      if (!(v >= 1 && v <= 5)) return null;
      full[QUICK_IDX[k]] = v;
    }
    return full;
  }

  /* Scoring: qset = item array (120 or 40), answers[i] = 1..5 */
  function scoreSet(answers, qset) {
    const n = qset.length;
    const axisN = [0, 0, 0, 0];
    const facN = [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]];
    for (let i = 0; i < n; i++) { const q = qset[i]; axisN[q.a]++; facN[q.a][q.f]++; }
    const scores = [], letters = [], resolved = [], facets = [];
    for (let ax = 0; ax < 4; ax++) {
      let sum = 0, lastLead = 0;
      const fSums = [0, 0, 0, 0, 0], fLast = [0, 0, 0, 0, 0];
      for (let i = 0; i < n; i++) {
        const q = qset[i];
        if (q.a !== ax) continue;
        const v = answers[i];
        const pts = q.d === 1 ? (6 - v) : v;
        sum += pts;
        const fj = (typeof q.f === "number") ? q.f : 0;
        fSums[fj] += pts;
        if (v !== 3) {
          const aLeads = (q.d === 1);
          const leansToA = (v < 3);
          const lean = (aLeads === leansToA) ? 1 : -1;
          lastLead = lean;
          fLast[fj] = lean;
        }
      }
      const aN = axisN[ax] || 1, mid = aN * 3;
      let lead;
      if (sum > mid) lead = 1;
      else if (sum < mid) lead = -1;
      else { resolved.push(ax); lead = (lastLead === 0 ? 1 : lastLead); }
      scores.push(sum);
      letters.push(lead === 1 ? "L" : "R");
      const fl = [];
      for (let fj = 0; fj < FAC_PER; fj++) {
        const fN = facN[ax][fj], fMid = fN * 3;
        let fs = fSums[fj], flead;
        if (fs > fMid) flead = 1;
        else if (fs < fMid) flead = -1;
        else flead = (fLast[fj] === 0 ? 1 : fLast[fj]);
        fl.push({
          s: fs,
          letter: flead === 1 ? "L" : "R",
          pct: Math.round(((fs - fN) / (fN * 4)) * 100),   // leading-letter share 0..100
          n: fN
        });
      }
      facets.push(fl);
    }
    return { scores: scores, letters: letters, resolved: resolved, facets: facets, n: n,
             axisN: axisN, mid: [axisN[0] * 3, axisN[1] * 3, axisN[2] * 3, axisN[3] * 3] };
  }
  function scoreAnswers(answers) { return scoreSet(answers, Q); }
  function scoreAnswers40(answers) { return scoreSet(answers, Q40); }

  /* Sample answers for previews: lean toward the given type, lightly on some (2/4), a few neutral (3). */
  function sampleAnswers(type, qset) {
    qset = qset || Q;
    const L = ["E", "S", "T", "J"];
    const want = String(type || "").split("").map(function (c) { return L.indexOf(c) >= 0 ? 1 : -1; });
    const out = [];
    for (let i = 0; i < qset.length; i++) {
      const q = qset[i];
      const target = want[q.a] || 1;
      const wantA = (target === 1) === (q.d === 1);   // is the leading letter side A for this item
      let v;
      if (i % 9 === 4) v = 3;                          // occasionally neutral
      else if (i % 4 === 1) v = wantA ? 2 : 4;         // slightly
      else v = wantA ? 1 : 5;                         // strongly
      out.push(v);
    }
    return out;
  }

  window.MBTI = {
    Q: Q, Q40: Q40, QUICK_IDX: QUICK_IDX, UPG_IDX: UPG_IDX, T: T, X: X, F: F, ST: ST, CODES: CODES,
    AX_N_FULL: AX_N_FULL, FAC_N_FULL: FAC_N_FULL, FAC_PER: FAC_PER,
    scoreAnswers: scoreAnswers, scoreAnswers40: scoreAnswers40, scoreSet: scoreSet, sampleAnswers: sampleAnswers,
    mergeUpgradeAnswers: mergeUpgradeAnswers
  };
  delete window.MBTI_Q; delete window.MBTI_T; delete window.MBTI_F; delete window.MBTI_ST;
  delete window.MBTI_X1; delete window.MBTI_X2; delete window.MBTI_X3; delete window.MBTI_X4;
})();
