from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from http.client import HTTPConnection
from threading import Thread
from playwright.sync_api import sync_playwright
from features import check_features, check_stack
import subprocess,json
D=Path(__file__).parent
web=D.parent/'dist'
screens=D.parent/"artifacts"
screens.mkdir(exist_ok=True)
node=subprocess.Popen(['node',str(D/'lead.test.mjs'),'--serve'],stdout=subprocess.PIPE,text=True)
port=int(node.stdout.readline())
seen=[]
class Local(SimpleHTTPRequestHandler):
 def __init__(self,*args,**kwargs):super().__init__(*args,directory=str(web),**kwargs)
 def log_message(self,*a):pass
 def do_POST(self):
  assert self.path=='/api/lead/'
  body=self.rfile.read(int(self.headers['content-length']))
  seen.append(json.loads(body))
  c=HTTPConnection('127.0.0.1',port,timeout=5)
  c.request('POST','/api/lead',body,dict(self.headers))
  r=c.getresponse()
  self.send_response(r.status)
  self.send_header('content-type','application/json')
  self.end_headers()
  self.wfile.write(r.read())
  c.close()
server=ThreadingHTTPServer(('127.0.0.1',0),Local)
Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}'
try:
 with sync_playwright() as pw:
  b=pw.chromium.launch()
  p=b.new_page(reduced_motion='no-preference')
  p.route('**/*',lambda r:r.continue_() if r.request.method=='GET' and r.request.url.startswith(base+'/') else r.abort())
  p.goto(base+'/#featured')
  for w,h in [(1536,736),(1440,900),(1024,768),(768,1024),(390,844),(320,667)]:
   check_stack(p,w,h)
  p.close()
  for w,h in [(390,844),(1280,800),(320,667)]:
   p=b.new_page(viewport=dict(width=w,height=h),reduced_motion='reduce')
   p.set_default_timeout(5000)
   errors=[]
   p.on('pageerror',lambda e: errors.append(str(e)))
   p.route('**/*',lambda r:r.continue_() if r.request.url.startswith(base+'/') else r.abort())
   def click(s):p.locator(s).first.click()
   def shot(k):
    assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
    p.screenshot(path=str(screens/('tg-'+k+str(w)+'.png')))
   def expect(s):p.get_by_text(s,exact=False).first.wait_for()
   try:
    before=len(seen)
    check_features(p,base)
    assert len(seen)==before
    assert p.locator('.stackcard').first.evaluate("c=>getComputedStyle(c).position!=='sticky'")
    # Draft from before the format/preset fix. The generated sentence is stale.
    p.goto(base+'/brief/')
    line='Меня интересует «Лендинг».'
    old=dict(type='site',step=3,reply='@client_demo',variants={'site':dict(kind='Сайт компании',task=line,preset=line)})
    p.evaluate("d=>localStorage.setItem('gk:brief:v1',JSON.stringify(d))",old)
    p.reload()
    assert 'Сайт компании' in p.input_value('#gkb-result') and 'Лендинг' not in p.input_value('#gkb-result')
    old['reply']='невалидный контакт'
    old['variants']['site']['task']='Хочу сохранить свои материалы'
    p.evaluate("d=>localStorage.setItem('gk:brief:v1',JSON.stringify(d))",old)
    p.reload()
    assert p.is_visible('#gkb-reply')
    click('#gkb-next')
    assert p.is_visible('#gkb-reply')
    click('#gkb-back')
    assert p.input_value('#gkb-task')=='Хочу сохранить свои материалы'
    click('#gkb-clear');click('#gkb-confirm')
    p.goto(base+'/uslugi/sayty/')
    click('[data-idea="Лендинг"]:visible')
    p.reload()
    p.goto(base+'/uslugi/sayty/')
    click('[data-idea="Сайт компании"]:visible')
    click('#gkb-next')
    assert p.input_value('#gkb-kind')=='Сайт компании'
    assert 'Лендинг' not in p.input_value('#gkb-task')
    p.select_option('#gkb-kind',label='Лендинг')
    p.reload()
    p.select_option('#gkb-kind',label='Сайт компании')
    click('#gkb-next')
    n=len(seen)
    click('#gkb-next')
    assert p.is_visible('#gkb-reply') and len(seen)==n
    p.fill('#gkb-reply','@client_demo')
    click('#gkb-next')
    assert 'Сайт компании' in p.input_value('#gkb-result') and 'Лендинг' not in p.input_value('#gkb-result')
    click('#gkb-send')
    expect('Бриф отправлен.')
    assert seen[-1]['type']=='brief' and seen[-1]['format']=='Сайт компании' and len(seen)==n+1
    assert p.locator('#gkb-send').is_disabled()
    shot('brief')
    click('#gkb-back');click('#gkb-back')
    p.fill('#gkb-task','Свой текст')
    p.select_option('#gkb-kind',label='Портфолио')
    assert p.input_value('#gkb-task')=='Свой текст'
    p.goto(base+'/uslugi/sayty/')
    click('[data-idea="Лендинг"]:visible')
    click('#gkb-next')
    assert p.input_value('#gkb-task')=='Свой текст' and p.input_value('#gkb-kind')=='Лендинг'
    p.goto(base+'/uslugi/boty/')
    click('#bots [data-demo=bot]');click('.demo-info [data-start]')
    click('#gkb-next')
    assert p.input_value('#gkb-kind')=='Запись и бронирование'
    p.goto(base+'/uslugi/avtomatizatsiya/')
    click('#automation [data-demo=auto]');click('.demo-info [data-start]')
    click('#gkb-next')
    assert p.input_value('#gkb-kind')=='Автоматизация закупок'
    click('#gkb-clear');click('#gkb-confirm')
    p.goto(base+'/#contact')
    p.fill('#gkc-task','Моё описание')
    p.fill('#gkc-reply','@client_demo')
    click('#gkc-form a')
    click('#gkb-next')
    assert p.input_value('#gkb-task')=='Моё описание'
    click('#gkb-next')
    assert p.input_value('#gkb-reply')=='@client_demo'
    p.goto(base+'/#contact')
    p.fill('#gkc-task','FAIL_503')
    p.fill('#gkc-reply','@client_demo')
    click('#gkc-go')
    expect('Получить подтверждение отправки не удалось.')
    assert p.is_visible('#gkc-copy')
    shot('failure')
    click('#gkc-edit')
    assert p.input_value('#gkc-task')=='FAIL_503'
    p.fill('#gkc-task','Нужен сайт для студии')
    click('#gkc-go')
    expect('Заявка отправлена.')
    assert seen[-1]['type']=='contact'
    shot('sent')
    click('.audit-bar button')
    p.fill('#audit-url','example.org')
    p.fill('#audit-contact','@client_demo')
    shot('audit')
    click('#audit-form .cta')
    expect('Запрос на разбор отправлен.')
    assert seen[-1]['type']=='audit' and seen[-1]['url']=='https://example.org/'
    shot('auditdone')
    p.keyboard.press('Escape')
    assert not errors,errors
    print(w,'ok',flush=True)
   except:
    print('page',p.url,errors,len(seen),flush=True)
    shot('bug')
    raise
   finally:p.close()
  b.close()
finally:
 server.shutdown()
 node.terminate()
 node.wait(timeout=5)
