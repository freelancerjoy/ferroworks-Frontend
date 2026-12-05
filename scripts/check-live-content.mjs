import assert from 'node:assert/strict';
import puppeteer from 'puppeteer';
import {loadEnv} from 'vite';
import templates from '../src/redesign/templates.json' with {type:'json'};
const env=loadEnv('production',process.cwd(),'VITE_');const base=env.VITE_API_BASE_URL.replace(/\/$/,'');const cms=(await (await fetch(base+(base.endsWith('/api')?'/public/cms':'/api/public/cms'))).json()).data;
assert.ok(cms.hero.line1);assert.ok(cms.projecten.length);
const browser=await puppeteer.launch({headless:true});
try {
 const page=await browser.newPage();const errors=[];page.on('pageerror',err=>errors.push(err.message));await page.setRequestInterception(true);
 page.on('request',r=>r.url().includes('/api/public/cms')?r.respond({status:200,contentType:'application/json',body:JSON.stringify({ok:true,data:cms})}):r.continue());
 await page.setViewport({width:1440,height:1000});await page.goto('http://127.0.0.1:5173/',{waitUntil:'networkidle0'});
 const expectedSections=templates.home.children.filter(n=>typeof n!=='string'&&n.tag==='section').length;assert.equal(await page.$$eval('main>section',els=>els.length),expectedSections,'Only original home sections');
 assert.ok(await page.$eval('main h1',(el,line)=>el.textContent.includes(line),cms.hero.line1));assert.equal(await page.$eval('main h1',e=>getComputedStyle(e).fontSize),'104px');
 await page.screenshot({path:'redesign-preview/live-cms-home.png',fullPage:false});
 await page.goto('http://127.0.0.1:5173/projecten',{waitUntil:'networkidle0'});assert.equal(await page.$$eval('main article',els=>els.length),cms.projecten.length);
 await page.goto('http://127.0.0.1:5173/diensten',{waitUntil:'networkidle0'});const text=await page.$eval('main',el=>el.textContent);for(const item of cms.diensten)assert.ok(text.includes(item.title));
 await page.goto('http://127.0.0.1:5173/over-ons',{waitUntil:'networkidle0'});const about=await page.$eval('main',el=>el.textContent);for(const person of cms.overOns.people)assert.ok(about.includes(person.name));
 await page.setViewport({width:390,height:844});await page.goto('http://127.0.0.1:5173/',{waitUntil:'networkidle0'});await page.screenshot({path:'redesign-preview/live-cms-home-mobile.png',fullPage:false});
 assert.deepEqual(errors,[]);console.log(`PASS: real CMS hero, ${cms.projecten.length} projects, ${cms.diensten.length} services, team and source typography. Read-only verification; no database writes.`);
}finally{await browser.close();}
