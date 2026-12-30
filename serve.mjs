import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {createReadStream} from 'node:fs'
import {fileURLToPath} from 'node:url'
const index=JSON.parse(await readFile(new URL('index.json',import.meta.url),'utf8'))
const files=new Set(['index.json',...index.extensions.map(x=>x.url)])
createServer((r,w)=>{
 const file=r.url.slice(1)
 if(r.method!=='GET'||!files.has(file)){w.writeHead(404);w.end();return}
 w.setHeader('Access-Control-Allow-Origin','*')
 w.setHeader('Content-Type',file.endsWith('.json')?'application/json':'application/octet-stream')
 createReadStream(fileURLToPath(new URL(file,import.meta.url))).on('error',()=>w.destroy()).pipe(w)
}).listen(47638,'127.0.0.1',()=>console.log('http://127.0.0.1:47638/index.json'))
