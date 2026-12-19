// Vercel Node.js function. Credentials and the destination never come from the browser.
import { createHash } from 'node:crypto';

const titles = {contact:'Новая заявка', brief:'Бриф на проект', audit:'Запрос на бесплатный разбор'};
const limits = {name:70, reply:150, task:3500, direction:40, format:80, extra:500, date:80, budget:80, url:1800};
const result = status => Response.json({ok:status===200}, {status, headers:{'Cache-Control':'no-store'}});

// Best-effort burst control and repeat suppression within a warm function instance.
const buckets = new Map(), pending = new Map();
const digest = value => createHash('sha256').update(value).digest('hex');
function accept(key) {
  const now = Date.now();
  if (buckets.size > 2000) {
    for (const [k,v] of buckets) if (now >= v.until) buckets.delete(k);
    if (buckets.size > 2000 && !buckets.has(key)) return false;
  }
  let v = buckets.get(key);
  if (!v || now >= v.until) {
    v = {until:now+60000, count:0};
    buckets.set(key,v);
  }
  return ++v.count <= 5;
}
function message(input) {
  if (!input || typeof input.type !== 'string' || !Object.hasOwn(titles,input.type) || input.website !== '') return;
  const f = {};
  for (const [key,max] of Object.entries(limits)) {
    const value = input[key] ?? '';
    if (typeof value !== 'string' || value.length > max) return;
    f[key] = value.trim().replace(key === 'task' ? /[\x00-\x09\x0b-\x1f]/g : /\s/g,' ');
  }
  if (!/^(?:@?[a-zA-Z][a-zA-Z0-9_]{3,31}|[^\s@]+@[^\s@]+\.[^\s@]+|\+?[\d ()-]{7,26}|(?:https?:\/\/)?t\.me\/[a-zA-Z]\w{3,31}\/?)$/i.test(f.reply)) return;
  if (/^[\d ()+-]+$/.test(f.reply) && f.reply.replace(/\D/g,'').length < 7) return;
  const parts = [titles[input.type] + ' · Сайт GK','Контакт — '+f.reply];
  if (f.name) parts.push('Имя — '+f.name);
  if (input.type === 'audit') {
    if (f.task.length > 400) return;
    let url;
    try { url = new URL(f.url); } catch { return; }
    if (!['https:','http:'].includes(url.protocol) || url.username || url.password || !url.hostname.includes('.') || !url.hostname.split('.').every(Boolean)) return;
    parts.push('Сайт — '+url.href);
  } else if (!f.task) return;
  if (input.type === 'brief') {
    if (!['Сайт','Бот','Автоматизация'].includes(f.direction) || !f.format) return;
    parts.push('Услуга — '+f.direction+' · '+f.format);
    if (f.date) parts.push('Срок — '+f.date);
    if (f.budget) parts.push('Бюджет — '+f.budget);
    if (f.extra) parts.push('Дополнительно — '+f.extra);
  }
  if (f.task && !(input.type === 'brief' && f.task === 'Меня интересует «'+f.format+'».')) parts.push('','Задача',f.task);
  return parts.join('\n');
}
async function deliver(token,chat,text) {
  const long = text.length > 4096;
  const options = {method:'POST', signal:AbortSignal.timeout(9000), redirect:'error'};
  if (long) {
    const body = new FormData();
    body.set('chat_id',chat);
    body.set('caption',text.split('\n').slice(0,2).join('\n'));
    body.set('document',new Blob([text],{type:'text/plain;charset=utf-8'}),'GK-brief.txt');
    options.body = body;
  } else {
    options.headers = {'Content-Type':'application/json'};
    options.body = JSON.stringify({chat_id:chat, text, link_preview_options:{is_disabled:true}});
  }
  try {
    const r = await fetch('https://api.telegram.org/bot'+token+'/'+(long?'sendDocument':'sendMessage'),options);
    if (r.status === 429) return 429;
    if (!r.ok) return 502;
    const data = await r.json();
    return data.ok === true && data.result?.message_id && String(data.result?.chat?.id) === chat ? 200 : 502;
  } catch { return 502; }
}

export async function POST(request) {
  const h = request.headers;
  if (request.method !== 'POST') return result(405);
  const origin = h.get('origin');
  if (!origin || origin !== new URL(request.url).origin || h.get('x-gk-form') !== '1' ||
      (h.has('sec-fetch-site') && h.get('sec-fetch-site') !== 'same-origin')) return result(403);
  if (h.get('content-type')?.split(';')[0].trim() !== 'application/json') return result(415);
  if (Number(h.get('content-length')) > 32768) return result(413);
  let text;
  try {
    const raw = await request.text();
    if (Buffer.byteLength(raw) > 32768) return result(413);
    text = message(JSON.parse(raw));
  } catch { return result(400); }
  if (!text) return result(400);
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chat = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!/^\d+:[\w-]{25,}$/.test(token || '') || !/^[1-9]\d{0,15}$/.test(chat || '')) return result(503);
  const ip = digest((h.get('x-vercel-forwarded-for') || h.get('x-forwarded-for') || 'local').split(',')[0].trim());
  const key = digest(ip+'\n'+chat+'\n'+text);
  for (const [k,v] of pending) if (v.until <= Date.now()) pending.delete(k);
  let item = pending.get(key);
  if (!item) {
    if (!accept(ip) || pending.size >= 1000) return result(429);
    item = {until:Date.now()+60000, response:deliver(token,chat,text)};
    pending.set(key,item);
  }
  const status = await item.response;
  if (status !== 200) pending.delete(key);
  return result(status);
}
