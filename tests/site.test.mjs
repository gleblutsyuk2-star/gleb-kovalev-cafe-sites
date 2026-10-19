import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,readdir,stat} from 'node:fs/promises';
import path from 'node:path';

async function pages(dir){const out=[];for(const entry of await readdir(dir,{withFileTypes:true})){const name=path.join(dir,entry.name);if(entry.isDirectory())out.push(...await pages(name));else if(entry.name==='index.html')out.push(name);}return out;}
test('every generated page has working local routes, images and structured data',async()=>{
 const files=await pages('dist');assert.ok(files.length>=21);
 for(const file of files){const html=await readFile(file,'utf8');
  assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,file+' must have one page heading');
  assert.equal((html.match(/<dialog id="privacy-dialog"/g)||[]).length,1,file+' must have one shared dialog');
  for(const [,raw] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g))assert.doesNotThrow(()=>JSON.parse(raw),file+' schema');
  for(const [,value] of html.matchAll(/(?:href|src)="([^"\s]+)"/g)){
   if(!value.startsWith('/')||value.startsWith('//'))continue;
   const url=new URL(value,'https://gleb-kovalev-cafe-sites.vercel.app');let target=path.join('dist',decodeURIComponent(url.pathname));
   const info=await stat(target).catch(()=>null);assert.ok(info,file+' has missing local asset/route '+value);
   if(info.isDirectory())target=path.join(target,'index.html');
   assert.ok((await stat(target)).isFile(),file+' target is not a file '+value);
   if(url.hash&&target.endsWith('.html'))assert.ok((await readFile(target,'utf8')).includes('id="'+decodeURIComponent(url.hash.slice(1))+'"'),file+' has missing anchor '+value);
  }
 }
});
test('work collection leads with FORGE and DrivePro and is shown once',async()=>{
 const {projects}=await import('../src/projects.mjs');assert.deepEqual(projects.slice(0,2).map(p=>p.id),['forge','drivepro']);
 const home=await readFile('dist/index.html','utf8'),directory=await readFile('dist/projects/index.html','utf8');
 assert.equal((home.match(/class="work-card work-featured"/g)||[]).length,2);
 assert.equal((directory.match(/class="work-card"/g)||[]).length,5);
 assert.doesNotMatch(home+directory,/data-gallery/,'retired carousel must not duplicate the work');
 for(const [id,count] of [['forge',3],['drivepro',4]]){const html=await readFile(`dist/projects/${id}/index.html`,'utf8');assert.equal((html.match(/class="case-evidence"/g)||[]).length,count,id+' must show captured internal screens');}
 assert.match(home,/data-logo-scene/);assert.match(home,/gleb-portrait-v6\.webp/);
});
test('home FAQ schema describes the questions that are actually visible',async()=>{
 const html=await readFile('dist/index.html','utf8');
 const graph=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
 const faq=graph.find(x=>x['@type']==='FAQPage');
 assert.equal(faq.mainEntity.length,(html.match(/<summary>/g)||[]).length);
 for(const q of faq.mainEntity)assert.ok(html.includes(q.name),q.name);
});
