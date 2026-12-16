/* АНГЛИЙСКАЯ ВЕРСИЯ. Русские тексты лежат в data.js и index.html, здесь только их перевод.
   data: те же поля, что в data.js. Новости переводятся по id. Чего здесь нет, то останется на русском.
   text: слева русская фраза ровно как на сайте, справа английская. */
window.SITE_EN = {
  data: {
    contacts: { address: '23 Sukhe-Bator St, Bishkek', hours: 'Mon–Fri, 9:00 to 17:00' },
    nav: { about: { label: 'About', text: 'What graduates can do.' }, plan: { label: 'Curriculum', text: 'Three years, from the basics to your own project.' }, career: { label: 'Careers', text: 'Jobs our graduates do and where they intern.' }, ctf: { label: 'CTF', text: 'Tournaments and student achievements.' }, news: { label: 'News', text: 'What is happening at the college.' }, safety: { label: 'Safety', text: 'Tips, a password test and a phishing quiz.' }, contacts: { label: 'Contacts', text: 'Address, map, questions and answers.' } },
    plan: [
      { title: 'Foundations', text: 'How computers, networks and programs work.' },
      { title: 'Defence and attack', text: 'How to close weak spots and think like a hacker.' },
      { title: 'Practice and diploma', text: 'An internship and a project of your own.' }
    ],
    quote: { text: 'Knowledge without application remains incomplete.', more: 'The mission of E|C is to lead students from understanding to implementation.', name: 'Nurlan Shaidullaev', role: 'General Director, Engineering College E|C' },
    jobs: [
      { title: 'Pentester', day: 'Legally hacks systems under contract and explains how to close the holes.' },
      { title: 'SOC analyst', day: 'Watches events on a company network and is the first to spot an attack.' },
      { title: 'Network security engineer', day: 'Sets up firewalls, VPNs and staff access.' },
      { title: 'Digital forensics specialist', day: 'Retraces a break-in: who got in, what they took, how to stop them.' }
    ],
    partners: { 6: 'Kyrgyz Shokolad' },
    wins: [
      { value: '12th of 50', event: 'ICPC Kyrgyzstan 2026', note: 'A programming contest. The team reached the Northern Eurasia Finals for the first time.' },
      { value: 'Winner', event: 'KIT Forum 2026: AI for All', note: 'The SpeakFlow AI project won the pitching session.' },
      { value: 'Finalist', event: 'Alatoo Hub Battle 2026', note: 'The college team made it through the qualifying rounds of a technology contest.' },
      { value: 'Breakthrough of the year', event: 'Enactus', note: 'An award to the Enactus EC team for projects with real potential.' }
    ],
    newsCats: { event: 'Events', win: 'Wins', study: 'Study' },
    news: {
      'ai-lecture': { title: 'An open lecture on artificial intelligence', lead: 'How to turn an idea into a working product quickly.', body: [
        'On 8 December the college hosted Zukhra Akylbek kyzy, an AI Product Engineer and hackathon mentor. The talk took place in room 403, and all students and teachers were invited.',
        'According to the college, Zukhra has taught more than two hundred people to work with AI tools, trained bank staff and won more than eight hackathons.'] },
      malaysia: { title: 'Malaysian universities visited the college', lead: 'Eight universities told students about studying abroad.', body: [
        'The “Education in Malaysia” fair brought together Monash University Malaysia, University of Nottingham Malaysia, Universiti Teknologi PETRONAS, Taylor’s, Swinburne, Sunway, INTI and Le Cordon Bleu.',
        'The event was held together with SECOM.'] },
      initiation: { title: 'First-year students were officially welcomed', lead: 'The party was held at Technopark on Students’ Day.', body: [
        'The programme included an official part, student performances, games with prizes and a disco.',
        'The dress code was black and white with one bright detail. The college posted the photos on Instagram.'] },
      icpc: { title: 'Students reached the ICPC NERC finals', lead: 'Twelfth place out of fifty, and the college’s first ever step into the next round.', body: [
        'Team EC_CompetitivePromptEngineers competed at ICPC Kyrgyzstan 2026 on 31 October and 1 November. Its members are 16 to 18 years old.',
        'They solved four problems and earned a place in the Northern Eurasia Finals.',
        'The college entered three teams in total.'] }
    },
    safety: [
      { title: 'Passwords', text: 'A secret set of letters, digits and symbols. It works like a key to your phone, email or account.', tips: ['At least 12 characters', 'A different one for every site', 'Never tell it to anyone'] },
      { title: 'Phishing', text: 'A scammer poses as a bank, a website or a friend to get your password, card details or money.', tips: ['Being rushed or scared? Stop', 'Check the sender’s address', 'Open the site yourself, not from a link'] },
      { title: 'Two-factor protection', text: 'Besides the password you need a code from a text or an app, or a confirmation on your phone. A stolen password alone will not let anyone in.', tips: ['Turn it on for your email first', 'An app code is safer than a text', 'Never share the code'] }
    ],
    quiz: [
      { from: 'Sever Bank', subject: '{{2|Your card is blocked! 30 minutes left}}', text: ['Dear customer!', 'We noticed a suspicious payment on your card. To keep your money safe, enter your {{3|card number, expiry date and CVV}} on the verification page.'], button: 'Unblock my card', why: ['The real domain is at the very end: card-check.top. Anyone can put any words in front of it.', 'The timer is there so you have no time to think.', 'A bank never asks for your CVV. It does not need it.'] },
      { from: 'College library', subject: 'Please return your book by 20 December', text: ['Hello, {{2|Erlan}}!', 'A reminder: “Computer Networks” is due back by 20 December. {{3|You can renew it at the desk or in your account.}}'], why: ['The address matches the college domain.', 'It uses your name, and you really do have the book.', 'No link and no rush: you are asked to log in yourself.'] },
      { from: 'Bystro Delivery', subject: 'Your parcel is waiting for a customs fee', text: ['Your parcel is being held at the warehouse.', 'Pay {{2|95 som}}, or {{3|it goes back to the sender tomorrow}}.'], button: 'Pay 95 som', why: ['There is a zero instead of the letter “o” in the address.', 'The sum is small so that you do not mind paying. The goal is your card details.', 'A threat and a short deadline again.'] },
      { from: 'Dana, a classmate', addr: 'message in a messenger', subject: 'Private chat', text: ['Hi! I’m in a drawing contest, {{1|please vote for me}} 🙏', 'You {{2|need to log in with your phone number and enter a code}}, it’s quick. {{3|Just don’t call, I’m in class}}'], why: ['A common trick: your friend’s account has been hacked, and someone else is writing.', 'The code from the message opens your own account. Never enter it on other sites.', 'Asking you not to call stops you from checking. Do call.'] },
      { from: 'Oblako service', subject: 'Sign-in from a new device', text: ['Erlan, someone signed in to your account from a laptop at 18:42.', '{{2|If it was you, there is nothing to do.}} If not, {{3|open the app and change your password in the settings}}.'], why: ['The domain is real, with no extra words.', 'The email calmly reports an event and does not scare you.', 'You are asked to open the app yourself, not to follow a link.'] }
    ],
    faq: [
      ['How long does the programme last?', 'Three years after 9th grade.'],
      ['What are the entrance exams?', 'Maths, English and an essay. You get the decision within seven days.'],
      ['When is the application deadline?', '15 July. Classes start on 1 September.'],
      ['How much does it cost?', 'The admissions office will tell you the price: +996 226 14 22 22.'],
      ['Is it legal to learn hacking?', 'Yes. You may look for vulnerabilities in training systems or with the owner’s written permission.']
    ]
  },

  text: {
    /* Страница */
    'Кибербезопасность в Engineering College': 'Cybersecurity at Engineering College',
    'Направление «Кибербезопасность»: учебный план, карьера, новости и советы по безопасности для всех.': 'The Cybersecurity programme: curriculum, careers, news and safety tips for everyone.',
    'Кибербезопасность': 'Cybersecurity',
    'Направление Engineering College в Бишкеке. Защищай то, что важно, в мире, где всё связано.': 'A programme at Engineering College in Bishkek. Protect what matters in a world where everything is connected.',
    'Поступить': 'Apply', 'О направлении': 'About', 'Почему стоит учиться здесь': 'Why study here',
    'учёбы занимает практика': 'of your studies is hands-on practice', '3 года': '3 years', 'обучения после 9 класса': 'of study after 9th grade', 'Опыт': 'Experience', 'стажировки у партнёров': 'internships with partners',
    'Вы узнаёте, как работают компьютер, сеть и программа. Потом учитесь видеть, где они ломаются, и защищать их.': 'You find out how computers, networks and programs work. Then you learn to see where they break and how to protect them.',
    'Студенты в холле кампуса': 'Students in the campus hall', 'Что умеет выпускник': 'What graduates can do',
    'Построить и защитить сеть': 'Build and protect a network', 'Настроить оборудование, доступы и VPN.': 'Set up equipment, access and a VPN.',
    'Заметить атаку': 'Spot an attack', 'Отличить сбой от взлома по журналам событий.': 'Tell a glitch from a break-in by reading event logs.',
    'Найти слабое место первым': 'Find the weak spot first', 'Проверить сайт по договору и закрыть дыру.': 'Test a website under contract and close the hole.',
    'Учебный план': 'Curriculum', 'Три курса, от основ до своего проекта.': 'Three years, from the basics to your own project.', '{n} курс': 'Year {n}',
    'Карьера': 'Careers', 'Кем работают выпускники.': 'Jobs our graduates do.', 'Партнёры, у которых проходят стажировки': 'Partners that host our internships',
    'CTF и достижения': 'CTF and achievements', 'CTF, или «захват флага», это турнир по кибербезопасности: команды решают задачи и ищут спрятанный ответ.': 'CTF, or “capture the flag”, is a cybersecurity tournament: teams solve tasks and look for a hidden answer.',
    'Команда колледжа на ICPC Kyrgyzstan 2026': 'The college team at ICPC Kyrgyzstan 2026',
    'Новости': 'News', 'Безопасность для всех': 'Safety for everyone', 'Три привычки, которые защищают от большинства мошенников.': 'Three habits that protect you from most scammers.',
    'Проверьте пароль': 'Test your password', 'Найди фишинговое письмо': 'Find the phishing email', 'Пять писем. Часть прислали мошенники.': 'Five emails. Some were sent by scammers.',
    'Частые вопросы': 'Common questions', 'Контакты': 'Contacts', 'Задайте вопрос': 'Ask a question', 'Или напишите, что хотите поступить.': 'Or tell us you want to apply.',

    /* Шапка, меню, подвал */
    'Что происходит в колледже.': 'What is happening at the college.', 'Адрес, карта, вопросы и ответы.': 'Address, map, questions and answers.', 'Другие новости': 'More news', 'Все новости': 'All news', 'Пройти квиз': 'Take the quiz', 'Дальше': 'Next',
    'Разделы': 'Sections', 'Открыть меню': 'Open menu', 'Закрыть меню': 'Close menu', 'Меню': 'Menu', 'Закрыть': 'Close', 'Язык': 'Language', 'Тёмная тема': 'Dark theme',
    'Фотографии и логотип: Engineering College. Письма в квизе вымышлены.': 'Photos and logo: Engineering College. The emails in the quiz are made up.',
    'Фильтр по категории': 'Filter by category', 'Все': 'All', 'Показано: {n}': 'Shown: {n}', 'Источник: {s}': 'Source: {s}', 'Instagram колледжа': 'the college’s Instagram',
    'Адрес': 'Address', 'Телефон': 'Phone', 'Почта': 'Email', 'Написать в чат': 'Send a message', 'Часы': 'Hours', 'Карта: {s}': 'Map: {s}', 'Открыть большую карту': 'Open a larger map',

    /* Форма */
    'Как вас зовут': 'Your name', 'Почта или телефон': 'Email or phone', 'Тема': 'Topic', 'Выберите тему': 'Choose a topic', 'Поступление': 'Admission', 'Учёба': 'Studies', 'Визит в колледж': 'Visiting the college', 'Партнёрство и практика': 'Partnership and internships', 'Другое': 'Other', 'Ваш вопрос': 'Your question',
    'Разрешаю использовать мои контакты, чтобы ответить на вопрос': 'You may use my contact details to answer my question', 'Отправить вопрос': 'Send question', 'Отправляем': 'Sending',
    'Напишите имя, хотя бы две буквы.': 'Enter your name, at least two letters.', 'В имени не должно быть цифр.': 'A name should not contain digits.',
    'Укажите почту или телефон, чтобы мы могли ответить.': 'Enter an email or phone number so we can reply.', 'Проверьте почту: нужен вид name@mail.com.': 'Check the email: it should look like name@mail.com.', 'Это не похоже ни на почту, ни на телефон.': 'This does not look like an email or a phone number.', 'В номере {n} цифр, а нужно не меньше 10.': 'The number has {n} digits, and at least 10 are needed.',
    'Выберите тему, так вопрос быстрее попадёт к нужному человеку.': 'Choose a topic so your question reaches the right person faster.', 'Опишите вопрос подробнее: ещё {n} симв.': 'Add a little more detail: {n} more characters.', 'Без согласия мы не можем принять обращение.': 'We cannot accept your question without your consent.',
    'Вопрос не отправился. Проверьте интернет и попробуйте ещё раз или напишите на {s}.': 'Your question was not sent. Check your connection and try again, or write to {s}.',
    'Ответим в рабочее время по указанному контакту.': 'We will reply during working hours using the contact you gave.', 'Остался один шаг: откройте WhatsApp, текст уже готов, и нажмите «Отправить».': 'One step left: open WhatsApp, where the text is ready, and press Send.',
    'Открыть WhatsApp': 'Open WhatsApp', 'Заполнить форму снова': 'Fill in the form again', '{s}, вопрос отправлен': '{s}, your question has been sent', '{s}, вопрос готов': '{s}, your question is ready',
    'Здравствуйте! Меня зовут {name}. Тема: {topic}. {text} Мой контакт: {contact}': 'Hello! My name is {name}. Topic: {topic}. {text} My contact: {contact}',

    /* Проверка пароля */
    'Введите пароль для проверки': 'Enter a password to test', 'Показать': 'Show', 'Скрыть': 'Hide', 'Слабый': 'Weak', 'Средний': 'Medium', 'Надёжный': 'Strong', 'Слабый пароль': 'Weak password', 'Средний пароль': 'Medium password', 'Надёжный пароль': 'Strong password', 'Придумать надёжный пароль': 'Create a strong password',
    'Пароль никуда не отправляется и не сохраняется: проверка идёт на вашем устройстве.': 'Your password is not sent or saved anywhere: the test runs on your device.',
    'Начните печатать, и шкала покажет, сколько продержится пароль. Настоящий вводить не обязательно, подойдёт похожий.': 'Start typing, and the scale will show how long the password would hold. No need to enter your real one, a similar one will do.',
    'Время подбора на мощном компьютере:': 'Time to crack on a powerful computer:', 'меньше секунды': 'less than a second', 'больше миллиона лет': 'more than a million years',
    'Добавьте длины: нужно хотя бы 12 символов, сейчас {n}': 'Make it longer: at least 12 characters are needed, now {n}', 'Длина хорошая, символов: {n}': 'Good length, characters: {n}', 'Уберите «{s}»: такие слова пробуют первыми': 'Remove “{s}”: words like this are tried first', 'Не ставьте подряд соседние клавиши, цифры или буквы алфавита': 'Avoid keys, digits or letters that come in a row', 'Повтор одного символа почти не усложняет пароль': 'Repeating one character adds almost nothing', 'Год легко найти в вашем профиле, замените его': 'A year is easy to find in your profile, replace it', 'Смешайте буквы, цифры и знаки или возьмите фразу из четырёх слов': 'Mix letters, digits and symbols, or use a phrase of four words', 'Разные виды символов на месте': 'Good mix of character types', 'Добавьте ещё одно случайное слово, и пароль станет надёжным': 'Add one more random word to make the password strong',

    /* Квиз */
    'Письмо {i} из {n}': 'Email {i} of {n}', 'Верно: {n}': 'Correct: {n}', 'Фишинг': 'Phishing', 'Настоящее': 'Genuine', 'Можно смахнуть письмо: влево фишинг, вправо настоящее': 'You can swipe the email: left for phishing, right for genuine',
    'Верно: это фишинг': 'Correct: this is phishing', 'Верно: письмо настоящее': 'Correct: the email is genuine', 'Не угадали: это фишинг': 'Not quite: this is phishing', 'Не угадали: письмо настоящее': 'Not quite: the email is genuine', 'Следующее письмо': 'Next email', 'Узнать результат': 'See my result',
    'Вас не провести': 'You can’t be fooled', 'Ни одной ошибки. Покажите квиз тем, кто чаще верит письмам.': 'Not a single mistake. Show the quiz to someone who trusts emails too easily.', 'Хороший глаз': 'Good eye', 'Основные приёмы вы видите. Осталось не спешить с похожими адресами.': 'You can see the main tricks. Just take your time with lookalike addresses.', 'Есть что потренировать': 'Worth some practice', 'Ошибиться здесь безопасно. Прочитайте советы и попробуйте ещё раз.': 'Mistakes are safe here. Read the tips and try again.',
    'На чём вы ошиблись': 'What you missed', 'Пройти ещё раз': 'Try again', 'Читать советы': 'Read the tips'
  }
};
