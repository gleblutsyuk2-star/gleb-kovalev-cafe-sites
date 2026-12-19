(()=>{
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
 q('.viewer-bar b').textContent=q('h2',page).textContent.replace(/\.$/,'')+'  ·  '+(phone?'Телефон':'Компьютер');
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
