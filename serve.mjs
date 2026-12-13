import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, join, normalize } from 'node:path';
const base = resolve(process.argv[2] || '.');
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.webmanifest':'application/manifest+json','.svg':'image/svg+xml'};
const server=createServer(async(req,res)=>{try{let path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);let file=normalize(join(base,path==='/'?'index.html':path));if(!file.startsWith(base)){res.writeHead(403);return res.end('Forbidden')}const s=await stat(file);if(s.isDirectory())file=join(file,'index.html');const body=await readFile(file);res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream','Cache-Control':'no-cache'});res.end(body)}catch{res.writeHead(404);res.end('Not found')}});
const port=Number(process.env.PORT||4173);server.listen(port,'0.0.0.0',()=>console.log(`Projeto Evolução 2.0 disponível em http://localhost:${port}`));
