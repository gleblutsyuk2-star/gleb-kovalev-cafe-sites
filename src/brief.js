;(function () {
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
      example: 'Пациент выбирает услугу и время, а я получаю уведомление в Telegram.',
      extra: 'Куда подключить бота?', hint: 'Telegram, CRM, календарь'
    },
    auto: {
      title: 'Автоматизация', topic: 'Что упростим?', format: 'Процесс',
      options: ['Связать сервисы', 'Разбирать заявки с ИИ', 'Переносить данные в CRM', 'Автоматизация закупок', 'Обрабатывать документы', 'Создать ИИ-помощника', 'Другой процесс'],
      question: 'Что сейчас приходится делать вручную?',
      example: 'Каждый вечер сверяю остатки в таблице и отправляю список закупщику.',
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
