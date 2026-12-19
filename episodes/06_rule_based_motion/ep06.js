/* 6회차 실험 패널 */
(function () {
  const { $, ctx, bind, v, fmt, pick, loop, ease } = MK;
  // 단계 1: 트위닝
  bind(['du1', 'fp1', 'tt1'], function () {
    const T = v('du1'), f = +$('#fp1').value, r = v('tt1'), n = T * f, c = ctx($('#c1')); c.clearRect(0, 0, c.W, c.H);
    const X = p => 40 + (p - 40) / 360 * 560;
    c.strokeStyle = '#dee2e6'; c.beginPath(); c.moveTo(X(40), 80); c.lineTo(X(400), 80); c.stroke();
    for (let k = 0; k <= Math.floor(n); k++) { const p = 40 + 360 * (k / n); c.fillStyle = '#adb5bd'; c.beginPath(); c.arc(X(p), 80, 3, 0, 7); c.fill(); }
    c.fillStyle = '#e8590c'; c.fillRect(X(40) - 7, 66, 14, 28); c.fillRect(X(400) - 7, 66, 14, 28);
    const pos = 40 + 360 * r; c.fillStyle = '#0f8f84'; c.beginPath(); c.arc(X(pos), 80, 9, 0, 7); c.fill();
    c.fillStyle = '#5c6b7a'; c.font = '12px sans-serif'; c.fillText('시작 40', X(40) - 20, 120); c.fillText('끝 400', X(400) - 20, 120);
    $('#o1').innerHTML = '시각 ' + fmt(r * T, 2) + '초(비율 ' + fmt(r, 2) + ') → 위치 40 + 360 × ' + fmt(r, 2) + ' = <b>' + fmt(pos, 1) + '</b> · 장면 ' + fmt(Math.floor(n) + 1) + '장(사람이 정한 것 2장) · 장면 사이 간격 ' + fmt(360 / n, 1);
  });
  // 단계 2: 이징 곡선
  let kind = 'cubic';
  pick($('#ez2'), val => { kind = val; const e = ease[kind]; let mx = 0; for (let t = 0; t <= 1; t += 0.001) mx = Math.max(mx, e(t)); $('#o2').innerHTML = '곡선: ' + { linear: '일정', sine: '사인', cubic: '3차', back: '넘침' }[kind] + ' · t = 0.25에서 진행 <b>' + fmt(e(0.25), 4) + '</b>, t = 0.5에서 ' + fmt(e(0.5), 3) + ' · 가장 높은 값 ' + fmt(mx, 3); });
  loop($('#c2'), function (time) {
    const c = ctx($('#c2')), e = ease[kind]; c.clearRect(0, 0, c.W, c.H);
    const ox = 30, oy = 190, S = 160;
    c.strokeStyle = '#dee2e6'; c.strokeRect(ox, oy - S, S, S);
    c.strokeStyle = '#ced4da'; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(ox, oy); c.lineTo(ox + S, oy - S); c.stroke(); c.setLineDash([]);
    c.strokeStyle = '#1f3a5f'; c.lineWidth = 2.5; c.beginPath(); for (let t = 0; t <= 1.0001; t += 0.01) { const x = ox + t * S, y = oy - e(t) * S; t ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); c.lineWidth = 1;
    const t = Math.min(1, (time % 2.4) / 1.6);
    c.fillStyle = '#e8590c'; c.beginPath(); c.arc(ox + t * S, oy - e(t) * S, 5, 0, 7); c.fill();
    c.strokeStyle = '#dee2e6'; c.beginPath(); c.moveTo(250, 120); c.lineTo(610, 120); c.stroke();
    c.fillStyle = '#0f8f84'; c.beginPath(); c.arc(260 + e(t) * 330, 120, 14, 0, 7); c.fill();
    c.fillStyle = '#5c6b7a'; c.font = '12px sans-serif'; c.fillText('시간 →', ox + S - 36, oy + 16); c.fillText('진행', ox - 26, oy - S + 10);
  });
  // 단계 3: 순운동학
  bind(['ta3', 'tb3'], function () {
    const a = v('ta3') * Math.PI / 180, b = v('tb3') * Math.PI / 180, L1 = 30, L2 = 25, k = 4, c = ctx($('#c3')); c.clearRect(0, 0, c.W, c.H);
    const x1 = L1 * Math.cos(a), y1 = L1 * Math.sin(a), x2 = x1 + L2 * Math.cos(a + b), y2 = y1 + L2 * Math.sin(a + b);
    const g = 1.9, O = [320, 120], P = (x, y) => [O[0] + x * g, O[1] - y * g];
    c.strokeStyle = '#e9ecef'; c.beginPath(); c.arc(O[0], O[1], 55 * g, 0, 7); c.stroke(); c.beginPath(); c.arc(O[0], O[1], 5 * g, 0, 7); c.stroke();
    const p1 = P(x1, y1), p2 = P(x2, y2);
    c.lineCap = 'round'; c.strokeStyle = '#1f3a5f'; c.lineWidth = 8; c.beginPath(); c.moveTo(O[0], O[1]); c.lineTo(p1[0], p1[1]); c.stroke();
    c.strokeStyle = '#0f8f84'; c.beginPath(); c.moveTo(p1[0], p1[1]); c.lineTo(p2[0], p2[1]); c.stroke(); c.lineWidth = 1;
    [[O, '#1f3a5f'], [p1, '#1f3a5f'], [p2, '#e8590c']].forEach(([p, col]) => { c.fillStyle = col; c.beginPath(); c.arc(p[0], p[1], 7, 0, 7); c.fill(); });
    const d = Math.hypot(x2, y2);
    $('#o3').innerHTML = 'x = 30 cos ' + v('ta3') + '° + 25 cos ' + (v('ta3') + v('tb3')) + '° = <b>' + fmt(x2, 2) + '</b>, y = <b>' + fmt(y2, 2) + '</b> · 어깨에서 손끝까지 ' + fmt(d, 1) + '(5~55 사이)';
  });
  // 단계 4: 세 사람
  let mode = 'own';
  const RIG = [['haru', 'asst_smile', 'back', 1.2], ['sia', 'sia_smile', 'cubic', 1.6], ['moa', 'moa_smile', 'sine', 2.4]];
  Promise.all(RIG.map(r => MK.load(r[0], '../../assets/chars/' + r[1] + '.webp'))).then(() => {
    pick($('#mo4'), val => { mode = val; });
    loop($('#c4'), function (time) {
      const c = ctx($('#c4')); c.clearRect(0, 0, c.W, c.H); const t = time % 4, out = [];
      RIG.forEach(([nm, , kind, dur], i) => {
        const k = mode === 'own' ? kind : 'cubic', d = mode === 'own' ? dur : 1.6, p = ease[k](Math.min(1, t / d));
        const y = 10 + i * 80; c.strokeStyle = '#e9ecef'; c.beginPath(); c.moveTo(40, y + 66); c.lineTo(600, y + 66); c.stroke();
        c.drawImage(MK.img[nm], 20 + 480 * p, y, 66, 66); out.push(fmt(p, 2));
      });
      $('#o4').innerHTML = (mode === 'own' ? '성격대로' : '모두 같게') + ' · 출발 후 ' + fmt(t, 1) + '초 진행: 하루 ' + out[0] + ' · 시아 ' + out[1] + ' · 모아 ' + out[2];
    });
  });
})();
