/* 별짓당 MBTI 120 PRO — 데이터 조립 · 채점
   - 정밀 검사: 기존 120문항 그대로 (4축 × 5세부 지표 × 6문항)
   - 빠른 검사: 원문 120문항에서 고른 40문항 (4축 × 5세부 지표 × 2문항, 앞 글자 1 + 뒤 글자 1)
   채점 규칙은 두 검사가 같다.
   응답 v: 1 = A에 매우 가깝다 … 3 = 반반 … 5 = B에 가깝다
   문항의 d = +1 이면 A가 앞 글자(E·S·T·J), d = -1 이면 B가 앞 글자.
   한 문항이 앞 글자에 주는 점수는 1..5점.
   축 합의 중간(정확히 반반)은 문항 수 × 3이고, 합이 중간이면 마지막에 3이 아닌 답이 기운 쪽으로 정한다.
   세부 지표도 같은 방식(지표 문항 수 × 3이 중간). 축·지표 모두 '반반'만 고르면 앞 글자로 정해진다 → 동점(판단 보류) 0. */
(function () {
  const T = window.MBTI_T, F = window.MBTI_F, ST = window.MBTI_ST;
  const X = Object.assign({}, window.MBTI_X1, window.MBTI_X2, window.MBTI_X3, window.MBTI_X4);
  const Q = window.MBTI_Q;
  const CODES = ["ISTJ","ISFJ","INFJ","INTJ","ISTP","ISFP","INFP","INTP","ESTP","ESFP","ENFP","ENTP","ESTJ","ESFJ","ENFJ","ENTJ"];
  const TABS = ["basic","work","love","mar","biz","hl"];
  const AX_N_FULL = 30, FAC_N_FULL = 6, FAC_PER = 5;

  // 전수 검증: 누락·빈 값이 있으면 조용히 콘솔에 남기고 동작은 계속한다.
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
    if (miss.length) console.warn("MBTI 데이터 누락:", miss.join(", "));
  } catch (e) { /* 검증 실패가 앱 동작을 막지 않게 */ }

  /* 빠른 검사 40문항 — 원문 120문항의 인덱스.
     축 순서(0 E·I → 1 S·N → 2 T·F → 3 J·P), 지표마다 [앞 글자 방향 1문항 + 뒤 글자 방향 1문항].
     지표 안의 두 문항은 홀수·짝수 지표마다 순서를 뒤집어 A·B 방향이 한쪽으로 쏠리지 않게 했다.
     Q40[i] 의 a·f·d 는 원문 그대로라서 채점기는 문항 수만 보고 중간값을 계산한다. */
  const QUICK_IDX = [
    0, 5, 9, 6, 12, 16, 22, 18, 24, 28,             /* 0 · E·I  (지표 0~4) */
    30, 34, 39, 36, 42, 47, 52, 48, 54, 57,         /* 1 · S·N  (지표 0~4) */
    60, 63, 70, 66, 72, 76, 83, 78, 84, 88,         /* 2 · T·F  (지표 0~4) */
    90, 95, 99, 96, 102, 105, 111, 108, 114, 117    /* 3 · J·P  (지표 0~4) */
  ];
  const Q40 = QUICK_IDX.map(function (i) { return Q[i]; });

  /* 업그레이드 80문항 — 정밀 120문항 중 빠른 검사 40문항에 쓰지 않은 나머지 인덱스(오름차순).
     40문항을 마친 뒤 "추가 80문항만 답하고 120문항 정밀 리포트로 업그레이드"할 때 쓴다.
     축마다 20문항(30−10), 세부 지표마다 4문항(6−2)씩 남는다. */
  const UPG_IDX = [];
  for (let i = 0; i < Q.length; i++) { if (QUICK_IDX.indexOf(i) < 0) UPG_IDX.push(i); }

  /* 빠른 검사 40답을 120문항 배열(0~119)에 그대로 옮겨 담는다(나머지는 null). 되돌릴 수 없게 새 배열을 만든다. */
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

  /* 채점: qset = 문항 배열(120 또는 40), answers[i] = 1..5 */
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
          pct: Math.round(((fs - fN) / (fN * 4)) * 100),   // 앞 글자 비율 0..100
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

  /* 미리보기 샘플 응답: type 글자 쪽으로 답하되 일부는 약하게(2/4), 가끔 반반(3)으로 섞어 현실적인 퍼센트를 만든다. */
  function sampleAnswers(type, qset) {
    qset = qset || Q;
    const L = ["E", "S", "T", "J"];
    const want = String(type || "").split("").map(function (c) { return L.indexOf(c) >= 0 ? 1 : -1; });
    const out = [];
    for (let i = 0; i < qset.length; i++) {
      const q = qset[i];
      const target = want[q.a] || 1;
      const wantA = (target === 1) === (q.d === 1);   // 이 문항에서 앞 글자 쪽이 A인지
      let v;
      if (i % 9 === 4) v = 3;                          // 가끔 반반
      else if (i % 4 === 1) v = wantA ? 2 : 4;         // 약하게
      else v = wantA ? 1 : 5;                         // 강하게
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
