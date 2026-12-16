/* Локальный просмотр: node serve.js, затем http://localhost:4173 */
const http = require('http'), fs = require('fs'), path = require('path');
const T = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };
http.createServer((q, r) => {
  let u = decodeURIComponent(q.url.split('?')[0]); if (u.endsWith('/')) u += 'index.html';
  const f = path.join(__dirname, path.normalize(u));
  if (!f.startsWith(__dirname)) return r.writeHead(403).end();
  fs.readFile(f, (e, d) => e ? r.writeHead(404).end('404') : r.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }).end(d));
}).listen(4173, '127.0.0.1');
