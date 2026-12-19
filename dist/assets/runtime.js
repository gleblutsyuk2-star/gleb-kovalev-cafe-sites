window.GK_WEB={"origin": "https://gleb-kovalev-cafe-sites.vercel.app", "urls": {"home": "/", "projects": "/projects/", "brief": "/brief/", "privacy": "/privacy/", "project-forge": "/projects/forge/", "project-peregovorka": "/projects/peregovorka/", "project-drivepro": "/projects/drivepro/", "project-chetverg": "/projects/chetverg/", "project-vkusnoe": "/projects/vkusnoe/", "websites": "/uslugi/sayty/", "bots": "/uslugi/boty/", "automation": "/uslugi/avtomatizatsiya/"}, "byPath": {"/": "home", "/projects/": "projects", "/brief/": "brief", "/privacy/": "privacy", "/projects/forge/": "project-forge", "/projects/peregovorka/": "project-peregovorka", "/projects/drivepro/": "project-drivepro", "/projects/chetverg/": "project-chetverg", "/projects/vkusnoe/": "project-vkusnoe", "/uslugi/sayty/": "websites", "/uslugi/boty/": "bots", "/uslugi/avtomatizatsiya/": "automation"}, "titles": {"home": "Глеб Ковалёв — сайты, боты и автоматизации", "projects": "Проекты — Глеб Ковалёв", "brief": "Бриф на проект — Глеб Ковалёв", "privacy": "Данные и формы — Глеб Ковалёв", "project-forge": "FORGE — многостраничный сайт · Глеб Ковалёв", "project-peregovorka": "Переговорка — сайт с меню · Глеб Ковалёв", "project-drivepro": "DrivePro — лендинг с расчётом цены · Глеб Ковалёв", "project-chetverg": "Четверг — лендинг · Глеб Ковалёв", "project-vkusnoe": "Вкусное место — сайт с бронированием · Глеб Ковалёв", "websites": "Сайты от 15 000 ₽ — Глеб Ковалёв", "bots": "Боты от 5 000 ₽ — Глеб Ковалёв", "automation": "Автоматизации от 5 000 ₽ — Глеб Ковалёв"}, "descriptions": {"home": "Сайты под ключ, боты для работы с клиентами и автоматизации с ИИ. Смотрите проекты, попробуйте демо и обсудите задачу напрямую с разработчиком.", "projects": "Пять концептов сайтов для бизнеса. Сравните интерфейсы на компьютере и телефоне, изучите выбор структуры и дизайна.", "brief": "Подготовьте описание сайта, бота или автоматизации за четыре шага. Сохраните ответы в файл или отправьте текст в Telegram.", "privacy": "Как устроены подготовка заявки, локальное сохранение черновика и интерактивные демонстрации.", "project-forge": "Строительная компания. Концепт для портфолио. С первого экрана можно перейти к услугам или сразу посмотреть построенные объекты. Для каждого направления сделал отдельную страницу.", "project-peregovorka": "Кофейня. Концепт для портфолио. Вынес меню и маршрут на первый экран. Атмосферу кофейни передал через фотографии интерьера и контрастную типографику.", "project-drivepro": "Автосервис. Концепт для портфолио. Разделил два сценария. Можно сразу записаться на диагностику или сначала узнать примерную стоимость ремонта.", "project-chetverg": "Кафе-пекарня. Концепт для портфолио. Оставил на первом экране два главных действия для гостя — посмотреть меню и найти пекарню.", "project-vkusnoe": "Городское кафе. Концепт для портфолио. Показал блюда крупным планом, а бронирование вынес в шапку, чтобы до него было легко добраться с телефона.", "websites": "От первого макета до запуска на вашем домене. Продумываю структуру, пишу тексты, делаю дизайн и вёрстку.", "bots": "Помогу принимать заявки, записывать клиентов и отвечать на вопросы в мессенджерах.", "automation": "Свяжу ваши сервисы, чтобы заявки попадали в нужное место без ручного переноса."}};
const gkInactive=document.getElementById('other-pages');gkInactive.replaceWith(gkInactive.content);
const GK_IMAGES={"forge-services": "/assets/forge-services.webp", "forge-projects": "/assets/forge-projects.webp", "forge-screen": "/assets/forge-screen.webp", "forge-mobile": "/assets/forge-mobile.webp", "peregovorka-s3": "/assets/peregovorka-s3.webp", "peregovorka-s5": "/assets/peregovorka-s5.webp", "peregovorka-screen": "/assets/peregovorka-screen.webp", "peregovorka-mobile": "/assets/peregovorka-mobile.webp", "drivepro-quiz-1": "/assets/drivepro-quiz-1.webp", "drivepro-booking": "/assets/drivepro-booking.webp", "drivepro-screen": "/assets/drivepro-screen.webp", "drivepro-mobile": "/assets/drivepro-mobile.webp", "chetverg-s2": "/assets/chetverg-s2.webp", "chetverg-s3": "/assets/chetverg-s3.webp", "chetverg-screen": "/assets/chetverg-screen.webp", "chetverg-mobile": "/assets/chetverg-mobile.webp", "vkusnoe-s1": "/assets/vkusnoe-s1.webp", "vkusnoe-s5": "/assets/vkusnoe-s5.webp", "vkusnoe-screen": "/assets/vkusnoe-screen.webp", "vkusnoe-mobile": "/assets/vkusnoe-mobile.webp"};
const GK_STILLS=["/assets/arrow-0.webp", "/assets/arrow-1.webp"];
const GK_SHIELD='/assets/shield.webp';
// Only bundled for the hosted version. The standalone preview never posts data.
window.GKDelivery = (() => {
  const q = (s, root=document) => root.querySelector(s);
  q('#delivery-info').textContent = 'Когда вы отправляете заявку, бриф или запрос на разбор, сайт передаёт заполненные поля и контакт для ответа мне в Telegram через бота. Контакт нужен, чтобы обсудить задачу. Не указывайте пароли или ключи доступа. При сбое можно отправить текст самостоятельно в личный чат.';
  function setup(form, reply, type) {
    const brief = type === 'brief', audit = type === 'audit';
    const trap = document.createElement('input');
    trap.name = 'website_confirm';
    trap.autocomplete = 'off';
    trap.tabIndex = -1;
    trap.hidden = true;
    form.append(trap);
    let button, version = 0, busy = false, delivered = '', deliveredAt = 0;
    if (brief) {
      q('#gkb-details-note').textContent = 'Оставьте контакт для ответа. Остальные поля по желанию.';
      const buttons = q('[data-gkb-step="3"] .gkf-actions',form);
      button = document.createElement('button');
      button.type = 'button';
      button.className = 'gkf-btn';
      button.id = 'gkb-send';
      button.textContent = 'Отправить бриф';
      buttons.prepend(button);
      q('#gkb-copy').className = 'gkf-link';
    } else if (audit) {
      const label = document.createElement('label');
      label.textContent = 'Контакт для ответа';
      reply = document.createElement('input');
      reply.id = 'audit-contact';
      reply.maxLength = 150;
      label.append(reply);
      q('.fineprint',form).before(label);
      q('button.cta',form).textContent = 'Запросить разбор →';
    } else {
      q('.gkc-intro p').textContent = 'Опишите задачу и оставьте контакт. Я уточню детали, предложу формат и назову стоимость.';
      q('#gkc-go').textContent = 'Отправить заявку';
    }
    const note = q(brief ? '[data-gkb-step="3"] .gkf-note' : audit ? '.fineprint' : '.gkf-note',form);
    const notice = 'При отправке я получу данные формы в Telegram.';
    if (!brief) note.textContent = notice;
    reply.required = true;
    reply.placeholder = '@ник, телефон или почта';
    reply.addEventListener('input', () => reply.setCustomValidity(''));
    function validContact(value) {
      const text = value.trim();
      const ok = /^(?:@?[a-zA-Z][a-zA-Z0-9_]{3,31}|[^\s@]+@[^\s@]+\.[^\s@]+|\+?[\d ()-]{7,26}|(?:https?:\/\/)?t\.me\/[a-zA-Z]\w{3,31}\/?)$/i.test(text);
      return ok && (!/^[\d ()+-]+$/.test(text) || text.replace(/\D/g,'').length >= 7);
    }
    function valid() {
      reply.setCustomValidity(validContact(reply.value) ? '' : 'Укажите ник в Telegram, телефон или почту для ответа.');
      return reply.reportValidity();
    }
    function reset() {
      version++;
      busy = false;
      if (brief) {
        note.textContent = notice;
        button.textContent = 'Отправить бриф';
        button.disabled = false;
        q('#gkb-result').removeAttribute('aria-busy');
      }
    }
    async function send(fields) {
      if (busy) return;
      const root = brief ? q('[data-gkb-step="3"]',form) : audit ? q('.audit-ready',form.parentElement) : q('#gkc-review');
      const info = brief ? note : q(audit ? 'p' : '.gkf-note',root);
      const text = q('textarea', root);
      const edit = brief ? null : q(audit ? '.helper-back' : '#gkc-edit',root);
      const copy = q(brief ? '#gkb-copy' : audit ? 'button.cta' : '#gkc-copy',root);
      const alt = q('a',root);
      const status = q(brief ? '#gkb-status' : audit ? 'p:last-of-type' : '#gkc-status',root);
      const payload = JSON.stringify({type, ...fields, reply:reply.value.trim(), website:trap.value});
      const current = ++version;
      busy = true;
      status.textContent = '';
      info.setAttribute('role','status');
      info.tabIndex = -1;
      info.textContent = 'Отправляю в Telegram…';
      text.setAttribute('aria-busy','true');
      if (edit) edit.disabled = true;
      if (button) { button.disabled = true; button.textContent = 'Отправляю…'; }
      if (!brief) copy.hidden = alt.hidden = true;
      info.focus({preventScroll:true});
      if (info.getBoundingClientRect().bottom > innerHeight || info.getBoundingClientRect().top < 0) info.scrollIntoView({block:'center'});
      let ok = delivered === payload && Date.now() - deliveredAt < 60000, limited = false, unavailable = false;
      if (!ok) {
        try {
          const res = await fetch('/api/lead/', {
            method:'POST', headers:{'Content-Type':'application/json','X-GK-Form':'1'},
            body:payload, credentials:'omit', mode:'same-origin', signal:AbortSignal.timeout(14000)
          });
          limited = res.status === 429;
          unavailable = [404,405,501,503].includes(res.status);
          ok = res.ok && (await res.json()).ok === true;
        } catch { /* No delivery confirmation. Keep the original text. */ }
      }
      if (ok) { delivered = payload; deliveredAt = Date.now(); }
      if (current !== version || !root.isConnected) return;
      busy = false;
      text.removeAttribute('aria-busy');
      if (edit) edit.disabled = false;
      if (button) {
        button.disabled = ok;
        button.textContent = ok ? 'Отправлено' : 'Повторить отправку';
      }
      if (ok) {
        info.textContent = (brief ? 'Бриф отправлен.' : audit ? 'Запрос на разбор отправлен.' : 'Заявка отправлена.') + ' Я свяжусь с вами по указанному контакту.';
        if (edit) edit.textContent = 'Изменить сообщение';
      } else {
        const reason = limited ? 'Слишком много попыток. Попробуйте позже.' : unavailable ? 'Автоматическая отправка сейчас недоступна.' : 'Получить подтверждение отправки не удалось.';
        info.textContent = reason + ' Текст сохранён на экране. Можно скопировать его и отправить мне в Telegram.';
        if (edit) edit.textContent = '← Вернуться к форме';
        copy.hidden = alt.hidden = false;
      }
    }
    return {valid,validContact,send,reset,button,reply};
  }
  return {setup};
})();

;;(function () {
  'use strict';
  const id = key => document.getElementById(key);
  const c = key => id('gkc-' + key);
  const b = key => id('gkb-' + key);
  const delivery = window.GKDelivery;
  const contact = delivery?.setup(c('form'), c('reply'), 'contact');
  const full = delivery?.setup(b('form'), b('reply'), 'brief');
  const field = (name, value) => value.trim() ? name + ' — ' + value.trim() : '';
  const lines = items => items.filter(Boolean).join('\n');

  async function copy(scope) {
    const source = scope('result');
    try {
      await navigator.clipboard.writeText(source.value);
      scope('status').textContent = 'Скопировано. Вставьте текст в чат.';
    } catch {
      source.focus();
      source.select();
      source.setSelectionRange(0, source.value.length);
      scope('status').textContent = 'Текст выделен. Скопируйте его вручную.';
    }
  }

  function taskOK(box) {
    box.setCustomValidity(box.value.trim() ? '' : 'Расскажите в нескольких словах о задаче.');
    return box.reportValidity();
  }
  for (const scope of [b, c]) {
    scope('copy').onclick = () => copy(scope);
    scope('task').addEventListener('input', () => scope('task').setCustomValidity(''));
  }

  c('form').addEventListener('submit', event => {
    event.preventDefault();
    if (!taskOK(c('task'))) return;
    if (contact && !contact.valid()) return;
    const name = c('name').value.trim();
    c('result').value = lines(['Здравствуйте!' + (name ? ' Меня зовут ' + name + '.' : ''), c('task').value.trim(), field('Связь', c('reply').value)]);
    c('form').hidden = true;
    c('review').hidden = false;
    c('status').textContent = '';
    if (contact) contact.send({name, task:c('task').value.trim()});
    else c('copy').focus();
  });
  c('edit').onclick = () => {
    contact?.reset();
    c('review').hidden = true;
    c('form').hidden = false;
    c('task').focus();
  };
  c('form').querySelector('a').addEventListener('click', () => {
    if (!c('task').value.trim()) return;
    if (!b('task').value.trim() || b('task').value === state.variants[state.type].preset) {
      b('task').value = c('task').value.trim();
      delete state.variants[state.type].preset;
      for (const k of globalFields) if (!b(k).value.trim()) b(k).value = c(k).value.trim();
      go(0);
    }
  });

  const directions = {
    site: {
      title: 'Сайт', topic: 'Каким будет сайт?', format: 'Формат сайта',
      options: ['Лендинг', 'Сайт компании', 'Каталог или магазин', 'Портфолио', 'Веб-приложение', 'Редизайн'],
      question: 'Для кого сайт и что на нём нужно сделать?',
      example: 'Клиенты студии смогут выбрать мастера и записаться на приём.',
      extra: 'Что уже готово?', hint: 'Тексты, фото, ссылка на текущий сайт'
    },
    bot: {
      title: 'Бот', topic: 'Как поможет бот?', format: 'Тип бота',
      options: ['Бот для заявок', 'Запись и бронирование', 'Бот с ИИ', 'Telegram Mini App', 'Другой сценарий'],
      question: 'Как будет выглядеть диалог?',
      example: 'Гость выбирает услугу, оставляет телефон, я получаю заявку.',
      extra: 'Куда подключить бота?', hint: 'Telegram, CRM, календарь'
    },
    auto: {
      title: 'Автоматизация', topic: 'Что упростим?', format: 'Процесс',
      options: ['Связать сервисы', 'Разбирать заявки с ИИ', 'Переносить данные в CRM', 'Обрабатывать документы', 'Создать ИИ-помощника', 'Другой процесс'],
      question: 'Что сейчас приходится делать вручную?',
      example: 'Собираю заявки с сайта, переношу их в таблицу и пишу менеджеру.',
      extra: 'Какие сервисы используете?', hint: 'Форма на сайте, таблица, CRM'
    }
  };
  const aliases = {'Каталог с заказом':'Каталог или магазин','Связка сервисов':'Связать сервисы','Автоматизация с ИИ':'Разбирать заявки с ИИ'};
  const key = 'gk:brief:v1';
  const blank = () => ({type:'site', step:0, variants:{site:{}, bot:{}, auto:{}}});
  const currentFields = ['kind', 'task', 'extra', 'date', 'budget'];
  const globalFields = ['name', 'reply'];
  const steps = [...id('brief').querySelectorAll('[data-gkb-step]')];
  const buttons = [...id('brief').querySelectorAll('.gkb-steps button')];
  const radios = [...id('brief').querySelectorAll('input[name="gkb-type"]')];
  const known = type => Object.prototype.hasOwnProperty.call(directions, type);
  let state = blank();

  function storageStatus(status, clearable) {
    if (b('save-text').textContent !== status) b('save-text').textContent = status;
    b('clear').hidden = !clearable;
  }
  function record() {
    const saved = state.variants[state.type];
    for (const k of currentFields) saved[k] = b(k).value;
    for (const k of globalFields) state[k] = b(k).value;
    try {
      localStorage.setItem(key, JSON.stringify(state));
      storageStatus('Черновик сохранён в этом браузере.', true);
    } catch {
      storageStatus('Ответы доступны до перезагрузки страницы.', true);
    }
  }
  function load() {
    let source;
    try { source = JSON.parse(localStorage.getItem(key)); }
    catch {
      storageStatus('Ответы доступны до перезагрузки страницы.', false);
      return;
    }
    if (!source || !known(source.type)) return;
    state.type = source.type;
    const restore = (src, dest, list) => {
      for (const k of list) {
        if (typeof src?.[k] === 'string') dest[k] = src[k].slice(0, b(k).maxLength > 0 ? b(k).maxLength : 80);
      }
    };
    for (const type of Object.keys(directions)) {
      const saved = state.variants[type];
      restore(source.variants?.[type], saved, currentFields);
      if (saved.task && saved.task === source.variants[type].preset) {
        // Repair an older, unchanged suggestion if its dropdown was edited before this update.
        const match = /^Меня интересует «(.+)»\.$/.exec(saved.task);
        if (match && directions[type].options.includes(saved.kind) && (aliases[match[1]] || match[1]) !== saved.kind) {
          saved.task = 'Меня интересует «' + saved.kind + '».';
        }
        saved.preset = saved.task;
      }
    }
    restore(source, state, globalFields);
    if ([1,2,3].includes(source.step)) state.step = source.step;
    if (state.step > 1 && !state.variants[state.type].task?.trim()) state.step = 1;
    if (full && state.step === 3 && !full.validContact(state.reply || '')) state.step = 2;
    storageStatus('Черновик восстановлен из этого браузера.', true);
  }
  function fill() {
    const d = directions[state.type], saved = state.variants[state.type];
    for (const radio of radios) radio.checked = radio.value === state.type;
    b('topic').textContent = d.topic;
    b('kind-label').textContent = d.format;
    b('kind').replaceChildren(...['Нужна рекомендация', ...d.options].map(title => new Option(title, title)));
    b('task-label').textContent = d.question;
    b('task').placeholder = d.example;
    b('task').setCustomValidity('');
    b('extra-label').textContent = d.extra + ' (по желанию)';
    b('extra').placeholder = d.hint;
    for (const k of currentFields) b(k).value = saved[k] || '';
    if (b('kind').selectedIndex < 0) b('kind').selectedIndex = 0;
    for (const k of globalFields) b(k).value = state[k] || '';
  }
  function render(moveFocus) {
    const step = state.step;
    const d = directions[state.type];
    steps.forEach((element, index) => {
      element.hidden = index !== step;
      buttons[index].disabled = index > step;
      if (step === index) buttons[index].setAttribute('aria-current', 'step');
      else buttons[index].removeAttribute('aria-current');
    });
    full?.reset();
    b('status').textContent = '';
    b('ask').hidden = true;
    b('progress').textContent = 'Шаг ' + (step + 1) + ' из 4';
    b('form').style.setProperty('--gkb-progress', (step + 1) * 25 + '%');
    b('next').textContent = step === 2 ? 'Проверить →' : 'Далее →';
    b('next').hidden = step === 3;
    b('download').hidden = step !== 3;
    b('back').hidden = step === 0;
    if (step === 3) {
      b('result').value = lines([
        'Здравствуйте! Хочу обсудить проект.', d.title + ' · ' + b('kind').value,
        field('Задача', detail()), field(d.extra, b('extra').value),
        field('Бюджет', b('budget').value), field('Срок запуска', b('date').value),
        field('Имя', b('name').value), field('Связь', b('reply').value)
      ]);
    }
    if (moveFocus) {
      const title = steps[step].querySelector('h3');
      title.focus({preventScroll:true});
      const box = b('form').getBoundingClientRect();
      if (box.top < 56 || title.getBoundingClientRect().bottom > innerHeight * .55) {
        b('form').scrollIntoView({block:'start'});
      }
    }
  }
  function detail() {
    const task = b('task').value.trim();
    return task === 'Меня интересует «' + b('kind').value + '».' ? '' : task;
  }
  function go(step) {
    state.step = step;
    record();
    render(true);
  }
  function choose(type) {
    state.type = type;
    state.step = 0;
    fill();
    record();
    render(false);
  }

  b('form').addEventListener('input', event => {
    if (event.target.name === 'gkb-type') return choose(event.target.value);
    const saved = state.variants[state.type];
    if (event.target === b('task')) delete saved.preset;
    if (event.target === b('kind') && saved.preset && saved.preset === b('task').value) {
      const line = b('kind').selectedIndex ? 'Меня интересует «' + b('kind').value + '».' : '';
      b('task').value = line;
      b('task').setCustomValidity('');
      saved.preset = line;
    }
    record();
  });
  b('form').addEventListener('submit', event => {
    event.preventDefault();
    if (state.step === 1 && !taskOK(b('task'))) return;
    if (state.step === 2 && full && !full.valid()) return;
    if (state.step < 3) go(state.step + 1);
  });
  b('back').onclick = () => { if (state.step > 0) go(state.step - 1); };
  if (full) full.button.onclick = () => full.send({
    task:b('task').value.trim(), direction:directions[state.type].title, format:b('kind').value,
    extra:b('extra').value.trim(), date:b('date').value.trim(), budget:b('budget').value.trim(),
    name:b('name').value.trim()
  });
  buttons.forEach((button, index) => button.onclick = () => { if (index <= state.step) go(index); });
  b('download').onclick = () => {
    const link = document.createElement('a');
    link.download = 'GK-brief-' + state.type + '.txt';
    const url = URL.createObjectURL(new Blob(['\uFEFF', b('result').value], {type:'text/plain;charset=utf-8'}));
    link.href = url;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  };
  b('clear').onclick = () => {
    b('ask').hidden = false;
    b('cancel').focus();
  };
  b('cancel').onclick = () => {
    b('ask').hidden = true;
    b('clear').focus();
  };
  b('confirm').onclick = () => {
    let message = 'Черновик удалён.';
    try { localStorage.removeItem(key); }
    catch { message = 'Ответы очищены на странице. Хранилище браузера недоступно.'; }
    state = blank();
    fill();
    b('result').value = '';
    render(true);
    storageStatus(message, false);
  };

  load();
  fill();
  render(false);
  window.gkBriefStart = (type,idea) => {
    if (!known(type)) return;
    choose(type);
    if (!idea) return;
    const task = b('task');
    const example = idea.startsWith('Сайт по примеру');
    const line = example ? idea.replace(/^Сайт/, 'Хочу сайт') + '.' : 'Меня интересует «' + idea + '».';
    const format = aliases[idea] || idea;
    // Replace a previous preset only while the visitor has not edited it.
    const saved=state.variants[type];
    if (!task.value.trim() || task.value === saved.preset){
      task.value = line;
      saved.preset = line;
    }
    if ([...b('kind').options].some(opt => opt.value === format)) b('kind').value = format;
    else if(example)b('kind').selectedIndex=0;
    record();
  };
})();

;(()=>{
'use strict';
const q=(sel,from=document)=>from.querySelector(sel), many=(sel,from=document)=>[...from.querySelectorAll(sel)];
const mast=q('.mast'), menu=q('#menu'),  front=q('#home'), art=q('.a .art'), motion=q('#motion'), dot=q('#cursor');
const reduced=matchMedia('(prefers-reduced-motion: reduce)'), fine=matchMedia('(hover:hover) and (pointer:fine)');
let quiet=reduced.matches,fx,visible=false,menuOpen=false,previous=0,active,scrollY0=0,skipUntil=0,visObserver;
let wake=0,tx=0,ty=0,cx=0,cy=0;
for(const el of many('[data-img]'))el.src=GK_IMAGES[el.dataset.img];
function still(){art.style.backgroundImage='url("'+GK_STILLS[innerWidth<741?1:0]+'")'}
function refreshMotion(){
 document.body.classList.toggle('paused',quiet);
 motion.setAttribute('aria-pressed',String(!quiet));motion.textContent=quiet?'Включить анимацию':'Отключить анимацию';
 if(quiet){hideDot();art.style.removeProperty('--drift');many('.awaiting').forEach(el=>el.classList.remove('awaiting'))}
 if(!fx&&!quiet&&visible){
  try{fx=mountArt(q('.hero.a'),0,true)}catch{}
  if(fx){art.style.backgroundImage='none';q('canvas',art).addEventListener('webglcontextlost',()=>{fx.pause(true);still()})}
 }
 if(fx)fx.pause(Boolean(quiet||!visible||document.hidden||q('dialog[open]')));document.dispatchEvent(new Event('gk-motion'))
}
document.addEventListener('gk-modal',()=>{hideDot();refreshMotion()});
still();addEventListener('resize',()=>{if(!fx)still()});
new IntersectionObserver(([e])=>{visible=e.isIntersecting;refreshMotion()}).observe(art);
motion.onclick=()=>{quiet=!quiet;refreshMotion()};
document.addEventListener('visibilitychange',refreshMotion);
reduced.addEventListener('change',()=>{quiet=reduced.matches;refreshMotion()});
function hideDot(){dot.style.display='none';cancelAnimationFrame(wake);wake=0}
function chase(){
 cx+=(tx-cx)*.44;cy+=(ty-cy)*.44;
 dot.style.transform='translate3d('+cx+'px,'+cy+'px,0)';
 wake=(Math.abs(tx-cx)+Math.abs(ty-cy)>.6)?requestAnimationFrame(chase):0;
}
document.addEventListener('pointermove',ev=>{
 if(quiet||!fine.matches||q('dialog[open]')||ev.pointerType!=='mouse'||ev.target.closest('form,input,textarea,select,.gkf,button,a,summary')){hideDot();return}
 tx=ev.clientX+12;ty=ev.clientY+12;
 if(dot.style.display!=='block'){cx=tx;cy=ty;dot.style.display='block'}
 if(!wake)chase();
});
document.addEventListener('pointerleave',hideDot);window.addEventListener('blur',hideDot);
function toggle(on){
 menuOpen=on;mast.classList.toggle('open',on);menu.setAttribute('aria-expanded',String(on));menu.setAttribute('aria-label',on?'Закрыть меню':'Открыть меню');
}
menu.onclick=()=>toggle(!menuOpen);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menuOpen){toggle(false);menu.focus()}});
function updateBar(){
 const h=scrollY, floating=h>mast.parentElement.offsetHeight+55;
 mast.classList.toggle('floats',floating);
 if(!floating)mast.classList.remove('gone');
 else if(!menuOpen&&Math.abs(h-previous)>3)mast.classList.toggle('gone',h>previous||performance.now()<skipUntil);
 if(!quiet&&visible&&innerWidth>740)art.style.setProperty('--drift',Math.min(h*.11,115)+'px');
 if(Math.abs(h-previous)>3)previous=h;
}
addEventListener('scroll',updateBar,{passive:true});
function showPage(){
 const route=window.GK_WEB;
 const id=location.hash.slice(1)||route?.byPath[location.pathname]||'home';
 let aim=document.getElementById(id);
 if(!aim||!aim.closest('[data-page]'))aim=front;
 const page=aim.closest('[data-page]');
 many('dialog[open]').forEach(n=>n.close());toggle(false);hideDot();
 if(page!==active){
  many('[data-page]').forEach(p=>p.hidden=p!==page);
  if(active&&!quiet&&page!==front&&page.animate)page.animate([{opacity:.55,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:320,easing:'cubic-bezier(.22,1,.36,1)'});
  active=page;
 }
 const title=q('h2,h1',page);
 document.title=route?.titles[page.id]||(page===front?'Глеб Ковалёв — сайты, боты и автоматизации':(title?title.innerText.replace(/\s+/g,' ').replace(/\.$/,''):'Проекты')+' · Глеб Ковалёв');
 if(route){
  q('[name=description]').content=route.descriptions[page.id];
  q('[rel=canonical]').href=route.origin+route.urls[page.id];
  q('[property="og:title"]').content=document.title;
  q('[property="og:description"]').content=route.descriptions[page.id];
  q('[property="og:url"]').content=route.origin+route.urls[page.id];
 }
 const dest=page===aim?0:aim.getBoundingClientRect().top+scrollY;
 skipUntil=performance.now()+180;
 if(location.hash||route&&page!==front){
  aim.setAttribute('tabindex','-1');aim.focus({preventScroll:true});
 }
 scrollTo(0,dest);updateBar();
 if(dest>150)mast.classList.add('gone');
 if(page===front&&aim!==front)many('.awaiting',aim).forEach(n=>n.classList.remove('awaiting'));
 refreshMotion();
}
history.scrollRestoration='manual';
addEventListener(window.GK_WEB?'popstate':'hashchange',showPage);
q('#up').onclick=()=>{if(active===front&&location.hash!=='#home')location.hash='home';else scrollTo({top:0,behavior:quiet?'instant':'smooth'})};
document.addEventListener('click',ev=>{
 const el=ev.target;
 if(!menu.contains(el))toggle(false);
 const start=el.closest('[data-start]');if(start)window.gkBriefStart(start.dataset.start,start.dataset.idea);
 const a=el.closest('a[href^="#"],a[data-jump]');
 if(a){
  if(ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey)return;
  many('dialog[open]').forEach(n=>n.close());
  if(window.GK_WEB){
   ev.preventDefault();
   const path=a.dataset.jump?a.getAttribute('href'):window.GK_WEB.urls[a.hash.slice(1)]||'/'+a.hash;
   if(path!==location.pathname+location.hash)history.pushState({},'',path);
   showPage();return
  }
  if(a.hash===location.hash){ev.preventDefault();showPage()}
  return
 }
 const sw=el.closest('[data-view]');
 if(sw){
  const show=sw.closest('.show');
  show.dataset.device=sw.dataset.view;
  many('[data-view]',show).forEach(b=>b.setAttribute('aria-pressed',String(b===sw)));
  if(show.getBoundingClientRect().bottom>innerHeight-8||show.getBoundingClientRect().top<0)show.scrollIntoView({block:'center'});
 }
 const filter=el.closest('[data-filter]');
 if(filter&&filter.tagName==='BUTTON'){
  const group=filter.dataset.filter;
  many('.filters button').forEach(b=>b.setAttribute('aria-pressed',String(b===filter)));
  q('.grid').dataset.filter=group;
  many('.tile').forEach(tile=>tile.hidden=group!=='all'&&tile.dataset.group!==group);
 }
});
if(!quiet){
 visObserver=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(e.isIntersecting){e.target.classList.remove('awaiting');e.target.classList.add('arriving');visObserver.unobserve(e.target)}
 }),{rootMargin:'0px 0px 35px 0px'});
 many('[data-enter]').forEach(el=>{el.classList.add('awaiting');visObserver.observe(el)})
}
showPage();
document.fonts.ready.then(()=>{if(location.hash&&scrollY<100)showPage()});
})();

;(()=>{
'use strict';
const q=(s,p=document)=>p.querySelector(s),all=(s,p=document)=>Array.from(p.querySelectorAll(s));
const quiet=()=>document.body.classList.contains('paused');
const ready=()=>document.body.classList.remove('is-loading');
if(document.readyState==='complete')ready();else addEventListener('load',ready,{once:true});
const modalChange=()=>document.dispatchEvent(new Event('gk-modal'));
const helper=q('#helper'),body=q('#helper-body'),viewer=q('#viewer'),track=q('#viewer-scroll');
for(const dialog of [helper,viewer]){
 dialog.addEventListener('close',modalChange);
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
}
function show(dialog){
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0; modalChange();
}
q('#leave-helper').onclick=()=>helper.close();
q('#viewer button').onclick=()=>viewer.close();
viewer.addEventListener('close',()=>track.replaceChildren());
function expand(btn){
 const id=btn.dataset.enlarge,page=q('#project-'+id);
 const phone=btn.closest('.show')?.dataset.device==='mobile';
 const views=all(phone?'.preview .mobile':'.preview .reel img',page);
 q('.viewer-bar b').textContent=q('h1,h2',page).textContent.replace(/\.$/,'')+'  ·  '+(phone?'Телефон':'Компьютер');
 track.replaceChildren(...views.map(img=>{const c=new Image();c.src=img.src;c.alt=img.alt;return c}));
 viewer.classList.toggle('phone',phone);
 show(viewer);
 const frame=Number(btn.dataset.frame||0);
 const jump=()=>{if(viewer.open&&track.children[frame])track.scrollTop=track.children[frame].offsetTop-track.firstElementChild.offsetTop};
 jump(); Promise.all(all('img',track).map(img=>img.decode())).then(jump).catch(()=>{});
}
function focusHeading(){
 const title=q('#helper-heading');
 title.tabIndex=-1;title.focus({preventScroll:true});helper.scrollTop=0
}
function populate(head,hint){
 body.innerHTML='<small></small><h3 id="helper-heading"></h3>';
 q('small',body).textContent=hint;q('h3',body).textContent=head;show(helper);focusHeading();
}
function el(type,word,cls=''){
 const e=document.createElement(type);e.textContent=word;e.className=cls;
 if(type==='button')e.type='button';
 return e
}
const catalog={
 landing:['site','Лендинг','15 000','Одна страница покажет предложение и приведёт посетителя к форме заявки.'],
 company:['site','Сайт компании','30 000','Разделим направления по страницам, добавим примеры работ и понятную навигацию.'],
 shop:['site','Каталог с заказом','50 000','Покупатель сможет сравнить товары, открыть карточку и оформить заказ.'],
 bot:['bot','Бот для заявок','5 000','Бот покажет варианты, соберёт контакты и передаст вам заявку.'],
 aiBot:['bot','Бот с ИИ','10 000','Соберу ответы на частые вопросы по вашим материалам и настрою передачу диалога человеку.'],
 mini:['bot','Telegram Mini App','20 000','Внутри Telegram можно будет выбрать услугу и оставить заявку через привычный интерфейс.'],
 simple:['auto','Связка сервисов','5 000','Свяжу два сервиса, чтобы вы не переносили данные вручную.'],
 ai:['auto','Автоматизация с ИИ','10 000','Настрою разбор входящих сообщений и распределение по темам.'],
 update:['site','Редизайн сайта',null,'Посмотрю текущий сайт, выделю проблемы и предложу план обновления нужных страниц.']
};
const paths=[
 ['Привлекать больше клиентов','Что хотите представить?',[['Одну услугу или продукт','landing'],['Несколько направлений','company'],['Товары с возможностью заказа','shop']]],
 ['Автоматизировать запись','Как удобнее записывать клиентов?',[['Короткая анкета в чате','bot'],['Собственный интерфейс в Telegram','mini']]],
 ['Сократить ручную работу','Что отнимает больше времени?',[['Перенос данных между сервисами','simple'],['Сортировка писем и заявок','ai'],['Ответы на одни и те же вопросы','aiBot']]],
 ['Обновить существующий сайт','Что нужно изменить?',[['Дизайн или удобство страниц','update'],['Полностью заменить лендинг','landing'],['Создать новый сайт компании','company']]],
 ['Внедрить ИИ в бизнес','Кому нужен помощник?',[['Клиентам для ответов на вопросы','aiBot'],['Команде для разбора обращений','ai']]]
];
function answers(list,fn){
 const box=el('div','','answer-list');
 list.forEach(([text],i)=>{const a=el('button',text);a.append(el('span','→'));a.onclick=()=>fn(i);box.append(a)});
 body.append(box)
}
function back(text,fn){
 const btn=el('button',text,'helper-back');btn.onclick=fn;body.append(btn)
}
function quiz(i,k){
 if(i===undefined){
  populate('Что хотите улучшить?','Подбор решения · 1 из 2');answers(paths,n=>quiz(n));return
 }
 const [,question,opts]=paths[i];
 if(k===undefined){
  populate(question,'Подбор решения · 2 из 2');answers(opts,n=>quiz(i,n));back('← Назад',()=>quiz());return
 }
 const [key,title,amount,desc]=catalog[opts[k][1]];
 populate(title,'Моя рекомендация');
 body.append(el('b',amount?'от '+amount+' ₽':'Оценю после разбора','quote'),el('p',desc),el('p','Зафиксируем цену и срок после обсуждения.','fineprint'));
 const next=el('a','Перейти к брифу →','cta');
 next.href='#brief';next.dataset.start=key;next.dataset.idea=title;
 if(amount)body.append(next);
 else{
  const req=el('button','Запросить бесплатный разбор →','cta');req.onclick=audit;body.append(req)
 }
 back('Изменить ответы',()=>quiz(i));
}
function audit(){
 populate('Бесплатный разбор сайта','Три рекомендации');
 body.insertAdjacentHTML('beforeend','<p>Посмотрю первый экран, навигацию и путь до заявки. Подскажу, какие три изменения стоит сделать в первую очередь.</p><form id="audit-form"><label>Адрес сайта<input id="audit-url" placeholder="example.ru" inputmode="url" required maxlength="380" autocomplete="off"></label><label>Что важно проверить? <span>По желанию</span><textarea rows="2" placeholder="Например, гости не находят меню" maxlength="400"></textarea></label><p class="fineprint">Подготовлю текст для отправки в Telegram.</p><button class="cta" type="submit">Подготовить сообщение →</button></form>');
 const box=q('#audit-form'),url=q('input',box),note=q('textarea',box);
 const auditDelivery=window.GKDelivery?.setup(box,null,'audit');
 url.oninput=()=>url.setCustomValidity('');
 box.onsubmit=e=>{
  e.preventDefault();let link;
  try{
   const input=url.value.trim();
   link=new URL(/^[a-z][a-z0-9+.-]*:/i.test(input)?input:'https://'+input);
   if(!['http:','https:'].includes(link.protocol)||!link.hostname.includes('.')||link.username||link.password||!link.hostname.split('.').every(Boolean))throw Error();
  }catch{url.setCustomValidity('Введите адрес сайта, например example.ru');url.reportValidity();return}
  if(auditDelivery&&!auditDelivery.valid())return;
  const msg=['Здравствуйте! Хочу получить бесплатный разбор сайта.',link.href,note.value.trim(),auditDelivery?'Связь — '+auditDelivery.reply.value.trim():''].filter(Boolean).join('\n');
  box.hidden=true;
  const panel=el('div','','audit-ready');
  panel.innerHTML='<textarea aria-label="Готовое сообщение" rows="4" readonly></textarea><p>Скопируйте сообщение, вставьте его в чат и отправьте мне.</p><button type="button" class="cta">Скопировать</button> <a class="out" target="_blank" rel="noopener" href="https://t.me/kovalev_gl">Открыть Telegram ↗</a><p role="status"></p>';
  const result=q('textarea',panel);result.value=msg;
  const copy=q('button',panel);
  copy.onclick=async()=>{try{await navigator.clipboard.writeText(msg);q('[role=status]',panel).textContent='Скопировано. Теперь отправьте текст в чате.'}catch{result.focus();result.select();q('[role=status]',panel).textContent='Текст выделен. Скопируйте его вручную.'}};
  body.append(panel);
  const edit=el('button','← Изменить','helper-back');edit.onclick=()=>{auditDelivery?.reset();panel.remove();box.hidden=false;url.focus()};panel.append(edit);
  if(auditDelivery)auditDelivery.send({url:link.href,task:note.value.trim()});
  else copy.focus();
 }
}
document.addEventListener('click',e=>{
 const target=e.target;
 if(target.closest('[data-quiz]'))quiz();
 if(target.closest('[data-audit]'))audit();
 const big=target.closest('[data-enlarge]');if(big)expand(big);
 const tab=target.closest('[data-mode],[data-demo]');
 if(tab)setMode(tab.dataset.mode||tab.dataset.demo);
});
const flow=q('#flow'),chat=q('#bot-example'),section=q('#playground');
const inputExamples=['Хочу записаться на пробное занятие в субботу.','Нужен расчёт стоимости сайта с каталогом и доставкой.','Не получается войти в личный кабинет.'];
let order=0,mode='auto',job;
const cancel=()=>{clearTimeout(job);job=undefined};
function setMode(key){
 mode=key;
 all('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===key)));
 chat.hidden=key!=='bot';flow.hidden=!chat.hidden;
 q('.demo-info [data-start]').dataset.start=key;
 q('.demo-info [data-start]').dataset.idea=key==='bot'?'Запись и бронирование':'Автоматизация с ИИ';
 q('#play-heading').textContent=key==='bot'?'Запись через Telegram':'От заявки до уведомления';
 q('#play-intro').textContent=key==='bot'?'Выберите тему и время. Бот уточнит детали и покажет, что увидит клиент.':'Заполните тестовую форму и посмотрите, как обращение попадает в CRM и Telegram.';
 if(key==='bot'){cancel();botRun()}else formStep()
}
function botRun(){
 chat.replaceChildren();chat.className='sim';
 const say=(s,c)=>chat.append(el('p',s,c));
 const prompt=(list,f)=>{
  const choices=el('div','','choice-box');
  list.forEach(text=>{const button=el('button',text,'pick');button.onclick=()=>{
   choices.remove();say(text,'mine');f(text);q('button',chat)?.focus({preventScroll:true})
  };choices.append(button)});chat.append(choices)
 };
 say('На какую консультацию вас записать?');
 prompt(['Сайт','Чат-бот','Автоматизация'],service=>{
  say('Завтра свободны три окна. Время московское.');
  prompt(['11:00','14:30','17:00'],time=>{
   say(service+' · Завтра в '+time+'. Всё верно?');
   prompt(['Подтвердить','Выбрать заново'],choice=>{
    if(choice!=='Подтвердить')return botRun();
    say('Готово! Клиент увидел бы подтверждение на '+time+'. В этом демо реальной записи нет.','result');
    const again=el('button','Начать заново','soft-button');again.onclick=botRun;chat.append(again)
   })
  })
 })
}
function formStep(index=0){
 cancel();
 flow.innerHTML='<div class="flow-label"><b>Форма на сайте</b><span>01 / 04</span></div><form><label>Имя<input required maxlength="40" value="Саша" autocomplete="off"></label><label>Заявка<textarea required rows="3" maxlength="260"></textarea></label><div class="flow-actions"><button type="submit" class="cta">Запустить демо →</button><button type="button" class="soft-button">Другой пример</button></div></form>';
 const name=q('input',flow),text=q('textarea',flow);text.value=inputExamples[index];
 q('.soft-button',flow).onclick=()=>{index=(index+1)%inputExamples.length;text.value=inputExamples[index];text.setCustomValidity('')};
 [name,text].forEach(field=>field.oninput=()=>field.setCustomValidity(''));
 q('form',flow).onsubmit=e=>{
  e.preventDefault();
  for(const field of [name,text])if(!field.value.trim()){field.setCustomValidity('Заполните поле для демо');field.reportValidity();return}
  const msg=text.value.trim(),person=name.value.trim();
  const [topic,owner]=/войти|ошиб|не работа|проблем|помог|доступ/i.test(msg)?['Поддержка','Специалист поддержки']:/запис|брон|встреч|приём|занят/i.test(msg)?['Запись','Администратор']:/цен|стоим|заказ|рас[чс]|куп|сайт|разработ/i.test(msg)?['Расчёт стоимости','Менеджер по продажам']:['Уточнить задачу','Менеджер'];
  const n=String(++order).padStart(3,'0');
  const data={msg,person,topic,owner,n};
  stage(1,data)
 }
}
function stage(step,d){
 cancel();
 const titles=['Форма','Разбор с ИИ','Карточка в CRM','Уведомление в Telegram'];
 flow.replaceChildren();
 const label=el('div','','flow-label');label.append(el('b',titles[step]),el('span','0'+(step+1)+' / 04'));
 const meter=el('div','','meter');for(let i=0;i<4;i++)meter.append(el('span','',i<=step?'done':''));
 const status=el('div','','pipeline step-'+step);status.setAttribute('role','status');
 const buttons=el('div','','flow-actions');
 const row=(k,v)=>{const line=el('div','','crm-row');line.append(el('span',k),el('b',v));status.append(line)};
 if(step===1){
  status.append(el('p','«'+d.msg+'»','sample'));row('Тема',d.topic);row('Кому передать',d.owner);
  status.append(el('p','В демо тема определяется по ключевым словам.','fineprint'))
 }else if(step===2){
  row('Сделка','№ '+d.n+' · '+d.person);row('Статус','Новая заявка');row('Направление',d.topic);row('Ответственный',d.owner);
 }else{
  status.append(el('b','Новая заявка № '+d.n),el('p',d.person+' · '+d.topic),el('p',d.msg,'sample'),el('p','Получатель — '+d.owner.toLowerCase()+'. В демо сообщение остаётся здесь.','fineprint'))
 }
 const advance=el('button',step===3?'Новый пример ↻':'Далее →','cta');
 advance.onclick=()=>step===3?formStep(order%3):stage(step+1,d);
 buttons.append(advance);
 const prev=el('button',step===1?'К форме':'← Назад','soft-button');
 prev.onclick=()=>step===1?formStep():stage(step-1,d);buttons.append(prev);
 flow.append(label,meter,status,buttons);
 if(step<3&&!quiet()&&mode==='auto'){
  const hold=el('button','Пауза','soft-button');hold.onclick=()=>{cancel();hold.remove()};buttons.append(hold);
  job=setTimeout(()=>{if(!document.hidden&&!quiet()&&mode==='auto'&&!q('dialog[open]'))stage(step+1,d);else hold.remove()},3200)
 }
}
formStep();
const benefits=q('#benefits'),cover=q('.guard-model'),surface=q('.art',cover);
let shield,inView=false;
if(GK_SHIELD)surface.style.backgroundImage='url("'+GK_SHIELD+'")';
function motion(){
 if(quiet()){cancel();q('.flow-actions button:nth-child(3)',flow)?.remove()}
 if(inView&&!shield&&(!quiet()||!GK_SHIELD)){
  try{shield=mountArt(cover,5,true)}catch{}
  if(shield){surface.style.backgroundImage='none';surface.classList.add('mounted')}
 }
 if(shield)shield.pause(Boolean(!inView||quiet()||document.hidden||q('dialog[open]')))
}
new IntersectionObserver(([e])=>{inView=e.isIntersecting;motion()},{rootMargin:'80px'}).observe(cover);
document.addEventListener('gk-motion',motion);
new IntersectionObserver((es,o)=>{
 if(!es[0].isIntersecting)return;
 o.disconnect();
 if(quiet())return;
 const t=performance.now();
 function count(now){
  const u=quiet()?1:Math.min(1,(now-t)/820);
  for(const n of all('[data-num]'))n.textContent=Math.round(+n.dataset.num*(1-(1-u)**3));
  if(u<1)requestAnimationFrame(count)
 }
 requestAnimationFrame(count)
},{threshold:.25}).observe(benefits);
const near=new IntersectionObserver(es=>{
 for(const e of es)e.target.classList.toggle('lit',e.isIntersecting);
},{rootMargin:'0px 0px -14% 0px'});
all('#services,#playground,#process').forEach(n=>near.observe(n));
})();
