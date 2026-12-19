/* 0회차 실험 패널 */
(function () {
  const { $, ctx, bind, v, fmt, pick } = MK;
  MK.load('haru', '../../assets/chars/asst_smile.webp').then(() => draw1());
  // 단계 1: 원 위의 위치
  function draw1() {
    const c = ctx($('#c1')), t = v('t1');
    c.clearRect(0, 0, c.W, c.H);
    const cx = 120, cy = 120, r = 70, T = 2, X = a => cx + r * Math.cos(2 * Math.PI * a / T), Y = a => cy + r * Math.sin(2 * Math.PI * a / T);
    c.strokeStyle = '#ddd'; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.stroke();
    if (MK.img.haru) c.drawImage(MK.img.haru, X(t) - 22, Y(t) - 22, 44, 44);
    const gx = 260, gw = 360, gy = 120;
    c.strokeStyle = '#ccc'; c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx + gw, gy); c.stroke();
    [['#0f8f84', X, cx], ['#e8590c', Y, cy]].forEach(([col, f, mid]) => {
      c.strokeStyle = col; c.lineWidth = 2; c.beginPath();
      for (let a = 0; a <= 4.001; a += 0.02) { const px = gx + a / 4 * gw, py = gy + (f(a) - mid); a ? c.lineTo(px, py) : c.moveTo(px, py); }
      c.stroke(); c.fillStyle = col; c.beginPath(); c.arc(gx + t / 4 * gw, gy + (f(t) - mid), 5, 0, 7); c.fill();
    });
    c.lineWidth = 1; c.fillStyle = '#5c6b7a'; c.font = '12px sans-serif'; c.fillText('0초', gx - 6, gy + 90); c.fillText('4초', gx + gw - 10, gy + 90);
    $('#o1').innerHTML = 't = ' + fmt(t, 2) + '초 → x = <b>' + fmt(X(t), 1) + '</b>, y = <b>' + fmt(Y(t), 1) + '</b> (가운데 120, 반지름 70, 한 바퀴 2초)';
  }
  bind(['t1'], draw1);
  // 단계 2: 8×8 그림의 MAD
  bind(['d2', 'w2'], function () {
    const d = v('d2'), w = v('w2'), c = ctx($('#c2')); c.clearRect(0, 0, c.W, c.H);
    const A = [], B = [];
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      const inA = x >= 1 && x < 1 + w && y >= 3 && y < 3 + w, inB = x >= 1 + d && x < 1 + d + w && y >= 3 && y < 3 + w;
      A.push(inA ? 200 : 10); B.push(inB ? 200 : 10);
    }
    let sum = 0, changed = 0;
    const cell = 20;
    [[A, 20], [B, 230], [null, 440]].forEach(([arr, ox]) => {
      for (let k = 0; k < 64; k++) {
        const val = arr ? arr[k] : Math.abs(A[k] - B[k]);
        if (!arr) { sum += val; if (val) changed++; }
        const g = arr ? val : 255 - val;
        c.fillStyle = arr ? 'rgb(' + g + ',' + g + ',' + g + ')' : (val ? '#e8590c' : '#fff');
        c.fillRect(ox + (k % 8) * cell, 20 + Math.floor(k / 8) * cell, cell - 1, cell - 1);
      }
    });
    c.fillStyle = '#5c6b7a'; c.font = '13px sans-serif'; c.fillText('앞 장면', 20, 14); c.fillText('이번 장면', 230, 14); c.fillText('차이(주황 = 달라짐)', 440, 14);
    $('#o2').innerHTML = '달라진 픽셀 ' + changed + '개 · 차이 합 ' + fmt(sum) + ' · MAD = ' + fmt(sum) + ' ÷ 64 = <b>' + fmt(sum / 64, 1) + '</b>';
  });
  // 단계 3: 평균하면 흔들림이 준다
  let seed = 1;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-12)) * Math.cos(2 * Math.PI * rnd());
  function draw3() {
    const s = v('g3'), k = v('k3'), c = ctx($('#c3')); c.clearRect(0, 0, c.W, c.H);
    seed = draw3.seed || 7;
    const N = 200, one = [], avg = [];
    for (let i = 0; i < N; i++) { one.push(120 + s * gauss()); let a = 0; for (let j = 0; j < k; j++) a += 120 + s * gauss(); avg.push(a / k); }
    const y = val => 110 - (val - 120) * 1.2;
    c.strokeStyle = '#ccc'; c.beginPath(); c.moveTo(10, 110); c.lineTo(630, 110); c.stroke();
    const sd = a => { const m = a.reduce((p, q) => p + q, 0) / a.length; return Math.sqrt(a.reduce((p, q) => p + (q - m) * (q - m), 0) / a.length); };
    one.forEach((val, i) => { c.fillStyle = '#bbb'; c.fillRect(12 + i * 3.08, y(val) - 1.5, 3, 3); });
    avg.forEach((val, i) => { c.fillStyle = '#0f8f84'; c.fillRect(12 + i * 3.08, y(val) - 1.5, 3, 3); });
    $('#o3').innerHTML = '한 장의 흔들림(잰 값) ' + fmt(sd(one), 1) + ' · ' + k + '장 평균의 흔들림(잰 값) <b>' + fmt(sd(avg), 1) + '</b> · 식으로 예상한 값 ' + s + ' ÷ √' + k + ' = ' + fmt(s / Math.sqrt(k), 1);
  }
  $('#r3').addEventListener('click', () => { draw3.seed = Math.floor(Math.random() * 1e6) + 1; draw3(); });
  bind(['g3', 'k3'], draw3);
  // 단계 4: 마르코프 연쇄
  const P = [[0.8, 0.2, 0.0], [0.2, 0.7, 0.1], [0.0, 0.4, 0.6]], NAMES = ['정지', '걷기', '뛰기'], COL = ['#5c6b7a', '#0f8f84', '#e8590c'];
  let start = 1;
  function draw4() {
    const n = v('n4'); let p = [0, 0, 0]; p[start] = 1;
    for (let s = 0; s < n; s++) p = [0, 1, 2].map(j => p.reduce((acc, pi, i) => acc + pi * P[i][j], 0));
    const c = ctx($('#c4')); c.clearRect(0, 0, c.W, c.H);
    p.forEach((val, j) => {
      const y = 30 + j * 55; c.fillStyle = '#eef2f8'; c.fillRect(90, y, 480, 30); c.fillStyle = COL[j]; c.fillRect(90, y, 480 * val, 30);
      c.fillStyle = '#1b2330'; c.font = '14px sans-serif'; c.fillText(NAMES[j], 30, y + 20); c.fillText(fmt(val, 3), 580, y + 20);
    });
    $('#o4').innerHTML = NAMES[start] + '에서 출발해 ' + n + '걸음 뒤: 정지 ' + fmt(p[0], 3) + ' · 걷기 <b>' + fmt(p[1], 3) + '</b> · 뛰기 ' + fmt(p[2], 3);
  }
  pick($('#b4'), val => { start = +val; draw4(); });
  bind(['n4'], draw4);
})();
