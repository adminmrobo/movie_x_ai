/* 1회차 실험 패널 */
(function () {
  const { $, ctx, bind, v, fmt, pick, loop } = MK;
  // 단계 1: RGB
  bind(['r1', 'g1', 'b1'], function () {
    const R = v('r1'), G = v('g1'), B = v('b1'), Y = 0.299 * R + 0.587 * G + 0.114 * B, c = ctx($('#c1'));
    c.clearRect(0, 0, c.W, c.H);
    c.fillStyle = 'rgb(' + R + ',' + G + ',' + B + ')'; c.fillRect(10, 10, 200, 100);
    const y = Math.round(Y); c.fillStyle = 'rgb(' + y + ',' + y + ',' + y + ')'; c.fillRect(230, 10, 200, 100);
    [[R, '#e03131'], [G, '#2f9e44'], [B, '#1c7ed6']].forEach(([val, col], i) => { c.fillStyle = col; c.fillRect(460 + i * 55, 110 - val / 255 * 100, 40, val / 255 * 100); });
    c.fillStyle = '#5c6b7a'; c.font = '12px sans-serif'; c.fillText('색', 14, 106); c.fillText('사람이 느끼는 밝기', 234, 106);
    const hex = '#' + [R, G, B].map(x => x.toString(16).padStart(2, '0')).join('');
    $('#o1').innerHTML = '(' + R + ', ' + G + ', ' + B + ') = ' + hex + ' · 밝기 Y = 0.299×' + R + ' + 0.587×' + G + ' + 0.114×' + B + ' = <b>' + fmt(Y, 1) + '</b> · 그냥 평균 ' + fmt((R + G + B) / 3, 1);
  });
  // 단계 2: fps
  let fps = 24;
  pick($('#b2'), val => { fps = +val; $('#o2').innerHTML = fps + 'fps → 한 장이 1000 ÷ ' + fps + ' = <b>' + fmt(1000 / fps, 1) + 'ms</b> 동안 보입니다. 3초에 ' + fps * 3 + '장.'; });
  loop($('#c2'), function (time) {
    const c = ctx($('#c2')); c.clearRect(0, 0, c.W, c.H);
    const ts = Math.floor(time * fps) / fps, ph = ts % 1, x = 40 + ((ts % 3) / 3) * 560, y = 170 - 140 * 4 * ph * (1 - ph);
    c.strokeStyle = '#ccc'; c.beginPath(); c.moveTo(20, 182); c.lineTo(620, 182); c.stroke();
    for (let k = 1; k <= 6; k++) { const tg = ts - k / fps; if (tg < 0) break; const pg = tg % 1; c.fillStyle = 'rgba(15,143,132,' + (0.25 - k * 0.035) + ')'; c.beginPath(); c.arc(40 + ((tg % 3) / 3) * 560, 170 - 140 * 4 * pg * (1 - pg), 12, 0, 7); c.fill(); }
    c.fillStyle = '#0f8f84'; c.beginPath(); c.arc(x, y, 12, 0, 7); c.fill();
  });
  // 단계 3: 원래 크기
  bind(['q3', 'f3', 'e3'], function () {
    const [w, h] = $('#q3').value.split('x').map(Number), f = v('f3'), s = v('e3');
    const frame = w * h * 3, total = frame * f * s, c = ctx($('#c3'));
    c.clearRect(0, 0, c.W, c.H);
    const ref = 1280 * 720 * 3 * 24 * 8, bw = Math.min(600, total / ref * 300);
    c.fillStyle = '#eef2f8'; c.fillRect(20, 30, 600, 34); c.fillStyle = '#1f3a5f'; c.fillRect(20, 30, bw, 34);
    c.fillStyle = '#e8590c'; c.fillRect(20, 90, Math.max(2, 2647444 / ref * 300), 34);
    c.fillStyle = '#5c6b7a'; c.font = '12px sans-serif'; c.fillText('압축 전 (막대 300픽셀 = 하루 Veo 영상 531MB)', 20, 22); c.fillText('하루 Veo 영상 실제 파일 2.6MB', 20, 82);
    $('#o3').innerHTML = '한 장 ' + fmt(w) + ' × ' + fmt(h) + ' × 3 = ' + fmt(frame) + '바이트 · 장 수 ' + f + ' × ' + s + ' = ' + f * s + '장 · 원래 크기 <b>' + fmt(total) + '바이트(약 ' + fmt(total / 1e6) + 'MB)</b>';
  });
  // 단계 4: 바뀐 블록
  ['l4'].forEach(id => $('#' + id).addEventListener('change', draw4));
  function draw4() {
    const m = v('m4') / 100, k = v('k4'), light = $('#l4').checked, c = ctx($('#c4'));
    c.clearRect(0, 0, c.W, c.H);
    const cols = 24, rows = 8, cell = 25, frac = light ? 1 : m;
    const n = Math.round(cols * rows * frac);
    for (let q = 0; q < cols; q++) for (let r = 0; r < rows; r++) {
      const i = (q - 4) * rows + r, on = light || (q >= 4 && i < n);
      c.fillStyle = on ? '#e8590c' : '#eef2f8'; c.fillRect(20 + q * cell, r * cell, cell - 2, cell - 2);
    }
    const keys = Math.ceil(8 / k), rest = 192 - keys, store = keys + rest * frac;
    $('#o4').innerHTML = '키프레임 ' + keys + '장 + 나머지 ' + rest + '장 × ' + fmt(frac * 100) + '% = <b>' + fmt(store, 1) + '장 분량</b> → 192장보다 <b>' + fmt(192 / store, 1) + '배</b> 작음' + (light ? ' (조명이 바뀌어 모든 블록이 달라짐)' : '');
  }
  bind(['m4', 'k4'], draw4);
})();
