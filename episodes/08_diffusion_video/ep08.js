/* 8회차 실험 패널 */
(function () {
  const { $, ctx, bind, v, fmt } = MK;
  // 단계 1: 잡음 일정
  const T = 1000, abar = []; let acc = 1; for (let i = 0; i < T; i++) { const b = 1e-4 + (0.02 - 1e-4) * i / (T - 1); acc *= 1 - b; abar.push(acc); }
  let seed = 21; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-12)) * Math.cos(2 * Math.PI * rnd());
  MK.load('haru', '../../assets/chars/asst_smile.webp').then(() => {
    const S = 180, off = document.createElement('canvas'); off.width = S; off.height = S;
    const oc = off.getContext('2d'); oc.fillStyle = '#fff'; oc.fillRect(0, 0, S, S); oc.drawImage(MK.img.haru, 0, 0, S, S);
    const base = oc.getImageData(0, 0, S, S), eps = new Float32Array(S * S * 3); for (let i = 0; i < eps.length; i++) eps[i] = gauss();
    const tmp = document.createElement('canvas'); tmp.width = S; tmp.height = S; const tc = tmp.getContext('2d');
    bind(['st1'], function () {
      const t = v('st1'), ab = abar[t], a = Math.sqrt(ab), b = Math.sqrt(1 - ab), c = ctx($('#c1')); c.clearRect(0, 0, c.W, c.H);
      const out = tc.createImageData(S, S);
      for (let i = 0; i < S * S; i++) { for (let ch = 0; ch < 3; ch++) out.data[i * 4 + ch] = Math.max(0, Math.min(255, ((a * (base.data[i * 4 + ch] / 127.5 - 1) + b * eps[i * 3 + ch]) + 1) * 127.5)); out.data[i * 4 + 3] = 255; }
      tc.putImageData(out, 0, 0); c.drawImage(tmp, 20, 20, S, S);
      const X = i => 240 + i / 999 * 380, Y = y => 200 - y * 170;
      c.strokeStyle = '#dee2e6'; c.strokeRect(240, 30, 380, 170);
      c.strokeStyle = '#0f8f84'; c.lineWidth = 2; c.beginPath(); abar.forEach((val, i) => { i ? c.lineTo(X(i), Y(Math.sqrt(val))) : c.moveTo(X(i), Y(Math.sqrt(val))); }); c.stroke();
      c.strokeStyle = '#e8590c'; c.beginPath(); abar.forEach((val, i) => { i ? c.lineTo(X(i), Y(Math.sqrt(1 - val))) : c.moveTo(X(i), Y(Math.sqrt(1 - val))); }); c.stroke(); c.lineWidth = 1;
      c.strokeStyle = '#1f3a5f'; c.beginPath(); c.moveTo(X(t), 30); c.lineTo(X(t), 200); c.stroke();
      c.fillStyle = '#5c6b7a'; c.font = '12px sans-serif'; c.fillText('원래 그림 무게 √ᾱ(청록) · 잡음 무게 √(1 − ᾱ)(주황)', 240, 22); c.fillText('0', 236, 216); c.fillText('999걸음', 575, 216);
      $('#o1').innerHTML = 't = ' + t + ' · ᾱ = ' + (ab < 0.001 ? ab.toExponential(1) : fmt(ab, 4)) + ' · 원래 그림 무게 <b>' + fmt(a, 3) + '</b> · 잡음 무게 <b>' + fmt(b, 3) + '</b>';
    });
  });
  // 단계 2: 잠재 영상 크기
  bind(['nf2', 'rs2', 'va2'], function () {
    const F = v('nf2'), [H, W] = $('#rs2').value.split('x').map(Number), s = +$('#va2').value;
    const lf = 1 + (F - 1) / 4, pix = F * H * W, lat = lf * (H / s) * (W / s), c = ctx($('#c2')); c.clearRect(0, 0, c.W, c.H);
    const bar = (y, val, col, lab) => { const w = Math.max(2, 600 * Math.log10(val) / Math.log10(4e8)); c.fillStyle = '#eef2f8'; c.fillRect(20, y, 600, 24); c.fillStyle = col; c.fillRect(20, y, w, 24); c.fillStyle = '#5c6b7a'; c.font = '12px sans-serif'; c.fillText(lab, 20, y - 4); };
    bar(22, pix, '#adb5bd', '픽셀 위치 수(로그 눈금)'); bar(80, lat, '#0f8f84', '잠재 위치 수(로그 눈금)');
    $('#o2').innerHTML = '픽셀 ' + F + ' × ' + H + ' × ' + W + ' = ' + fmt(pix) + ' · 잠재 ' + lf + ' × ' + H / s + ' × ' + W / s + ' = <b>' + fmt(lat) + '</b> · 약 <b>' + fmt(pix / lat) + '분의 1</b>';
  });
  // 단계 3: CFG
  bind(['w3'], function () {
    const w = v('w3'), un = [0.2, 0.1], co = [0.5, 0.3], g = [un[0] + w * (co[0] - un[0]), un[1] + w * (co[1] - un[1])], c = ctx($('#c3')); c.clearRect(0, 0, c.W, c.H);
    const O = [40, 170], k = 170, P = p => [O[0] + p[0] * k, O[1] - p[1] * k * 0.75];
    const arrow = (p, col, lw) => { const q = P(p); c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); c.moveTo(O[0], O[1]); c.lineTo(q[0], q[1]); c.stroke(); c.fillStyle = col; c.beginPath(); c.arc(q[0], q[1], 4, 0, 7); c.fill(); };
    arrow(un, '#adb5bd', 2); arrow(co, '#0f8f84', 2); arrow(g, '#e8590c', 3.5); c.lineWidth = 1;
    c.fillStyle = '#5c6b7a'; c.font = '12px sans-serif'; c.fillText('회색: 글 없을 때 · 청록: 글 있을 때 · 주황: 쓸 답', 40, 18);
    $('#o3').innerHTML = '쓸 답 = (0.2, 0.1) + ' + w + ' × (0.3, 0.2) = <b>(' + fmt(g[0], 2) + ', ' + fmt(g[1], 2) + ')</b>' + (w > 7 ? ' — 범위를 크게 벗어나 색이 탈 수 있습니다' : w === 1 ? ' — 글 있을 때의 답 그대로' : w === 0 ? ' — 글을 무시' : '');
  });
  // 단계 4: 클립 수
  bind(['en4', 'tg4'], function () {
    const e = $('#en4').value, fps = e === '5b' ? 24 : 16, n = e === '5b' ? 121 : 81, tg = v('tg4'), target = tg * fps + 1, need = Math.ceil((target - 1) / (n - 1) - 1e-9);
    const c = ctx($('#c4')); c.clearRect(0, 0, c.W, c.H);
    const total = need * (n - 1) + 1, X = f => 20 + f / Math.max(total, target) * 600;
    for (let i = 0; i < need; i++) { c.fillStyle = i % 2 ? '#0f8f84' : '#1f3a5f'; c.fillRect(X(i * (n - 1)), 30, X((i + 1) * (n - 1)) - X(i * (n - 1)) - 2, 30); }
    c.strokeStyle = '#e8590c'; c.lineWidth = 2; c.beginPath(); c.moveTo(X(target - 1), 20); c.lineTo(X(target - 1), 70); c.stroke(); c.lineWidth = 1;
    c.fillStyle = '#5c6b7a'; c.font = '12px sans-serif'; c.fillText('목표 ' + tg + '초', X(target - 1) - 20, 86);
    $('#o4').innerHTML = '클립 하나 ' + n + '장 ÷ ' + fps + 'fps ≈ ' + fmt(n / fps, 2) + '초 · 목표 ' + tg + ' × ' + fps + ' + 1 = ' + target + '장 · 필요한 클립 올림(' + (target - 1) + ' ÷ ' + (n - 1) + ') = <b>' + need + '번</b>';
  });
})();
