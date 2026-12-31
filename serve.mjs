import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { createReadStream } from 'node:fs';

const sources = new Map();
const files = new Map();
for (const prefix of ['', 'Demo/']) {
  const index = JSON.parse(await readFile(new URL(prefix + 'index.json', import.meta.url), 'utf8'));
  for (const item of index.extensions) {
    if (!/^[a-z][a-z0-9-]*\.[a-z][a-z0-9-]*$/.test(item.id)) throw Error('Invalid extension ID');
    item.url = (prefix ? '' : 'packages/') + item.id + '.kaext';
    files.set('/' + prefix + item.url, new URL(prefix + item.url, import.meta.url));
  }
  sources.set('/' + prefix + 'index.json', JSON.stringify(index));
}
createServer((req, res) => {
  if (req.method !== 'GET') {
    res.writeHead(405);
    res.end();
    return;
  }
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (sources.has(req.url)) {
    res.setHeader('Content-Type', 'application/json');
    res.end(sources.get(req.url));
    return;
  }
  const file = files.get(req.url);
  if (!file) {
    res.writeHead(404);
    res.end();
    return;
  }
  res.setHeader('Content-Type', 'application/octet-stream');
  createReadStream(file)
    .on('error', () => {
      if (!res.headersSent) res.writeHead(404);
      res.end();
    })
    .pipe(res);
}).listen(47638, '127.0.0.1', () => {
  for (const index of sources.keys()) console.log('http://127.0.0.1:47638' + index);
});
