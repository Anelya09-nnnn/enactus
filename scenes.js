/* Сцены от прокрутки: замок открывается, мысль загорается по словам, карточки раздаются, сигнал бежит по клеткам к следующей странице или к форме. */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

  /* Замок у проверки пароля закрывается, когда пароль надёжный */
  const pwLock = $('#pw-lock'), pw = $('[data-password]');
  if (pwLock && pw) { pwLock.model.open(1); pw.addEventListener('level', e => { const open = e.detail < 2; if (pwLock.model.isOpen !== open) pwLock.model.open(open); }); }

  const words = $('.statement'), sw = [];
  if (words && !reduce) {
    const out = []; words.textContent.trim().split(' ').forEach(t => { const s = document.createElement('span'); s.className = 'sw'; s.textContent = t; sw.push(s); out.push(s, ' '); }); words.replaceChildren(...out);
  }

  /* ---------- Считаем только то, что на экране ---------- */
  const list = [], each = (el, f) => { if (!el) return; const j = { el, f, on: false }; list.push(j); new IntersectionObserver(([e]) => { j.on = e.isIntersecting; f(el.getBoundingClientRect()); }, { rootMargin: '15% 0px' }).observe(el); };
  let queued = false; const run = () => { queued = false; list.forEach(j => j.on && j.f(j.el.getBoundingClientRect())); };
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(run); } };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask);

  // Карьера: горит строка, которая ближе к середине экрана
  const jobs = $('[data-view=jobs]');
  if (jobs) {
    jobs.classList.add('jobs'); const rows = [...jobs.children]; let at = -1;
    const pick = i => { if (i === at) return; at = i; rows.forEach((r, k) => r.classList.toggle('on', k === i)); const t = $('dt', rows[i]); jobs.style.setProperty('--row', rows[i].offsetTop + 'px'); jobs.style.setProperty('--y', (t.offsetParent === jobs ? 0 : rows[i].offsetTop) + t.offsetTop + parseFloat(getComputedStyle(t).fontSize) * .53 - 6 + 'px'); };
    each(jobs, () => { const m = innerHeight * .46; let b = 0, d = 1e9; rows.forEach((r, i) => { const q = r.getBoundingClientRect(), x = Math.abs(q.top + q.height / 2 - m); if (x < d) { d = x; b = i; } }); pick(b); });
    addEventListener('resize', () => { const i = at; at = -1; pick(Math.max(0, i)); });
  }
  $('[data-view=wins]')?.classList.add('wins');
  if (reduce) return;

  const hero = $('.hero-model'); let opened = false;
  if (hero) addEventListener('scroll', () => { const p = clamp(scrollY / (innerHeight * .8)); hero.style.setProperty('--p', p.toFixed(3)); const o = p > .16; if (o !== opened) { opened = o; hero.model.open(o); } }, { passive: true });
  each(words, r => { const p = clamp((innerHeight * .86 - r.top) / (r.height + innerHeight * .34)), n = p * sw.length; sw.forEach((s, i) => s.classList.toggle('lit', i < n)); });
  const pin = $('.pin'), title = $('.pin-title'); each(pin, r => title.style.setProperty('--p', clamp(-r.top / (r.height - innerHeight)).toFixed(3)));
  const ctf = $('.ctf'); each(ctf, r => { const f = $('img', ctf); f.style.setProperty('--p', clamp((innerHeight - r.top) / (innerHeight + r.height)).toFixed(3)); });
  const wins = $('.wins'); each(wins, r => wins.style.setProperty('--d', clamp((r.top + r.height / 2 - innerHeight * .55) / innerHeight, -.1, .7).toFixed(3)));
  const fan = $('.fan'); each(fan, r => { const p = clamp((innerHeight * .92 - r.top) / (innerHeight * .5)); fan.style.setProperty('--p', (1 - (1 - p) ** 2).toFixed(3)); });

  // Телефон: накрытая карточка стопки немного уменьшается
  ['.stairs', '.fan'].forEach(s => { const box = $(s); if (!box) return; const cards = [...box.children], fit = () => box.classList.toggle('flat', innerWidth < 1000 && cards.some((c, i) => c.offsetHeight + 74 + i * 12 > innerHeight)); fit(); document.fonts.ready.then(fit); addEventListener('resize', fit); each(box, () => { if (innerWidth > 999) return; const tops = cards.map(c => c.getBoundingClientRect().top); cards.forEach((c, i) => c.style.setProperty('--k', i < cards.length - 1 ? (1 - .06 * clamp(1 - (tops[i + 1] - tops[i] - 12) / c.offsetHeight)).toFixed(4) : 1)); }); });

  /* ---------- Сигнал: линия по клеткам ---------- */
  const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'), path = document.createElementNS(NS, 'path'), head = document.createElementNS(NS, 'circle');
  svg.setAttribute('class', 'thread'); svg.setAttribute('aria-hidden', 'true'); head.setAttribute('r', 6); svg.append(path, head); document.body.append(svg);
  let pts = [], len = 0, cur = 0, raf = 0;
  function build() {
    if (innerWidth < 1200) { pts = []; return; }
    const cell = 70, mid = document.documentElement.clientWidth / 2, L = mid - cell * 8, R = mid + cell * 8, snap = y => Math.round(y / cell) * cell, top = s => s.getBoundingClientRect().top + scrollY;
    const H = document.body.offsetHeight; svg.setAttribute('height', H); svg.style.height = H + 'px';
    // Линия меняет сторону в просветах между разделами и приходит к форме, а без неё к ссылке на следующую страницу
    const goalEl = $('#form .form:not([hidden])') || $('.next') || $('[data-page=index] .quote'); if (!goalEl) { pts = []; path.removeAttribute('d'); svg.style.display = 'none'; return; }
    const secs = $$('main > *'), last = goalEl.closest('main > *'), turns = secs.slice(1, secs.indexOf(last) + 1).map(s => snap(top(s) - 90)), form = goalEl.getBoundingClientRect(), end = snap(form.top + scrollY + Math.min(140, form.height / 2));
    let x = R; pts = [[x, snap(top($('.why') || secs[0]) + 190)]]; turns.forEach(y => { pts.push([x, y]); x = x === R ? L : R; pts.push([x, y]); }); pts.push([x, end], [x === L ? form.left : form.right, end]);
    const r = 18; let d = `M${pts[0]}`; len = 0;
    for (let i = 1; i < pts.length; i++) {
      const [ax, ay] = pts[i - 1], [bx, by] = pts[i], n = pts[i + 1];
      if (!n) { d += `L${bx} ${by}`; break; }
      const sx = Math.sign(bx - ax), sy = Math.sign(by - ay), ex = Math.sign(n[0] - bx), ey = Math.sign(n[1] - by);
      d += `L${bx - sx * r} ${by - sy * r}Q${bx} ${by} ${bx + ex * r} ${by + ey * r}`;
    }
    path.setAttribute('d', d); len = path.getTotalLength(); path.style.strokeDasharray = `${len} ${len}`; paint();
  }
  // Длина пути до высоты y: боковые переходы линия пробегает быстро, за счёт сглаживания
  function goal(y) { let s = 0; for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], l = Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1]); if (a[1] !== b[1] && y < b[1]) return s + Math.max(0, y - a[1]); s += l; } return s; }
  function paint() { const full = goal(1e9), k = len / (full || 1), at = Math.min(len, cur * k); path.style.strokeDashoffset = len - at; const p = path.getPointAtLength(at); head.setAttribute('cx', p.x); head.setAttribute('cy', p.y); }
  function tick() { raf = 0; if (!pts.length) return; const want = goal(scrollY + innerHeight * .62), gap = want - cur; if (Math.abs(gap) < .5) { cur = want; paint(); return; } cur += gap * .09; paint(); raf = requestAnimationFrame(tick); }
  const wake = () => { raf ||= requestAnimationFrame(tick); };
  let wait = 0; new ResizeObserver(() => { clearTimeout(wait); wait = setTimeout(() => { build(); wake(); }, 120); }).observe(document.body);
  addEventListener('scroll', wake, { passive: true });
})();
