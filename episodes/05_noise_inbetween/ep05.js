/* 5회차 실험 패널 */
(function () {
  const { $, ctx, bind, v, fmt } = MK;
  let seed = 11; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-12)) * Math.cos(2 * Math.PI * rnd());
  Promise.all([MK.load('haru', '../../assets/chars/asst_smile.webp'), MK.load('sia', '../../assets/chars/sia_smile.webp')]).then(start);
  function start() {
    // 단계 1: 섞기와 옮기기
    bind(['a1'], function () {
      const a = v('a1'), c = ctx($('#c1')), im = MK.img.haru; c.clearRect(0, 0, c.W, c.H);
      c.fillStyle = '#fafafa'; c.fillRect(0, 0, 640, 110); c.fillRect(0, 120, 640, 110);
      c.globalAlpha = 1 - a; c.drawImage(im, 40, 8, 94, 94); c.globalAlpha = a; c.drawImage(im, 500, 8, 94, 94); c.globalAlpha = 1;
      c.drawImage(im, 40 + a * 460, 128, 94, 94);
      c.fillStyle = '#5c6b7a'; c.font = '12px sans-serif'; c.fillText('섞기', 6, 104); c.fillText('옮기기', 6, 224);
      $('#o1').innerHTML = 'a = ' + fmt(a, 2) + ' · 섞기: 왼쪽 하루 진하기 ' + fmt((1 - a) * 100) + '%, 오른쪽 하루 ' + fmt(a * 100) + '% · 옮기기: x = 40 + ' + fmt(a, 2) + ' × 460 = <b>' + fmt(40 + a * 460) + '</b>';
    });
    // 단계 3·4 공통: 시아 그림과 고정 잡음
    const S = 200, off = document.createElement('canvas'); off.width = S; off.height = S;
    const oc = off.getContext('2d'); oc.fillStyle = '#fff'; oc.fillRect(0, 0, S, S); oc.drawImage(MK.img.sia, 0, 0, S, S);
    const base = oc.getImageData(0, 0, S, S); seed = 11; const eps = new Float32Array(S * S); for (let i = 0; i < S * S; i++) eps[i] = gauss();
    let mean = 0; const gray = new Float32Array(S * S);
    for (let i = 0; i < S * S; i++) { gray[i] = 0.299 * base.data[i * 4] + 0.587 * base.data[i * 4 + 1] + 0.114 * base.data[i * 4 + 2]; mean += gray[i]; }
    mean /= S * S; let sv = 0; for (let i = 0; i < S * S; i++) sv += (gray[i] - mean) ** 2; sv /= S * S;
    function render(cv, f) {
      const c = ctx(cv); c.clearRect(0, 0, c.W, c.H); const out = oc.createImageData(S, S);
      for (let i = 0; i < S * S; i++) for (let ch = 0; ch < 3; ch++) out.data[i * 4 + ch] = Math.max(0, Math.min(255, f(base.data[i * 4 + ch], eps[i]))); for (let i = 0; i < S * S; i++) out.data[i * 4 + 3] = 255;
      const tmp = document.createElement('canvas'); tmp.width = S; tmp.height = S; tmp.getContext('2d').putImageData(out, 0, 0);
      c.drawImage(off, 20, 10, S, S); c.drawImage(tmp, 260, 10, S, S);
      c.fillStyle = '#5c6b7a'; c.font = '12px sans-serif'; c.fillText('원래', 24, 228); c.fillText('잡음 섞음', 264, 228);
      return c;
    }
    bind(['ns3'], function () {
      const s = v('ns3'), c = render($('#c3'), (p, e) => p + s * e);
      const snr = s > 0 ? 10 * Math.log10(sv / (s * s)) : Infinity;
      c.fillStyle = '#1b2330'; c.font = '15px sans-serif'; c.fillText('SNR ' + (isFinite(snr) ? fmt(snr, 1) + 'dB' : '∞'), 490, 110);
      $('#o3').innerHTML = '신호의 흔들림(잰 값) ' + fmt(Math.sqrt(sv), 1) + ' · 잡음 σ ' + s + ' · SNR = 10 × log₁₀(' + fmt(sv) + ' ÷ ' + fmt(s * s) + ') = <b>' + (isFinite(snr) ? fmt(snr, 1) + 'dB' : '∞(잡음 없음)') + '</b>';
    });
    bind(['ab4'], function () {
      const ab = v('ab4'), a = Math.sqrt(ab), b = Math.sqrt(1 - ab);
      render($('#c4'), (p, e) => ((a * (p / 127.5 - 1) + b * e) + 1) * 127.5);
      $('#o4').innerHTML = 'ᾱ = ' + fmt(ab, 2) + ' → 원래 그림 무게 √ᾱ = <b>' + fmt(a, 3) + '</b>, 잡음 무게 √(1 − ᾱ) = <b>' + fmt(b, 3) + '</b> · 두 무게 제곱의 합 = ' + fmt(a * a + b * b, 2);
    });
  }
  // 단계 2: fps 올리기
  bind(['sf2', 'tf2', 'nf2'], function () {
    const sf = +$('#sf2').value, tf = +$('#tf2').value, n = v('nf2'), k = tf / sf, dur = (n - 1) / sf, outN = Math.round(dur * tf) + 1;
    const c = ctx($('#c2')); c.clearRect(0, 0, c.W, c.H);
    const X = t => 20 + t * 600;
    for (let i = 0; i <= sf; i++) { c.fillStyle = '#868e96'; c.fillRect(X(i / sf) - 1, 20, 3, 36); }
    let fresh = 0; for (let j = 0; j <= tf; j++) { const t = j / tf, onOrig = Math.abs(t * sf - Math.round(t * sf)) < 1e-6; if (!onOrig) fresh++; c.fillStyle = onOrig ? '#1f3a5f' : '#0f8f84'; c.fillRect(X(t) - 1, 64, 3, 36); }
    c.fillStyle = '#5c6b7a'; c.font = '12px sans-serif'; c.fillText('원래', 580, 14); c.fillText('목표(청록 = 새로 만드는 장면)', 430, 114);
    const integer = Math.abs(k - Math.round(k)) < 1e-9;
    $('#o2').innerHTML = '배수 ' + tf + ' ÷ ' + sf + ' = ' + fmt(k, 2) + (integer ? '(정수배)' : '(정수배 아님)') + ' · 길이 ' + fmt(dur, 2) + '초 · 새 장 수 <b>' + fmt(outN) + '장</b>' + (integer ? ' = (' + n + ' − 1) × ' + k + ' + 1' : '') + ' · 1초 동안 새로 만드는 장면 ' + fresh + '장';
  });
})();
