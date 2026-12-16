/* Общее для всех страниц: шапка, меню, подвал, разделы из data.js, фильтр, вопросы, новость и форма */
(function () {
  const S = window.SITE, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, C = S.contacts, tel = C.phone.replace(/[^+\d]/g, '');
  const date = iso => new Date(iso + 'T12:00').toLocaleDateString(LANG === 'en' ? 'en-GB' : 'ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }).replace(' г.', '');
  const photo = (n, alt, sizes = '(min-width: 1000px) 480px, 100vw') => `<img src="img/${n}-800.jpg" srcset="img/${n}-800.jpg 800w, img/${n}-1800.jpg 1800w" sizes="${sizes}" alt="${alt}" loading="lazy">`;
  const model = s => `<canvas data-model="${s}" aria-hidden="true"></canvas>`;

  /* ---------- Каркас ---------- */
  // Официальный знак колледжа с college.edu.kg
  const logo = '<a class="logo" href="index.html"><svg viewBox="0 0 53 32" aria-hidden="true"><path d="M0 26.097h23.556v5.903H0zM0 12.931h23.556v5.95H0zM0 0h23.556v5.81H0zM29.678 0H53v5.81H35.660v20.287H53V32H29.678z"/></svg><span>Engineering College</span></a>';
  const page = document.body.dataset.page, parent = { article: 'news', quiz: 'safety' }[page] || page;
  const join = `<a class="btn" href="${page === 'contacts' ? '' : 'contacts.html?topic=join'}#form" data-topic="${T('Поступление')}">` + T('Поступить') + '</a>', links = S.nav.map((n, i) => `<a style="--i:${i}" href="${n.id}.html"${n.id === parent ? ' aria-current="page"' : ''}>${n.label}</a>`).join('');
  document.body.insertAdjacentHTML('afterbegin', `<header class="top"><div class="wrap">${logo}<nav class="nav" aria-label="${T('Разделы')}">${links}${join}</nav>${PREFS}<button class="burger" type="button" aria-label="${T('Открыть меню')}" aria-haspopup="dialog"><i></i><i></i></button></div></header>`);
  document.body.insertAdjacentHTML('beforeend', `
    <footer class="foot"><div class="wrap">${logo}<p>${C.address}<br><a href="tel:${tel}">${C.phone}</a></p><small>${T('Фотографии и логотип: Engineering College. Письма в квизе вымышлены.')}</small></div></footer>
    <dialog class="sheet" aria-label="${T('Меню')}"><div class="wrap"><div class="sheet-top">${logo}<button class="close" type="button" aria-label="${T('Закрыть меню')}"></button></div><nav>${links}</nav><div class="sheet-foot">${join}</div></div></dialog>`);

  // Диалоги: открытие и закрытие с анимацией
  function open(d) { d.showModal(); document.documentElement.style.overflow = 'hidden'; requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add('open'))); }
  function close(d) { if (!d.open) return; d.classList.remove('open'); setTimeout(() => { d.close(); document.documentElement.style.overflow = ''; }, reduce ? 0 : 380); }
  function dialog(d) {
    d.addEventListener('cancel', e => { e.preventDefault(); close(d); });
    d.addEventListener('click', e => { if (e.target === d || e.target.closest('.close')) close(d); });
  }
  const sheet = $('.sheet'); dialog(sheet);
  $('.burger').onclick = () => open(sheet);
  // Ссылка на эту же страницу: сначала закрываем меню, потом прокручиваем
  sheet.addEventListener('click', e => { const a = e.target.closest('a'); if (!a || a.pathname !== location.pathname) return; e.preventDefault(); close(sheet); setTimeout(() => { const to = { behavior: reduce ? 'auto' : 'smooth' }; a.hash ? $(a.hash)?.scrollIntoView(to) : scrollTo({ top: 0, ...to }); }, reduce ? 0 : 400); });
  // Кнопка «Назад» возвращает страницу с закрытым меню
  addEventListener('pagehide', () => { if (sheet.open) { sheet.classList.remove('open'); sheet.close(); document.documentElement.style.overflow = ''; } });

  /* ---------- Разделы ---------- */
  function filters(box, list, cats, items) {
    const count = c => items.filter(x => x.cat === c).length;
    box.className = 'filters'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', T('Фильтр по категории'));
    box.innerHTML = `<button type="button" aria-pressed="true" data-c="">${T('Все')}<sup>${items.length}</sup></button>` + Object.entries(cats).map(([k, v]) => `<button type="button" aria-pressed="false" data-c="${k}">${v}<sup>${count(k)}</sup></button>`).join('');
    const live = document.createElement('p'); live.className = 'sr'; live.setAttribute('role', 'status'); box.after(live);
    function apply(c) {
      const li = [...list.children], old = new Map(li.filter(x => !x.hidden).map(x => [x, x.getBoundingClientRect()]));
      $$('button', box).forEach(b => b.setAttribute('aria-pressed', b.dataset.c === c));
      li.forEach(x => x.hidden = !!c && x.dataset.cat !== c);
      const shown = li.filter(x => !x.hidden); live.textContent = T('Показано: {n}', { n: shown.length });
      if (!reduce) shown.forEach((x, i) => { // плавная перестановка
        const a = old.get(x), b = x.getBoundingClientRect(); x.style.transition = 'none';
        if (a) x.animate([{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px)` }, { transform: 'none' }], { duration: 550, easing: 'cubic-bezier(.2,.8,.2,1)' });
        else x.animate([{ opacity: 0, transform: 'scale(.92)' }, { opacity: 1, transform: 'none' }], { duration: 450, delay: i * 40, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
      });
    }
    box.onclick = e => { const b = e.target.closest('button'); if (!b) return; apply(b.dataset.c); b.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', inline: 'center', block: 'nearest' }); };
  }

  const views = {
    // Список страниц на главной: рисунок рядом меняется вслед за строкой
    doors(el) {
      el.innerHTML = S.nav.map(n => `<li><a href="${n.id}.html" data-shape="${n.icon}"><b>${n.label}</b><span class="soft">${n.text}</span></a></li>`).join('');
      const turn = e => { const a = e.target.closest('a'); if (a) $('#pages canvas').model.set(a.dataset.shape); }; el.addEventListener('pointerover', turn); el.addEventListener('focusin', turn);
    },
    article(el) {
      const n = S.news.find(x => x.id === new URLSearchParams(location.search).get('id')); if (!n) { location.replace('news.html'); return; }
      document.title = n.title + ' | Engineering College'; $('meta[name=description]').content = n.lead;
      el.innerHTML = `<a class="more" href="news.html">${T('Все новости')}</a><p class="soft">${S.newsCats[n.cat]}, <time datetime="${n.date}">${date(n.date)}</time></p><h1 class="sweep">${n.title}</h1><p class="lead">${n.lead}</p>${n.photo ? `<div class="cover">${photo(n.photo, '', '(min-width: 1060px) 980px, 100vw')}</div>` : ''}<div class="prose">${n.body.map(p => `<p>${p}</p>`).join('')}<p><a class="more" href="${n.source}" target="_blank" rel="noopener">${T('Источник: {s}', { s: n.source.includes('instagram') ? T('Instagram колледжа') : new URL(n.source).hostname })}</a></p></div>`;
    },
    flow(el) { partners(el, 'flow'); },
    partners(el) {
      const half = Math.ceil(S.partners.length / 2), run = a => { const x = [...a, ...a, ...a].map(n => `<span>${n}</span>`).join(''); return `<div class="ribbon"><div class="run">${x}${x}</div></div>`; };
      el.className = 'ribbons'; el.innerHTML = `<p class="sr">${S.partners.join(', ')}</p><div aria-hidden="true">${run(S.partners.slice(0, half))}${run(S.partners.slice(half))}</div>`;
    },
    plan(el) { el.className = 'cards stairs step'; el.innerHTML = S.plan.map((p, i) => `<li class="card">${model(p.icon)}<p class="soft">${T('{n} курс', { n: i + 1 })}</p><h3>${p.title}</h3><p class="soft">${p.text}</p></li>`).join(''); },
    quote(el) {
      const q = S.quote;
      el.innerHTML = `<div class="quote-text"><blockquote cite="${q.source}"><p class="sweep">${LANG === 'en' ? '“' : '«'}${q.text}</p><p class="lead soft">${q.more}${LANG === 'en' ? '”' : '»'}</p></blockquote><figcaption><b>${q.name}</b><span class="soft">${q.role}</span></figcaption></div><div class="who"><img src="img/director-1000.webp" width="1000" height="1066" alt="${q.name}" loading="lazy"></div>`;
    },
    jobs(el) { el.innerHTML = S.jobs.map(j => `<div><dt>${j.title}</dt><dd>${j.day}</dd></div>`).join(''); },
    wins(el) { el.innerHTML = S.wins.map(w => `<div><dt>${w.value}</dt><dd><b>${w.event}</b>${w.note}</dd></div>`).join(''); },
    safety(el) { el.className = 'cards fan step'; el.innerHTML = S.safety.map(s => `<li class="card">${model(s.icon)}<h3>${s.title}</h3><p class="soft">${s.text}</p><ul class="dos">${s.tips.map(t => `<li>${t}</li>`).join('')}</ul></li>`).join(''); },
    filterNews(el) { filters(el, $('[data-view=news]'), S.newsCats, S.news); },
    news(el) { const id = new URLSearchParams(location.search).get('id'); el.className = 'news step'; el.innerHTML = S.news.filter(n => page !== 'article' || n.id !== id).map(n => `<li data-cat="${n.cat}"${n.photo ? ' class="pic"' : ''}><a href="article.html?id=${n.id}"><time class="soft" datetime="${n.date}">${date(n.date)}</time><h3>${n.title}</h3><p class="soft">${n.lead}</p>${n.photo ? `<div class="thumb">${photo(n.photo, '')}</div>` : ''}</a></li>`).join(''); },
    faq(el) {
      el.className = 'faq';
      el.innerHTML = S.faq.map(([q, a], i) => `<li><h3><button type="button" id="q${i}" aria-expanded="false" aria-controls="a${i}">${q}<i aria-hidden="true"></i></button></h3><div class="fold" id="a${i}" role="region" aria-labelledby="q${i}"><div><p>${a}</p></div></div></li>`).join('');
      el.onclick = e => { const b = e.target.closest('button'); if (!b) return; const on = b.getAttribute('aria-expanded') === 'true';
        $$('button', el).forEach(x => { const y = x === b && !on; x.setAttribute('aria-expanded', y); document.getElementById(x.getAttribute('aria-controls')).classList.toggle('open', y); }); };
    },
    contacts(el) {
      const c = S.contacts; el.className = 'facts contact-list';
      el.innerHTML = `<div><dt>${T('Адрес')}</dt><dd>${c.address.replace(/ул\. .+$/, s => `<span style="white-space:nowrap">${s}</span>`)}</dd></div><div><dt>${T('Телефон')}</dt><dd><a href="tel:${c.phone.replace(/[^+\d]/g, '')}">${c.phone}</a></dd></div><div><dt>${T('Почта')}</dt><dd><a href="mailto:${c.email}">${c.email}</a></dd></div><div><dt>WhatsApp</dt><dd><a href="https://wa.me/${c.whatsapp}" target="_blank" rel="noopener">${T('Написать в чат')}</a></dd></div><div><dt>Instagram</dt><dd><a href="${c.instagram}" target="_blank" rel="noopener">@engineering.college.la</a></dd></div><div><dt>${T('Часы')}</dt><dd>${c.hours}</dd></div>`;
    },
    map(el) { const { lat, lon } = S.contacts.map, a = .008, b = .004;
      el.innerHTML = `<iframe class="map" title="${T('Карта: {s}', { s: S.contacts.address })}" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=${lon - a}%2C${lat - b}%2C${lon + a}%2C${lat + b}&layer=mapnik&marker=${lat}%2C${lon}"></iframe><a class="more" target="_blank" rel="noopener" href="https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=17/${lat}/${lon}">${T('Открыть большую карту')}</a>`; },
  };
  function partners(el, cls) {
    const half = Math.ceil(S.partners.length / 2), row = a => { const x = [...a, ...a].map(n => `<span>${n}</span>`).join(''); return `<div>${x}${x}</div>`; };
    el.innerHTML = `<p class="sr">${S.partners.join(', ')}</p><div class="${cls}" aria-hidden="true">${row(S.partners.slice(0, half))}${row(S.partners.slice(half))}</div>`;
  }

  // Короткие предлоги не остаются в конце строки
  function tidy(root) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let t;
    while ((t = w.nextNode())) { const v = t.data.replace(/(^|[\s(«])([а-яё]{1,2}) (?=\S)/gi, (x, p, q) => p + q + '\u00a0').replace(/(\d) (?=[а-яё%])/gi, (x, d) => d + '\u00a0').replace(/, (?=\d+$)/, ',\u00a0'); if (v !== t.data) t.data = v; }
  }

  // Внизу страницы дверь на следующую
  const after = S.nav[S.nav.findIndex(n => n.id === parent) + 1];
  if (after && page !== 'index' && page !== 'article') $('main').insertAdjacentHTML('beforeend', `<nav class="sec onward"><div class="wrap"><a class="next" href="${after.id}.html"><span>${T('Дальше')}</span><b>${after.label}</b></a></div></nav>`);

  $$('[data-view]').filter(e => !e.dataset.view.startsWith('filter')).forEach(e => views[e.dataset.view](e));
  $$('[data-view^=filter]').forEach(e => views[e.dataset.view](e));
  $$('main, footer').forEach(tidy);

  /* ---------- Появление при прокрутке ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.step').forEach(s => [...s.children].forEach((c, i) => c.style.setProperty('--n', Math.min(i, 5)))); $$('.sweep, .step, .quote').forEach(x => io.observe(x));

  /* ---------- Меню показывает, на какой вы странице ---------- */
  const nav = $('.nav'), topBar = $('.top'), stuck = () => topBar.classList.toggle('stuck', scrollY > 8);
  function pill() { const a = $('[aria-current]', nav); nav.classList.toggle('on', !!a); if (a) { nav.style.setProperty('--x', a.offsetLeft + 'px'); nav.style.setProperty('--w', a.offsetWidth + 'px'); } }
  addEventListener('scroll', stuck, { passive: true }); addEventListener('resize', pill); document.fonts.ready.then(pill); pill(); stuck();

  /* ---------- Форма вопроса ---------- */
  const form = $('#form form');
  if (form) {
    // Кнопки «Поступить» сразу выбирают тему
    document.addEventListener('click', e => { const a = e.target.closest('[data-topic]'); if (a) form.topic.value = a.dataset.topic; });
    if (new URLSearchParams(location.search).get('topic') === 'join') form.topic.value = T('Поступление');
    const rules = {
      name: v => v.trim().length < 2 ? T('Напишите имя, хотя бы две буквы.') : /\d/.test(v) ? T('В имени не должно быть цифр.') : '',
      contact: v => { v = v.trim(); if (!v) return T('Укажите почту или телефон, чтобы мы могли ответить.'); if (v.includes('@')) return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : T('Проверьте почту: нужен вид name@mail.com.'); if (/[^\d\s()+-]/.test(v)) return T('Это не похоже ни на почту, ни на телефон.'); const n = v.replace(/\D/g, '').length; return n >= 10 && n <= 15 ? '' : T('В номере {n} цифр, а нужно не меньше 10.', { n }); },
      topic: v => v ? '' : T('Выберите тему, так вопрос быстрее попадёт к нужному человеку.'),
      message: v => v.trim().length < 10 ? T('Опишите вопрос подробнее: ещё {n} симв.', { n: 10 - v.trim().length }) : '',
      agree: (_, f) => f.checked ? '' : T('Без согласия мы не можем принять обращение.')
    };
    const check = n => { const f = form[n], m = rules[n](f.value, f), e = $('#e-' + n); e.textContent = m; e.classList.toggle('on', !!m); f.setAttribute('aria-invalid', !!m); return !m; };
    Object.keys(rules).forEach(n => { const f = form[n]; f.addEventListener('blur', () => { if (f.value && n !== 'agree') check(n); }); f.addEventListener('input', () => f.getAttribute('aria-invalid') === 'true' && check(n)); });
    form.addEventListener('submit', async e => {
      e.preventDefault(); const bad = Object.keys(rules).filter(n => !check(n)); if (bad.length) { form[bad[0]].focus(); return; }
      const url = S.contacts.formEndpoint, btn = $('button[type=submit]', form), fail = $('#e-send'); fail.classList.remove('on');
      if (url) { btn.disabled = true; btn.textContent = T('Отправляем'); try { const r = await fetch(url, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) }); if (!r.ok) throw 0; } catch { fail.textContent = T('Вопрос не отправился. Проверьте интернет и попробуйте ещё раз или напишите на {s}.', { s: S.contacts.email }); fail.classList.add('on'); btn.disabled = false; btn.textContent = T('Отправить вопрос'); return; } }
      const d = document.createElement('div'); d.className = 'form done'; d.tabIndex = -1;
      d.innerHTML = `<svg class="tick" viewBox="0 0 60 60" aria-hidden="true"><path d="M12 32l13 13 24-29"/></svg><h3 class="h3"></h3><p>${url ? T('Ответим в рабочее время по указанному контакту.') : T('Остался один шаг: откройте WhatsApp, текст уже готов, и нажмите «Отправить».')}</p>${url ? '' : `<a class="btn" target="_blank" rel="noopener" href="https://wa.me/${S.contacts.whatsapp}?text=${encodeURIComponent(T('Здравствуйте! Меня зовут {name}. Тема: {topic}. {text} Мой контакт: {contact}', { name: form.name.value.trim(), topic: form.topic.value, text: form.message.value.trim(), contact: form.contact.value.trim() }))}">${T('Открыть WhatsApp')}</a>`}<button class="textbtn" type="button">${T('Заполнить форму снова')}</button>`;
      $('h3', d).textContent = url ? T('{s}, вопрос отправлен', { s: form.name.value.trim() }) : T('{s}, вопрос готов', { s: form.name.value.trim() });
      form.hidden = true; form.after(d); d.focus({ preventScroll: true }); d.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
      $('button', d).onclick = () => { d.remove(); form.reset(); form.hidden = false; btn.disabled = false; btn.textContent = T('Отправить вопрос'); };
    });
  }
})();
