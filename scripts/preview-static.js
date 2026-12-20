import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist')
const port = Number(process.env.PREVIEW_PORT || 4180)
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.xml': 'application/xml; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ico': 'image/x-icon' }

http.createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname).replace(/\/+$/, '') || '/'
  if (pathname === '/diensten/coating') {
    res.writeHead(301, { Location: '/diensten' })
    res.end()
    return
  }
  const relative = pathname === '/' || pathname.startsWith('/admin') ? 'index.html' : pathname.slice(1)
  let file = path.resolve(dist, relative)
  if (!file.startsWith(dist + path.sep) || file.includes('..')) {
    res.writeHead(400)
    res.end('Bad request')
    return
  }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html')
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
    res.writeHead(404, { 'Content-Type': mime['.html'] })
    res.end(fs.readFileSync(path.join(dist, '404.html')))
    return
  }
  res.writeHead(200, { 'Content-Type': mime[path.extname(file).toLowerCase()] || 'application/octet-stream' })
  fs.createReadStream(file).pipe(res)
}).listen(port, '127.0.0.1', () => console.log(`Test version: http://127.0.0.1:${port}/`))
