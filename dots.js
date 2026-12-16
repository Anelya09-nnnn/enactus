/* Рисунок из точек. Сетка стоит на месте, меняется только размер точек: из них складываются замок, щит, лупа и другие знаки.
   Холст: <canvas data-model="lock">. Управление: canvas.model.set('shield'), .open(1) для замка. Одна точка или деталь окрашена акцентом. */
(function () {
  const list = [...document.querySelectorAll('canvas[data-model]')]; if (!list.length) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, P = Math.PI, T = P * 2;

  /* ---------- Знаки: координаты от -1 до 1. i рисует основу, a акцент, x вырезает ---------- */
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  const dot = (g, x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, T); g.fill(); };
  const line = (g, w, ...p) => { g.lineWidth = w; g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); };
  const arc = (g, w, x, y, r, a = 0, b = T) => { g.lineWidth = w; g.beginPath(); g.arc(x, y, r, a, b); g.stroke(); };
  const shield = g => { g.beginPath(); g.moveTo(0, -.86); g.bezierCurveTo(.24, -.68, .46, -.6, .7, -.6); g.lineTo(.7, 0); g.bezierCurveTo(.7, .46, .36, .74, 0, .9); g.bezierCurveTo(-.36, .74, -.7, .46, -.7, 0); g.lineTo(-.7, -.6); g.bezierCurveTo(-.46, -.6, -.24, -.68, 0, -.86); g.fill(); };
  const tick = [[-.3, .02], [-.07, .26], [.34, -.22]], nodes = [[0, -.78], [.76, -.2], [.48, .7], [-.48, .7], [-.76, -.2]];
  const body = g => { rr(g, -.6, -.08, 1.2, .94, .18); g.fill(); };
  const hole = { x: g => { dot(g, 0, .32, .24); g.fillRect(-.14, .32, .28, .38); }, a: g => { dot(g, 0, .3, .13); g.fillRect(-.06, .3, .12, .28); } };
  const SHAPE = {
    lock: { i: g => { body(g); arc(g, .2, 0, -.34, .37, P, T); line(g, .2, [-.37, -.34], [-.37, 0]); line(g, .2, [.37, -.34], [.37, 0]); }, ...hole },
    unlock: { i: g => { body(g); arc(g, .2, 0, -.52, .37, P, T); line(g, .2, [-.37, -.52], [-.37, 0]); line(g, .2, [.37, -.52], [.37, -.42]); }, ...hole },
    shield: { i: shield, x: g => line(g, .36, ...tick), a: g => line(g, .15, ...tick) },
    lens: { i: g => { arc(g, .2, -.18, -.18, .54); line(g, .26, [.3, .3], [.74, .74]); }, a: g => dot(g, -.18, -.18, .17) },
    mesh: { i: g => { nodes.forEach((n, k) => { line(g, .06, [0, .06], n); line(g, .06, n, nodes[(k + 1) % 5]); dot(g, ...n, .17); }); }, x: g => dot(g, 0, .06, .34), a: g => dot(g, 0, .06, .22) },
    monitor: { i: g => { rr(g, -.86, -.68, 1.72, 1.12, .14); g.lineWidth = .15; g.stroke(); line(g, .15, [0, .44], [0, .74]); line(g, .15, [-.36, .78], [.36, .78]); }, a: g => line(g, .12, [-.58, -.1], [-.26, -.1], [-.1, -.38], [.12, .16], [.26, -.1], [.58, -.1]) },
    key: { i: g => { arc(g, .22, -.46, 0, .33); line(g, .2, [-.12, 0], [.86, 0]); line(g, .17, [.76, 0], [.76, .34]); line(g, .17, [.46, 0], [.46, .28]); }, a: g => dot(g, -.46, 0, .12) },
    finger: { i: g => { [.2, .5, .8].forEach(r => { arc(g, .13, 0, -.06, r, P * .92, P * 2.08); line(g, .13, [-r, -.02], [-r * .94, .62 - r * .2]); line(g, .13, [r, -.02], [r * .94, .78 - r * .5]); }); }, a: g => line(g, .14, [0, -.06], [0, .74]) },
    users: { i: g => { [[-.62, .1, .7], [.62, .1, .7]].forEach(([x, y, k]) => { dot(g, x, y - .42 * k, .25 * k); rr(g, x - .34 * k, y - .08, .68 * k, .62, .22); g.fill(); }); }, x: g => { rr(g, -.45, -.16, .9, 1, .3); g.fill(); dot(g, 0, -.44, .34); }, a: g => dot(g, 0, -.46, .25), j: g => { rr(g, -.36, -.08, .72, .82, .26); g.fill(); } },
    mail: { i: g => { rr(g, -.88, -.62, 1.76, 1.24, .16); g.fill(); }, x: g => line(g, .12, [-.84, -.5], [0, .16], [.84, -.5]), a: g => dot(g, .78, -.6, .2) },
    globe: { i: g => { arc(g, .13, 0, 0, .8); g.lineWidth = .11; g.beginPath(); g.ellipse(0, 0, .36, .8, 0, 0, T); g.stroke(); line(g, .11, [-.8, 0], [.8, 0]); }, a: g => dot(g, .34, -.3, .17) },
    cup: { i: g => { g.beginPath(); g.moveTo(-.48, -.78); g.lineTo(.48, -.78); g.bezierCurveTo(.48, 0, .3, .2, 0, .24); g.bezierCurveTo(-.3, .2, -.48, 0, -.48, -.78); g.fill(); arc(g, .12, -.5, -.46, .24, P * .5, P * 1.6); arc(g, .12, .5, -.46, .24, P * 1.4, P * .5); line(g, .14, [0, .2], [0, .66]); line(g, .17, [-.34, .76], [.34, .76]); }, x: g => dot(g, 0, -.42, .23), a: g => dot(g, 0, -.42, .14) },
    flag: { i: g => line(g, .15, [-.56, -.86], [-.56, .88]), a: g => { g.beginPath(); g.moveTo(-.4, -.8); g.bezierCurveTo(0, -1, .26, -.52, .78, -.74); g.lineTo(.78, .02); g.bezierCurveTo(.26, .24, 0, -.24, -.4, -.04); g.fill(); } },
    chip: { i: g => { rr(g, -.56, -.56, 1.12, 1.12, .14); g.fill(); [-.34, 0, .34].forEach(v => { line(g, .11, [v, -.88], [v, .88]); line(g, .11, [-.88, v], [.88, v]); }); }, x: g => { rr(g, -.34, -.34, .68, .68, .08); g.fill(); }, a: g => { rr(g, -.2, -.2, .4, .4, .06); g.fill(); } }
  };
  const ALIAS = { search: 'lens', net: 'mesh', spark: 'chip', bulb: 'chip', math: 'chip', code: 'monitor', party: 'cup', trophy: 'cup' };
  const name = s => SHAPE[s] ? s : ALIAS[s] || 'shield', cache = {}, K = 6;

  /* Знак превращается в таблицу: насколько закрыта каждая клетка сетки и какая её часть акцентная */
  function table(s, n) {
    const id = s + n; if (cache[id]) return cache[id];
    const pass = (...fs) => { const c = document.createElement('canvas'); c.width = c.height = n * K; const g = c.getContext('2d', { willReadFrequently: true }); g.translate(n * K / 2, n * K / 2); g.scale(n * K / 2.25, n * K / 2.25); g.lineCap = g.lineJoin = 'round'; fs.forEach(([f, cut]) => { if (!f) return; g.globalCompositeOperation = cut ? 'destination-out' : 'source-over'; f(g); });
      const d = g.getImageData(0, 0, n * K, n * K).data, o = new Float32Array(n * n); for (let y = 0; y < n * K; y++) for (let x = 0; x < n * K; x++) o[(y / K | 0) * n + (x / K | 0)] += d[(y * n * K + x) * 4 + 3] / 255 / K / K; return o; };
    const d = SHAPE[s]; return cache[id] = { i: pass([d.i], [d.x, 1], [d.j]), a: pass([d.a]) };
  }

  /* ---------- Холсты ---------- */
  let px = -1e4, py = -1e4, raf = 0, last = 0;
  const items = list.map(cv => {
    const m = { cv, g: cv.getContext('2d'), s: name(cv.dataset.model), ring: -1, open: false, on: false, w: 0, h: 0, bare: true };
    cv.model = { set(s) { s = name(s); if (s !== m.s) { m.s = s; aim(m); } }, open(v) { m.open = !!v; aim(m); }, get isOpen() { return m.open; }, ripple() { if (!reduce && m.born) { m.ring = 0; wake(); } } };
    new ResizeObserver(() => fit(m)).observe(cv);
    new IntersectionObserver(([e]) => { m.on = e.isIntersecting; if (m.on) { if (!m.born && m.w) birth(m); wake(); } }, { threshold: .05 }).observe(cv);
    return m;
  });
  function fit(m) {
    const w = m.cv.clientWidth, h = m.cv.clientHeight; if (!w || !h || (w === m.w && h === m.h)) return; m.w = w; m.h = h;
    const s = Math.min(w, h), n = m.n = s < 110 ? 21 : s < 240 ? 29 : 37, k = Math.min(2, devicePixelRatio || 1); m.c = s / n; m.k = k;
    m.cols = n; m.N = m.cols * n; m.cv.width = w * k; m.cv.height = h * k;
    m.r = new Float32Array(m.N).fill(0); m.a = new Float32Array(m.N); m.tr = new Float32Array(m.N); m.ta = new Float32Array(m.N); m.hold = new Float32Array(m.N);
    tint(m);
    aim(m, true); if (m.born || reduce) { m.born = true; m.r.set(m.tr); m.a.set(m.ta); m.hold.fill(0); } else if (m.on) birth(m); m.cv.classList.add('ready'); wake();
  }
  function tint(m) { const st = getComputedStyle(m.cv); m.ink = st.color; m.acc = st.getPropertyValue('--acc').trim() || '#ff4a1c'; m.rest = st.getPropertyValue('--dot').trim() || '#d2d2d4'; }
  addEventListener('themechange', () => { items.forEach(m => { if (m.N) { tint(m); if (m.born) draw(m, last, 0); } }); wake(); });
  function birth(m) { m.born = true; wave(m, .9); }
  // Изменение расходится кругом от центра
  function wave(m, long) { if (reduce) return m.hold.fill(0); const cx = (m.cols - 1) / 2, cy = (m.n - 1) / 2; for (let i = 0; i < m.N; i++) m.hold[i] = Math.hypot(i % m.cols - cx, (i / m.cols | 0) - cy) / m.n * long; }
  function aim(m, quiet) {
    if (!m.N) return; const t = table(m.s === 'lock' && m.open ? 'unlock' : m.s, m.n), off = (m.cols - m.n) / 2;
    for (let i = 0; i < m.N; i++) { const x = i % m.cols - off, y = i / m.cols | 0, j = x >= 0 && x < m.n ? y * m.n + x : -1, a = j < 0 ? 0 : t.a[j], v = j < 0 ? 0 : Math.max(t.i[j], a); m.tr[i] = (m.bare && v < .04 ? 0 : .1) + .345 * Math.pow(v, .75); m.ta[i] = a > .4 ? 1 : 0; }
    if (!quiet) { wave(m, .55); wake(); }
  }
  function wake() { raf ||= requestAnimationFrame(loop); }
  function draw(m, t, dt) {
    const { g, c, k, cols, n } = m, b = m.cv.getBoundingClientRect(), ox = (m.w - (cols - 1) * c) / 2, oy = (m.h - (n - 1) * c) / 2, mx = px - b.left, my = py - b.top, R = Math.min(120, m.h * .3), e = reduce ? 1 : 1 - Math.exp(-dt * 9);
    g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, m.w, m.h);
    if (m.ring >= 0 && (m.ring += dt) > 1.1) m.ring = -1;
    const front = m.ring * Math.hypot(m.w, m.h) * .75, wd = m.w * .13, amp = .22 * (1 - m.ring / 1.1);
    const path = [new Path2D(), new Path2D(), new Path2D()];
    for (let i = 0; i < m.N; i++) {
      if (m.hold[i] > 0) m.hold[i] -= dt; else { m.r[i] += (m.tr[i] - m.r[i]) * e; m.a[i] += (m.ta[i] - m.a[i]) * e; }
      const x = ox + i % cols * c, y = oy + (i / cols | 0) * c; let r = m.r[i]; if (r < .01) continue;
      if (!reduce) { r *= 1 + .1 * Math.sin(t * 1.6 - Math.hypot(x - m.w / 2, y - m.h / 2) / m.h * 9); const d = Math.hypot(x - mx, y - my); if (d < R) r = Math.min(.49, r + .2 * (1 - d / R) ** 2); }
      if (m.ring >= 0) r = Math.min(.5, r + amp * Math.exp(-(((Math.hypot(x - m.w / 2, y - m.h / 2) - front) / wd) ** 2)));
      const p = path[m.a[i] > .5 ? 2 : m.r[i] > .15 ? 1 : 0]; p.moveTo(x + r * c, y); p.arc(x, y, r * c, 0, T);
    }
    g.fillStyle = m.rest; g.fill(path[0]); g.fillStyle = m.ink; g.fill(path[1]); g.fillStyle = m.acc; g.fill(path[2]);
  }
  function loop(now) {
    raf = 0; const t = now / 1000, dt = Math.min(.05, t - last || .016); last = t; let any = false;
    items.forEach(m => { if (m.on && m.born && m.N) { draw(m, t, dt); any = true; } });
    if (any && !reduce && !document.hidden) raf = requestAnimationFrame(loop);
  }
  const mv = e => { px = e.clientX; py = e.clientY; }; addEventListener('pointermove', mv, { passive: true }); addEventListener('pointerdown', mv, { passive: true }); document.addEventListener('pointerleave', () => { px = -1e4; });
  addEventListener('pointerup', e => { if (e.pointerType === 'touch') px = -1e4; }, { passive: true }); addEventListener('pointercancel', () => { px = -1e4; });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); });
  window.DotTable = (s, n) => table(name(s), n);
})();
