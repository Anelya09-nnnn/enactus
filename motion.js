/* Движение: заголовки собираются из размытия, название открывается из точек, фотография раскрывается,
   рисунок из точек меняется вместе с текстом, счётчики и бегущие строки. */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

  /* ---------- Слова заголовков ---------- */
  if (!reduce) $$('.sweep').forEach(h => {
    const out = []; h.textContent.trim().split(/\s+/).forEach((t, i) => { const s = document.createElement('span'); s.className = 'w'; s.textContent = t; s.style.setProperty('--i', i); out.push(s, ' '); });
    h.replaceChildren(...out); h.classList.add('words');
  });

  /* ---------- Первый экран: точки, как в поле пароля, открываются в буквы ---------- */
  const title = $('.hero h1');
  if (title && !reduce) {
    const text = title.textContent.trim(); title.setAttribute('aria-label', text);
    title.innerHTML = [...text].map((c, i) => `<span class="ch" aria-hidden="true" style="--i:${i}"><span>${c}</span></span>`).join('');
    Promise.race([document.fonts.load('600 60px "Onest"', text), new Promise(r => setTimeout(r, 1200))]).then(() => requestAnimationFrame(() => title.classList.add('play')));
  }
  const lock = $('.hero-model'); if (lock) lock.addEventListener('click', () => lock.model.open(!lock.model.isOpen));

  /* ---------- Всё, что зависит от прокрутки ---------- */
  const jobs = [], onView = (el, f) => { const j = { el, f, on: false }; jobs.push(j); new IntersectionObserver(([e]) => { j.on = e.isIntersecting; f(el.getBoundingClientRect()); }, { rootMargin: '10% 0px' }).observe(el); };
  let queued = false; const run = () => { queued = false; jobs.forEach(j => j.on && j.f(j.el.getBoundingClientRect())); };
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(run); } };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask);

  $$('.photo-wide').forEach(f => { if (!reduce) onView(f, r => f.style.setProperty('--p', clamp((innerHeight - r.top) / (innerHeight * .62)).toFixed(3))); });

  const pin = $('.pin'), li = $$('.pin-list li'), cv = $('.pin canvas');
  if (!pin) { /* этой сцены на странице нет */ }
  else if (reduce) pin.classList.add('flat');
  else { let at = -1; onView(pin, r => { const i = Math.floor(clamp(-r.top / (r.height - innerHeight)) * (li.length - .001)); if (i === at) return; at = i; li.forEach((l, k) => l.classList.toggle('on', k === i)); pin.dataset.side = i % 2 ? 'r' : 'l'; cv.model.set(li[i].dataset.shape); }); }

  /* ---------- Счётчики ---------- */
  const seen = (els, f, o) => { const io = new IntersectionObserver(es => es.forEach(e => f(e.target, e.isIntersecting, io)), o); els.forEach(e => io.observe(e)); };
  if (!reduce) seen($$('[data-count]'), (el, vis, io) => {
    if (!vis) return; io.unobserve(el); const end = parseInt(el.textContent); if (end < 10) return; const tail = el.textContent.replace(/^\d+/, ''), t0 = performance.now();
    const step = t => { const p = clamp((t - t0) / 1600), v = 1 - (1 - p) ** 4; el.textContent = Math.round(end * v) + tail; if (p < 1) requestAnimationFrame(step); }; step(t0);
  }, { threshold: .4 });

  /* Сцены на обложках и бегущие строки работают, только пока их видно, и ускоряются от прокрутки */
  seen($$('.flow, .ribbon'), (el, vis) => el.classList.toggle('live', vis));
  if (!reduce) {
    const rows = $$('.flow div, .run'); let v = 0, b = 0, want = 0, last = scrollY, raf = 0;
    const ease = () => { raf = 0; v *= .93; b += (want - b) * .07; rows.forEach(r => r.getAnimations().forEach(a => a.playbackRate = 1 + v + (r.closest('.tile') ? b : 0))); if (v > .02 || Math.abs(want - b) > .02) raf = requestAnimationFrame(ease); };
    addEventListener('scroll', () => { v = Math.min(7, v + Math.abs(scrollY - last) * .02); last = scrollY; raf ||= requestAnimationFrame(ease); }, { passive: true });

    /* Наведение: по рисунку из точек проходит круг, строка партнёров разгоняется */
    if (matchMedia('(hover: hover)').matches) {
      $$('.card').forEach(c => { const cv = $('canvas', c); if (cv) c.addEventListener('pointerenter', () => cv.model.ripple()); });
      const t = $('.tile .flow')?.closest('.tile'), go = k => () => { want = k; raf ||= requestAnimationFrame(ease); };
      if (t) { t.addEventListener('pointerenter', go(3)); t.addEventListener('pointerleave', go(0)); }
    }
  }
})();
