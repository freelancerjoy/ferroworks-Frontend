import puppeteer from 'puppeteer';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { MediaAsset } from '../../backend/src/lib/schemas.js';

const backendRequire=createRequire(new URL('../../backend/package.json',import.meta.url));
const mongoose=backendRequire('mongoose');
const cloudinary=backendRequire('cloudinary').v2;

const env = Object.fromEntries(fs.readFileSync('../backend/.env','utf8').split(/\r?\n/).filter(line=>line.includes('=')).map(line=>[line.slice(0,line.indexOf('=')),line.slice(line.indexOf('=')+1)]));
const base='http://localhost:4000';
const browser=await puppeteer.launch({headless:true});
const page=await browser.newPage();
page.on('response',response=>{if(response.url().includes('/api/admin/section/'))console.log('SAVE HTTP',response.status(),response.url())});
const marker=`ui-create-${Date.now()}`;
let original;
let cookie;
let uploadedAsset;
try {
  await page.goto(`${base}/admin/login`);
  const login=await page.evaluate(async credentials=>{const r=await fetch('/api/auth/login',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(credentials)});return r.status},{email:env.ADMIN_EMAIL,password:env.ADMIN_PASSWORD});
  if(login!==200)throw new Error(`Login ${login}`);
  cookie=(await page.cookies()).find(c=>c.name==='ferroworks_admin_token');
  original=await page.evaluate(async()=>(await(await fetch('/api/public/cms')).json()).data);
  for(const [route,key,button] of [['/admin/projecten/new','projecten','project aanmaken'],['/admin/diensten/new','diensten','Dienst aanmaken']]){
    await page.goto(base+route,{waitUntil:'networkidle2'});
    const textInputs=await page.$$('input[type=text]');
    await textInputs[key==='diensten'?1:0].type(marker);
    if(key==='projecten'){
      const uploadResponse=page.waitForResponse(response=>response.url().endsWith('/api/admin/upload'));
      await (await page.$('input[type=file]')).uploadFile('src/assets/ferroworks-logo.png');
      const response=await uploadResponse;
      const result=await response.json();
      if(response.status()!==200)throw new Error(`Image upload: ${result.error?.message}`);
      uploadedAsset=result.data;
      await page.waitForFunction(()=>!!document.querySelector('img[alt=preview]'));
      console.log('PASS browser image upload');
    }
    await page.evaluate(label=>[...document.querySelectorAll('button')].find(b=>b.textContent.trim().toLowerCase()===label.toLowerCase())?.click(),button);
    try {await page.waitForFunction((key,marker)=>fetch('/api/public/cms').then(r=>r.json()).then(x=>x.data[key].some(item=>item.title===marker)),{timeout:12000},key,marker)}
    catch(error){console.log('FORM',route,await page.evaluate(()=>document.body.innerText.slice(-500)));throw error}
    const item=await page.evaluate(async(key,marker)=>(await(await fetch('/api/public/cms')).json()).data[key].find(entry=>entry.title===marker),key,marker);
    if(key==='projecten' && item.image!==uploadedAsset.publicUrl)throw new Error('Uploaded image did not persist on project');
    console.log(`PASS browser create ${key}`);
  }
} finally {
  if(original && cookie){
    for(const key of ['diensten','projecten']){
      const response=await fetch(`${base}/api/admin/section/${key}`,{method:'PUT',headers:{'content-type':'application/json',cookie:`${cookie.name}=${cookie.value}`},body:JSON.stringify({value:original[key]})});
      if(!response.ok)throw new Error(`Restore ${key} failed: ${response.status}`);
    }
    console.log('RESTORED demo records');
  }
  if(uploadedAsset){
    cloudinary.config({cloud_name:env.CLOUDINARY_CLOUD_NAME,api_key:env.CLOUDINARY_API_KEY,api_secret:env.CLOUDINARY_API_SECRET});
    await cloudinary.uploader.destroy(uploadedAsset.storagePath,{resource_type:'image'});
    await mongoose.connect(env.DATABASE_URL);
    await MediaAsset.deleteOne({_id:uploadedAsset.id || uploadedAsset._id});
    await mongoose.disconnect();
    console.log('RESTORED demo image');
  }
  await browser.close();
}
