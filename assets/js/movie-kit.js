/* movie_x_ai 공통 도구 — 외부 라이브러리 없이 동작 */
(function () {
  const MK = {};
  MK.$ = (s, r) => (r || document).querySelector(s);
  MK.$$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  MK.fmt = (x, d = 0) => Number(x).toLocaleString('ko-KR', { minimumFractionDigits: d, maximumFractionDigits: d });
  MK.clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  MK.ease = {
    linear: t => t,
    sine: t => -(Math.cos(Math.PI * t) - 1) / 2,
    cubic: t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
    back: t => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); }
  };
  /* 캔버스: 화면 배율에 맞춰 선명하게 */
  MK.ctx = function (cv) {
    const r = window.devicePixelRatio || 1, w = +cv.getAttribute('width'), h = +cv.getAttribute('height');
    if (!cv._mk) { cv.width = w * r; cv.height = h * r; cv._mk = 1; }
    const c = cv.getContext('2d'); c.setTransform(r, 0, 0, r, 0, 0); c.W = w; c.H = h; return c;
  };
  /* 슬라이더·선택 상자 묶기: 값이 바뀌면 fn() 호출, output 자동 표시 */
  MK.bind = function (ids, fn) {
    ids.forEach(id => {
      const el = document.getElementById(id); if (!el) return;
      const out = document.querySelector('output[for="' + id + '"]');
      const show = () => { if (out) out.textContent = el.dataset.unit ? el.value + el.dataset.unit : el.value; };
      el.addEventListener('input', () => { show(); fn(); }); show();
    });
    fn();
  };
  MK.v = id => +document.getElementById(id).value;
  /* 버튼 무리 중 하나 고르기 */
  MK.pick = function (box, fn) {
    const bs = MK.$$('button', box);
    bs.forEach(b => b.addEventListener('click', () => { bs.forEach(x => x.classList.remove('on')); b.classList.add('on'); fn(b.dataset.v); }));
    const on = bs.find(b => b.classList.contains('on')) || bs[0]; if (on) { on.classList.add('on'); fn(on.dataset.v); }
  };
  /* 반복 그리기(화면에 보일 때만) */
  MK.loop = function (cv, draw) {
    let vis = false, t0 = performance.now();
    new IntersectionObserver(e => { vis = e[0].isIntersecting; }).observe(cv);
    const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    function f(now) { if (vis) draw((now - t0) / 1000); if (!reduce) requestAnimationFrame(f); }
    requestAnimationFrame(f); if (reduce) draw(1.0);
  };
  MK.img = {};
  MK.load = (name, src) => new Promise(ok => { const i = new Image(); i.onload = () => { MK.img[name] = i; ok(i); }; i.src = src; });
  /* 퀴즈 */
  function quiz() {
    MK.$$('.quiz').forEach(q => {
      const fb = MK.$('.fb', q);
      MK.$$('.opts button', q).forEach(b => b.addEventListener('click', () => {
        const ok = b.dataset.ok === '1';
        MK.$$('.opts button', q).forEach(x => x.classList.remove('on')); b.classList.add('on');
        fb.className = 'fb ' + (ok ? 'ok' : 'no');
        fb.textContent = ok ? '맞아요. ' + q.dataset.ok : '다시 생각해 봐요. 힌트: ' + q.dataset.hint;
      }));
    });
  }
  /* 영상: 하나를 틀면 나머지는 멈춤 */
  function videos() {
    const vs = MK.$$('video');
    vs.forEach(v => v.addEventListener('play', () => vs.forEach(o => { if (o !== v) o.pause(); })));
  }
  /* 지식 색인·온톨로지 꾸러미 내려받기 */
  function exportKit() {
    const s = document.getElementById('kg-data'); if (!s) return;
    const d = JSON.parse(s.textContent);
    const dl = (name, text, type) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); };
    const b1 = document.getElementById('dl-json'), b2 = document.getElementById('dl-bib');
    if (b1) b1.onclick = () => dl(d.id + '.jsonld', JSON.stringify(d.jsonld, null, 2), 'application/ld+json');
    if (b2) b2.onclick = () => dl(d.id + '.bib', d.bib, 'text/plain');
  }
  document.addEventListener('DOMContentLoaded', () => { quiz(); videos(); exportKit(); });
  window.MK = MK;
})();
