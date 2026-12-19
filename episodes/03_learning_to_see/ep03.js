/* 3회차 실험 패널 */
(function () {
  const { $, ctx, bind, v, fmt, pick } = MK;
  // 단계 1: 2D 합성곱
  const img = Array.from({ length: 7 }, (_, y) => Array.from({ length: 7 }, (_, x) => (x === 3 ? 1 : 0)));
  const KS = { v: [[-1, 2, -1], [-1, 2, -1], [-1, 2, -1]], h: [[-1, -1, -1], [2, 2, 2], [-1, -1, -1]], b: [[1, 1, 1], [1, 1, 1], [1, 1, 1]].map(r => r.map(x => x / 9)) };
  let kind = 'v';
  const cv1 = $('#c1');
  function draw1() {
    const c = ctx(cv1), K = KS[kind]; c.clearRect(0, 0, c.W, c.H);
    const s = 30;
    for (let y = 0; y < 7; y++) for (let x = 0; x < 7; x++) { c.fillStyle = img[y][x] ? '#1f3a5f' : '#eef2f8'; c.fillRect(20 + x * s, 20 + y * s, s - 2, s - 2); }
    let best = -1e9;
    for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) {
      let o = 0; for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) o += K[j][i] * img[y + j][x + i];
      best = Math.max(best, o);
      const a = Math.max(0, Math.min(1, o / 6));
      c.fillStyle = 'rgba(232,89,12,' + (0.08 + a * 0.92) + ')'; c.fillRect(330 + x * 42, 20 + y * 42, 40, 40);
      c.fillStyle = a > 0.5 ? '#fff' : '#1b2330'; c.font = '13px sans-serif'; c.fillText(fmt(o, kind === 'b' ? 2 : 0), 340 + x * 42, 45 + y * 42);
    }
    c.fillStyle = '#5c6b7a'; c.font = '12px sans-serif'; c.fillText('그림(눌러서 바꾸기)', 20, 14); c.fillText('출력', 330, 14);
    $('#o1').innerHTML = '창: ' + { v: '세로선 찾기', h: '가로선 찾기', b: '흐리게' }[kind] + ' · 가장 큰 출력 <b>' + fmt(best, kind === 'b' ? 2 : 0) + '</b>';
  }
  cv1.addEventListener('click', e => {
    const r = cv1.getBoundingClientRect(), sx = (e.clientX - r.left) * 640 / r.width, sy = (e.clientY - r.top) * 250 / r.height;
    const x = Math.floor((sx - 20) / 30), y = Math.floor((sy - 20) / 30);
    if (x >= 0 && x < 7 && y >= 0 && y < 7) { img[y][x] ^= 1; draw1(); }
  });
  $('#clr1').addEventListener('click', e => { e.stopPropagation(); img.forEach(r => r.fill(0)); draw1(); });
  pick($('#k1'), val => { if (val) { kind = val; draw1(); } });
  // 단계 2: 3D 합성곱(대각선 창)
  pick($('#dir2'), val => {
    const d = +val, c = ctx($('#c2')); c.clearRect(0, 0, c.W, c.H);
    const pos = t => 3 + d * (t - 1), F = [0, 1, 2].map(t => Array.from({ length: 7 }, (_, x) => (x === pos(t) ? 1 : 0)));
    let R = 0, L = 0;
    for (let x = 1; x < 6; x++) { R = Math.max(R, F[0][x - 1] + F[1][x] + F[2][x + 1]); L = Math.max(L, F[0][x + 1] + F[1][x] + F[2][x - 1]); }
    F.forEach((row, t) => row.forEach((on, x) => { c.fillStyle = on ? '#0f8f84' : '#eef2f8'; c.fillRect(120 + x * 44, 15 + t * 52, 40, 44); }));
    ['앞', '지금', '다음'].forEach((nm, t) => { c.fillStyle = '#5c6b7a'; c.font = '13px sans-serif'; c.fillText(nm + ' 장면', 40, 42 + t * 52); });
    $('#o2').innerHTML = '오른쪽 움직임 창(↘) <b>' + R + '점</b> · 왼쪽 움직임 창(↙) <b>' + L + '점</b> · 창 하나의 숫자 3×3×3 = 27개';
  });
  // 단계 3: softmax
  bind(['hand3', 'hip3', 'up3'], function () {
    const h = v('hand3'), p = v('hip3'), u = v('up3');
    const z = [2.4 * h - 0.6 * p - 0.2 * u, 2.4 * p - 0.3 * h, 2.4 * u - 0.3 * p], e = z.map(Math.exp), S = e.reduce((a, b) => a + b, 0), pr = e.map(x => x / S);
    const c = ctx($('#c3')); c.clearRect(0, 0, c.W, c.H);
    ['손 흔들기', '걷기', '점프'].forEach((nm, i) => {
      const y = 15 + i * 50; c.fillStyle = '#eef2f8'; c.fillRect(110, y, 420, 32); c.fillStyle = ['#0f8f84', '#1f3a5f', '#e8590c'][i]; c.fillRect(110, y, 420 * pr[i], 32);
      c.fillStyle = '#1b2330'; c.font = '14px sans-serif'; c.fillText(nm, 20, y + 21); c.fillText(fmt(pr[i], 2), 545, y + 21);
    });
    $('#o3').innerHTML = '점수 [' + z.map(x => fmt(x, 2)).join(', ') + '] → 확률 [' + pr.map(x => fmt(x, 2)).join(', ') + '] · 가장 그럴듯한 동작: <b>' + ['손 흔들기', '걷기', '점프'][pr.indexOf(Math.max(...pr))] + '</b>';
  });
  // 단계 4: 데이터 양
  const tr = n => 1 - 0.32 * Math.pow(n, -0.6), te = n => Math.max(0, 0.95 - 1.28 * Math.pow(n, -0.2817));
  bind(['ex4'], function () {
    const ex = v('ex4'), n = Math.pow(10, ex), c = ctx($('#c4')); c.clearRect(0, 0, c.W, c.H);
    const X = e => 40 + (e - 1) / 4 * 560, Y = a => 190 - a * 170;
    [[tr, '#adb5bd'], [te, '#0f8f84']].forEach(([f, col]) => { c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); for (let e = 1; e <= 5.001; e += 0.05) { const px = X(e), py = Y(f(Math.pow(10, e))); e > 1 ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); });
    c.lineWidth = 1; c.strokeStyle = '#e8590c'; c.beginPath(); c.moveTo(X(ex), 10); c.lineTo(X(ex), 190); c.stroke();
    c.fillStyle = '#5c6b7a'; c.font = '12px sans-serif'; ['10', '100', '1천', '1만', '10만'].forEach((t, i) => c.fillText(t, X(i + 1) - 8, 205));
    $('#o4').innerHTML = '예시 약 ' + fmt(n) + '개 · 배운 예시 정답률 ' + fmt(tr(n) * 100) + '% · 처음 보는 영상 정답률 <b>' + fmt(te(n) * 100) + '%</b> · 차이 ' + fmt((tr(n) - te(n)) * 100) + '%p';
  });
})();
