/* Проверка надёжности пароля. Всё считается в браузере:
   в этом файле нет ни одного сетевого запроса и ничего не сохраняется. */
(function () {
  const box = document.querySelector('[data-password]'); if (!box) return;
  const COMMON = 'password qwerty admin welcome iloveyou monkey dragon football letmein master sunshine princess login shadow superman batman minecraft roblox pubg samsung iphone google bishkek kyrgyzstan almaty astana kazakhstan qazaqstan privet parol lubov marina natasha andrey aidar пароль привет любовь йцукен админ наташа марина бишкек кыргызстан алматы астана казахстан'.split(' ');
  const ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm', '1234567890', 'abcdefghijklmnopqrstuvwxyz', 'йцукенгшщзхъ', 'фывапролджэ', 'ячсмитьбю', 'абвгдежзийклмнопрстуфхцчшщъыьэюя'];
  const ALL = ROWS.concat(ROWS.map(r => [...r].reverse().join('')));
  const unleet = s => s.replace(/[@4]/g, 'a').replace(/0/g, 'o').replace(/1/g, 'i').replace(/3/g, 'e').replace(/[$5]/g, 's');

  function analyse(p) {
    const low = p.toLowerCase(), soft = unleet(low), tips = [];
    let bits = 0, i = 0, word = '', seq = false, rep = false, year = false;
    const pool = (/\p{Ll}/u.test(p) ? 26 : 0) + (/\p{Lu}/u.test(p) ? 26 : 0) + (/\d/.test(p) ? 10 : 0) + (/[^\p{L}\d]/u.test(p) ? 33 : 0);
    const per = Math.log2(pool || 1);
    while (i < p.length) {
      // частое слово, в том числе с заменами вроде p@ssw0rd
      const w = COMMON.filter(c => soft.startsWith(c, i) || low.startsWith(c, i)).sort((a, b) => b.length - a.length)[0];
      if (w) { word = word || p.slice(i, i + w.length); bits += 7; i += w.length; continue; }
      // повтор одного символа
      let n = 1; while (low[i + n] === low[i]) n++;
      if (n >= 3) { rep = true; bits += per + 1.5; i += n; continue; }
      // год
      if (/^(19[4-9]\d|20[0-3]\d)/.test(p.slice(i))) { year = true; bits += 6.5; i += 4; continue; }
      // соседние клавиши и алфавит
      n = 0; for (const r of ALL) for (let L = Math.min(r.length, p.length - i); L >= 3 && L > n; L--) if (r.includes(low.substr(i, L))) { n = L; break; }
      if (n >= 3) { seq = true; bits += 5 + n * .4; i += n; continue; }
      // буквы, похожие на слова, угадываются легче случайных
      const l = /^\p{L}+/u.exec(p.slice(i));
      if (l && l[0].length >= 4) {
        const s = l[0], v = (s.match(/[aeiouyаеёиоуыэюя]/gi) || []).length / s.length;
        if (v >= .2 && v <= .65 && !/\p{Ll}\p{Lu}/u.test(s)) {
          let q = 0; while (q < s.length && !COMMON.some(c => low.startsWith(c, i + q))) { q++; bits += 3.2; }
          if (/^\p{Lu}/u.test(s)) bits += 1; i += q; continue;
        }
      }
      bits += per; i++;
    }
    if (p.length < 12) tips.push([T('Добавьте длины: нужно хотя бы 12 символов, сейчас {n}', { n: p.length })]); else tips.push([T('Длина хорошая, символов: {n}', { n: p.length }), 1]);
    if (word) tips.push([T('Уберите «{s}»: такие слова пробуют первыми', { s: word })]);
    if (seq) tips.push([T('Не ставьте подряд соседние клавиши, цифры или буквы алфавита')]);
    if (rep) tips.push([T('Повтор одного символа почти не усложняет пароль')]);
    if (year) tips.push([T('Год легко найти в вашем профиле, замените его')]);
    const kinds = [/\p{Ll}/u, /\p{Lu}/u, /\d/, /[^\p{L}\d]/u].filter(r => r.test(p)).length;
    if (kinds < 3 && bits < 70) tips.push([T('Смешайте буквы, цифры и знаки или возьмите фразу из четырёх слов')]);
    else if (kinds >= 3) tips.push([T('Разные виды символов на месте'), 1]);
    if (bits < 70 && p.length >= 12 && !word && !seq && !rep && !year && kinds >= 3) tips.push([T('Добавьте ещё одно случайное слово, и пароль станет надёжным')]);
    return { bits, tips: tips.sort((a, b) => (a[1] || 0) - (b[1] || 0)).slice(0, 4), level: bits < 45 ? 0 : bits < 70 ? 1 : 2 };
  }

  const plural = (n, f) => f[n % 10 === 1 && n % 100 !== 11 ? 0 : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 1 : 2];
  // 10 миллиардов попыток в секунду: мощный компьютер с видеокартами
  function time(bits) {
    if (LANG === 'en') return timeEn(bits);
    let s = Math.pow(2, bits - 1) / 1e10;
    if (s < 1) return T('меньше секунды');
    for (const [k, f] of [[60, ['секунда', 'секунды', 'секунд']], [60, ['минута', 'минуты', 'минут']], [24, ['час', 'часа', 'часов']], [365, ['день', 'дня', 'дней']]]) {
      if (s < k) { s = Math.round(s); return `${s} ${plural(s, f)}`; } s /= k;
    }
    if (s < 1000) { s = Math.round(s); return `${s} ${plural(s, ['год', 'года', 'лет'])}`; }
    if (s < 1e6) { s = Math.round(s / 1000); return `${s} ${plural(s, ['тысяча', 'тысячи', 'тысяч'])} лет`; }
    return T('больше миллиона лет');
  }

  function timeEn(bits) {
    let s = Math.pow(2, bits - 1) / 1e10; const one = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
    if (s < 1) return T('меньше секунды');
    for (const [k, w] of [[60, 'second'], [60, 'minute'], [24, 'hour'], [365, 'day']]) { if (s < k) return one(Math.round(s), w); s /= k; }
    if (s < 1000) return one(Math.round(s), 'year');
    return s < 1e6 ? `${Math.round(s / 1000)} thousand years` : T('больше миллиона лет');
  }

  // Четыре случайных слова, которые можно произнести
  function generate() {
    const C = 'bdfgklmnprstvz', V = 'aeiou';
    const rnd = n => { const u = new Uint32Array(1), lim = Math.floor(2 ** 32 / n) * n; do crypto.getRandomValues(u); while (u[0] >= lim); return u[0] % n; };
    const w = [0, 1, 2, 3].map(() => [0, 1, 2].map(() => C[rnd(C.length)] + V[rnd(5)]).join(''));
    const k = rnd(4); w[k] = w[k][0].toUpperCase() + w[k].slice(1);
    return w.join('-') + rnd(10);
  }

  box.className = 'pw';
  box.innerHTML = `
    <div><label for="pw">${T('Введите пароль для проверки')}</label>
      <div class="pw-in"><input id="pw" type="password" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="128" aria-describedby="pw-p"><button type="button" aria-pressed="false">${T('Показать')}</button></div></div>
    <div class="scale" aria-hidden="true"><i></i><b>${T('Слабый')}</b><b>${T('Средний')}</b><b>${T('Надёжный')}</b></div>
    <div class="verdict" role="status"></div>
    <ul class="tips"></ul>
    <div><button type="button" class="textbtn" data-gen>${T('Придумать надёжный пароль')}</button></div>
    <p class="private" id="pw-p">${T('Пароль никуда не отправляется и не сохраняется: проверка идёт на вашем устройстве.')}</p>`;
  const $ = s => box.querySelector(s), input = $('input'), eye = $('.pw-in button'), segs = [...box.querySelectorAll('.scale b')], mark = $('.scale i'), verdict = $('.verdict'), list = $('.tips');
  let last = '';
  function show(v) { input.type = v ? 'text' : 'password'; eye.textContent = v ? T('Скрыть') : T('Показать'); eye.setAttribute('aria-pressed', v); }
  function update() {
    const p = input.value;
    box.dispatchEvent(new CustomEvent('level', { detail: p ? analyse(p).level : -1 }));
    if (!p) {
      segs.forEach(s => { s.className = ''; s.style.setProperty('--f', 0); }); mark.classList.remove('on'); list.innerHTML = ''; last = '';
      verdict.innerHTML = `<p>${T('Начните печатать, и шкала покажет, сколько продержится пароль. Настоящий вводить не обязательно, подойдёт похожий.')}</p>`; return;
    }
    const r = analyse(p), pos = r.level === 0 ? r.bits / 45 : r.level === 1 ? 1 + (r.bits - 45) / 25 : 2 + Math.min(1, (r.bits - 70) / 25);
    segs.forEach((s, i) => { s.className = i === r.level ? 'now' : ''; s.style.setProperty('--f', Math.max(i ? 0 : .06, Math.min(1, pos - i))); });
    mark.classList.add('on'); mark.style.left = Math.max(2, Math.min(98, pos / 3 * 100)) + '%';
    verdict.innerHTML = `<p class="h3">${[T('Слабый пароль'), T('Средний пароль'), T('Надёжный пароль')][r.level]}</p><p>${T('Время подбора на мощном компьютере:')} <b>${time(r.bits)}</b>.</p>`;
    const key = r.tips.map(t => t[0]).join('|');
    if (key !== last) {
      list.replaceChildren(...r.tips.map(t => { const li = document.createElement('li'), s = document.createElement('span'); if (t[1]) li.className = 'ok'; s.textContent = t[0]; li.append(s); return li; })); last = key;
    }
  }
  input.addEventListener('input', update);
  eye.onclick = () => { show(input.type === 'password'); input.focus(); };
  $('[data-gen]').onclick = () => { input.value = generate(); show(true); update(); };
  update();
  window.checkPassword = analyse;
})();
