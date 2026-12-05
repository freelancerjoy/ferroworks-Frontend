import puppeteer from 'puppeteer';
import {loadEnv} from 'vite';
import assert from 'node:assert/strict';
const base=loadEnv('production',process.cwd(),'VITE_').VITE_API_BASE_URL.replace(/\/$/,'');const cms=(await (await fetch(base+(base.endsWith('/api')?'/public/cms':'/api/public/cms'))).json()).data;
const browser=await puppeteer.launch({headless:true});
try{
const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.setRequestInterception(true);page.on('request',r=>r.url().includes('/api/public/cms')?r.respond({status:200,contentType:'application/json',body:JSON.stringify({ok:true,data:cms})}):r.continue());
for(const width of [1440,768,390]){
await page.setViewport({width,height:1000});
for(const service of cms.diensten){
await page.goto(`http://127.0.0.1:5173/diensten/${service.slug || service.id}`,{waitUntil:'networkidle0'});await page.evaluate(()=>document.fonts.ready);
assert.equal(await page.$eval('.content-detail h1',e=>e.textContent),service.title);
assert.equal(await page.evaluate(()=>document.body.scrollWidth>innerWidth),false,'Horizontal overflow');
assert.ok(await page.$('.cd-article'));assert.ok(await page.$('.cd-sidebar'));
if((service.slug || service.id)==='montage')await page.screenshot({path:`redesign-preview/montage-detail-${width}.png`,fullPage:true});
}
}
assert.deepEqual(errors,[]);console.log('PASS: all live service detail routes at desktop/tablet/mobile; titles, content layout, sidebar and overflow.');
}finally{await browser.close();}
