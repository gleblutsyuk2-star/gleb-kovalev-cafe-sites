import http from 'node:http';
import path from 'node:path';
import {readFile,stat} from 'node:fs/promises';
import {POST} from './api/lead.mjs';

const root=path.resolve('dist');
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.txt':'text/plain; charset=utf-8','.xml':'application/xml; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.woff2':'font/woff2'};
const server=http.createServer(async(req,res)=>{
  try {
    const origin='http://127.0.0.1:'+server.address().port;
    const pathname=decodeURIComponent(new URL(req.url,origin).pathname);
    if(pathname==='/api/lead/' || pathname==='/api/lead'){
      if(req.method!=='POST'){res.writeHead(405).end();return}
      const parts=[];
      let size=0;
      for await(const part of req){
        size+=part.length;
        if(size>32768){res.writeHead(413).end();return}
        parts.push(part);
      }
      const result=await POST(new Request(origin+pathname,{method:req.method,headers:req.headers,body:Buffer.concat(parts)}));
      res.writeHead(result.status,Object.fromEntries(result.headers));
      res.end(await result.text());
      return;
    }
    const target=path.resolve(root,'.'+pathname);
    if(target!==root && !target.startsWith(root+path.sep)){res.writeHead(403).end();return}
    const file=(await stat(target)).isDirectory()?path.join(target,'index.html'):target;
    if(!(await stat(file)).isFile())throw new Error();
    const data=await readFile(file);
    res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'});
    res.end(data);
  }catch{
    res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});
    res.end('Страница не найдена');
  }
});
server.listen(0,'127.0.0.1',()=>console.log('Local: http://127.0.0.1:'+server.address().port));
