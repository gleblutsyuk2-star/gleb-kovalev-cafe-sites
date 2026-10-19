import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';

const server=spawn(process.execPath,['server.mjs'],{stdio:['ignore','pipe','pipe']});
const base=await new Promise((resolve,reject)=>{server.stdout.on('data',chunk=>{const match=String(chunk).match(/http:\/\/127\.0\.0\.1:\d+/);if(match)resolve(match[0]);});server.on('error',reject);});
const browser=await chromium.launch({channel:'msedge',headless:true,args:['--enable-unsafe-swiftshader']});
await mkdir('artifacts/redesign',{recursive:true});
let failures=0, passed=0;
async function check(name,fn){if(process.env.TEST_FILTER&&!name.includes(process.env.TEST_FILTER))return;try{await page.emulateMedia({reducedMotion:'no-preference'});await fn();passed++;console.log('PASS '+name);}catch(e){failures++;console.error('FAIL '+name+' — '+e.stack);}}
const context=await browser.newContext();
await context.route(/mc\.yandex|mc\.yandex\.ru/,route=>route.abort());
const page=await context.newPage();
const errors=[];page.on('pageerror',e=>errors.push(e.message));
try {
  await page.goto(base);
  await check('header and hero keep separate assets for the selected GK identity',async()=>{
    const heroSource=await page.locator('.hero-fallback').getAttribute('src');
    const headerSource=await page.locator('.brand-mark').getAttribute('src');
    assert.notEqual(headerSource,heroSource,'header still shares the hero logo asset');
    assert.equal(heroSource,'/assets/logo-gk.svg','hero fallback changed');
    const response=await page.request.get(base+headerSource);
    assert.equal(response.status(),200);
    assert.match(response.headers()['content-type'],/image\/svg/);
    for(const route of ['/','/projects/','/uslugi/lending/','/uslugi/sayt-kompanii/','/uslugi/internet-magazin/','/materialy/','/materialy/chto-dolzhno-byt-na-sayte-kafe/','/materialy/kak-vybrat-format-sayta-dlya-kafe/','/materialy/kak-oformit-menyu-kafe-na-sayte/','/sozdanie-saytov-dlya-kafe-v-moskve/','/uslugi/lending-dlya-kafe/','/uslugi/mnogostranichnyy-sayt-dlya-kafe/','/uslugi/internet-magazin-dlya-kafe/']){
      await page.goto(base+route);
      assert.equal(await page.locator('.brand-mark').getAttribute('src'),headerSource);
      await page.waitForFunction(()=>{const image=document.querySelector('.brand-mark');return image.complete&&image.naturalWidth>0;});
      assert.equal(await page.locator('.brand').getAttribute('href'),'/');
    }
    for(const width of [390,768,1440]){
      await page.setViewportSize({width,height:900});await page.goto(base);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'header overflow');
      await page.screenshot({path:'artifacts/redesign/header-monogram-'+width+'.png'});
    }
    await page.goto(base);
  });
  await check('selected navy header mark has transparent background and visible blue bevels',async()=>{
    await page.goto(base);
    const pixels=await page.evaluate(async()=>{
      const image=new Image();image.src=document.querySelector('.brand-mark').src;await image.decode();
      const canvas=document.createElement('canvas');canvas.width=320;canvas.height=180;
      const ctx=canvas.getContext('2d');ctx.drawImage(image,0,0,320,180);
      const data=ctx.getImageData(0,0,320,180).data;
      let filled=0,navy=0,blue=0;
      for(let i=0;i<data.length;i+=4){
        if(data[i+3]<240)continue;filled++;
        if(data[i]<45&&data[i+1]<85&&data[i+2]<150)navy++;
        if(data[i+2]>140&&data[i+2]>data[i+1]*1.25)blue++;
      }
      return {filled,navy,blue,corners:[data[3],data[319*4+3],data[179*320*4+3],data[data.length-1]]};
    });
    assert.ok(pixels.filled>320*180*.1,'header logo is empty or too small');
    assert.ok(pixels.navy>pixels.filled*.45,'selected dark navy face is missing');
    assert.ok(pixels.blue>pixels.filled*.04,'blue bevels are missing');
    assert.deepEqual(pixels.corners,[0,0,0,0],'logo includes a white background instead of transparency');
  });
  await check('new GK fallback matches the selected header mark',async()=>{
    const hero=await page.request.get(base+'/assets/logo-gk.svg');
    const header=await page.request.get(base+'/assets/logo-gk-header.svg');
    assert.equal(hero.status(),200);assert.equal(header.status(),200);
    const normalize=text=>text.replaceAll('\r\n','\n').trim();
    assert.equal(normalize(await hero.text()),normalize(await header.text()),'static fallback still shows the old rounded GK');
  });
  await check('new GK pointer has lower gain and a smooth weighted settling',async()=>{
    await page.setViewportSize({width:1440,height:900});await page.goto(base);
    await page.waitForSelector('.hero-scene[data-rendered="true"]');
    const motion=await page.locator('.logo-canvas').evaluate(async container=>{
      const host=container.closest('.hero-scene'),b=host.getBoundingClientRect();
      const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
      const pointer=x=>container.dispatchEvent(new PointerEvent('pointermove',{pointerType:'mouse',clientX:b.left+b.width*x,clientY:b.top+b.height*.5,bubbles:true}));
      const start=Number(host.dataset.yaw);pointer(.5);pointer(.9);
      await wait(200);const early=Number(host.dataset.yaw)-start;
      await wait(1300);const settled=Number(host.dataset.yaw)-start;
      container.dispatchEvent(new PointerEvent('pointerleave',{pointerType:'mouse'}));
      return {early,settled};
    });
    assert.ok(Math.abs(motion.settled-Math.PI*.36)<.04,'a 40% sweep rotates too far');
    assert.ok(motion.early>.02,'movement should respond immediately');
    assert.ok(motion.early<motion.settled*.9,'rotation snaps instead of easing into its final angle');
  });
  await check('new GK keeps assembly, three materials and mobile controls',async()=>{
    await page.setViewportSize({width:390,height:900});await page.goto(base);
    await page.waitForSelector('.hero-scene[data-rendered="true"]');
    await page.locator('[data-logo-pose]').click();
    await page.waitForFunction(()=>Number(document.querySelector('.hero-scene').dataset.spread)>.8);
    assert.equal(await page.locator('[data-logo-pose]').getAttribute('aria-pressed'),'true');
    await page.screenshot({path:'artifacts/redesign/new-gk-separated.png'});
    await page.locator('[data-logo-pose]').click();
    await page.waitForFunction(()=>Number(document.querySelector('.hero-scene').dataset.spread)<.02);
    for(const index of ['1','2','0']){
      await page.locator('[data-logo-material]').click();
      await page.waitForFunction(expected=>document.querySelector('.hero-scene').dataset.material===expected,index);
      await page.screenshot({path:'artifacts/redesign/new-gk-material-'+index+'.png'});
    }
  });
  await check('clean presentation without decorative numbers or concept badges',async()=>{
    for(const route of ['/','/projects/']){
      await page.goto(base+route);
      const text=await page.locator('body').innerText();
      assert.doesNotMatch(text,/Учебн|Независимый/i);
      assert.equal(await page.locator('.eyebrow,.service-index,.project-number,.scene-meta,.article-label').count(),0);
    }
    await page.goto(base);
  });
  await check('logo hover turns repeatedly without dragging and keeps orientation on leave',async()=>{
    await page.setViewportSize({width:1440,height:900});await page.goto(base);await page.waitForSelector('.hero-scene.is-webgl');
    const host=page.locator('.hero-scene'),b=await host.boundingBox(),y=b.y+b.height*.45;
    const yaw=()=>host.getAttribute('data-yaw').then(Number);
    // Measure keyboard rotation before the pointer's independent easing starts.
    await host.focus();await page.keyboard.press('ArrowRight');
    await page.waitForFunction(()=>Number(document.querySelector('.hero-scene').dataset.yaw)>.3,{},{timeout:5000});
    for(let i=0;i<4;i++){
      await page.mouse.move(b.x-10,y);
      await page.mouse.move(b.x+b.width*.08,y);
      await page.mouse.move(b.x+b.width*.92,y,{steps:15});
    }
    await page.waitForFunction(()=>Number(document.querySelector('.hero-scene').dataset.yaw)>Math.PI*2,{},{timeout:5000});
    const before=await yaw();await page.mouse.move(20,20);await page.waitForTimeout(900);
    assert.ok(await yaw()>=before-.01,'leaving scene resets full turns');
    const retained=await yaw();
    for(let i=0;i<4;i++){
      await page.mouse.move(b.x+b.width+10,y);
      await page.mouse.move(b.x+b.width*.92,y);
      await page.mouse.move(b.x+b.width*.08,y,{steps:15});
    }
    await page.waitForFunction(value=>Number(document.querySelector('.hero-scene').dataset.yaw)<value-Math.PI*2,retained,{timeout:5000});
  });
  await page.goto(base);
  await check('shared site: projects navigation, footer and Telegram contact',async()=>{
    await page.setViewportSize({width:1440,height:900});
    await page.locator('.desktop-nav').getByRole('link',{name:'Проекты',exact:true}).click();
    assert.equal(new URL(page.url()).pathname,'/projects/');
    assert.equal(await page.locator('.desktop-nav a[aria-current="page"]').innerText(),'Проекты');
    assert.equal(await page.locator('.site-footer .footer-brand').isVisible(),true);
    await page.locator('.site-footer .privacy-trigger').click();
    assert.equal(await page.locator('#privacy-dialog').isVisible(),true);
    await page.keyboard.press('Escape');
    const contact=page.locator('.projects-contact').getByRole('link',{name:'Написать в Telegram'});
    assert.equal(await contact.getAttribute('href'),'https://t.me/kovalev_gl');
    assert.equal(await contact.getAttribute('target'),'_blank');
    await page.locator('.site-footer .footer-brand').click();
    assert.equal(new URL(page.url()).pathname,'/');
    assert.equal(await page.locator('#contact-form').isVisible(),true);
  });
  await check('shared site: logo is unframed and phone controls remain usable',async()=>{
    for(const width of [390,768,1440]){
      await page.setViewportSize({width,height:900});await page.goto(base);
      await page.waitForSelector('.hero-scene[data-rendered="true"]');
      const surface=await page.locator('.hero-scene').evaluate(e=>({background:getComputedStyle(e).backgroundColor,border:getComputedStyle(e).borderWidth,after:getComputedStyle(e,'::after').content}));
      assert.equal(surface.background,'rgba(0, 0, 0, 0)','logo still has a backplate');
      assert.equal(surface.border,'0px');
      assert.equal(surface.after,'none','logo still has a framing overlay');
      for(const button of await page.locator('.scene-controls button').all())assert.ok((await button.boundingBox()).height>=44,'small logo touch target');
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'horizontal overflow');
    }
  });
  await check('featured work and single project directory',async()=>{
    await page.goto(base);assert.equal(await page.locator('.work-featured').count(),2);
    assert.match(await page.locator('.work-featured h3').first().innerText(),/^FORGE\s*↗$/);
    assert.equal(await page.locator('[data-gallery]').count(),0);
    await page.goto(base+'/projects/');assert.equal(await page.locator('.work-card').count(),5);
    assert.equal(await page.locator('[data-gallery]').count(),0);
  });
  for(const width of [320,390,640,1280])await check('responsive pages '+width,async()=>{
    await page.setViewportSize({width,height:844});
    for(const route of ['/','/projects/','/projects/forge/','/projects/drivepro/','/uslugi/lending/','/uslugi/sayt-kompanii/','/uslugi/internet-magazin/','/brief/']){
      await page.goto(base+route);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),route+' overflows');
    }
  });
  await check('cases expose internal screens and their full images',async()=>{
    for(const [id,count] of [['forge',3],['drivepro',4]]){
      await page.goto(base+'/projects/'+id+'/');assert.equal(await page.locator('.case-evidence').count(),count);
      for(const link of await page.locator('.case-evidence>a').all())assert.equal((await page.request.get(base+await link.getAttribute('href'))).status(),200);
    }
  });
  await check('brief draft persists locally and exports a text file',async()=>{
    await page.goto(base+'/brief/');await page.locator('#brief-business').fill('Проверка черновика');await page.reload();
    assert.equal(await page.locator('#brief-business').inputValue(),'Проверка черновика');
    const downloadPromise=page.waitForEvent('download');await page.locator('#brief-download').click();const download=await downloadPromise;
    assert.match(download.suggestedFilename(),/\.txt$/);await page.locator('#brief-business').fill('');
  });
  await check('form success and failure without sending real emails',async()=>{
    await page.goto(base);let received;
    await page.route('https://formsubmit.co/ajax/**',async route=>{received=route.request().postDataJSON();await route.fulfill({status:200,contentType:'application/json',body:'{"success":"true"}'});});
    const fill=async()=>{await page.locator('[name="contact"]').fill('  @preview_test  ');await page.locator('[name="message"]').fill('  Проверка формы без отправки письма.  ');await page.locator('[name="consent"]').check();};
    await fill();await page.locator('[type="submit"]').click();await page.waitForSelector('[data-state="success"]');assert.equal(received.contact,'@preview_test');
    await page.unroute('https://formsubmit.co/ajax/**');await page.route('https://formsubmit.co/ajax/**',r=>r.fulfill({status:500,contentType:'application/json',body:'{"success":false}'}));
    await fill();await page.locator('[type="submit"]').click();await page.waitForSelector('[data-state="error"]');assert.equal(await page.locator('[name="contact"]').inputValue(),'@preview_test');
  });
  await check('no runtime exceptions',()=>assert.deepEqual(errors,[]));
} finally {await browser.close();server.kill();}
console.log('Results: '+passed+' passed, '+failures+' failed');
process.exitCode=failures?1:0;
