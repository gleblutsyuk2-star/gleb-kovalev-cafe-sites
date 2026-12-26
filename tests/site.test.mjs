import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {join} from 'node:path';

const pages=['/','/projects/','/brief/','/privacy/','/uslugi/sayty/','/uslugi/boty/','/uslugi/avtomatizatsiya/'];
const work=['forge','peregovorka','drivepro','chetverg','vkusnoe'];
pages.push(...work.map(slug=>'/projects/'+slug+'/'));
const files=readdirSync('dist',{recursive:true}).map(s=>s.replaceAll('\\','/'));
const read=name=>readFileSync(join('dist',name),'utf8');

test('Published pages, canonical links and service navigation',()=>{
  const html=files.filter(f=>f.endsWith('index.html')).map(f=>'/'+f.replace(/index\.html$/,''));
  assert.deepEqual(html.sort(),[...pages].sort());
  const home=read('index.html');
  for(const path of pages){
    const doc=read(path+'index.html');
    assert.ok(doc.includes('rel="canonical" href="https://gleb-kovalev-cafe-sites.vercel.app'+path+'"'));
    assert.doesNotMatch(doc,/концепт|бронирование условное/iu,path);
    assert.equal(doc.split('<template id="other-pages">')[0].match(/<h1\b/g)?.length,1);
    for(const [,url] of doc.matchAll(/(?:src|href)="(\/[^"]*)"/g)){
      const [route,section]=url.split('#');
      if(section) assert.ok(home.includes('id="'+section+'"'),url);
      assert.ok(pages.includes(route)||existsSync(join('dist',route)),url);
    }
  }
  assert.equal((home.match(/class="tile"/g)||[]).length,5);
  assert.equal((home.match(/class="stackcard"/g)||[]).length,3);
  assert.ok(home.includes('с ИИ от 10 000 ₽'));
});

test('The server endpoint is outside the static directory',()=>{
  assert.ok(existsSync('api/lead.mjs'));
  for(const file of files) {
    assert.ok(!/(?:^|\/)\.env|\.pyw?$|\.mjs$/.test(file),file);
    if(/\.(html|js|css|json|xml|txt|svg)$/.test(file)) {
      assert.ok(!/TELEGRAM_(BOT_TOKEN|CHAT_ID)|\b\d{7,13}:[\w-]{30,50}\b/.test(read(file)),file);
    }
  }
});
