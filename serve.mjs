import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {createReadStream} from 'node:fs'
const index=JSON.parse(await readFile(new URL('index.json',import.meta.url),'utf8'))
const files=new Map()
for(const item of index.extensions){
 if(!/^[a-z][a-z0-9-]*\.[a-z][a-z0-9-]*$/.test(item.id))throw Error('Invalid extension ID')
 item.url='packages/'+item.id+'.kaext'
 files.set('/'+item.url,new URL(item.url,import.meta.url))
}
createServer((req,res)=>{
 if(req.method!=='GET'){res.writeHead(405);res.end();return}
 res.setHeader('Access-Control-Allow-Origin','*')
 if(req.url==='/index.json'){
  res.setHeader('Content-Type','application/json')
  res.end(JSON.stringify(index));return
 }
 const file=files.get(req.url)
 if(!file){res.writeHead(404);res.end();return}
 res.setHeader('Content-Type','application/octet-stream')
 createReadStream(file).on('error',()=>{if(!res.headersSent)res.writeHead(404);res.end()}).pipe(res)
}).listen(47638,'127.0.0.1',()=>console.log('http://127.0.0.1:47638/index.json'))
