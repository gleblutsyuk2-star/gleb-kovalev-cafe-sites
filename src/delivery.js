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
