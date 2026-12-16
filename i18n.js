/* Язык и тема. Выбор хранится в браузере посетителя; по умолчанию русский и светлая тема.
   T('русская фраза', { n: 5 }) возвращает фразу на текущем языке. Класс en и data-theme ставит короткий скрипт в <head>. */
(function () {
  const root = document.documentElement, EN = root.lang === 'en', D = window.SITE_EN, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const save = (k, v) => { try { localStorage.setItem(k, v); return localStorage.getItem(k) === v; } catch { return false; } };
  window.T = (s, v = {}) => (EN && D.text[s] || s).replace(/\{(\w+)\}/g, (x, k) => k in v ? v[k] : x);
  window.LANG = EN ? 'en' : 'ru';

  /* ---------- Перевод ---------- */
  function merge(to, from) {
    for (const k in from) {
      const at = Array.isArray(to) && !Array.isArray(from) && isNaN(k) ? to.findIndex(x => x.id === k) : k; if (at === -1) continue;
      if (from[k] && typeof from[k] === 'object' && to[at] && typeof to[at] === 'object') merge(to[at], from[k]); else to[at] = from[k];
    }
  }
  if (EN) {
    merge(window.SITE, D.data);
    const w = document.createTreeWalker(document.querySelector('main'), NodeFilter.SHOW_TEXT); let t;
    while ((t = w.nextNode())) { const s = t.data.trim(); if (s && D.text[s]) t.data = t.data.replace(s, () => D.text[s]); }
    document.querySelectorAll('main [alt], main [aria-label], main [data-topic]').forEach(e => ['alt', 'aria-label', 'data-topic'].forEach(a => e.hasAttribute(a) && e.setAttribute(a, T(e.getAttribute(a)))));
    document.title = document.title.split(' | ').map(s => T(s)).join(' | '); const m = document.querySelector('meta[name=description]'); m.content = T(m.content);
  }
  root.classList.remove('tr');

  // Переключатели для верхней панели, их вставляет main.js
  const dark = () => root.dataset.theme === 'dark';
  window.PREFS = `<div class="prefs"><div class="lang" role="group" aria-label="${T('Язык')}"><button type="button" data-lang="ru" lang="ru" aria-label="Русский" aria-pressed="${!EN}">RU</button><button type="button" data-lang="en" lang="en" aria-label="English" aria-pressed="${EN}">EN</button></div><button class="theme" type="button" role="switch" aria-checked="${dark()}" aria-label="${T('Тёмная тема')}"><i></i></button></div>`;

  /* ---------- Тема: новая раскрывается кругом от тумблера ---------- */
  function paint(v) {
    root.dataset.theme = v; document.querySelector('meta[name=theme-color]').content = v === 'dark' ? '#101113' : '#ffffff';
    document.querySelector('.theme')?.setAttribute('aria-checked', v === 'dark'); dispatchEvent(new Event('themechange'));
  }
  if (dark()) paint('dark');
  function theme(b) {
    const v = dark() ? 'light' : 'dark', calm = () => { root.classList.add('still'); paint(v); }, free = () => requestAnimationFrame(() => root.classList.remove('still')); save('ec-theme', v);
    if (reduce || !document.startViewTransition) { calm(); free(); return; }
    root.classList.add('still'); const r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const go = document.startViewTransition(calm);
    go.ready.then(() => root.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] }, { duration: 750, easing: 'cubic-bezier(.65, 0, .2, 1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
    go.finished.finally(free);
  }

  /* ---------- Язык: страница открывается заново на том же месте, начатый вопрос не теряется ---------- */
  const FIELDS = ['name', 'contact', 'message'];
  function lang(v) {
    if (v === window.LANG) return; const url = new URL(location.href); url.searchParams.delete('lang'); if (!save('ec-lang', v)) url.searchParams.set('lang', v);
    const sec = [...document.querySelectorAll('main > [id]')].filter(s => s.getBoundingClientRect().top <= innerHeight * .4).pop(), f = document.querySelector('#form form');
    const r = sec && sec.getBoundingClientRect(), at = r ? { id: sec.id, k: (innerHeight * .4 - r.top) / r.height } : null;
    try { sessionStorage.setItem('ec-back', JSON.stringify({ at: scrollY > 40 ? at : null, form: f && { text: FIELDS.map(n => f[n].value), topic: f.topic.selectedIndex, agree: f.agree.checked } })); } catch { /* без памяти просто откроется начало */ }
    root.classList.add('leave'); setTimeout(() => { if (url.href === location.href) location.reload(); else location.replace(url); }, reduce ? 0 : 220);
  }
  document.addEventListener('click', e => { const l = e.target.closest('[data-lang]'), b = e.target.closest('.theme'); if (l) lang(l.dataset.lang); if (b) theme(b); });

  let back = null; try { back = JSON.parse(sessionStorage.getItem('ec-back')); sessionStorage.removeItem('ec-back'); } catch { /* нечего возвращать */ }
  if (back) {
    history.scrollRestoration = 'manual';
    addEventListener('load', () => {
      const f = document.querySelector('#form form'); if (f && back.form) { FIELDS.forEach((n, i) => { f[n].value = back.form.text[i]; }); f.topic.selectedIndex = back.form.topic; f.agree.checked = back.form.agree; }
      const put = () => { const s = back.at && document.getElementById(back.at.id); if (!s) return; const r = s.getBoundingClientRect(); scrollTo({ top: r.top + scrollY + r.height * back.at.k - innerHeight * .4, behavior: 'instant' }); };
      put(); document.fonts.ready.then(() => { put(); history.scrollRestoration = 'auto'; });
    });
  }
})();
