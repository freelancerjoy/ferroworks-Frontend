import assert from 'node:assert/strict';
import puppeteer from 'puppeteer';
const browser=await puppeteer.launch({headless:true});
try{
const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
for(const width of [1440,390]){
 await page.setViewport({width,height:900});
 await page.goto('http://localhost:4000/projecten/hekwerk-amsterdam-de-pijp-rvs-balustrade-op-maat',{waitUntil:'networkidle0'});
 assert.ok((await page.$eval('main h1',e=>e.textContent)).includes('Hekwerk Amsterdam'));
 const expected={'Over ons':'/over-ons','Diensten':'/diensten','Projecten':'/projecten','Kwaliteit':'/kwaliteit','Blog':'/blog','Contact':'/contact'};
 for(const [label,url] of Object.entries(expected))assert.equal(await page.$$eval('header nav a',(els,label)=>els.find(e=>e.textContent===label)?.getAttribute('href'),label),url);
 if(width===390)await page.click('.reference-menu-toggle');
 await page.click('header nav a[href="/projecten"]');await page.waitForFunction(()=>location.pathname==='/projecten');
 await page.waitForSelector('main article');assert.equal(await page.$$eval('main article',e=>e.length),6);
 const nextHref=await page.$eval('main article:nth-child(2) .btn',e=>e.getAttribute('href'));
 await page.click('main article:nth-child(2) .btn');await page.waitForFunction(url=>location.pathname===url,{},nextHref);
 assert.ok((await page.$eval('main h1',e=>e.textContent)).includes('Zoeterwoude'));
 await page.goBack();await page.waitForSelector('main article');assert.equal(await page.$$eval('main article',e=>e.length),6);
 await page.reload({waitUntil:'networkidle0'});await page.waitForSelector('main article');assert.equal(await page.$$eval('main article',e=>e.length),6);
 console.log('PASS project detail → Projecten → different detail → browser Back → refresh',width);
}
assert.deepEqual(errors,[]);console.log('PASS: no hydration or runtime errors.');
}finally{await browser.close();}
