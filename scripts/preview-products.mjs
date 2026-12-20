import fs from 'node:fs'
import {DEFAULT_CMS as cms} from '../src/cms/defaultContent.js'
import {PDF_BLOGS as blogs} from '../src/cms/pdfBlogs.js'
import {render} from '../dist-server/entry-server.js'
const pages=JSON.parse(fs.readFileSync('scripts/product-copy.json','utf8'))
const targets=[[1,2, '/diensten/hekwerken'],[3,'/diensten/hekwerken','Trappen'],[4,'/diensten/balkons','/diensten/trappen'],[5,'/kwaliteit','Staalconstructies'],[5,7,6,10,'Industrie'],[9,'/sectoren/industrie','Scheepsbouw']]
const names=['Balkons','Trappen','Hekwerken','Staalconstructies','Industrie','Scheepsbouw']
pages.forEach((p,i)=>{
  p.short=names[i]
  p.sidebar=['Stalen balkons','Stalen trappen','Hekwerk of balustrade','Staalconstructie','Laswerk','Metaalwerk voor aan boord'][i]+' nodig?'
  p.button=i<4?'Vraag een prijs aan':'Stuur je tekening'
  p.links=targets[i].map(t=>typeof t==='number'?['/blog/'+blogs[t-1].slug,blogs[t-1].title]:t.startsWith('/')?[t,pages.find(x=>x.path===t)?.title||'Kwaliteit']:['/projecten?category='+t,'Projecten · '+t])
  const hero=blogs[[0,2,3,10,6,8][i]], detail=blogs[[1,3,5,9,9,6][i]]
  Object.assign(p,{image:hero.image,imageAlt:hero.imageAlt,photo2:detail.image,photoAlt:detail.imageAlt,status:'Gepubliceerd'})
})
cms.productPages=pages
const dir='../product-preview'
fs.mkdirSync(dir,{recursive:true})
const template=fs.readFileSync('dist/index.ssr.html','utf8').replace(/<script[\s\S]*?<\/script>/g,'').replace(/<title>.*?<\/title>|<(?:link rel="canonical"|meta name="description")[^>]*>/g,'')
for(const p of pages){
  const url='https://ferro.works'+p.path
  const schema={'@context':'https://schema.org','@type':'Service',name:p.title,url,provider:{'@type':'Organization',name:'FerroWorks',url:'https://ferro.works'}}
  let html=template.replace('<head>','<head><base href="http://localhost:4000/"><meta name="robots" content="noindex"><title>'+p.seoTitle+'</title><meta name="description" content="'+p.seoDescription+'"><link rel="canonical" href="'+url+'"><script type="application/ld+json">'+JSON.stringify(schema)+'</script>').replace('<div id="root"></div>',()=>'<div id="root">'+render(p.path,cms).html+'</div>')
  for(const q of pages)html=html.replaceAll('href="'+q.path+'"','href="'+new URL('../../product-preview/'+q.short+'.html',import.meta.url).href+'"')
  html=html.replace(/<link rel="stylesheet" crossorigin href="([^"]+)">/g,(_,file)=>'<style>'+fs.readFileSync('dist'+file,'utf8')+'</style>')
    .replace(/<img src="(\/[^"]+)"/g,(_,file)=>'<img src="data:image/'+file.split('.').pop()+';base64,'+fs.readFileSync('dist'+file).toString('base64')+'"')
  fs.writeFileSync(dir+'/'+p.short+'.html',html)
}
fs.writeFileSync(dir+'/index.html','<meta charset="utf-8"><style>body{font:20px Arial;margin:6%}a{display:block;padding:18px;color:#333;border-bottom:1px solid silver}</style><h1>FerroWorks · Concepten</h1>'+pages.map(p=>'<a href="'+p.short+'.html">'+p.title+' →</a>').join(''))
fs.writeFileSync(dir+'/products.json',JSON.stringify(pages,null,2))
