/* 7회차 실험 패널 */
(function () {
  const { $, ctx, bind, v, fmt, pick, loop } = MK;
  const N = (x, m) => Math.exp(-0.5 * (x - m) ** 2) / Math.sqrt(2 * Math.PI);
  // 단계 1: GAN 한 줄 예시
  bind(['gm1'], function () {
    const mg = v('gm1'), c = ctx($('#c1')); c.clearRect(0, 0, c.W, c.H);
    const X = x => 20 + (x + 3) / 14 * 600, Y = y => 200 - y * 380, YD = d => 200 - d * 170;
    const D = x => N(x, 4) / (N(x, 4) + N(x, mg) + 1e-300);
    [[x => N(x, 4), '#adb5bd'], [x => N(x, mg), '#e8590c']].forEach(([f, col]) => { c.fillStyle = col; c.globalAlpha = 0.35; c.beginPath(); c.moveTo(X(-3), Y(0)); for (let x = -3; x <= 11; x += 0.05) c.lineTo(X(x), Y(f(x))); c.lineTo(X(11), Y(0)); c.fill(); c.globalAlpha = 1; });
    c.strokeStyle = '#1f3a5f'; c.lineWidth = 2; c.beginPath(); for (let x = -3; x <= 11; x += 0.05) { x > -3 ? c.lineTo(X(x), YD(D(x))) : c.moveTo(X(x), YD(D(x))); } c.stroke(); c.lineWidth = 1;
    let mD = 0, loss = 0, w = 0; for (let x = mg - 6; x <= mg + 6; x += 0.01) { const p = N(x, mg) * 0.01, d = D(x); mD += p * d; loss += p * -Math.log(Math.max(d, 1e-12)); w += p; }
    mD /= w; loss /= w;
    c.fillStyle = '#5c6b7a'; c.font = '12px sans-serif'; c.fillText('D(x) = 진짜일 확률', X(8), YD(1) + 14); c.fillText('진짜(평균 4)', X(4) + 14, Y(0.22)); c.fillText('가짜', X(mg) - 12, Y(0.42) + 16);
    $('#o1').innerHTML = '가짜 평균 ' + fmt(mg, 1) + ' · 판별기가 가짜를 진짜로 볼 확률(평균) D(가짜) ≈ <b>' + fmt(mD, 2) + '</b> · 생성기 손실 −log D ≈ <b>' + fmt(loss, 2) + '</b>';
  });
  // 단계 2: 누구 × 무엇
  const IMG = { haru: 'asst_smile', sia: 'sia_smile', moa: 'moa_smile' };
  let who = 'haru', act = 'wave';
  function stick(c, cx, base, ang, col) {
    const neck = [cx, base - 95], hip = [cx, base - 40];
    c.strokeStyle = col; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(neck[0], neck[1]); c.lineTo(hip[0], hip[1]); c.stroke();
    const limb = (o, a1, a2, l1, l2) => { const r = Math.PI / 180, p1 = [o[0] + l1 * Math.sin(a1 * r), o[1] + l1 * Math.cos(a1 * r)], p2 = [p1[0] + l2 * Math.sin((a1 + a2) * r), p1[1] + l2 * Math.cos((a1 + a2) * r)]; c.beginPath(); c.moveTo(o[0], o[1]); c.lineTo(p1[0], p1[1]); c.lineTo(p2[0], p2[1]); c.stroke(); };
    limb(neck, ang[0], ang[1], 24, 22); limb(neck, ang[2], ang[3], 24, 22); limb(hip, ang[4], ang[5], 24, 22); limb(hip, ang[6], ang[7], 24, 22);
    c.lineWidth = 1; return neck;
  }
  Promise.all(Object.entries(IMG).map(([k, f]) => MK.load(k, '../../assets/chars/' + f + '.webp'))).then(() => {
    pick($('#who2'), val => { who = val; }); pick($('#act2'), val => { act = val; });
    loop($('#c2'), function (time) {
      const c = ctx($('#c2')); c.clearRect(0, 0, c.W, c.H);
      const w = Math.sin(2 * Math.PI * time * 1.5), s = Math.sin(2 * Math.PI * time), ph = time % 1, jump = 50 * 4 * ph * (1 - ph);
      let ang, base = 215, cx = 320;
      if (act === 'wave') ang = [20, 0, -150 + 25 * w, -30 + 30 * w, 8, 0, -8, 0];
      else if (act === 'walk') { ang = [25 * s, -10, -25 * s, -10, -25 * s, 10 + 15 * Math.max(0, s), 25 * s, 10 + 15 * Math.max(0, -s)]; cx = 120 + ((time * 80) % 400); }
      else { ang = [150, 0, -150, 0, 10, 20 * (1 - jump / 50), -10, 20 * (1 - jump / 50)]; base = 215 - jump; }
      c.strokeStyle = '#dee2e6'; c.beginPath(); c.moveTo(20, 217); c.lineTo(620, 217); c.stroke();
      const neck = stick(c, cx, base, ang, '#1f3a5f');
      c.drawImage(MK.img[who], neck[0] - 30, neck[1] - 58, 60, 60);
      $('#o2').innerHTML = '내용 z = <b>' + { haru: '하루', sia: '시아', moa: '모아' }[who] + '</b> · 움직임 m = <b>' + { wave: '손 흔들기', walk: '걷기', jump: '점프' }[act] + '</b> · 고를 수 있는 조합 3 × 3 = 9가지';
    });
  });
  // 단계 3: 잠재 공간 걷기(생성기 흉내)
  bind(['an3'], function () {
    const t = v('an3') * Math.PI / 180, a = Math.cos(t), b = Math.sin(t), c = ctx($('#c3')); c.clearRect(0, 0, c.W, c.H);
    c.strokeStyle = '#dee2e6'; c.beginPath(); c.arc(110, 120, 70, 0, 7); c.stroke(); c.beginPath(); c.moveTo(30, 120); c.lineTo(190, 120); c.moveTo(110, 40); c.lineTo(110, 200); c.stroke();
    c.fillStyle = '#e8590c'; c.beginPath(); c.arc(110 + 70 * a, 120 - 70 * b, 7, 0, 7); c.fill();
    const cx = 400, cy = 125, hue = (180 + 160 * a) % 360, w = 56 + 12 * b;
    c.fillStyle = 'hsl(' + hue + ',55%,62%)'; c.beginPath(); c.ellipse(cx, cy - 8, w + 12, 70, 0, Math.PI, 2 * Math.PI); c.fill();
    c.fillStyle = '#fbe4d5'; c.beginPath(); c.ellipse(cx, cy + 12, w, 64, 0, 0, 2 * Math.PI); c.fill();
    c.fillStyle = 'hsl(' + hue + ',55%,62%)'; c.beginPath(); c.ellipse(cx, cy - 34, w + 8, 28, 0, Math.PI, 2 * Math.PI); c.fill();
    const er = 9 + 5 * (a + 1) / 2;
    [-24, 24].forEach(dx => { c.fillStyle = '#5a3c28'; c.beginPath(); c.ellipse(cx + dx, cy + 10, er, er + 3, 0, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(cx + dx - 3, cy + 6, 3, 0, 7); c.fill(); });
    c.strokeStyle = '#c84a4a'; c.lineWidth = 2.5; c.beginPath(); const curve = 10 * b; c.moveTo(cx - 15, cy + 42); c.quadraticCurveTo(cx, cy + 42 + curve, cx + 15, cy + 42); c.stroke(); c.lineWidth = 1;
    $('#o3').innerHTML = '입력 화살표 z = (' + fmt(a, 2) + ', ' + fmt(b, 2) + ') · 길이 ' + fmt(Math.hypot(a, b), 2) + '(원을 따라 걸으므로 늘 1) · 머리색·눈 크기 ← z₁, 얼굴 폭·입 모양 ← z₂';
  });
  // 단계 4: 제작 시간
  bind(['sc4', 'pe4', 'va4', 'mi4'], function () {
    const n = v('sc4') * v('pe4') * v('va4'), m = n * v('mi4'), h = m / 60, c = ctx($('#c4')); c.clearRect(0, 0, c.W, c.H);
    c.fillStyle = '#eef2f8'; c.fillRect(20, 30, 600, 30); c.fillStyle = h <= 8 ? '#0f8f84' : '#e8590c'; c.fillRect(20, 30, Math.min(600, h / 16 * 600), 30);
    c.strokeStyle = '#1f3a5f'; c.beginPath(); c.moveTo(320, 22); c.lineTo(320, 68); c.stroke(); c.fillStyle = '#5c6b7a'; c.font = '12px sans-serif'; c.fillText('밤새 8시간', 290, 16); c.fillText('16시간', 590, 82);
    $('#o4').innerHTML = '영상 ' + v('sc4') + ' × ' + v('pe4') + ' × ' + v('va4') + ' = <b>' + n + '개</b> · ' + n + ' × ' + v('mi4') + '분 = ' + fmt(m) + '분 ≈ <b>' + fmt(h, 1) + '시간</b>' + (h <= 8 ? ' — 밤새 한 번에 끝납니다' : ' — 후보를 --fast로 먼저 고르면 줄일 수 있습니다');
  });
})();
