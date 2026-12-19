// Local verification only. No request can reach the Telegram API.
import {strict as assert} from 'node:assert';
import {createServer} from 'node:http';
import {POST} from '../api/lead.mjs';

let calls = 0, last;
process.env.TELEGRAM_BOT_TOKEN = '123:' + 'X'.repeat(32);
process.env.TELEGRAM_CHAT_ID = '1234567';
globalThis.fetch = async (target,init) => {
  calls++;
  assert.equal(new URL(target).hostname,'api.telegram.org');
  const doc = init.body instanceof FormData;
  const {chat_id,text} = doc ? {chat_id:init.body.get('chat_id'),text:await init.body.get('document').text()} : JSON.parse(init.body);
  assert.equal(chat_id,'1234567');
  assert.equal(target.endsWith(doc ? '/sendDocument' : '/sendMessage'),true);
  last = text;
  if (text.includes('FAIL_503')) return Response.json({ok:false},{status:503});
  if (text.includes('FAIL_UNKNOWN')) throw new Error('test');
  if (text.includes('FAIL_BAD')) return Response.json({ok:false});
  return Response.json({ok:true,result:{message_id:7,chat:{id:1234567}}});
};
const request = (body,origin='https://unit.example') => POST(new Request('https://unit.example/api/lead',{
  method:'POST',headers:{origin,'Content-type':'application/json','x-gk-form':'1','x-forwarded-for':'10.0.0.5'},body:JSON.stringify(body)
}));
const basic={type:'contact',task:'Запрос',reply:'@demo_user',website:''};
const status=async (patch,code,origin) => assert.equal((await request({...basic,...patch},origin)).status,code);
await status({reply:''},400);
await status({type:'audit',url:'javascript:1'},400);
await status({website:'spam'},400);
await status({type:'bad'},400);
await status({task:'a'.repeat(3501)},400);
await status({},403,'https://different.example');
delete process.env.TELEGRAM_CHAT_ID;
await status({},503);
process.env.TELEGRAM_CHAT_ID='1234567';
assert.equal(calls,0);
await Promise.all([status({},200),status({},200)]);
assert.equal(calls,1);
assert.ok(last.includes('Запрос') && last.includes('@demo_user'));
await status({type:'brief',direction:'Бот',format:'Запись',task:'т'.repeat(3500),extra:'а'.repeat(500),date:'о'.repeat(80)},200);
assert.ok(last.length>4096 && last.includes('Бот · Запись'));
await status({task:'FAIL_BAD'},502);
await status({task:'FAIL_503'},502);
await status({task:'FAIL_UNKNOWN'},502);
await status({task:'6'},429);
assert.equal(calls,5);
if (!process.argv.includes('--serve')) console.log('Server checks passed. No external traffic.');
else {
  let n=0;
  const server=createServer(async (req,res)=>{
    const chunks=[];
    for await(const c of req) chunks.push(c);
    // Browser tests forward only form submissions, replacing the downstream service.
    const headers={...req.headers,'x-forwarded-for':'127.0.1.'+(++n)};
    const response=await POST(new Request('http://'+headers.host+'/api/lead/',{method:req.method,headers,body:Buffer.concat(chunks)}));
    res.writeHead(response.status,{'Content-Type':'application/json'});
    res.end(await response.text());
  });
  server.listen(0,'127.0.0.1',()=>console.log(server.address().port));
}
