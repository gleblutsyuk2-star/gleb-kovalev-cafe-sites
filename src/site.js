(()=>{
'use strict';
const q=(sel,from=document)=>from.querySelector(sel), many=(sel,from=document)=>[...from.querySelectorAll(sel)];
const mast=q('.mast'), menu=q('#menu'),  front=q('#home'), art=q('.a .art'), motion=q('#motion'), dot=q('#cursor');
const reduced=matchMedia('(prefers-reduced-motion: reduce)'), fine=matchMedia('(hover:hover) and (pointer:fine)');
let quiet=reduced.matches,fx,visible=false,menuOpen=false,previous=0,active,scrollY0=0,skipUntil=0,visObserver;
let wake=0,tx=0,ty=0,cx=0,cy=0;
for(const el of many('[data-img]'))el.src=GK_IMAGES[el.dataset.img];
// Все строки сетки одной высоты, включая переключение на мобильное превью.
const stack=q('.stack');
new ResizeObserver(([entry])=>{
 const height=entry.target.offsetHeight;
 if(height)stack.style.setProperty('--card-height',height+'px');
}).observe(q('.stackcard',stack));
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
