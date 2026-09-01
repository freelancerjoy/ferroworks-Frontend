import puppeteer from 'puppeteer';
import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');

const routes = [
  '/',
  '/over-ons',
  '/diensten',
  '/sectoren',
  '/projecten',
  '/blog',
  '/contact',
  '/privacy-policy',
  '/algemene-voorwaarden',
];

const server = http.createServer((req, res) => {
  let reqPath = req.url.split('?')[0];
  let filePath = path.join(distDir, reqPath);
  
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(distDir, 'index.html');
  }
  
  const ext = path.extname(filePath);
  let contentType = 'text/html';
  if (ext === '.js') contentType = 'application/javascript';
  else if (ext === '.css') contentType = 'text/css';
  else if (ext === '.svg') contentType = 'image/svg+xml';
  else if (ext === '.png') contentType = 'image/png';
  else if (ext === '.jpeg' || ext === '.jpg') contentType = 'image/jpeg';
  else if (ext === '.woff2') contentType = 'font/woff2';
  
  res.writeHead(200, { 'Content-Type': contentType });
  res.end(fs.readFileSync(filePath));
});

server.listen(5000, async () => {
  console.log('Running prerender server on port 5000...');
  const browser = await puppeteer.launch({ headless: 'new' });
  
  for (const route of routes) {
    console.log('Prerendering ' + route + '...');
    const page = await browser.newPage();
    await page.goto('http://localhost:5000' + route, { waitUntil: 'networkidle0' });
    
    await page.waitForFunction('document.querySelector("script[data-fw-seo=\\"true\\"]") !== null', { timeout: 10000 }).catch(() => {});
    
    let html = await page.content();
    
    const filePath = route === '/' ? '/index.html' : route + '/index.html';
    const fullPath = path.join(distDir, filePath);
    
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, html);
    await page.close();
  }
  
  await browser.close();
  server.close();
  console.log('Prerendering complete!');
});
