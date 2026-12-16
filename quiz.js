/* Квиз «Найди фишинговое письмо»: кнопки, стрелки ← → и свайп */
(function () {
  const root = document.querySelector('#quiz'); if (!root) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, N = SITE.quiz.length;
  const EASE = 'cubic-bezier(.2,.8,.2,1)';
  let deck, i, res;
  const $ = s => root.querySelector(s);
  const marks = s => s.replace(/\{\{(\d)\|(.+?)\}\}/g, '<mark data-n="$1">$2</mark>');
  const bar = () => `<div class="q-bar" aria-hidden="true">${deck.map((_, k) => `<i class="${k < res.length ? (res[k] ? 'good' : 'bad') : k === i ? 'now' : ''}"></i>`).join('')}</div>`;

  function start() {
    deck = [...SITE.quiz];
    for (let a = N - 1; a > 0; a--) { const b = Math.random() * (a + 1) | 0; [deck[a], deck[b]] = [deck[b], deck[a]]; }
    i = 0; res = []; ask();
  }

  function ask() {
    const q = deck[i];
    root.innerHTML = `<div class="q-top"><h3 tabindex="-1">${T('Письмо {i} из {n}', { i: i + 1, n: N })}</h3><span class="soft">${T('Верно: {n}', { n: res.filter(Boolean).length })}</span></div>${bar()}
      <article class="mail enter"><span class="stamp l" aria-hidden="true">${T('Фишинг')}</span><span class="stamp r" aria-hidden="true">${T('Настоящее')}</span>
        <div class="mail-h"><b>${q.from}</b><span class="addr-line">${marks(q.addr)}</span><p class="subject">${marks(q.subject)}</p></div>
        <div class="mail-b">${q.text.map(t => `<p>${marks(t)}</p>`).join('')}${q.button ? `<span class="fake-btn">${q.button}</span>` : ''}${q.file ? `<span class="fake-file">${marks(q.file)}</span>` : ''}</div></article>
      <div class="answers"><button class="btn btn--no" type="button">${T('Фишинг')}</button><button class="btn btn--yes" type="button">${T('Настоящее')}</button></div>
      <p class="hint">${T('Можно смахнуть письмо: влево фишинг, вправо настоящее')}</p>`;
    $('.btn--no').onclick = () => answer(true); $('.btn--yes').onclick = () => answer(false);
    swipe($('.mail'));
  }

  function answer(saidPhish) {
    if (res.length > i) return;
    const q = deck[i], ok = saidPhish === q.phish, mail = $('.mail'); res.push(ok);
    mail.classList.remove('enter'); mail.style.transition = `transform .5s ${EASE}`; mail.style.transform = '';
    root.querySelectorAll('.stamp').forEach(s => s.style.opacity = 0);
    mail.classList.add('told'); mail.classList.toggle('safe', !q.phish);
    $('.q-bar').children[i].className = ok ? 'good' : 'bad'; $('.answers').remove(); $('.hint').remove();
    const e = document.createElement('div'); e.className = 'explain';
    e.innerHTML = `<h3 class="h3 ${ok ? 'good-t' : 'bad-t'}" tabindex="-1">${T(`${ok ? 'Верно' : 'Не угадали'}: ${q.phish ? 'это фишинг' : 'письмо настоящее'}`)}</h3><ol>${q.why.map(w => `<li>${w}</li>`).join('')}</ol><button class="btn" type="button">${T(i < N - 1 ? 'Следующее письмо' : 'Узнать результат')}</button>`;
    root.append(e); e.querySelector('h3').focus({ preventScroll: true });
    const b = e.getBoundingClientRect();
    if (b.bottom > innerHeight - 80) scrollBy({ top: Math.min(b.bottom - innerHeight + 90, b.top - 180), behavior: reduce ? 'auto' : 'smooth' });
    e.querySelector('.btn').onclick = () => { i++; i < N ? ask() : finish(); toTop(); };
  }

  function toTop() {
    scrollBy({ top: root.getBoundingClientRect().top - 90, behavior: reduce ? 'auto' : 'smooth' });
    $('h3')?.focus({ preventScroll: true });
  }

  function finish() {
    const k = res.filter(Boolean).length, missed = deck.filter((_, j) => !res[j]);
    const [t, p] = k === N ? ['Вас не провести', 'Ни одной ошибки. Покажите квиз тем, кто чаще верит письмам.']
      : k >= N * .6 ? ['Хороший глаз', 'Основные приёмы вы видите. Осталось не спешить с похожими адресами.']
        : ['Есть что потренировать', 'Ошибиться здесь безопасно. Прочитайте советы и попробуйте ещё раз.'];
    root.innerHTML = `${bar()}<p class="score">${k}/${N}</p><h3 class="big" tabindex="-1">${T(t)}</h3><p class="lead">${T(p)}</p>
      ${missed.length ? `<h4>${T('На чём вы ошиблись')}</h4><ul class="misses">${missed.map(m => `<li><b>${m.from}.</b> ${m.why[0]}</li>`).join('')}</ul>` : ''}
      <div class="btns" style="margin-top:30px"><button class="btn" type="button">${T('Пройти ещё раз')}</button><a class="btn btn--line" href="safety.html">${T('Читать советы')}</a></div>`;
    $('button').onclick = () => { start(); toTop(); };
  }

  function swipe(el) {
    let x0 = null, dx = 0; const L = el.querySelector('.stamp.l'), R = el.querySelector('.stamp.r');
    el.onpointerdown = e => { if (res.length > i) return; x0 = e.clientX; dx = 0; el.classList.remove('enter'); el.style.transition = 'none'; el.setPointerCapture(e.pointerId); };
    el.onpointermove = e => { if (x0 === null) return; dx = e.clientX - x0; el.style.transform = `translateX(${dx}px) rotate(${dx / 40}deg)`; L.style.opacity = Math.max(0, Math.min(1, -dx / 90)); R.style.opacity = Math.max(0, Math.min(1, dx / 90)); };
    const end = go => {
      if (x0 === null) return; x0 = null;
      if (go && Math.abs(dx) > 90) return answer(dx < 0);
      el.style.transition = `transform .4s ${EASE}`; el.style.transform = ''; L.style.opacity = R.style.opacity = 0;
    };
    el.onpointerup = () => end(true); el.onpointercancel = () => end(false);
  }

  addEventListener('keydown', e => {
    const b = root.getBoundingClientRect(); if (!$('.answers') || e.target.closest('input,textarea,select,dialog') || b.top > innerHeight * .6 || b.bottom < innerHeight * .4) return;
    if (e.key === 'ArrowLeft') answer(true); if (e.key === 'ArrowRight') answer(false);
  });
  start();
})();
