/* 2회차 실험 패널 */
(function () {
  const { $, ctx, bind, v, fmt } = MK;
  let seed = 3; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-12)) * Math.cos(2 * Math.PI * rnd());
  // 단계 1: 문턱값
  bind(['th1', 'nz1'], function () {
    const tau = v('th1'), nz = v('nz1'), Wd = 40, Ht = 30, c = ctx($('#c1')); c.clearRect(0, 0, c.W, c.H);
    seed = 3;
    const base = (x, y) => 150 + 50 * Math.sin(x / 7) * Math.cos(y / 9);
    const obj = (x, y, cx) => (x - cx) ** 2 + (y - 15) ** 2 < 49;
    const A = [], B = [];
    for (let y = 0; y < Ht; y++) for (let x = 0; x < Wd; x++) {
      A.push((obj(x, y, 14) ? 60 : base(x, y)) + nz * gauss());
      B.push((obj(x, y, 19) ? 60 : base(x, y)) + nz * gauss());
    }
    let hit = 0, objN = 0, fa = 0, bgN = 0, moving = 0;
    const s = 5;
    for (let i = 0; i < Wd * Ht; i++) {
      const x = i % Wd, y = Math.floor(i / Wd), m = Math.abs(B[i] - A[i]) > tau;
      const real = obj(x, y, 14) !== obj(x, y, 19);
      if (m) moving++;
      if (real) { objN++; if (m) hit++; } else { bgN++; if (m) fa++; }
      const ga = Math.max(0, Math.min(255, A[i])) | 0, gb = Math.max(0, Math.min(255, B[i])) | 0;
      c.fillStyle = 'rgb(' + ga + ',' + ga + ',' + ga + ')'; c.fillRect(10 + x * s, 25 + y * s, s, s);
      c.fillStyle = 'rgb(' + gb + ',' + gb + ',' + gb + ')'; c.fillRect(225 + x * s, 25 + y * s, s, s);
      c.fillStyle = m ? '#fff' : '#111'; c.fillRect(440 + x * s, 25 + y * s, s, s);
    }
    c.fillStyle = '#5c6b7a'; c.font = '12px sans-serif'; c.fillText('앞 장면', 10, 18); c.fillText('이번 장면', 225, 18); c.fillText('움직임으로 잡힌 픽셀', 440, 18);
    $('#o1').innerHTML = '움직임으로 잡힌 픽셀 ' + fmt(moving / (Wd * Ht) * 100, 1) + '% · 진짜 바뀐 곳 중 잡은 비율 <b>' + fmt(hit / objN * 100) + '%</b> · 배경을 잘못 잡은 비율 <b>' + fmt(fa / bgN * 100, 1) + '%</b>';
  });
  // 단계 2: 평균 대 중앙값
  bind(['ob2'], function () {
    const k = v('ob2'), bgv = [100, 101, 99, 100, 101, 100, 100, 98, 102], order = [4, 5, 3, 6, 2, 7, 1, 8, 0];
    const vals = bgv.slice(); order.slice(0, k).forEach((i, j) => { vals[i] = 230 + (j % 2); });
    const mean = vals.reduce((a, b) => a + b, 0) / 9, med = vals.slice().sort((a, b) => a - b)[4];
    const c = ctx($('#c2')); c.clearRect(0, 0, c.W, c.H);
    const y = val => 190 - val * 0.7;
    vals.forEach((val, i) => { c.fillStyle = val > 200 ? '#d6336c' : '#adb5bd'; c.fillRect(40 + i * 62, y(val), 44, 190 - y(val)); c.fillStyle = '#5c6b7a'; c.font = '12px sans-serif'; c.fillText(val, 50 + i * 62, y(val) - 4); });
    [[mean, '#e8590c', '평균'], [med, '#0f8f84', '중앙값']].forEach(([val, col, nm]) => { c.strokeStyle = col; c.lineWidth = 2; c.beginPath(); c.moveTo(30, y(val)); c.lineTo(610, y(val)); c.stroke(); c.fillStyle = col; c.fillText(nm, 590, y(val) - 4); });
    c.lineWidth = 1;
    $('#o2').innerHTML = '9장: [' + vals.join(', ') + '] · 평균 <b>' + fmt(mean, 1) + '</b> · 중앙값 <b>' + med + '</b>' + (med > 200 ? ' — 시아가 배경이 되었습니다' : ' — 벽 밝기를 지킵니다');
  });
  // 단계 3: 1차원 광학 흐름
  bind(['sh3', 'ew3'], function () {
    const sh = v('sh3'), w = v('ew3');
    const I = x => 40 + 170 / (1 + Math.exp((x - 50) / w));
    let num = 0, den = 0;
    for (let x = 30; x <= 70; x += 0.5) { const Ix = (I(x + 0.5) - I(x - 0.5)), It = I(x - sh) - I(x); num += Ix * It; den += Ix * Ix; }
    const u = -num / den;
    const c = ctx($('#c3')); c.clearRect(0, 0, c.W, c.H);
    const X = x => 20 + x * 6, Y = val => 200 - val * 0.85;
    c.fillStyle = '#f4f6f9'; c.fillRect(X(30), 10, X(70) - X(30), 195);
    [[x => I(x), '#adb5bd'], [x => I(x - sh), '#0f8f84']].forEach(([f, col]) => { c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); for (let x = 0; x <= 100; x += 0.5) { x ? c.lineTo(X(x), Y(f(x))) : c.moveTo(X(x), Y(f(x))); } c.stroke(); });
    c.lineWidth = 1; c.fillStyle = '#5c6b7a'; c.font = '12px sans-serif'; c.fillText('계산에 쓴 창', X(30) + 4, 24);
    const err = Math.abs(u - sh);
    $('#o3').innerHTML = '실제 거리 ' + fmt(sh, 1) + '픽셀 · 계산한 거리 u = <b>' + fmt(u, 2) + '픽셀</b> · 차이 ' + fmt(err, 2) + (sh > 0 && err / sh > 0.2 ? ' — 움직임이 경사 폭에 비해 커서 가정이 깨졌습니다' : '');
  });
  // 단계 4: 조명 변화
  bind(['li4', 'ta4'], function () {
    const p = v('li4') / 100, tau = v('ta4'), c = ctx($('#c4')); c.clearRect(0, 0, c.W, c.H);
    const items = [['배경 80', 80 * p], ['배경 140', 140 * p], ['배경 200', 200 * p], ['움직이는 물체', 40]];
    const res = items.map(([nm, d], i) => {
      const on = d > tau; c.fillStyle = on ? '#fff' : '#111'; c.strokeStyle = '#adb5bd'; c.fillRect(20 + i * 155, 20, 135, 100); c.strokeRect(20 + i * 155, 20, 135, 100);
      c.fillStyle = '#1b2330'; c.font = '13px sans-serif'; c.fillText(nm + ' · 차이 ' + fmt(d, 1), 20 + i * 155, 145);
      return [nm, on];
    });
    const bad = res.slice(0, 3).filter(r => r[1]).length, objOk = res[3][1];
    $('#o4').innerHTML = '흰색 = 움직임으로 잡힘. 배경 세 곳 중 <b>' + bad + '곳</b>이 잘못 잡힘 · 물체는 ' + (objOk ? '잡힘' : '<b>놓침</b>') + (bad === 0 && objOk ? ' — 이 조합에서는 둘 다 맞습니다' : '');
  });
})();
