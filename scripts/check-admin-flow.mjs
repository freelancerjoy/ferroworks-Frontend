import puppeteer from 'puppeteer';
import fs from 'node:fs';

const vars = Object.fromEntries(fs.readFileSync('../backend/.env', 'utf8').split(/\r?\n/).filter(line => line && !line.startsWith('#')).map(line => { const at = line.indexOf('='); return [line.slice(0, at), line.slice(at + 1)]; }));
const browser = await puppeteer.launch({ headless: true });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('requestfailed', request => console.log('FAILED', request.url(), request.failure()?.errorText));
  page.on('response', response => { if (response.status() >= 400) console.log('HTTP', response.status(), response.url()); });
  await page.goto('http://localhost:4000/admin/login', { waitUntil: 'domcontentloaded' });
  const auth = await page.evaluate(async ({email,password}) => { const response = await fetch('/api/auth/login', { method:'POST', headers:{'content-type':'application/json'}, credentials:'include', body:JSON.stringify({email,password}) }); return response.status; }, { email:vars.ADMIN_EMAIL, password:vars.ADMIN_PASSWORD });
  if (auth !== 200) throw new Error(`Browser login ${auth}`);
  for (const route of ['/admin/homepage','/admin/over-ons']) {
    await page.goto(`http://localhost:4000${route}`, { waitUntil: 'networkidle2' });
    await page.waitForSelector('.home-builder iframe', { timeout: 5000 });
    const result = await page.evaluate(() => ({ title: document.querySelector('.home-builder h1')?.textContent, sections: document.querySelectorAll('.home-builder-sections button').length, fields: document.querySelectorAll('.home-builder-fields textarea').length, preview: document.querySelector('iframe')?.contentDocument?.querySelectorAll('.editor-section').length }));
    if (!result.sections || !result.fields || !result.preview) throw new Error(`${route} incomplete ${JSON.stringify(result)}`);
    console.log('PASS', route, JSON.stringify(result));
  }
  for (const route of ['/admin/projecten/new','/admin/diensten/new']) {
    await page.goto(`http://localhost:4000${route}`, {waitUntil:'networkidle2'});
    const form = await page.evaluate(() => ({inputs:document.querySelectorAll('input,textarea').length, text:document.body.innerText.slice(-500)}));
    if (form.inputs < 4 || /Admin laden/.test(form.text)) throw new Error(`${route} form unavailable`);
    console.log('PASS admin form', route, form.inputs);
  }
  const original = await page.evaluate(async () => (await (await fetch('/api/public/cms')).json()).data.hero);
  const marker = `UI-TEST-${Date.now()}`;
  try {
    await page.goto('http://localhost:4000/admin/homepage', { waitUntil:'networkidle2' });
    await page.waitForSelector('.home-builder-fields textarea');
    await page.evaluate(value => { const field = document.querySelector('.home-builder-fields textarea'); field.value = value; field.dispatchEvent(new Event('input', { bubbles:true })); }, marker);
    await page.type('.home-builder-fields textarea', 'X');
    await page.click('.home-builder-fields button');
    await page.waitForFunction(() => document.querySelector('[role=status]')?.textContent.includes('Opgeslagen'), { timeout:10000 });
    const saved = await page.evaluate(async () => (await (await fetch('/api/public/cms')).json()).data.hero.referenceContent);
    if (!JSON.stringify(saved).includes('X')) throw new Error('UI edit did not persist');
    console.log('PASS UI edit/save/database');
  } finally {
    const restored = await page.evaluate(async value => (await fetch('/api/admin/section/hero', {method:'PUT',headers:{'content-type':'application/json'},body:JSON.stringify({value})})).status, original);
    if (restored !== 200) throw new Error(`UI test restore failed ${restored}`);
    console.log('RESTORED UI test hero');
  }
  for (const route of ['/', '/over-ons', '/projecten', '/diensten', '/diensten/montage']) {
    await page.goto(`http://localhost:4000${route}`, { waitUntil:'domcontentloaded' });
    const text = await page.evaluate(() => document.body.innerText.length);
    if (text < 100) throw new Error(`${route} empty`);
    console.log('PASS public', route, text);
  }
  if (errors.length) throw new Error(errors.join('\n'));
} finally { await browser.close(); }
