"""Static HTML per route, shared CSS, local fonts, images and scripts. No publication."""
from pathlib import Path
import base64, json, os, re, shutil
from html import escape
from site_build import build,sites,services,OUT,D
from urllib.parse import urlparse

web=OUT
generated=set()
origin=os.environ.get('GK_ORIGIN','https://gleb-kovalev-cafe-sites.vercel.app').rstrip('/')
if not re.fullmatch(r'https?://[A-Za-z0-9.-]+(:\d+)?',origin):
 raise ValueError('GK_ORIGIN должен быть полным адресом без пути')
pages={
 'home':('/','Глеб Ковалёв — сайты, боты и автоматизации','Сайты под ключ, боты для работы с клиентами и автоматизации с ИИ. Смотрите проекты, попробуйте демо и обсудите задачу напрямую с разработчиком.'),
 'projects':('/projects/','Проекты — Глеб Ковалёв','Пять концептов сайтов для бизнеса. Сравните интерфейсы на компьютере и телефоне, изучите выбор структуры и дизайна.'),
 'brief':('/brief/','Бриф на проект — Глеб Ковалёв','Подготовьте описание сайта, бота или автоматизации за четыре шага. Сохраните ответы в файл или отправьте текст в Telegram.'),
 'privacy':('/privacy/','Данные и формы — Глеб Ковалёв','Как устроены подготовка заявки, локальное сохранение черновика и интерактивные демонстрации.')
}
for slug,title,sector,kind,s,link in sites:
 pages['project-'+slug]=('/projects/'+slug+'/',title+' — '+kind.lower()+' · Глеб Ковалёв',sector+'. Концепт для портфолио. '+s)
for (slug,key,title,summary,prices,tail,prep),url in zip(services,('sayty','boty','avtomatizatsiya')):
 pages[slug]=('/uslugi/'+url+'/',title+' от '+prices[0][1]+' ₽ — Глеб Ковалёв',summary)
routes={'origin':origin,'urls':{k:v[0] for k,v in pages.items()},'byPath':{v[0]:k for k,v in pages.items()},'titles':{k:v[1] for k,v in pages.items()},'descriptions':{k:v[2] for k,v in pages.items()}}
def out(path,text):
 f=web/path.lstrip('/')
 generated.add(f)
 f.parent.mkdir(exist_ok=True,parents=True)
 if isinstance(text,bytes):f.write_bytes(text)
 else:f.write_bytes(text.encode('utf-8'))
def compile_web():
 generated.clear()
 raw=build()
 style=raw.split('<style>',1)[1].split('</style>',1)[0]
 style=re.sub(r'\bh2\b',':is(h2,h1.page-title)',style)
 style+='\nh1.page-title{white-space:normal} .page-title span{color:var(--pink)}'
 out('assets/screen.css',style)
 html=re.sub('<style>.*?</style>','<link rel="stylesheet" href="/assets/screen.css"><link rel="icon" href="/favicon.svg">',raw,flags=re.S)
 favicon=(D/'brand/logo.svg').read_text('utf-8')
 out('favicon.svg',favicon)
 scripts=re.findall(r'<script>(.*?)</script>',html,flags=re.S)
 assert len(scripts)==4
 html=html[:html.index('<script>')]
 three,art,form,app=scripts
 img=json.loads(app.split('const GK_IMAGES=',1)[1].split(';\n',1)[0])
 stills=json.loads(app.split('const GK_STILLS=',1)[1].split(';\n',1)[0])
 def asset(key,b64):
  f='/assets/'+key+'.webp'
  out(f,base64.b64decode(b64.split(',',1)[1]));return f
 data={k:asset(k,v) for k,v in img.items()}
 stills=[asset('arrow-'+str(i),v) for i,v in enumerate(stills)]
 out('assets/shield.webp',(D/'shield.webp').read_bytes())
 out('assets/gleb.webp',(D/'about/gleb-portrait-v6.webp').read_bytes())
 html=re.sub(r'<img src="data:image/webp;base64,[^"]+" alt="Глеб Ковалёв"', '<img loading="lazy" src="/assets/gleb.webp" alt="Глеб Ковалёв"',html)
 html=re.sub(r'data-img="([^"]+)"',lambda m:m[0]+' src="'+data[m[1]]+'"',html)
 html=html.replace('class="art" aria-hidden="true"','class="art" aria-hidden="true" style="background-image:url(/assets/arrow-0.webp)"',1)
 def link(m):
  value=m[1];url=routes['urls'].get(value,'/#'+value)
  return 'href="'+url+'" data-jump="'+value+'"'
 html=re.sub(r'href="#([^"]+)"',link,html)
 start,rest=html.split('<main>',1)
 inside,end=rest.split('</main>',1)
 points=list(re.finditer(r'<(?:div|section)\b(?=[^>]*\bdata-page\b)[^>]*?\bid="([^"]+)"[^>]*>',inside))
 assert {m[1] for m in points}==set(pages)
 chunks={}
 for i,m in enumerate(points):
  piece=inside[m.start():points[i+1].start() if i+1<len(points) else len(inside)]
  if m[1]!='home':
   piece=re.sub('<h2([^>]*)>(.*?)</h2>',r'<h1 class="page-title"\1>\2</h1>',piece,count=1,flags=re.S)
  chunks[m[1]]=piece
 # Restore non-current views for instant navigation without hiding the entry content from non-JS readers.
 runtime="window.GK_WEB="+json.dumps(routes,ensure_ascii=False)+";\n"
 runtime+="const gkInactive=document.getElementById('other-pages');gkInactive.replaceWith(gkInactive.content);\n"
 runtime+="const GK_IMAGES="+json.dumps(data)+";\nconst GK_STILLS="+json.dumps(stills)+";\nconst GK_SHIELD='/assets/shield.webp';\n"
 app=app.split("const GK_SHIELD=",1)[1].split(";\n",1)[1]
 app=app.replace("q('h2',page)","q('h1,h2',page)")
 out('assets/runtime.js',runtime+(D/'delivery.js').read_text('utf8')+'\n;'+form+'\n;'+app)
 out('assets/motion.js',three+'\n;'+art)
 out('share.png',(D/'share.png').read_bytes())
 for k,(url,title,desc) in pages.items():
  visible=re.sub(r'^([^>]+?) hidden(?=[ >])',r'\1',chunks[k],count=1)
  other=''.join(v.replace('id="home" data-page','id="home" data-page hidden',1) if name=='home' else v for name,v in chunks.items() if name!=k)
  doc=re.sub(r'<title>.*?</title>',f'<title>{escape(title)}</title>',start)
  doc=re.sub(r'<meta name="description"[^>]+>',f'<meta name="description" content="{escape(desc)}">',doc)
  meta=f'<link rel="canonical" href="{origin+url}"><meta property="og:url" content="{origin+url}"><meta property="og:locale" content="ru_RU"><meta property="og:type" content="website"><meta property="og:title" content="{escape(title)}"><meta property="og:description" content="{escape(desc)}"><meta property="og:image" content="{origin}/share.png">'
  doc=doc.replace('</head>',meta+'</head>')+'<main>'+visible+'<template id="other-pages">'+other+'</template></main>'+end
  doc+='<script src="/assets/motion.js" defer></script><script src="/assets/runtime.js" defer></script></body></html>'
  out(url+'index.html',doc)
 out('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join('<url><loc>'+origin+p[0]+'</loc></url>\n' for p in pages.values())+'</urlset>')
 out('robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n')
 print('Built',len(pages),'pages in dist')
if __name__=='__main__':compile_web()
