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
 const title=el('h3',head);
 title.id='helper-heading';
 body.replaceChildren(title);
 if(hint)body.prepend(el('small',hint));
 show(helper);focusHeading();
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
 populate('Бесплатный разбор сайта');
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
const flow=q('#flow'),chat=q('#bot-example');
const intro=q('#play-intro'),heading=q('#play-heading'),brief=q('.demo-info [data-start]');
const demos={
 auto:[heading.textContent,intro.textContent,brief.dataset.idea],
 bot:['Запись к стоматологу','Выберите услугу и время приёма. Посмотрите, что увидит пациент и как о записи узнает владелец клиники.','Запись и бронирование']
};
function setMode(key){
 all('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===key)));
 chat.hidden=key!=='bot';flow.hidden=!chat.hidden;
 brief.dataset.start=key;
 [heading.textContent,intro.textContent,brief.dataset.idea]=demos[key];
 if(key==='bot')botRun();else stockForm();
}
function botRun(){
 chat.replaceChildren();chat.className='sim';
 const say=(s,c)=>chat.append(el('p',s,c));
 const prompt=(list,f)=>{
  const choices=el('div','','choice-box');
  list.forEach(text=>{
   const button=el('button',text,'pick');
   button.onclick=()=>{
    choices.remove();say(text,'mine');f(text);
    q('button',chat).focus();
   };
   choices.append(button)
  });
  chat.append(choices)
 };
 say('Здравствуйте! На какой приём вас записать?');
 prompt(['Осмотр','Чистка зубов','Консультация ортодонта'],service=>{
  say('На завтра есть три свободных окна. Какое время вам удобно?');
  prompt(['11:00','14:30','17:00'],time=>{
   say(service+' · Завтра в '+time+'. Подтверждаете запись?');
   prompt(['Подтвердить','Выбрать заново'],choice=>{
    if(choice!=='Подтвердить')return botRun();
    say('Ждём вас завтра в '+time+'. До встречи!');
    const result=el('div','','booking-result');
    result.append(el('b','Запись в CRM'),el('p',service+' · Завтра в '+time),el('p','Пациент записан на приём. Владелец клиники получил уведомление в Telegram.'));
    const again=el('button','Начать заново','soft-button');
    again.onclick=()=>{botRun();q('button',chat).focus()};
    chat.append(result,again)
   })
  })
 })
}
const stock=[
 {item:'Зерно',unit:'кг',target:10,left:4},
 {item:'Молоко',unit:'л',target:30,left:12},
 {item:'Стаканы',unit:'шт.',target:200,left:240}
];
function stockForm(values=stock.map(item=>item.left)){
 const form=el('form','','pipeline');
 const table=el('table','','stock');
 table.innerHTML='<caption class="flow-label">Остатки в конце смены</caption><thead><tr><th>Товар</th><th>Остаток</th><th>Норма</th></tr></thead>';
 const rows=table.createTBody();
 const inputs=stock.map(({item,unit,target},i)=>{
  const row=rows.insertRow();
  const label=el('label',item+', '+unit);
  const field=el('input','');
  Object.assign(field,{id:'stock-'+i,type:'number',inputMode:'numeric',min:0,max:9999,required:true,value:values[i]});
  label.htmlFor=field.id;
  row.insertCell().append(label);
  row.insertCell().append(field);
  row.insertCell().textContent=target;
  return field
 });
 const actions=el('div','','flow-actions');
 const run=el('button','Сверить остатки →','cta');
 run.type='submit';actions.append(run);
 form.append(table,actions);
 form.onsubmit=e=>{
  e.preventDefault();
  const left=inputs.map(field=>field.valueAsNumber);
  const order=stock.map((product,i)=>({...product,qty:product.target-left[i]})).filter(product=>product.qty>0);
  purchase(left,order,false)
 };
 flow.replaceChildren(form)
}
function purchase(left,order,approved){
 const panel=el('div','','pipeline');
 const title=el('b',!order.length?'Запасов хватает':approved?'Задача для закупщика':'Заявка на согласование','flow-label');
 title.tabIndex=-1;
 panel.append(title);
 if(order.length){
  panel.append(el('p',approved?'Управляющий согласовал заявку. Закупщик получил в Telegram список на завтра.':'К следующей смене нужно докупить'));
  for(const {item,qty,unit} of order){
   const line=el('div','','stock-row');
   line.append(el('span',item),el('b',qty+' '+unit));
   panel.append(line)
  }
 }else panel.append(el('p','Остатки по всем позициям в норме. Заявка на закупку не нужна.'));
 const actions=el('div','','flow-actions');
 if(order.length&&!approved){
  const confirm=el('button','Согласовать','cta');
  confirm.onclick=()=>purchase(left,order,true);
  actions.append(confirm)
 }
 const edit=el('button',approved?'Начать заново':'Изменить остатки','soft-button');
 edit.onclick=()=>{stockForm(approved?undefined:left);q('input',flow).focus()};
 actions.append(edit);
 flow.replaceChildren(panel,actions);
 title.focus()
}
stockForm();
const benefits=q('#benefits'),cover=q('.guard-model'),surface=q('.art',cover);
let shield,inView=false;
if(GK_SHIELD)surface.style.backgroundImage='url("'+GK_SHIELD+'")';
function motion(){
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
