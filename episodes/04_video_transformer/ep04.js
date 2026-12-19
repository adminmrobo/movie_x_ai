/* 4회차 실험 패널 */
(function () {
  const { $, ctx, bind, v, fmt } = MK;
  // 단계 1: 조각 수
  bind(['fr1', 'rs1', 'pt1', 'tt1'], function () {
    const F = v('fr1'), R = v('rs1'), p = +$('#pt1').value, t = +$('#tt1').value;
    const N = (F / t) * (R / p) * (R / p), pairs = N * N, ref = 3136 * 3136, c = ctx($('#c1')); c.clearRect(0, 0, c.W, c.H);
    const bar = (y, val, col, lab) => { const w = Math.min(600, 600 * Math.log10(1 + val) / Math.log10(1 + 4e9)); c.fillStyle = '#eef2f8'; c.fillRect(20, y, 600, 26); c.fillStyle = col; c.fillRect(20, y, w, 26); c.fillStyle = '#5c6b7a'; c.font = '12px sans-serif'; c.fillText(lab, 20, y - 4); };
    bar(22, N, '#0f8f84', '조각 수(로그 눈금)'); bar(82, pairs, '#e8590c', '어텐션 짝 수(로그 눈금)');
    $('#o1').innerHTML = '(' + F + ' ÷ ' + t + ') × (' + R + ' ÷ ' + p + ') × (' + R + ' ÷ ' + p + ') = <b>' + fmt(N) + '개</b> · 짝 ' + fmt(N) + '² = <b>' + fmt(pairs) + '</b> · 기준(32장 224 p16 t2)의 ' + fmt(pairs / ref, 2) + '배';
  });
  // 단계 2: 어텐션 무게
  bind(['qa2', 'qb2', 'qc2', 'dd2'], function () {
    const z = [v('qa2'), v('qb2'), v('qc2')], d = +$('#dd2').value, s = z.map(x => x / Math.sqrt(d)), e = s.map(Math.exp), S = e.reduce((a, b) => a + b, 0), w = e.map(x => x / S);
    const c = ctx($('#c2')); c.clearRect(0, 0, c.W, c.H);
    w.forEach((val, i) => { const y = 15 + i * 50; c.fillStyle = '#eef2f8'; c.fillRect(110, y, 420, 32); c.fillStyle = '#1f3a5f'; c.fillRect(110, y, 420 * val, 32); c.fillStyle = '#1b2330'; c.font = '14px sans-serif'; c.fillText('조각 ' + (i + 1), 30, y + 21); c.fillText(fmt(val, 2), 545, y + 21); });
    $('#o2').innerHTML = '점수 [' + z.join(', ') + '] ÷ √' + d + ' = [' + s.map(x => fmt(x, 2)).join(', ') + '] → 무게 <b>[' + w.map(x => fmt(x, 2)).join(', ') + ']</b>';
  });
  // 단계 3: 가리기
  let seed = 5; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const order = Array.from({ length: 196 }, (_, i) => i); seed = 5; for (let i = 195; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  bind(['mr3'], function () {
    const r = v('mr3') / 100, c = ctx($('#c3')); c.clearRect(0, 0, c.W, c.H);
    const hide = new Set(order.slice(0, Math.round(196 * r)));
    for (let i = 0; i < 196; i++) { const x = i % 14, y = Math.floor(i / 14); c.fillStyle = hide.has(i) ? '#ced4da' : `hsl(${170 + x * 6},55%,${55 + y * 1.5}%)`; c.fillRect(20 + x * 15.5, 10 + y * 15.5, 14, 14); }
    const seen = Math.round(1568 * (1 - r)), pr = (1 - r) * (1 - r);
    c.fillStyle = '#1b2330'; c.font = '14px sans-serif'; c.fillText('보이는 조각 ' + fmt(seen) + ' / 1,568', 280, 60); c.fillText('어텐션 짝 수 비율 ' + fmt(pr * 100, 1) + '%', 280, 90);
    $('#o3').innerHTML = '가린 비율 ' + fmt(r * 100) + '% · 보이는 조각 1,568 × ' + fmt(1 - r, 2) + ' ≈ <b>' + fmt(seen) + '개</b> · 짝 수는 전체의 <b>' + fmt(pr * 100, 1) + '%</b>';
  });
  // 단계 4: 코사인 유사도
  const T = [['웃는 하루', 53.13, '#0f8f84'], ['우는 하루', -20, '#1f3a5f'], ['고양이', 126.87, '#868e96']];
  bind(['an4'], function () {
    const a = v('an4') * Math.PI / 180, c = ctx($('#c4')); c.clearRect(0, 0, c.W, c.H);
    const O = [150, 125], L = 95, arrow = (ang, col, lw) => { c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); c.moveTo(O[0], O[1]); c.lineTo(O[0] + L * Math.cos(ang), O[1] - L * Math.sin(ang)); c.stroke(); };
    c.strokeStyle = '#e9ecef'; c.beginPath(); c.arc(O[0], O[1], L, 0, 7); c.stroke();
    const res = T.map(([nm, deg, col]) => { const ang = deg * Math.PI / 180; arrow(ang, col, 2); c.fillStyle = col; c.font = '12px sans-serif'; c.fillText(nm, O[0] + (L + 8) * Math.cos(ang) - 20, O[1] - (L + 8) * Math.sin(ang)); return [nm, Math.cos(ang - a), col]; });
    arrow(a, '#e8590c', 4); c.lineWidth = 1;
    res.sort((p, q) => q[1] - p[1]).forEach(([nm, cs, col], i) => { const y = 40 + i * 55; c.fillStyle = '#eef2f8'; c.fillRect(380, y, 200, 26); c.fillStyle = col; c.fillRect(480, y, 100 * cs, 26); c.fillStyle = '#1b2330'; c.font = '13px sans-serif'; c.fillText((i + 1) + '위 ' + nm + ' ' + fmt(cs, 2), 380, y - 4); });
    $('#o4').innerHTML = '영상 화살표 (' + fmt(Math.cos(a), 2) + ', ' + fmt(Math.sin(a), 2) + ') · 가장 잘 맞는 글: <b>' + res[0][0] + '</b> (코사인 ' + fmt(res[0][1], 2) + ')';
  });
})();
