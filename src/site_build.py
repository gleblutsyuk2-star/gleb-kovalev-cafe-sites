from build import D, OUT, fonts, read, uri
from site_data import sites, cases, services, steps, faq
from review import arrow, ext, live, selector
import json,re,sys
from html import escape

sections={
 'forge':[('services','Выбор направления работ'),('projects','Каталог объектов с фильтрами')],
 'drivepro':[('quiz-1','Расчёт стоимости ремонта'),('booking','Запись на диагностику')],
 'peregovorka':[('s3','Меню и выбор напитка'),('s5','Фотографии интерьера и выпечки')],
 'chetverg':[('s2','Меню кафе-пекарни'),('s3','Адрес и часы работы')],
 'vkusnoe':[('s1','Знакомство с кафе'),('s5','Дата, время и число гостей')]
}
mats=dict(zip([s[0] for s in sites],['#c8d1d6','#cb927c','#91888b','#bdc8af','#d8c6a9']))
def layers(slug,name):
 more=''.join(f'<img data-img="{slug}-{key}" loading="lazy" alt="{alt}">' for key,alt in sections[slug])
 return f'<span class="reel"><img data-img="{slug}-screen" loading="lazy" alt="{name}, компьютер">{more}</span>'

def feature(i):
 slug,name,sector,kind,s,link=sites[i]
 return f'''<article class="stackcard" style="--i:{i}"><div class="story">
 <div class="tag"><span class="no">0{i+1} / 03</span> Концепт</div>
 <div><h3>{name}</h3><div class="sector">{sector} · {kind.lower()}</div><p>{s}</p></div>
 <div class="options"><a class="more" href="#project-{slug}">О проекте <span aria-hidden="true">→</span></a>
 <a class="out" {ext} href="{live(link)}">Открыть сайт {arrow}</a></div></div>{screens(slug,name)}</article>'''
def screens(slug,name):
 return f'''<div class="show" data-device="screen" style="--mat:{mats[slug]}">
 <button class="preview" type="button" aria-label="Развернуть превью — {name}" data-enlarge="{slug}">
 <span class="screen window">{layers(slug,name)}</span>
 <img loading="lazy" alt="{name}, телефон" data-img="{slug}-mobile" class="mobile">
 <span class="zoom" aria-hidden="true">{arrow}</span></button>{selector(name)}</div>'''
def dialogbutton(key):
 if key=='site':return '<a class="more" href="#projects">Смотреть проекты <span aria-hidden="true">→</span></a>'
 label='Попробовать бота' if key=='bot' else 'Как это работает'
 return f'<a href="#playground" class="more" data-demo="{key}"><svg viewBox="0 0 24 24" height="19" width="19" fill="none" stroke="currentColor" stroke-width="2.1" aria-hidden="true"><path d="M6 4L20 12 6 20Z"/></svg>{label}</a>'
def card(item):
 slug,key,title,summary,prices,tail,prep=item
 if key=='site':
  extra='<dl>'+''.join(f'<div><dt>{label}</dt><dd>от {price} ₽</dd></div>' for label,price,s in prices)+'</dl>'
 else:
  phrase=f'от {prices[0][1]} ₽'
  if key=='auto':phrase+=f' · с ИИ от {prices[1][1]} ₽'
  extra=f'<b class="service-price">{phrase}</b>'
 return f'''<article class="sc {'web' if key=='site' else ''}" data-enter><div><h3><a href="#{slug}">{title}</a></h3>{extra if key!='site' else ''}<p>{summary}</p>{extra if key=='site' else ''}</div>
 <div class="service-links"><a class="out" href="#{slug}">Подробнее <span aria-hidden="true">→</span></a>{dialogbutton(key)}</div></article>'''
def service(item):
 slug,key,title,summary,prices,tail,prep=item
 offers=''.join(f'<article class="offer"><div><h3>{label}</h3><b>от {price} ₽</b></div><div><p>{s}</p><a class="out" data-start="{key}" data-idea="{label}" href="#brief">Обсудить этот формат →</a></div></article>' for label,price,s in prices)
 includes={'site':'Структура и текст, индивидуальный дизайн, адаптивная вёрстка, форма заявки и запуск на вашем домене.','bot':'Проектирование диалога, настройка, проверка сценария и инструкция по работе с ботом.','auto':'Разбор процесса, настройка интеграций, тестовый запуск и инструкция по проверке результата.'}
 return f'''<section class="subpage sv" id="{slug}" data-page data-gk-theme="light" hidden>
 <div class="area sv-lead"><a class="back" href="#services">← Все услуги</a>
 <h2>{title}<span>.</span></h2><p class="intro">{summary}</p><div class="sv-actions"><a class="cta" href="#brief" data-start="{key}">Заполнить бриф <span>→</span></a>{dialogbutton(key)}</div></div>
 <div class="price-list area dark" data-gk-theme="dark">{offers}<p class="hosting">{tail} Хостинг, подписки и использование ИИ оплачиваются отдельно.</p></div>
 <div class="area prep include"><h3>Что входит в цену</h3><div><p>{includes[key]}</p><p>Два раунда правок и год гарантии. Срок и итоговую стоимость зафиксируем до первого платежа.</p><button class="out" data-quiz>Помочь с выбором →</button></div></div>
 <div class="area prep"><h3>С чего начать</h3><div><p>{prep}</p><a class="out" href="#contact">Оставить заявку <span>→</span></a></div></div></section>'''
def gallery():
 items=[]
 for i,(slug,name,sector,kind,s,link) in enumerate(sites):
  items.append(f'''<a href="#project-{slug}" class="tile" data-group="{'company' if slug in ('forge','drivepro') else 'cafe'}"><div class="tilepic" style="--mat:{mats[slug]}"><span class="window">{layers(slug,name)}</span></div><div><h3>{name}</h3>{arrow}</div><span>{sector} · Концепт</span></a>''')
 return ''.join(items)
def case_page(slug,title,sector,story,preview,body,cta,nextslug,kind):
 extras=''.join(f'<figure><button data-enlarge="{slug}" data-frame="{i+1}" aria-label="Развернуть — {alt}"><img data-img="{slug}-{key}" loading="lazy" alt="{alt}"></button><figcaption>{alt}</figcaption></figure>' for i,(key,alt) in enumerate(sections[slug]))
 return f'''<section id="project-{slug}" class="subpage workpage area" data-gk-theme="light" data-page hidden>
 <a class="back" href="#projects">← Все проекты</a>
 <div class="casegrid"><div><div class="tag">{kind} · {sector}</div><h2>{title}<span>.</span></h2><p class="intro">{story}</p>{cta}</div>{preview}</div>
 <div class="facts">{body}</div>
 <div class="case-shots">{extras}</div>
 <div class="casefoot"><a href="#brief" data-start="site" data-idea="Сайт по примеру «{title}»" class="cta">Хочу похожий сайт <span>→</span></a><a href="#project-{nextslug}" class="out">Следующий проект <span>→</span></a></div></section>'''
def case_pages():
 pages=[]
 slugs=[v[0] for v in sites]+[sites[0][0]]
 for i,(slug,title,sector,kind,story,link) in enumerate(sites):
  body=''.join(f'<article><h3>{label}</h3><p>{text}</p></article>' for label,text in zip(['Задача','Структура','Дизайн'],cases[slug]))
  pages.append(case_page(slug,title,sector,story,screens(slug,title),body,f'<a class="out" {ext} href="{live(link)}">Открыть сайт {arrow}</a>',slugs[i+1],'Концепт'))
 return ''.join(pages)
def assets():
 images={}
 for slug,*_ in sites:
  for key,_ in sections[slug]:
   images[slug+'-'+key]=uri('sections/'+slug+'-'+key+'.webp')
  for suffix in ['screen','mobile']:
   key=slug+'-'+suffix
   f=next((x for x in (D/'current-assets').glob(key+'.*') if x.suffix in ('.png','.webp','.jpg')),None)
   if not f:
     raise FileNotFoundError(key)
   images[key]=uri(f,'image/'+{'jpg':'jpeg'}.get(f.suffix[1:],f.suffix[1:]))
 return images
def build():
 tpl=read('index.tpl')
 logo=tpl.split('<a class="brand"',1)[1].split('</a>',1)[0].split('>',1)[1]
 portrait=tpl.split('<template id="cc">')[1].split('</template>')[0].replace('@portrait@',uri('about/gleb-portrait-v6.webp'))
 stephtml=''.join(f'<li data-enter><span>0{i+1}</span><div><h3>{label}</h3><p>{body}</p></div></li>' for i,(label,body) in enumerate(steps))
 faqhtml=''.join(f'<details><summary>{label}</summary><p>{body}</p></details>' for label,body in faq)
 tokens=(D/'brand'/'tokens.css').read_text('utf-8')
 styles=fonts+tokens+read('style.css').replace('--ink:#0c0c0e;','')+read('review.css')+read('site.css')+read('brief.css')+read('launch.css')
 three='/*'+read('package/LICENSE')+'*/\n'+read('package/build/three.min.js')
 art=read('art.js').replace("Math.min(2,Math.max(1,window.devicePixelRatio),Math.sqrt(2350000/(w*h)))","Math.min(innerWidth<740?1.35:1.75,Math.max(1,window.devicePixelRatio),Math.sqrt(1500000/(w*h)))").replace('1000/40','1000/(innerWidth<740?24:40)')
 jsdata='const GK_IMAGES='+json.dumps(assets())+';\nconst GK_STILLS='+json.dumps(json.loads(read('stills.json'))['0'])+';\n'
 cover=uri('shield.webp') if (D/'shield.webp').exists() else ''
 js=jsdata+'const GK_SHIELD='+json.dumps(cover)+';\n'+read('site.js')+'\n;'+read('launch.js')
 parts=dict(STYLE=styles,LOGO=logo,ARROW=arrow,PORTRAIT=portrait,STACK=''.join(feature(i) for i in range(3)),CARDS=''.join(map(card,services)),STEPS=stephtml,FAQ=faqhtml,CONTACT=read('contact.html'),BRIEF=read('brief.html').replace('id="brief"','id="brief" data-page data-gk-theme="light"'),GALLERY=gallery(),CASES=case_pages(),SERVICES=''.join(map(service,services)),THREE=three,ART=art,FORMJS=read('brief.js'),SITEJS=js)
 html=read('site.tpl')
 approved_reviews=json.loads(read('reviews.json'))
 cards=''.join(f'<figure><blockquote>{escape(x["text"])}</blockquote><figcaption>{escape(x["name"])}</figcaption></figure>' for x in approved_reviews if x.get('approved') is True and x.get('name') and x.get('text'))
 parts['REVIEWS']='<section class="area" id="reviews"><h2>Отзывы<span>.</span></h2>'+cards+'</section>' if cards else ''
 for field,v in parts.items():
  assert '@'+field+'@' in html
  html=html.replace('@'+field+'@',v.replace('</script','<\\/script'))
 assert not re.search(r'@[A-Z]{3,}@',html)
 return html
