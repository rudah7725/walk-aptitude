// 계산 연습 문제 생성기. 'GSAT 계산 감각' 아티팩트의 코드를 그대로 옮긴 것
{
// ===== engine (pure) =====
const R = {
  int: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
  pick: a => a[Math.floor(Math.random() * a.length)],
  wpick: ws => { const t = ws.reduce((s, w) => s + w[1], 0); let r = Math.random() * t; for (const [v, w] of ws) { if ((r -= w) < 0) return v; } return ws[ws.length - 1][0]; },
  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
};
const josa = (n, a, b) => { const d = String(Math.round(Math.abs(n)))[String(Math.round(Math.abs(n))).length - 1]; return '013678'.includes(d) ? a : b; };
const nf = n => Number(n).toLocaleString('en-US', { maximumFractionDigits: 2 });
const fr = (a, b) => `<span class="fr"><i>${nf(a)}</i><i>${nf(b)}</i></span>`;

// 유효숫자: 3자리 남기고 마지막 자리 1~3 내림, 4~6 → 5, 7~9 올림
function sig(n, keep = 3) {
  if (n === 0) return 0;
  const mag = Math.floor(Math.log10(Math.abs(n))) - (keep - 1);
  const unit = Math.pow(10, mag);
  const head = Math.floor(n / unit + 1e-9);
  const rest = n / unit - head; // fraction beyond kept digits
  let last = head % 10, base = head - last;
  // 남길 자리 마지막 숫자 기준 처리 (뒤에 남은 값은 버림)
  let r;
  if (last <= 3) r = base; else if (last <= 6) r = base + 5; else r = base + 10;
  if (last === 0 && rest === 0) r = base;
  return r * unit;
}
function sigNote(n, keep = 3) {
  const s = sig(n, keep);
  return `${nf(n)} → ${nf(s)}`;
}

// ---------------- 분수 비교 ----------------
function cmp(a, b, c, d) { const x = a * d, y = c * b; return x === y ? 0 : (x > y ? 1 : -1); }

const BENCH = [[1/2,'1/2'],[1/3,'1/3'],[2/3,'2/3'],[1/4,'1/4'],[3/4,'3/4'],[1/5,'20%'],[0.1,'10%'],[0.15,'15%'],[0.3,'30%'],[0.4,'40%'],[0.6,'60%'],[0.7,'70%'],[0.8,'80%'],[0.05,'5%']];
function fracExplain(a, b, c, d) {
  const res = cmp(a, b, c, d); // 1 → left bigger
  const big = res > 0 ? '왼쪽' : '오른쪽';
  const steps = [];
  // 1 자대모소
  if ((a >= c && b <= d) || (a <= c && b >= d)) {
    const L = a >= c && b <= d;
    steps.push({ n: 1, ok: true, t: `<b>자대모소</b>: ${L ? '왼쪽' : '오른쪽'} 분수가 분자는 크고(${nf(L ? a : c)} ≥ ${nf(L ? c : a)}) 분모는 작음(${nf(L ? b : d)} ≤ ${nf(L ? d : b)}) → <b>${L ? '왼쪽' : '오른쪽'}이 크다</b>` });
    return { res, steps, method: 1 };
  }
  steps.push({ n: 1, ok: false, t: '자대모소: 분자·분모가 같은 쪽이 다 큼 → 불가' });
  // + 기준 분리 (1/2, 1/3, 20% 같은 쉬운 기준 사이에 끼우기)
  {
    const x = a / b, y = c / d, lo = Math.min(x, y), hi = Math.max(x, y);
    const B = BENCH.filter(([v]) => lo < v * 0.985 && hi > v * 1.015);
    if (B.length) {
      const [v, lab] = B.sort((p, q) => Math.abs(Math.log(p[0] / Math.sqrt(lo * hi))) - Math.abs(Math.log(q[0] / Math.sqrt(lo * hi))))[0];
      const leftBig = x > y;
      const chk = (n, dd) => `${nf(dd)}×${lab} = ${nf(Math.round(dd * v * 10) / 10)} ${n > dd * v ? '&lt;' : '&gt;'} ${nf(n)}`;
      steps.push({ n: '+', ok: true, t: `<b>기준 분리</b>: 기준 ${lab} → 왼쪽 ${chk(a, b)} (${x > v ? '초과' : '미만'}), 오른쪽 ${chk(c, d)} (${y > v ? '초과' : '미만'}) → <b>${leftBig ? '왼쪽' : '오른쪽'}이 크다</b>` });
      return { res, steps, method: 'b' };
    }
  }
  // 2 비슷하게 맞추기 (한쪽 위아래 ×k)
  for (const k of [2, 3, 4, 5, 6, 7, 8, 9, 10]) {
    for (const side of ['L', 'R']) {
      const [p, q, r, s] = side === 'L' ? [a * k, b * k, c, d] : [c * k, d * k, a, b];
      if (Math.abs(p - r) / r < 0.12 && Math.abs(q - s) / s < 0.12 && ((p >= r && q <= s) || (p <= r && q >= s))) {
        const scaledBig = (p >= r && q <= s);
        const winner = scaledBig ? (side === 'L' ? '왼쪽' : '오른쪽') : (side === 'L' ? '오른쪽' : '왼쪽');
        steps.push({ n: 2, ok: true, t: `<b>비슷하게 맞추기</b>: ${side === 'L' ? '왼쪽' : '오른쪽'} 위아래 ×${k} → ${fr(p, q)} vs ${fr(r, s)} → 자대모소로 <b>${winner}이 크다</b>` });
        return { res, steps, method: 2 };
      }
    }
  }
  steps.push({ n: 2, ok: false, t: '비슷하게 맞추기: 정수배로 맞춰도 자대모소가 안 됨' });
  // 3 곱하기 몇 (분자×k vs 분모)
  for (let k = 2; k <= 20; k++) {
    const l = a * k - b, r = c * k - d; // 분자×k − 분모
    if ((l >= 0) !== (r >= 0)) {
      // the one where 분자×k ≥ 분모 has fraction ≥ 1/k → bigger
      const leftBig = l >= 0;
      steps.push({ n: 3, ok: true, t: `<b>곱하기 몇</b>: 분자×${k} → 왼쪽 ${nf(a)}×${k} = ${nf(a * k)} ${l >= 0 ? '≥' : '&lt;'} ${nf(b)}, 오른쪽 ${nf(c)}×${k} = ${nf(c * k)} ${r >= 0 ? '≥' : '&lt;'} ${nf(d)} → ${leftBig ? '왼쪽' : '오른쪽'}만 1/${k} 이상 → <b>${leftBig ? '왼쪽' : '오른쪽'}이 크다</b>` });
      return { res, steps, method: 3 };
    }
  }
  // 분모 쪽 배수 (분모 ÷ 몇 = 분자) — 소수 배수 비교
  const m1 = b / a, m2 = d / c;
  if (Math.abs(m1 - m2) / Math.min(m1, m2) > 0.06) {
    const leftBig = m1 < m2;
    steps.push({ n: 3, ok: true, t: `<b>곱하기 몇</b>: 분자에 몇 배 하면 분모? 왼쪽 약 ×${m1.toFixed(1)}, 오른쪽 약 ×${m2.toFixed(1)} → 배수가 작은 ${leftBig ? '왼쪽' : '오른쪽'}이 <b>크다</b>` });
    return { res, steps, method: 3 };
  }
  steps.push({ n: 3, ok: false, t: `곱하기 몇: 두 분수 배수가 비슷함(×${m1.toFixed(2)}, ×${m2.toFixed(2)})` });
  // 4 기울기
  if ((c > a && d > b) || (a > c && b > d)) {
    const [A1, B1, A2, B2, bigName, smallName] = c > a ? [a, b, c, d, '오른쪽', '왼쪽'] : [c, d, a, b, '왼쪽', '오른쪽'];
    const dx = A2 - A1, dy = B2 - B1; // 기울기 dx/dy
    const slopeBig = dx * B1 > A1 * dy; // dx/dy > A1/B1 ?
    const near = Math.abs(dx / dy - A1 / B1) / (A1 / B1) > 0.08;
    if (near) {
      steps.push({ n: 4, ok: true, t: `<b>기울기</b>: 큰 쪽(${bigName}) − 작은 쪽(${smallName}) = ${fr(dx, dy)} ≈ ${(dx / dy).toFixed(2)}, 작은 쪽 ${fr(A1, B1)} ≈ ${(A1 / B1).toFixed(2)} → 뺀 결과가 ${slopeBig ? '더 큼' : '더 작음'} → <b>${slopeBig ? bigName : smallName}이 크다</b>` });
      return { res, steps, method: 4 };
    }
    steps.push({ n: 4, ok: false, t: `기울기: ${fr(dx, dy)} ≈ ${(dx / dy).toFixed(3)} vs ${(A1 / B1).toFixed(3)} 로 너무 비슷함` });
  } else steps.push({ n: 4, ok: false, t: '기울기: 한쪽이 분자·분모 모두 크지 않음' });
  // 5 교차곱 (유효숫자)
  const x = a * d, y = c * b;
  steps.push({ n: 5, ok: true, t: `<b>교차곱</b>: 왼쪽 분자×오른쪽 분모 ${nf(a)}×${nf(d)} = ${nf(x)} vs 오른쪽 분자×왼쪽 분모 ${nf(c)}×${nf(b)} = ${nf(y)} → <b>${x > y ? '왼쪽' : '오른쪽'}이 크다</b><br><span class="sub">유효숫자로 줄이면 ${nf(sig(a))}×${nf(sig(d))} vs ${nf(sig(c))}×${nf(sig(b))} 로 먼저 어림</span>` });
  return { res, steps, method: 5 };
}

function genFrac(level) {
  const target = R.wpick([[1, 1], ['b', 1.5], [2, 2], [3, 2.5], [4, 2.5], [5, 2]]);
  const big = level === 'hard';
  for (let tries = 0; tries < 4000; tries++) {
    let a, b, c, d;
    const lo = big ? 120 : 12, hi = big ? 2400 : 300;
    if (target === 1) {
      c = R.int(lo, hi); d = Math.round(c * (1.3 + Math.random() * 4));
      a = c + R.int(1, Math.max(2, Math.round(c * 0.05))); b = d - R.int(1, Math.max(2, Math.round(d * 0.05)));
    } else if (target === 2) {
      a = R.int(lo, Math.round(hi / 3)); b = Math.round(a * (1.4 + Math.random() * 4));
      const k = R.int(2, 6);
      c = a * k + R.int(-Math.max(2, Math.round(a * k * 0.06)), Math.max(2, Math.round(a * k * 0.06)));
      d = b * k + R.int(-Math.max(2, Math.round(b * k * 0.06)), Math.max(2, Math.round(b * k * 0.06)));
    } else if (target === 3) {
      const k = R.int(2, 9);
      a = R.int(lo, hi); c = R.int(lo, hi);
      b = a * k + R.int(1, Math.max(2, Math.round(a * 0.4)));
      d = c * k - R.int(1, Math.max(2, Math.round(c * 0.4)));
      if (Math.random() < 0.5) { [a, b, c, d] = [c, d, a, b]; }
    } else if (target === 4) {
      a = R.int(lo, hi); b = Math.round(a * (1.5 + Math.random() * 3));
      const dx = R.int(Math.round(lo / 3) + 1, Math.round(hi / 2));
      const slope = (a / b) * (Math.random() < 0.5 ? 0.55 + Math.random() * 0.3 : 1.2 + Math.random() * 0.5);
      c = a + dx; d = b + Math.max(1, Math.round(dx / slope));
      if (Math.random() < 0.5) { [a, b, c, d] = [c, d, a, b]; }
    } else if (target === 'b') {
      const [v] = R.pick(BENCH);
      b = R.int(lo * 2, hi * 2); a = Math.round(b * v * (Math.random() < 0.5 ? 0.9 + Math.random() * 0.06 : 1.04 + Math.random() * 0.06));
      d = Math.round(b * (1.15 + Math.random())); c = Math.round(d * v * (a / b > v ? 0.9 + Math.random() * 0.06 : 1.04 + Math.random() * 0.06));
      if (Math.random() < 0.5) { [a, b, c, d] = [c, d, a, b]; }
    } else {
      a = R.int(lo, hi); b = Math.round(a * (1.3 + Math.random() * 4));
      const ratio = (a / b) * (1 + (Math.random() < 0.5 ? -1 : 1) * (0.004 + Math.random() * 0.02));
      d = R.int(lo * 2, hi * 2); c = Math.round(ratio * d);
    }
    if (!(a > 0 && b > a && c > 0 && d > c)) continue;
    if (cmp(a, b, c, d) === 0) continue;
    const ex = fracExplain(a, b, c, d);
    if (ex.method !== target) continue;
    return { type: 'frac', a, b, c, d, ans: ex.res > 0 ? 'L' : 'R', ex };
  }
  return genFrac(level);
}

// ---------------- 퍼센트 ----------------
const SPECIAL = [[12.5, 1, 8], [37.5, 3, 8], [62.5, 5, 8], [87.5, 7, 8], [25, 1, 4], [75, 3, 4], [20, 1, 5], [40, 2, 5], [60, 3, 5], [50, 1, 2], [33.3, 1, 3]];
function choicesAround(ans, step, n = 4, minv = 0) {
  const k = R.int(0, n - 1); const out = [];
  for (let i = 0; i < n; i++) out.push(ans + (i - k) * step);
  if (out[0] < minv) return choicesAround(ans, step, n, minv);
  return { opts: out, ans: k };
}
function genPct(level) {
  const kind = arguments[1] || R.wpick([['special', 2], ['compare', 2.5], ['swap', 2], ['chunk', 2.2], ['table', 1.3], ['bound', 1.2]]);
  if (kind === 'chunk') return genChunk(level);
  if (kind === 'table') return genTable(level);
  const hard = level === 'hard';
  if (kind === 'special') {
    const [p, num, den] = R.pick(SPECIAL.filter(s => s[2] === 8 || hard || Math.random() < 0.4).filter(s => s[0] !== 33.3));
    const N = den * R.int(hard ? 30 : 8, hard ? 400 : 120);
    const ans = N / den * num;
    const c = choicesAround(ans, N / den, 4, 1);
    return { type: 'choice', prompt: `<div class="eq">${nf(N)}의 <b>${p}%</b> = ?</div>`, opts: c.opts.map(nf), ans: c.ans,
      ex: [{ ok: true, t: `<b>${p}% = ${num}/${den}</b> → ${nf(N)} ÷ ${den} = ${nf(N / den)}, × ${num} = <b>${nf(ans)}</b>` }], tip: 'p1' };
  }
  if (kind === 'compare') {
    // A의 B% vs C의 D% → B/C vs D/A
    for (let t = 0; t < 2000; t++) {
      const A = R.int(hard ? 120 : 20, hard ? 980 : 160), C = R.int(hard ? 120 : 20, hard ? 980 : 160);
      const B = R.int(5, 95), D = R.int(5, 95);
      const L = A * B, Rr = C * D; if (L === Rr) continue;
      const rel = Math.abs(L - Rr) / Math.max(L, Rr); if (rel > 0.12 || rel < 0.01) continue;
      const leftBig = L > Rr;
      return { type: 'lr', prompt: `<div class="eq two"><span>${nf(A)}의 ${B}%</span><em>vs</em><span>${nf(C)}의 ${D}%</span></div>`, ans: leftBig ? 'L' : 'R',
        ex: [{ ok: true, t: `<b>A의 B% vs C의 D% = B/C vs D/A</b> → ${fr(B, C)} vs ${fr(D, A)}` }, { ok: true, t: fracExplain(B, C, D, A).steps.filter(s => s.ok)[0].t }, { ok: true, t: `→ <b>${leftBig ? '왼쪽' : '오른쪽'}이 크다</b> (${nf(A * B / 100)} vs ${nf(C * D / 100)})` }], tip: 'p2' };
    }
  }
  if (kind === 'swap') {
    const easy = R.pick([10, 20, 25, 50, 75, 40, 60, 12.5, 30]);
    const den = { 10: 10, 20: 5, 25: 4, 50: 2, 75: 4, 40: 5, 60: 5, 12.5: 8, 30: 10 }[easy];
    const mult = { 10: 1, 20: 1, 25: 1, 50: 1, 75: 3, 40: 2, 60: 3, 12.5: 1, 30: 3 }[easy];
    let X = R.int(11, 99); while (X % den !== 0 || X === easy) X = R.int(11, 99);
    const ans = X / den * mult; // easy% of X = X% of easy
    return { type: 'num', prompt: `<div class="eq">${nf(easy)}의 <b>${X}%</b> = ?</div>`, ans, ex: [{ ok: true, t: `<b>A의 B% = B의 A%</b> → ${nf(easy)}의 ${X}% = ${X}의 ${nf(easy)}%` }, { ok: true, t: `${nf(easy)}% = ${mult}/${den} → ${X} ÷ ${den} × ${mult} = <b>${nf(ans)}</b>` }], tip: 'p3' };
  }
  if (kind === 'bound') {
    for (let t = 0; t < 2000; t++) {
      const tot = R.int(hard ? 1200 : 200, hard ? 9800 : 990);
      const p = R.pick([15, 20, 25, 30, 35, 40, 45, 55, 60, 65, 70, 75]);
      const part = Math.round(tot * p / 100 * (1 + (Math.random() < 0.5 ? -1 : 1) * (0.01 + Math.random() * 0.04)));
      const th = tot * p / 100; if (Math.abs(part - th) < 1) continue;
      const yes = part >= th;
      return { type: 'ox', prompt: `<div class="eq"><b>${nf(part)}</b>${josa(part, '은', '는')} <b>${nf(tot)}</b>의 <b>${p}%</b> 이상인가?</div>`, ans: yes ? 'O' : 'X',
        ex: [{ ok: true, t: `나누지 말고 <b>기준값을 곱함</b>: ${nf(tot)} × ${p}% ` + (p % 5 === 0 ? `= ${nf(tot)} × ${p / 100}` : '') + ` = ${nf(Math.round(th * 10) / 10)}` },
          { ok: true, t: `유효숫자 어림: ${sigNote(tot)} → ×${p}% ≈ ${nf(Math.round(sig(tot) * p) / 100)}` },
          { ok: true, t: `${nf(part)} ${yes ? '≥' : '&lt;'} ${nf(Math.round(th * 10) / 10)} → <b>${yes ? 'O' : 'X'}</b> (실제 ${(part / tot * 100).toFixed(1)}%)` }], tip: 'sig' };
    }
  }
  // growth
  const base = R.int(hard ? 1200 : 120, hard ? 9800 : 980);
  const g = R.pick([4, 5, 6, 8, 10, 12, 15, 18, 20, 25, 30]);
  const now = Math.round(base * (1 + g / 100) * (1 + (Math.random() - 0.5) * 0.006));
  const actual = (now - base) / base * 100;
  const step = g >= 10 ? R.pick([3, 5]) : 2;
  const c = choicesAround(g, step, 4, 1);
  return { type: 'choice', prompt: `<div class="eq">${nf(base)} → ${nf(now)}<br><small>증가율은 약 몇 %?</small></div>`, opts: c.opts.map(v => v + '%'), ans: c.ans,
    ex: [{ ok: true, t: `유효숫자: ${sigNote(base)}, ${sigNote(now)}` }, { ok: true, t: `선지 대입: ${nf(base)} × ${(1 + g / 100).toFixed(2)} = ${nf(Math.round(base * (1 + g / 100)))} ≈ ${nf(now)} → <b>약 ${g}%</b> (실제 ${actual.toFixed(1)}%)` }], tip: 'sig' };
}

// ---------------- 두 자리 곱셈 ----------------
function mulExplain(x, y) {
  const ans = x * y;
  const [a, b] = [Math.floor(x / 10), x % 10], [c, d] = [Math.floor(y / 10), y % 10];
  if (a === c && b + d === 10) return { m: '십의 자리 같고 일의 자리 합 10', t: `${a}×${a + 1} = ${a * (a + 1)} 뒤에 ${b}×${d} = ${String(b * d).padStart(2, '0')} 붙이기 → <b>${nf(ans)}</b>` };
  if (b === d && a + c === 10) return { m: '일의 자리 같고 십의 자리 합 10', t: `앞: ${a}×${c} + ${b} = ${a * c + b}, 뒤: ${b}² = ${String(b * b).padStart(2, '0')} → <b>${nf(ans)}</b>` };
  if ((x + y) % 2 === 0 && Math.abs(x - y) <= 12 && ((x + y) / 2) % 5 === 0 && x !== y) {
    const m = (x + y) / 2, dd = Math.abs(x - m);
    return { m: '합차 공식 (가운데 수²)', t: `가운데 ${m}: ${m}² − ${dd}² = ${nf(m * m)} − ${dd * dd} = <b>${nf(ans)}</b>` };
  }
  if (x === 11 || y === 11) { const z = x === 11 ? y : x; const s = Math.floor(z / 10) + z % 10; return { m: '×11', t: `${z}×11: 양 끝 ${Math.floor(z / 10)}, ${z % 10} 사이에 합 ${s} 넣기${s >= 10 ? ' (받아올림)' : ''} → <b>${nf(ans)}</b>` }; }
  for (const [n, k] of [[25, 4], [75, 4], [50, 2]]) {
    if (x === n || y === n) { const z = x === n ? y : x; return { m: `×${n}`, t: `×${n} = ×${n === 75 ? 300 : 100}÷${k}: ${z}×${n === 75 ? 300 : 100} = ${nf(z * (n === 75 ? 300 : 100))}, ÷${k} = <b>${nf(ans)}</b>` }; }
  }
  if (x === y) {
    if (b === 5) return { m: '□5 제곱', t: `${a}×${a + 1} = ${a * (a + 1)} 뒤에 25 → <b>${nf(ans)}</b>` };
    const r = Math.round(x / 10) * 10, dd = x - r;
    return { m: '제곱 (가까운 10의 배수)', t: `${x}² = (${x}${dd > 0 ? '−' : '+'}${Math.abs(dd)})(${x}${dd > 0 ? '+' : '−'}${Math.abs(dd)}) + ${dd * dd} = ${r}×${x + dd} + ${dd * dd} = <b>${nf(ans)}</b>` };
  }
  // 보정법: 일의 자리 8, 9, 1, 2 → 가까운 10의 배수
  const cand = [[x, y], [y, x]].map(([p, q]) => { const r = Math.round(p / 10) * 10; return { p, q, r, dd: p - r }; }).filter(o => Math.abs(o.dd) <= 2 && o.dd !== 0);
  if (cand.length) {
    const o = cand.sort((u, v) => Math.abs(u.dd) - Math.abs(v.dd))[0];
    return { m: '10의 배수로 보정', t: `${o.p} = ${o.r}${o.dd > 0 ? '+' : '−'}${Math.abs(o.dd)} → ${o.r}×${o.q} = ${nf(o.r * o.q)}, ${o.dd > 0 ? '+' : '−'} ${Math.abs(o.dd)}×${o.q} = ${nf(Math.abs(o.dd) * o.q)} → <b>${nf(ans)}</b>` };
  }
  // 엇갈려 곱하기 (암산 순서)
  return { m: '엇갈려 곱하기', t: `앞 ${a}×${c} = ${a * c} │ 가운데 ${a}×${d} + ${b}×${c} = ${a * d + b * c} │ 끝 ${b}×${d} = ${b * d} → 끝부터 받아올림 → <b>${nf(ans)}</b>` };
}
function genMul(level) {
  const kind = R.wpick([['tens', 1.2], ['units', 1], ['diffsq', 1.2], ['near', 2.2], ['sq', 0.8], ['quarter', 0.6], ['plain', level === 'hard' ? 3 : 1.5]]);
  let x, y;
  for (let t = 0; t < 500; t++) {
    if (kind === 'tens') { const a = R.int(1, 9), b = R.int(1, 9); x = a * 10 + b; y = a * 10 + 10 - b; }
    else if (kind === 'units') { const a = R.int(1, 9), b = R.int(1, 9); x = a * 10 + b; y = (10 - a) * 10 + b; }
    else if (kind === 'diffsq') { const m = R.pick([20, 30, 40, 50, 60, 70, 80, 90, 25, 35, 45, 55, 65]); const dd = R.int(1, 6); x = m - dd; y = m + dd; }
    else if (kind === 'near') { const r = R.int(2, 9) * 10; x = r + R.pick([-2, -1, 1, 2]); y = R.int(12, 98); }
    else if (kind === 'sq') { x = y = R.int(13, 98); }
    else if (kind === 'quarter') { x = R.pick([25, 75, 50, 11]); y = R.int(12, 98); }
    else { x = R.int(13, 98); y = R.int(13, 98); }
    if (x >= 10 && x <= 99 && y >= 10 && y <= 99 && x % 10 !== 0 && y % 10 !== 0) break;
  }
  if (Math.random() < 0.5) [x, y] = [y, x];
  const e = mulExplain(x, y);
  return { type: 'num', prompt: `<div class="eq big">${x} × ${y}</div>`, ans: x * y, ex: [{ ok: true, t: `<b>${e.m}</b>: ${e.t}` }], tip: 'mul' };
}

// ---------------- 유효숫자 어림 ----------------
function genSig(level) {
  const kind = R.pick(['mul', 'div', 'pct']);
  let v, prompt, steps;
  if (kind === 'mul') {
    const A = R.int(1200, 98000), B = R.int(12, 98) / 100;
    v = A * B; const sA = sig(A, 3), sB = sig(Math.round(B * 100), 2) / 100;
    prompt = `<div class="eq">${nf(A)} × ${B.toFixed(2)} ≈ ?</div>`;
    steps = [{ ok: true, t: `유효숫자 3자리: ${sigNote(A)} (끝자리 1~3 내림, 4~6 → 5, 7~9 올림)` }, { ok: true, t: `${B.toFixed(2)} → 두 자리수 ${Math.round(B * 100)} → ${sig(Math.round(B * 100), 2)} 로 통일 (나중에 ÷100)` }, { ok: true, t: `${nf(sA)} × ${nf(sB)} ≈ <b>${nf(Math.round(sA * sB))}</b>` }];
  } else if (kind === 'div') {
    const B = R.int(120, 980), q = R.int(12, 95) / 10; const A = Math.round(B * q * (1 + (Math.random() - 0.5) * 0.02));
    v = A / B;
    prompt = `<div class="eq">${nf(A)} ÷ ${nf(B)} ≈ ?</div>`;
    steps = [{ ok: true, t: `유효숫자: ${sigNote(A)}, ${sigNote(B)}` }, { ok: true, t: `${nf(sig(B))} × 선지값 이 ${nf(sig(A))} 에 가장 가까운 것 → <b>${(sig(A) / sig(B)).toFixed(1)}</b> 근처` }];
  } else {
    const A = R.int(1200, 98000), p = R.int(110, 890) / 10;
    v = A * p / 100;
    prompt = `<div class="eq">${nf(A)}의 ${p}% ≈ ?</div>`;
    steps = [{ ok: true, t: `${sigNote(A)}, ${p}% → ${sig(Math.round(p), 2)}% 로 두 자리 통일` }, { ok: true, t: `${nf(sig(A))} × ${sig(Math.round(p), 2)}% ≈ <b>${nf(Math.round(sig(A) * sig(Math.round(p), 2) / 100))}</b>` }];
  }
  // choices spaced ±15%+
  const facs = R.shuffle([0.7, 0.82, 1.18, 1.35, 0.6, 1.5]).slice(0, 3);
  const vals = [v, ...facs.map(f => v * f)].sort((p, q) => p - q);
  const fmtv = x => x >= 100 ? nf(Math.round(x / Math.pow(10, Math.max(0, Math.floor(Math.log10(x)) - 2))) * Math.pow(10, Math.max(0, Math.floor(Math.log10(x)) - 2))) : x.toFixed(1);
  const opts = vals.map(fmtv);
  return { type: 'choice', prompt, opts, ans: vals.indexOf(v), ex: steps, tip: 'sig' };
}


// ---------------- PDF 정리본 팁 기반 추가 문제 ----------------
const r1 = x => Math.round(x * 10) / 10;
const FT = [[1,2,'50%'],[1,3,'33.3%'],[1,4,'25%'],[1,5,'20%'],[1,6,'16.7%'],[1,8,'12.5%'],[1,9,'11.1%'],[1,11,'9.1%'],[1,12,'8.3%'],[1,16,'6.25%'],[1,20,'5%'],[1,25,'4%'],[1,40,'2.5%'],[1,50,'2%'],[3,8,'37.5%'],[5,8,'62.5%'],[7,8,'87.5%'],[2,3,'66.7%'],[5,6,'83.3%']];
function chunkDesc(p) {
  const bases = [10, 20, 25, 30, 50];
  let best = null;
  for (const b of bases) { const k = p - b; if (Math.abs(k) <= 3 && (!best || Math.abs(k) < Math.abs(best[1]))) best = [b, k]; }
  return best;
}
function genChunk(level) {
  for (let t = 0; t < 500; t++) {
    const p = R.pick([18, 19, 21, 22, 23, 24, 26, 27, 28, 29, 31, 32, 48, 49, 51, 52, 9, 11, 12]);
    const cd = chunkDesc(p); if (!cd || cd[1] === 0) continue;
    const N = level === 'hard' ? R.int(101, 999) * 10 + R.pick([0, 0, 0]) : R.int(11, 99) * 10;
    const ans = N * p / 100;
    const step = N / 100;
    const k = R.int(0, 3); const opts = [0, 1, 2, 3].map(i => r1(ans + (i - k) * step));
    const [b, kk] = cd; const vb = N * b / 100, vk = N * Math.abs(kk) / 100;
    return { type: 'choice', prompt: `<div class="eq">${nf(N)} × <b>${p}%</b> = ?</div>`, opts: opts.map(v => nf(v)), ans: k,
      ex: [{ ok: true, t: `<b>퍼센트 조각내기</b>: ${p}% = ${b}% ${kk > 0 ? '+' : '−'} ${Math.abs(kk)}%` },
           { ok: true, t: `${b}% = ${nf(vb)}, ${Math.abs(kk)}% = ${nf(r1(vk))} → ${nf(vb)} ${kk > 0 ? '+' : '−'} ${nf(r1(vk))} = <b>${nf(r1(ans))}</b>` },
           { ok: true, t: `<span class="sub">선지 간격이 1%(=${nf(step)})라 조각 계산을 끝까지 해야 함</span>` }], tip: 'chunk' };
  }
}
function genTable() {
  const [n, d, p] = R.pick(FT);
  const rev = Math.random() < 0.5;
  const pool = R.shuffle(FT.filter(f => f[2] !== p)).slice(0, 3);
  const k = R.int(0, 3);
  const others = pool.map(f => rev ? `${f[0]}/${f[1]}` : f[2]);
  const opts = [...others.slice(0, k), rev ? `${n}/${d}` : p, ...others.slice(k)];
  return { type: 'choice', prompt: rev ? `<div class="eq"><b>${p}</b> = 어떤 분수?</div>` : `<div class="eq"><b>${n}/${d}</b> = 몇 %?</div>`, opts, ans: k,
    ex: [{ ok: true, t: `<b>${n}/${d} = ${p}</b>` }, { ok: true, t: `${d === 8 ? '1/8 = 12.5%의 배수 → ' + n + '×12.5' : d === 12 ? '1/12 = 1/3 ÷ 4 = 33.3% ÷ 4' : d === 6 ? '1/6 = 1/3 ÷ 2' : d === 11 ? '1/11 = 0.0909… (09 반복)' : d === 9 ? '1/9 = 0.111… (1 반복)' : d === 16 ? '1/16 = 1/8 ÷ 2 = 6.25%' : '외워 두기'}` }], tip: 'table' };
}
function genGrowth(level) {
  const kind = R.wpick([['approx', 1.4], ['pass', 2], ['inverse', 2], ['chain', 1.5], ['restore', 1.2], ['pp', 1.2]]);
  if (kind === 'approx') return genPct(level, 'growth');
  if (kind === 'pass') {
    for (let t = 0; t < 500; t++) {
      const old = R.int(level === 'hard' ? 120 : 20, level === 'hard' ? 990 : 99) * 10, r = R.pick([3, 5, 8, 10, 15, 20, 25]);
      const need = old * r / 100; const inc = Math.round(need * (Math.random() < 0.5 ? 0.75 + Math.random() * 0.2 : 1.05 + Math.random() * 0.2));
      if (inc === need || inc <= 0) continue;
      const yes = inc >= need;
      return { type: 'ox', prompt: `<div class="eq">${nf(old)} → ${nf(old + inc)}<br><small>${r}% 이상 증가했는가?</small></div>`, ans: yes ? 'O' : 'X',
        ex: [{ ok: true, t: `<b>기준 통과만 묻는다면</b>: 증가량 ≥ 옛 값 × ${r}% 인지만 비교` }, { ok: true, t: `증가량 ${nf(inc)} vs ${nf(old)} × ${r}% = ${nf(need)} → <b>${yes ? 'O' : 'X'}</b>` }], tip: 'grow' };
    }
  }
  if (kind === 'inverse') {
    const [lab, mul, frac, sign] = R.pick([['25% 증가', 1.25, '4/5', 1], ['20% 증가', 1.2, '5/6', 1], ['50% 증가', 1.5, '2/3', 1], ['12.5% 증가', 1.125, '8/9', 1], ['20% 감소', 0.8, '5/4', -1], ['25% 감소', 0.75, '4/3', -1], ['50% 감소', 0.5, '2', -1], ['10% 증가', 1.1, '10/11', 1]]);
    const den = { '4/5': 4, '5/6': 5, '2/3': 2, '8/9': 8, '5/4': 5, '4/3': 4, '2': 1, '10/11': 10 }[frac];
    const orig = R.int(level === 'hard' ? 30 : 8, level === 'hard' ? 400 : 90) * den * 10;
    const now = Math.round(orig * mul);
    const wrong = Math.round(now * (sign > 0 ? 1 - (mul - 1) : 1 + (1 - mul)));
    const c = choicesAround(orig, orig / den / 2 > 5 ? Math.round(orig / den / 2) : 10, 4, 1);
    const opts = c.opts.slice();
    if (!opts.includes(wrong) && wrong > 0) { const i = (c.ans + 2) % 4; opts[i] = wrong; }
    const sorted = [...opts].sort((p, q) => p - q);
    return { type: 'choice', prompt: `<div class="eq">${lab} 후 <b>${nf(now)}</b><br><small>${sign > 0 ? '증가' : '감소'} 전의 값은?</small></div>`, opts: sorted.map(nf), ans: sorted.indexOf(orig),
      ex: [{ ok: true, t: `<b>역산은 배율로 나눈다</b>: ÷${mul} = ×${frac}` }, { ok: true, t: `${nf(now)} × ${frac} = <b>${nf(orig)}</b>` }, { ok: true, t: `<span class="sub">함정: ${nf(now)}에서 ${lab.split('%')[0]}%를 ${sign > 0 ? '빼면' : '더하면'} ${nf(wrong)} (틀림)</span>` }], tip: 'grow' };
  }
  if (kind === 'chain') {
    const a = R.pick([10, 20, 25, 30, 40, 50]), b = R.pick([10, 20, 25, 30, 40]);
    const up = Math.random() < 0.5;
    const m = up ? (1 + a / 100) * (1 - b / 100) : (1 - a / 100) * (1 + b / 100);
    const net = r1((m - 1) * 100);
    const naive = up ? a - b : b - a;
    const cands = [...new Set([net, naive, r1(net + 2), r1(net - 2), r1(net + 5), r1(net - 4)])].filter(v => v !== net);
    const others = R.shuffle(cands.filter(v => v === naive).concat(R.shuffle(cands.filter(v => v !== naive)))).slice(0, 3);
    if (!others.includes(naive) && naive !== net) others[0] = naive;
    const vals = [...others, net].sort((p, q) => p - q);
    const f = v => (v > 0 ? '+' : '') + v + '%';
    return { type: 'choice', prompt: `<div class="eq">${up ? a + '% 증가 후 ' + b + '% 감소' : a + '% 감소 후 ' + b + '% 증가'}<br><small>처음 대비 몇 % 변화?</small></div>`, opts: vals.map(f), ans: vals.indexOf(net),
      ex: [{ ok: true, t: `<b>연속 증감은 배율을 곱함</b>: ${up ? (1 + a / 100) + ' × ' + (1 - b / 100) : (1 - a / 100) + ' × ' + (1 + b / 100)} = ${r1(m * 100) / 100}` }, { ok: true, t: `→ <b>${f(net)}</b>. 단순히 ${up ? a + '−' + b : b + '−' + a} = ${f(naive)} 로 빼면 틀림` }], tip: 'grow' };
  }
  if (kind === 'restore') {
    const [x, ans, expl] = R.pick([[20, '25%', '20/80'], [25, '33.3%', '25/75'], [50, '100%', '50/50'], [10, '11.1%', '10/90'], [40, '66.7%', '40/60'], [30, '42.9%', '30/70']]);
    const pool = R.shuffle(['20%', '25%', '33.3%', '100%', '11.1%', '66.7%', '42.9%', '50%', '40%', '30%', '10%'].filter(v => v !== ans && v !== x + '%')).slice(0, 2).concat([x + '%']);
    const vals = [...pool, ans].sort((p, q) => parseFloat(p) - parseFloat(q));
    return { type: 'choice', prompt: `<div class="eq">${x}% 감소한 값을<br>원래대로 되돌리려면?<br><small>몇 % 증가해야 하는가</small></div>`, opts: vals, ans: vals.indexOf(ans),
      ex: [{ ok: true, t: `<b>원상복귀</b>: 100 → ${100 - x}, 되돌리려면 ${x}/${100 - x} = <b>${ans}</b> 증가` }, { ok: true, t: `<span class="sub">같은 ${x}%를 올리면 ${100 - x}×${1 + x / 100} = ${r1((100 - x) * (1 + x / 100))} 로 원래보다 작음</span>` }], tip: 'grow' };
  }
  // pp
  const p0 = R.pick([10, 12, 15, 16, 20, 24, 25, 30, 40]), dp = R.pick([1, 2, 3, 4, 5, 6]);
  const p1 = p0 + dp; const rel = r1(dp / p0 * 100);
  const ans = `+${dp}%p / ${rel}% 증가`;
  const opts = R.shuffle([`+${dp}% / ${rel}%p 증가`, `+${dp}%p / ${dp}% 증가`, `+${rel}%p / ${dp}% 증가`]);
  const k = R.int(0, 3); opts.splice(k, 0, ans);
  return { type: 'choice', prompt: `<div class="eq">비중 ${p0}% → ${p1}%<br><small>변화를 바르게 쓴 것은?</small></div>`, opts, ans: k,
    ex: [{ ok: true, t: `<b>%와 %p 구분</b>: 비중 차이 ${p1}−${p0} = <b>${dp}%p</b>` }, { ok: true, t: `기존 비중 대비 증가율 = ${dp}/${p0} = <b>${rel}%</b>` }], tip: 'grow' };
}
function genShare(level) {
  const kind = R.wpick([['rest', 2], ['bound', 1.6], ['avg', 1.8], ['wavg', 1.5], ['part', 1.3], ['diff', 1]]);
  const hard = level === 'hard';
  if (kind === 'rest') {
    const [p, k, lab] = R.pick([[20, 4, '4a ≥ b'], [25, 3, '3a ≥ b'], [100 / 3, 2, '2a ≥ b'], [50, 1, 'a ≥ b']]);
    const b = R.int(hard ? 300 : 30, hard ? 2400 : 400);
    const a = Math.max(1, Math.round(b / k * (Math.random() < 0.5 ? 0.92 + Math.random() * 0.06 : 1.02 + Math.random() * 0.06)));
    const yes = a * k >= b;
    const pl = p === 100 / 3 ? '1/3' : p + '%';
    return { type: 'ox', prompt: `<div class="eq">A ${nf(a)}, 나머지 ${nf(b)}<br><small>A는 전체(A+나머지)의 ${pl} 이상인가?</small></div>`, ans: yes ? 'O' : 'X',
      ex: [{ ok: true, t: `<b>자기 자신을 뺀 나머지와 비교</b>: ${pl} 이상 ⇔ ${lab}` }, { ok: true, t: `${k > 1 ? nf(a) + ' × ' + k + ' = ' + nf(a * k) : nf(a)} ${yes ? '≥' : '&lt;'} ${nf(b)} → <b>${yes ? 'O' : 'X'}</b>` }], tip: 'share' };
  }
  if (kind === 'bound') {
    for (let t = 0; t < 2000; t++) {
      const vals = Array.from({ length: 5 }, () => R.int(hard ? 150 : 15, hard ? 480 : 48) * (hard ? 1 : 10));
      const tot = vals.reduce((x, y) => x + y, 0); const i = R.int(0, 4); const p = R.pick([15, 20, 25]);
      const share = vals[i] / tot * 100; if (Math.abs(share - p) < 0.6 || Math.abs(share - p) > 3) continue;
      const ub = vals.reduce((s, v) => s + Math.ceil(v / 50) * 50, 0), lb = vals.reduce((s, v) => s + Math.floor(v / 50) * 50, 0);
      const yes = share >= p;
      const ok = yes ? vals[i] > ub * p / 100 : vals[i] < lb * p / 100;
      if (!ok) continue;
      const names = 'ABCDE';
      return { type: 'ox', prompt: `<div class="eq" style="font-size:1.1rem">${vals.map((v, j) => `${names[j]} ${nf(v)}`).join(' · ')}<br><small>${names[i]}는 전체의 ${p}% 이상인가?</small></div>`, ans: yes ? 'O' : 'X',
        ex: [{ ok: true, t: yes ? `<b>분모의 상한으로 참 보장</b>: 각 값을 50 단위로 올림 → 전체 &lt; ${nf(ub)}` : `<b>분모의 하한으로 거짓 보장</b>: 각 값을 50 단위로 내림 → 전체 &gt; ${nf(lb)}` },
             { ok: true, t: yes ? `${nf(ub)} × ${p}% = ${nf(ub * p / 100)} &lt; ${names[i]} ${nf(vals[i])} → <b>O</b>` : `${nf(lb)} × ${p}% = ${nf(lb * p / 100)} &gt; ${names[i]} ${nf(vals[i])} → <b>X</b>` },
             { ok: true, t: `<span class="sub">실제 전체 ${nf(tot)}, 비중 ${share.toFixed(1)}%</span>` }], tip: 'share' };
    }
  }
  if (kind === 'avg') {
    const k = R.pick([1500, 800, 250, 1200, 60, 75]);
    const devs = Array.from({ length: 5 }, () => R.pick([-60, -50, -40, -30, -20, -10, 0, 10, 20, 30, 40, 50, 60]).valueOf() * (k >= 500 ? 1 : 0.1));
    const sum = devs.reduce((x, y) => x + y, 0);
    if (sum === 0 && Math.random() < 0.5) devs[0] += k >= 500 ? 10 : 1;
    const vals = devs.map(d => Math.round(k + d)); const s2 = vals.reduce((x, y) => x + y, 0) - 5 * k;
    const yes = s2 >= 0;
    return { type: 'ox', prompt: `<div class="eq" style="font-size:1.15rem">${vals.map(nf).join(' · ')}<br><small>평균이 ${nf(k)} 이상인가?</small></div>`, ans: yes ? 'O' : 'X',
      ex: [{ ok: true, t: `<b>평균 비교는 편차의 합</b>: ${nf(k)} 기준 ${vals.map(v => (v - k >= 0 ? '+' : '−') + nf(Math.abs(v - k))).join(' ')}` }, { ok: true, t: `합 ${s2 >= 0 ? '+' : '−'}${nf(Math.abs(s2))} ${yes ? '≥' : '&lt;'} 0 → <b>${yes ? 'O' : 'X'}</b>` }], tip: 'avg' };
  }
  if (kind === 'wavg') {
    for (let t = 0; t < 500; t++) {
      const r1_ = R.int(12, 40), gap = R.pick([1, 2, 2, 3, 4]), r2_ = r1_ + gap;
      const n1 = R.int(15, 40) * 100, n2 = R.int(15, 40) * 100; if (n1 === n2) continue;
      const w = (r1_ * n1 + r2_ * n2) / (n1 + n2); const ans = Math.round(w * 10) / 10;
      if (Math.abs(w * 10 - Math.floor(w * 10) - 0.5) < 0.05) continue;
      const mid = (r1_ + r2_) / 2; const corr = (n2 - n1) / (n1 + n2) * gap / 2;
      const opts = [...new Set([ans, r1(ans + 0.1), r1(ans - 0.1), r1(mid), r1(ans + 0.2), r1(ans - 0.2)])];
      const pick = R.shuffle(opts.filter(v => v !== ans)).slice(0, 3); pick.push(ans); pick.sort((p, q) => p - q);
      return { type: 'choice', prompt: `<div class="eq" style="font-size:1.15rem">가 지역 ${nf(n1)}명 · ${r1_}%<br>나 지역 ${nf(n2)}명 · ${r2_}%<br><small>합친 비율은? (소수 둘째 자리에서 반올림)</small></div>`, opts: pick.map(v => v.toFixed(1) + '%'), ans: pick.indexOf(ans),
        ex: [{ ok: true, t: `<b>중간값 보정</b>: 중간 ${mid}%, 인원 많은 ${n1 > n2 ? '가' : '나'} 지역 쪽으로 이동` }, { ok: true, t: `보정 = (${nf(n2)}−${nf(n1)})/${nf(n1 + n2)} × ${gap}/2 = ${corr >= 0 ? '+' : ''}${corr.toFixed(3)}%p → ${w.toFixed(3)}% → <b>${ans.toFixed(1)}%</b>` }, { ok: true, t: `<span class="sub">반올림 경계(…5)에 가까운지 꼭 확인. 단순 평균 ${mid}%는 틀림</span>` }], tip: 'avg' };
    }
  }
  if (kind === 'part') {
    const T0 = R.int(hard ? 40 : 20, hard ? 99 : 60) * 100, dT = R.int(2, 9) * 100, T1 = T0 + dT;
    const p0 = R.int(15, 45), dp = R.pick([1, 2, 3]), p1 = p0 + dp;
    const a = dT * p0 / 100, b = T1 * dp / 100, ans = r1(a + b);
    const naive = r1(dT * p1 / 100);
    const pick = [...new Set([ans, naive, r1(ans + T1 / 100), r1(ans - dT / 100 * 2)])].filter(v => v !== ans).slice(0, 3); pick.push(ans); pick.sort((p, q) => p - q);
    return { type: 'choice', prompt: `<div class="eq" style="font-size:1.15rem">전체 ${nf(T0)} · 비중 ${p0}%<br>→ 전체 ${nf(T1)} · 비중 ${p1}%<br><small>부분량은 얼마나 늘었나?</small></div>`, opts: pick.map(nf), ans: pick.indexOf(ans),
      ex: [{ ok: true, t: `<b>부분량 변화 분해</b> = 전체 증가 × 옛 비중 + 새 전체 × 비중 변화` }, { ok: true, t: `${nf(dT)} × ${p0}% = ${nf(r1(a))}, ${nf(T1)} × ${dp}%p = ${nf(r1(b))} → <b>${nf(ans)}</b>` }], tip: 'share' };
  }
  const dA = R.pick([10, 20, 30, 40, 50, -10, -20]), dB = R.pick([10, 20, -10, -20, -30, 30]);
  const ans = dA - dB;
  const f = v => (v > 0 ? '+' : '') + v;
  const pool = [...new Set([dA + dB, -ans, dA, ans + 10, ans - 10])].filter(v => v !== ans);
  const pick = R.shuffle(pool).slice(0, 3); pick.push(ans); pick.sort((p, q) => p - q);
  return { type: 'choice', prompt: `<div class="eq" style="font-size:1.15rem">매출 ${f(dA)}, 수출 ${f(dB)}<br><small>(매출 − 수출)의 변화는?</small></div>`, opts: pick.map(f), ans: pick.indexOf(ans),
    ex: [{ ok: true, t: `<b>차이의 변화 = ΔA − ΔB</b>: ${f(dA)} − (${f(dB)}) = <b>${f(ans)}</b>` }], tip: 'share' };
}

// ===== tips =====
const TIPS = {
  frac: `<h4>분수 비교 순서</h4><ol><li><b>자대모소</b>: 분자 大, 분모 小 인 분수가 크다</li></ol><p style="margin:4px 0">＋ <b>기준 분리</b>: 1/2, 1/3, 20% 같은 기준 사이에 두 분수가 갈리면 끝</p><ol start="2"><li><b>비슷하게 맞추기</b>: 한 분수 위아래에 같은 수를 곱해 비교</li><li><b>곱하기 몇</b>: 분자에 몇 배 하면 분모가 되는지 (분모 쪽 몇 배도 가능)</li><li><b>기울기</b>: 분자·분모가 모두 큰 쪽에서 작은 쪽을 뺀다 → 뺀 결과가 원래(작은 쪽)보다 크면 큰 쪽이 크다</li><li><b>교차곱</b>: 왼쪽 분자×오른쪽 분모 &gt; 오른쪽 분자×왼쪽 분모 → 왼쪽이 크다</li></ol>`,
  p1: `<h4>자주 나오는 퍼센트</h4><ul><li>12.5% = 1/8, 37.5% = 3/8, 62.5% = 5/8, 87.5% = 7/8</li><li>25% = 1/4, 75% = 3/4, 20% = 1/5</li></ul>`,
  p2: `<h4>A의 B% vs C의 D%</h4><p>B/C 와 D/A 를 비교 (분수 비교 순서 그대로 사용)</p>`,
  p3: `<h4>자리 바꾸기</h4><p>A의 B% = B의 A%. 계산 쉬운 쪽을 퍼센트로 둡니다.</p>`,
  sig: `<h4>유효숫자</h4><ol><li>숫자 2~3자리만 남기고 나머지 반올림: 마지막 자리 1~3 내림, 4~6 → 5, 7~9 올림</li><li>자리 수는 두 자리수로 통일 (0.316 → 32, 나중에 자리 맞춤)</li></ol><p>비중·증가율 판단은 나누지 말고 <b>기준값 × 퍼센트</b>로 비교.</p>`,
  chunk: `<h4>퍼센트 조각내기</h4><p>10%·1%·5%·25%를 먼저 만들고 더하거나 뺀다. 28% = 30% − 2%, 26% = 25% + 1%, 18% = 20% − 2%</p>`,
  table: `<h4>분수 ↔ 퍼센트</h4><p>1/6 = 16.7%, 1/8 = 12.5%, 1/9 = 11.1%, 1/11 = 9.09%, 1/12 = 8.33%, 1/16 = 6.25%, 1/40 = 2.5%</p>`,
  grow: `<h4>증감률</h4><ul><li>기준 통과: 증가량 ≥ 옛 값 × 기준율</li><li>역산: 배율로 나눈다 (÷1.25 = ×4/5, ÷0.8 = ×5/4)</li><li>연속 증감: 배율을 곱한다 (1.2 × 0.9 = 1.08)</li><li>원상복귀: 20% 감소 → 20/80 = 25% 증가</li><li>비중 20% → 25%: +5%p, 증가율 25%</li></ul>`,
  share: `<h4>비중</h4><ul><li>기준 통과는 부분 ≥ 전체 × 기준율</li><li>전체 상한으로 참, 하한으로 거짓 보장</li><li>나머지 b와 비교: 20% → 4a ≥ b, 25% → 3a ≥ b, 1/3 → 2a ≥ b, 50% → a ≥ b</li><li>부분량 변화 = 전체 증가 × 옛 비중 + 새 전체 × 비중 변화</li><li>차이의 변화 = ΔA − ΔB</li></ul>`,
  avg: `<h4>평균·가중평균</h4><ul><li>평균 ≥ k ⇔ k 기준 편차의 합 ≥ 0</li><li>합친 비율 = 중간값 + (n₂−n₁)/(n₁+n₂) × (r₂−r₁)/2, 인원 많은 쪽으로 이동</li><li>소수 첫째 자리 답은 …5 반올림 경계 확인</li></ul>`,
  mul: `<h4>두 자리 곱셈 지름길</h4><ul><li>십의 자리 같고 일의 자리 합 10: 43×47 → 4×5 | 3×7 = 2021</li><li>일의 자리 같고 십의 자리 합 10: 34×74 → 3×7+4 | 4² = 2516</li><li>가운데 수가 깔끔하면: 47×53 = 50² − 3²</li><li>10의 배수 ±1, 2: 49×37 = 50×37 − 37</li><li>×25 = ×100÷4, ×11 = 양 끝 사이에 합</li><li>나머지: 앞 | 가운데(엇갈려 곱한 합) | 끝, 끝부터 받아올림</li></ul>`
};
const MODE = { frac: { name: '분수 비교', gen: genFrac }, pct: { name: '퍼센트', gen: genPct }, grow: { name: '증감률', gen: genGrowth }, share: { name: '비중·평균', gen: genShare }, mul: { name: '두 자리 곱셈', gen: genMul }, sig: { name: '유효숫자 어림', gen: genSig } };
const NOTES = `<div class="notes">
  <section class="note"><h2>자료해석</h2><ul><li>선지 보기 전에 <b>세 가지만</b> 확인: 자료 제목, 단위, 표의 가로축·세로축</li><li>선지 빠르게 찾기: 선지 <b>키워드를 중얼중얼</b> 읽으며 표에서 해당 칸을 바로 짚기</li></ul></section>
  <section class="note"><h2>유효숫자</h2><ol><li>숫자 2~3자리만 남기고 나머지 반올림<br><span class="ex2">마지막 자리 1~3 내림 · 4~6 → 5 · 7~9 올림 (4,873 → 4,900 / 4,843 → 4,850 / 4,813 → 4,800)</span></li><li>자리 수: 두 자리수로 통일하기 <span class="ex2">(0.316 → 32, 79.6% → 80%)</span></li></ol></section>
  <section class="note"><h2>분수 비교</h2><p>자대모소 → 비슷하게 맞추기 → 곱하기 몇 → 기울기 → 교차곱</p>
    <h3>1. 자대모소</h3><p>분자 大, 분모 小 인 분수가 크다. <span class="ex2">66/130 &gt; 63/131</span></p>
    <h3>2. 비슷하게 맞추기</h3><p>한 분수의 위아래에 같은 수를 곱해 비교. <span class="ex2">13/27 vs 41/80 → ×3 → 39/81 vs 41/80 → 자대모소로 오른쪽</span></p>
    <h3>3. 곱하기 몇</h3><p>분자에 몇 배를 하면 분모가 되는지 (분모에 몇 배도 가능). <span class="ex2">23/71(×3 넘음) vs 41/119(×3 안 됨) → 오른쪽</span></p>
    <h3>4. 기울기</h3><p>분자·분모가 모두 큰 쪽에서 작은 쪽을 뺀다 → 그 결과가 원래보다 높으면 크다. 분수1에 더 큰 기울기를 더하면 분수2는 분수1보다 크고, 더 작은 기울기를 더하면 분수2는 분수1보다 작다. A분수에서 B분수를 빼 보고, 뺀 결과 &gt; B분수라면 A &gt; B.<br><span class="ex2">198/340 vs 153/275 → 45/65 ≈ 0.69 &gt; 0.56 → 왼쪽</span></p>
    <h3>5. 교차곱</h3><p>왼쪽 분자×오른쪽 분모 &gt; 오른쪽 분자×왼쪽 분모 → 왼쪽 &gt; 오른쪽</p></section>
  <section class="note"><h2>퍼센트</h2><ol><li>12.5% = 1/8, 37.5% = 3/8, 62.5% = 5/8, 87.5% = 7/8</li><li>A의 B%와 C의 D% 비교 = B/C와 D/A 비교</li><li>A의 B% 값 = B의 A% 값 <span class="ex2">(48의 25% = 25의 48% = 12)</span></li></ol></section>
  <section class="note"><h2>퍼센트 암산 (정리 노트)</h2><ul><li><b>조각내기</b>: 10%·1%·5%·25%를 먼저 만든다. 28% = 30% − 2%, 26% = 25% + 1%</li><li><b>소수 → 분수</b>: ÷1.25 = ×4/5, ÷0.25 = ×4, ÷0.125 = ×8</li><li>1/6 = 16.7%, 1/9 = 11.1%, 1/11 = 9.09%, 1/12 = 8.33%, 1/16 = 6.25%, 1/20 = 5%, 1/25 = 4%, 1/40 = 2.5%, 1/50 = 2%</li></ul>
    <h3>분수 비교 보충</h3><p><b>기준 분리</b>: 1/2, 1/3, 10%, 20% 같은 쉬운 기준을 잡아 A는 기준 초과, B는 기준 미만이면 끝. 정확한 값은 필요 없다.</p><p><b>기울기 주의</b>: 분자끼리·분모끼리 뺀 값은 원래 비율이 아니라 추가분의 비율이다. <span class="ex2">7/130 vs 8/145 → 추가분 1/15 = 7/105 &gt; 7/130 → 8/145가 큼</span></p></section>
  <section class="note"><h2>증감률</h2><ul><li><b>기준 통과</b>: “5% 이상 증가”는 증가량 ≥ 옛 값 × 5% <span class="ex2">(1,200 → 1,240: +40 &lt; 60 → 5% 미만)</span></li><li><b>역산</b>: 원래 값은 배율로 나눈다. 25% 증가 전 = 현재 × 4/5 (현재에서 25%를 빼면 틀림)</li><li><b>연속 증감</b>: 20% 증가 후 10% 감소 = 1.2 × 0.9 = 1.08 → 8% 증가</li><li><b>원상복귀</b>: 20% 감소한 80을 100으로 → 20/80 = 25% 증가</li><li><b>%와 %p</b>: 비중 20% → 25%는 +5%p, 증가율은 25%</li><li><b>최대 증가율 찾기</b>: 감소·동일한 해는 먼저 제외, 남은 해는 80%·70% 같은 기준으로 후보 제거</li></ul></section>
  <section class="note"><h2>비중</h2><ul><li>“15% 이상”만 묻는다면 부분 ≥ 전체 × 15%</li><li><b>분모의 상한으로 참</b>: 전체 &lt; U, 부분 &gt; p·U → 비중 &gt; p <span class="ex2">(전체 &lt; 1,700, C 260 &gt; 255 → 15% 초과)</span></li><li><b>분모의 하한으로 거짓</b>: 전체 &gt; L, 부분 &lt; p·L → 비중 &lt; p</li><li><b>나머지와 비교</b>: 20% → 4a ≥ b, 25% → 3a ≥ b, 1/3 → 2a ≥ b, 50% → a ≥ b</li><li>부분 증가율 &gt; 전체 증가율이면 비중 상승</li><li>전체 = 부분 ÷ 비중 (같은 전체면 계산 쉬운 한쪽만)</li><li><b>부분량 변화</b> = 전체 증가 × 옛 비중 + 새 전체 × 비중 변화 <span class="ex2">(500×33% + 9,400×1%p = 259)</span></li><li><b>차이의 변화</b> = ΔA − ΔB <span class="ex2">(매출 +10, 수출 −10 → 차이 +20)</span></li></ul></section>
  <section class="note"><h2>평균·가중평균</h2><ul><li>평균 ≥ k ⇔ 편차 합 ≥ 0 <span class="ex2">(1,500 기준 −50 0 −30 +60 +20 = 0)</span></li><li>합친 비율은 분모(인원)가 가중치. 분모가 다르면 단순평균은 틀린다</li><li><b>중간값 보정</b>: (r₁+r₂)/2 + (n₂−n₁)/(n₁+n₂) × (r₂−r₁)/2 <span class="ex2">(17%·19%, 300명 차이 → 17.94% → 17.9%)</span></li><li>두 평균 비교는 공통 기준(81.5 등)의 양쪽에 놓기</li></ul></section>
  <section class="note"><h2>단위·반올림·멈추는 지점</h2><ul><li>1억 원 = 100백만 원, 1천 명 = 1,000명. 단위는 끝까지 유지하다 마지막에 변환</li><li>“첫째 자리에서 반올림” → 정수, “둘째 자리에서 반올림” → 소수 첫째 자리</li><li>보기 간격이 좁거나 기준에 가까우면 근사로 끝내지 말고 정확히 계산</li><li>순위 밖 값은 0이 아니라 마지막 순위 값 이하(상한만 사용)</li></ul>
    <h3>시험 직전 1분 점검</h3><ol><li>같은 분모·분자, 바로 보이는 우열?</li><li>10%·20%·1/2 기준으로 양쪽 분리?</li><li>상한·하한만으로 확정?</li><li>약분 후 교차곱 또는 기울기법</li><li>경계에 가까우면 정확 계산</li></ol></section>
  <section class="note"><h2>두 자리 곱셈</h2>${TIPS.mul.replace(/<h4>.*?<\/h4>/, '')}</section>
  </div>`;
self.APT_CALC = { MODE, TIPS, NOTES, nf, fr };
}
