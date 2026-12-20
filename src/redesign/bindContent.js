import templates from './templates.json'
import { stripHtml } from '../components/RichTextContent'
import heroFallback from '../assets/hero-background.jpeg'
import aboutFallback from '../assets/about/about-us1.jpeg'
import michelFallback from '../assets/michel.jpg'
import michelCtaPhoto from '../assets/michel-cta.jpeg'

const clone = value => JSON.parse(JSON.stringify(value))
const nodes = node => (node?.children || []).filter(n => typeof n !== 'string')
const all = (node, predicate) => !node || typeof node === 'string' ? [] : [...(predicate(node) ? [node] : []), ...nodes(node).flatMap(n => all(n,predicate))]
const tag = (node,name) => all(node,n => n.tag === name)
const cls = (node,name) => all(node,n => (n.attrs.class || '').split(' ').includes(name))
const txt = node => typeof node === 'string' ? node : (node?.children || []).map(txt).join(' ')
const put = (node,value) => { if(node && value != null) node.children = [stripHtml(String(value))] }
const label = (node,value) => { if(node && value != null) node.children = [stripHtml(String(value)), ...nodes(node).filter(n => n.attrs['aria-hidden'])] }
const rich = (node,value) => { if(node && value != null) { node.tag='div';node.richContent=String(value);node.children=[] } }
const photo = (node,url,alt) => { if(node && url) {node.mediaURL=url;node.mediaAlt=alt || '';node.children=node.children.filter(n => typeof n !== 'string' && !/^FOTO|^KAART/.test(txt(n).trim()))} }
const link = (node,url) => {if(node && url)node.attrs.href=url}
const slug = (item,i=0) => String(item.slug || item.id || item.title || `project-${i+1}`).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')
const projectURL = (item,i) => `/projecten/${slug(item,i)}`
const projectCategory = item => /^hekwerk(en)?$/i.test(String(item.category || '')) ? 'Hekwerken' : item.category || 'Maatwerk'
export const publicPosts = cms => (cms.blog || []).filter(p => p.isPublished !== false && !['concept','draft'].includes(String(p.status).toLowerCase()))
function repeat(parent,prototype,items,bind) {
 if(!parent || !prototype || !Array.isArray(items))return
 parent.children=items.map((item,i) => {const node=clone(prototype);bind(node,item,i);return node})
}
function bindCard(node,item,i,type='project') {
 const url=type==='project'?projectURL(item,i):`/blog/${item.slug || item.id}`
 const title=tag(node,'h2')[0] || tag(node,'h3')[0]
 if(title?.children.some(n => typeof n!=='string' && n.tag==='a'))put(tag(title,'a')[0],item.title);else put(title,item.title)
 put(tag(node,'p')[0],item.excerpt || item.desc || item.description || '')
 const ph=cls(node,'ph')[0];photo(ph,item.image,item.title)
 const badge=ph && tag(ph,'span')[0];put(badge,type==='project'?projectCategory(item):item.category || '')
 const mono=cls(node,'mono')[0];put(mono,type==='project'?(item.regio || item.region || ''):[item.category,item.date].filter(Boolean).join(' · '))
 if(node.tag==='a')link(node,url)
 tag(node,'a').forEach(a => link(a,url))
}
function filters(container,items,active) {
 if(!container)return
 const originals=nodes(container).filter(n => n.tag==='a');const prototype=originals[0]
 if(!prototype)return
 const inactive=originals.find(n=>n.attrs.style?.includes('background: #DCDCD8')) || originals.find(n=>!n.attrs.style?.includes('background: #2E2F31')) || prototype
 const selected=originals.find(n=>n.attrs.style?.includes('background: #2E2F31')) || prototype
 const prefix=container.children.filter(n=>typeof n!=='string' && n.tag!=='a')
 container.children=[...prefix,...items.map(value=>{const n=clone(value===active?selected:inactive);put(n,value);n.tag='button';n.attrs.type='button';n.action={type:'filter',value};n.attrs['aria-pressed']=value===active;return n})]
}
function bindServices(source,cms,page) {
 const services=cms.diensten
 if(!Array.isArray(services))return
 if(page==='home') {
  const grid=all(source,n=>nodes(n).some(c=>c.attrs.class==='tile'))[0];const prototype=grid && nodes(grid)[0]
  repeat(grid,prototype,services,(node,item,i)=>{link(node,`/diensten/${item.slug || item.id}`);put(tag(node,'h3')[0] || nodes(cls(node,'bar')[0])[1],item.title);put(tag(node,'p')[0],item.subtitle || item.excerpt || '');photo(cls(node,'ph')[0],item.image,item.title);put(nodes(cls(node,'bar')[0])[0],item.nr || String(i+1).padStart(2,'0'))})
 } else {
  const section=nodes(source).filter(n=>n.tag==='section')[1];const prototypes=nodes(section)
  if(section && prototypes.length)section.children=services.map((item,i)=>{const row=clone(prototypes[i%prototypes.length]);put(tag(row,'h2')[0],item.title);put(tag(row,'p')[0],item.excerpt || item.subtitle || '');photo(cls(row,'ph')[0],item.image,item.title);const content=nodes(row).find(n=>!n.attrs.class?.includes('ph'));put(nodes(content)[0],item.nr || String(i+1).padStart(2,'0'));const ul=tag(row,'ul')[0];repeat(ul,nodes(ul)[0],String(item.checklist || '').split('\n').filter(Boolean),(li,s)=>put(tag(li,'span')[0],s));return row})
  const hero=nodes(source).find(n=>n.tag==='section');const chips=all(hero,n=>nodes(n).some(c=>c.tag==='a' && /Engineering/.test(txt(c))))[0]
  if(chips){const prototype=nodes(chips)[0];repeat(chips,prototype,services,(n,s,i)=>{label(n,`${s.nr || String(i+1).padStart(2,'0')} ${s.title}`);link(n,`/diensten/${s.slug || s.id}`)})}
 }
 const items=cms.watFerna?.items
 if(Array.isArray(items)) {
  const sections=nodes(source).filter(n=>n.tag==='section');const target=page==='home'?sections.find(n=>n.section==='DIENSTEN'):sections[2]
  const grid=all(target,n=>nodes(n).some(c=>tag(c,'h3').length && /padding: 28px/.test(c.attrs.style || ''))).at(-1)
  if(grid)repeat(grid,nodes(grid)[0],items,(n,s,i)=>{put(tag(n,'h3')[0],s.title);put(tag(n,'p')[0],s.desc || s.text);put(nodes(n)[0],String(i+1).padStart(2,'0'))})
 }
}
function bindAbout(source,cms) {
 const about=cms.overOns || {};const story=about.verhaal || {};const sections=nodes(source).filter(n=>n.tag==='section')
 put(tag(sections[0],'h1')[0],[story.title1,story.title2].filter(Boolean).join(' ') || undefined);put(tag(sections[0],'p')[0],story.heroSubtitle);
 const content=sections[1];put(tag(content,'h2')[0],story.storyTitle)
 tag(content,'p').forEach((p,i)=>rich(p,story[`tekst${i+1}`]));photo(cls(content,'ph')[0],story.image1 || story.heroImage || aboutFallback)
 const timeline=sections[2];put(cls(timeline,'lbl')[0],about.timelineEyebrow);put(tag(timeline,'h2')[0],about.timelineTitle);const grid=nodes(timeline).find(n=>n.attrs.style?.includes('grid-template-columns'))
 if(Array.isArray(about.timeline))repeat(grid,nodes(grid)[0],about.timeline,(n,item)=>{put(tag(n,'h3')[0],item.title);put(tag(n,'p')[0],item.text)})
 const team=sections[3];put(tag(team,'h2')[0],about.teamTitle || cms.teamSection?.title);const teamGrid=nodes(team).find(n=>n.attrs.style?.includes('grid-template-columns'))
 const people=Array.isArray(about.people)?about.people:Array.isArray(about.team)?about.team:cms.teamSection?.items
 if(Array.isArray(people))repeat(teamGrid,nodes(teamGrid)[0],people,(n,item)=>{put(tag(n,'h3')[0],item.name);put(cls(n,'mono')[0],item.role);const ps=tag(n,'p');put(ps[0],item.description || item.bio || '');put(ps[1],item.quote || '');photo(cls(n,'ph')[0],item.image || (/michel/i.test(item.name || '')?michelFallback:undefined),item.name)})
 const values=sections[4];put(tag(values,'h2')[0],about.valuesTitle);const valuesGrid=all(values,n=>n.attrs.style?.includes('grid-template-columns'))[0]
 if(Array.isArray(about.waarden))repeat(valuesGrid,nodes(valuesGrid)[0],about.waarden,(n,item,i)=>{put(nodes(n)[0],item.number || String(i+1).padStart(2,'0'));put(tag(n,'h3')[0],item.title);put(tag(n,'p')[0],item.text)})
 if(Array.isArray(about.locations)) {const row=nodes(sections[5])[0];const proto=nodes(row).find(n=>n.tag==='span'&&!n.attrs['aria-hidden']);if(row&&proto){const marker=nodes(row).find(n=>n.tag==='span'&&n.attrs['aria-hidden']);row.children=[...nodes(row).filter(n=>n.attrs.class==='lbl'),...about.locations.flatMap((s,i)=>{const n=clone(proto);put(n,s);return i&&marker?[clone(marker),n]:[n]})]}}
}
function bindProjectDetail(source,cms,currentSlug) {
 const projects=cms.projecten || []
 const requestedSlug=currentSlug==='hekwerk-amsterdam-de-pijp-rvs-balustrade-op-maat'?'hekwerk-amsterdam-de-pijp':currentSlug
 const project=projects.find((p,i)=>slug(p,i)===currentSlug)||projects.find((p,i)=>slug(p,i)===requestedSlug)
 if(!project){source.children=[...nodes(source).filter(n=>n.tag==='header'||n.tag==='footer'),{tag:'section',attrs:{style:'max-width:1280px;margin:0 auto;padding:80px 32px'},children:[{tag:'h1',attrs:{},children:['Project niet gevonden']}]}];return}
 const sections=nodes(source).filter(n=>n.tag==='section');const hero=sections[0]
 put(tag(hero,'h1')[0],project.title);put(tag(hero,'span')[0],project.category || '');photo(cls(hero,'ph')[0],project.image,project.title)
 const breadcrumb=nodes(hero)[0];breadcrumb.children=breadcrumb.children.map(n=>typeof n==='string'&&n.includes('/ Hekwerk')?` / ${project.title}`:n)
 const body=nodes(sections[1])[0];put(tag(body,'h2')[0],project.subtitle || project.title);rich(tag(body,'p')[0],project.body || project.desc || project.description || project.excerpt || '');put(tag(body,'p')[1],'')
 const aside=tag(sections[1],'aside')[0];const rows=nodes(aside).filter(n=>n.tag==='div');const values=[project.regio || project.region,project.category,project.materiaal || project.material,project.opdrachtgever || project.client,project.scope]
 rows.forEach((n,i)=>put(nodes(n)[1],values[i] || ''))
 const images=(project.gallery || project.images || []).map(p=>typeof p==='string'?{url:p}:{url:p.url || p.src || p.image,alt:p.alt}).filter(p=>p.url)
 const gallery=nodes(sections[2])[0];repeat(gallery,nodes(gallery)[0],images,(n,img)=>photo(n,img.url,img.alt || project.title))
 const related=nodes(sections[3]).find(n=>n.attrs.style?.includes('grid-template-columns'));repeat(related,nodes(related)[0],projects.filter((p,i)=>slug(p,i)!==currentSlug).slice(0,3),(n,p,i)=>bindCard(n,p,i))
}
function bindCta(source,cms) {
 const cta=nodes(source).find(n=>n.section==='CONTACT');if(!cta)return
 const about=cms.overOns || {}
 const heading=tag(cta,'h2')[0];const headingText=about.ctaTitle
 if(headingText && stripHtml(String(headingText)).replace(/\s+/g,' ').trim()!==txt(heading).replace(/\s+/g,' ').trim())put(heading,headingText)
 put(tag(cta,'p')[0],about.ctaSubtitle)
 const buttons=cls(cta,'btn');label(buttons[0],about.ctaButton);link(buttons[0],about.ctaLink)
 photo(cls(cta,'ph')[0],about.ctaImage || cms.ctaSection?.image || michelCtaPhoto,'Michel')
}
export function bindReference(page,cms,{category='Alles',slide=0,slug:currentSlug,language='nl'}={}) {
 const source=clone(templates[page] || templates.home);const sections=nodes(source).filter(n=>n.tag==='section');const site=cms.site || {}
 // Global content replacements keep every reference wrapper and inline style intact.
 function global(node) {
  if(typeof node==='string')return node
  if(node.tag==='a' && node.attrs.href?.startsWith('tel:')){node.attrs.href='tel:+31620875037';if(nodes(node).length===0)put(node,site.tel)}
  if(node.tag==='a' && node.attrs.href?.startsWith('mailto:')){node.attrs.href=`mailto:${site.email || 'info@ferro.works'}`;if(nodes(node).length===0)put(node,site.email)}
  if(['span','p'].includes(node.tag) && /^Rijneveld/.test(txt(node).trim()) && site.adres){put(node,site.adres);return node}
  node.children=node.children.map(child=>{
   if(typeof child!=='string')return global(child)
   if(child.trim()==='06 20 87 50 37')return site.tel || child
   if(child.trim()==='info@ferro.works')return site.email || child
   if(/^Rijneveld/.test(child.trim()))return site.adres || child
   return child
  });return node
 }
 global(source)
 if(page!=='over-ons'){
  const sharedCta=clone(nodes(templates['over-ons']).find(n=>n.section==='CONTACT'))
  source.children=nodes(source).filter(n=>n.section!=='CONTACT').flatMap(n=>n.tag==='footer'?[sharedCta,n]:[n])
 }
 if(page==='home') {
  const hero=cms.hero || {};const h1=tag(sections[0],'h1')[0]
  if(hero.line1){
   const accent=clone(tag(h1,'span')[0]);const title=stripHtml(hero.line1).trim();const parts=title.match(/^(.*?)\s+(in\s+)(.+)$/i)
   if(parts){put(accent,parts[3]);h1.children=[parts[1]+' ',{tag:'br',attrs:{},children:[]},parts[2],accent]}
   else {const words=title.split(/\s+/);put(accent,words.pop());h1.children=words.length?[words.join(' ')+' ',{tag:'br',attrs:{},children:[]},accent]:[accent]}
   if(hero.line2)put(cls(sections[0],'lbl')[0],hero.line2)
  }
  put(tag(sections[0],'p')[0],hero.subtitle);const ctas=cls(sections[0],'btn');label(ctas[0],hero.cta);link(ctas[0],hero.ctaLink);label(ctas[1],hero.cta2);link(ctas[1],hero.ctaLink2);photo(sections[0],hero.image || heroFallback)
  const story=cms.uwProject || {};put(tag(sections[1],'h2')[0],[story.titleAccent,story.titleMain].filter(Boolean).join(' ') || undefined);const ps=tag(sections[1],'p');rich(ps[0],story.text1);rich(ps[1],story.text2);photo(cls(sections[1],'ph')[0],story.image1 || cms.overOns?.verhaal?.image1 || aboutFallback)
  const projects=cms.projecten
  if(Array.isArray(projects)) {
   const section=sections[2];const categories=['Alles',...new Set(projects.map(projectCategory))];const selected=projects.filter(p=>category==='Alles'||projectCategory(p)===category);const project=selected[slide%Math.max(1,selected.length)]
   const grid=nodes(section).find(n=>n.attrs.style?.includes('margin: -8px'));filters(grid,categories,category)
   const controls=tag(section,'button').filter(b=>b.attrs['aria-label']);controls.forEach((n,i)=>n.action={type:'slide',value:i?1:-1,count:selected.length})
   put(tag(section,'span').find(n=>n.attrs.class==='mono'),`${selected.length?slide%selected.length+1:0} / ${selected.length}`)
   if(project){put(tag(section,'h3')[0],project.title);const panel=nodes(section).at(-1);const copy=nodes(panel)[0];put(cls(copy,'mono')[0],[project.category,project.regio || project.region].filter(Boolean).join(' · '));const facts=all(copy,n=>n.attrs.style?.includes('grid-template-columns'))[0];const values=[project.materiaal || project.material,project.afwerking || project.finish,project.scope];nodes(facts).forEach((n,i)=>put(nodes(n)[1],values[i] || ''));tag(copy,'a').forEach(n=>link(n,projectURL(project,projects.indexOf(project))));photo(cls(panel,'ph')[0],project.image,project.title)}
  }
  const faqSection=sections.find(n=>n.section==='FAQ');const parent=all(faqSection,n=>nodes(n).some(c=>c.tag==='details'))[0];const faqs=cms.faq || cms.faqs
  put(tag(faqSection,'h2')[0],cms.faqSection?.title)
  if(Array.isArray(faqs))repeat(parent,nodes(parent)[0],faqs,(n,f)=>{put(tag(n,'summary')[0],f.q || f.question);rich(tag(n,'p')[0],f.a || f.answer)})
  const clients=sections.find(n=>n.section==='OPDRACHTGEVERS');const row=nodes(clients)[0];const items=cms.clientLogos?.items
  if(Array.isArray(items)){const proto=nodes(row).find(n=>n.attrs.class!=='lbl');if(proto)row.children=[...nodes(row).filter(n=>n.attrs.class==='lbl'),...items.map(item=>{const n=clone(proto);put(n,item.alt || item.name || '');if(item.image)n.children=[{tag:'img',attrs:{src:item.image,alt:item.alt || item.name || '',style:'max-width:140px;max-height:56px;object-fit:contain'},children:[]}];return n})]}
 }
 if(page==='home'||page==='diensten')bindServices(source,cms,page)
 if(page==='over-ons')bindAbout(source,cms)
 if(page==='projecten' && Array.isArray(cms.projecten)) {
  const section=sections[0];const grid=nodes(section).find(n=>nodes(n).some(c=>c.tag==='article'));const categories=['Alles',...new Set(cms.projecten.map(projectCategory))];filters(nodes(section).find(n=>nodes(n).some(c=>c.tag==='a'&&txt(c)==='Alles')),categories,category)
  repeat(grid,nodes(grid)[0],cms.projecten.filter(p=>category==='Alles'||projectCategory(p)===category),(n,p,i)=>bindCard(n,p,i))
 }
 if(page==='blog') {
  all(source,n=>n.tag==='p' && /voorbeelden/i.test(txt(n))).forEach(n=>put(n,''))
  const posts=publicPosts(cms);const categories=['Alles',...new Set(posts.map(p=>p.category || 'Kennis'))];filters(nodes(sections[1])[0],categories,category);const filtered=posts.filter(p=>category==='Alles'||(p.category || 'Kennis')===category)
  const featured=nodes(sections[1]).find(n=>n.tag==='a');const grid=nodes(sections[2])[0]
  if(filtered[0])bindCard(featured,filtered[0],0,'blog');else if(featured)sections[1].children=sections[1].children.filter(n=>n!==featured)
  repeat(grid,nodes(grid)[0],filtered.slice(1),(n,p,i)=>bindCard(n,p,i+1,'blog'))
 }
 if(page==='project-voorbeeld')bindProjectDetail(source,cms,currentSlug)
 if(page==='kwaliteit') {
  const quality=(cms.pages || []).find(item=>item.key==='quality' || item.path==='/kwaliteit') || {}
  for(const [pattern,field] of [[/EN 1090-certificaat/i,'certificateEn1090'],[/VCA-certificaat/i,'certificateVca'],[/Voorbeeld opleverdossier/i,'exampleDossier']]) {
   const node=tag(source,'a').find(item=>pattern.test(txt(item)))
   if(!node)continue
   if(quality[field])link(node,quality[field])
   else {node.tag='span';delete node.attrs.href;put(node,txt(node).replace(/Download\s*[↓↗→]?/i,'PDF volgt'))}
  }
 }
 const key={'over-ons':'about',diensten:'services',projecten:'projects',blog:'blog',contact:'contactPage',kwaliteit:'quality'}[page]
 const config=(cms.pages || []).find(p=>p.key===key || p.path===`/${page}`)
 if(config && page!=='project-voorbeeld') {if(config.heroTitle)put(tag(sections[0],'h1')[0],config.heroTitle);if(config.heroSubtitle)put(tag(sections[0],'p')[0],config.heroSubtitle);photo(cls(sections[0],'ph')[0],config.heroImage)}
 if(page==='contact'){const contact=cms.contact || {};put(tag(sections[0],'h1')[0],config?.heroTitle || [contact.hero?.title1,contact.hero?.title2].filter(Boolean).join(' ') || undefined);put(tag(sections[0],'p')[0],config?.heroSubtitle || contact.hero?.subtitle);const openLink=tag(sections[1],'a').find(n=>txt(n).trim().startsWith('Open'));if(openLink)put(nodes(openLink).at(-1),contact.openingstijden);const map=sections.flatMap(section=>cls(section,'ph')).find(n=>txt(n).includes('KAART'));if(map){map.children=[{tag:'iframe',attrs:{title:'FerroWorks locatie op Google Maps',src:contact.mapEmbed || 'https://maps.google.com/maps?cid=14868719407007312591&output=embed',loading:'lazy',referrerpolicy:'no-referrer-when-downgrade',style:'width:100%;height:100%;border:0'},children:[]}];map.attrs.style='height:380px;padding:0;overflow:hidden';}}
 bindCta(source,cms)
 // Keep the persisted path even when presentation filters remove siblings.
 function indexFields(node, path) {
  if (typeof node === 'string') return
  node.editorPath = path
  node.children.forEach((child, index) => indexFields(child, path ? path + '.' + index : String(index)))
 }
 if (page === 'home' || page === 'over-ons') indexFields(source, '')
 if(page==='home'||page==='over-ons')for(const [key,value] of Object.entries((page==='home'?cms.hero:cms.overOns)?.referenceContent || {})){
  const [path,type]=key.split(':');let node=source
  for(const index of path.split('.'))node=node?.children?.[Number(index)]
  if(type==='text-child' && typeof node==='string' && typeof value==='string'){const parts=path.split('.');const childIndex=Number(parts.pop());let parent=source;for(const index of parts)parent=parent?.children?.[Number(index)];if(parent?.children)parent.children[childIndex]=value;continue}
  if(!node || typeof node!=='object' || typeof value!=='string')continue
  if(type==='text'){node.children=[value];delete node.richContent}
  else if(type==='richContent')node.richContent=value
  else if(type==='mediaURL')node.mediaURL=value
  else if(type==='src'||type==='href')node.attrs[type]=value
 }
 // Apply presentation changes after CMS overrides to preserve saved editor paths.
 if(page==='home') {
  const storyPhoto=cls(sections[1],'ph')[0]
  if(storyPhoto)storyPhoto.children=storyPhoto.children.filter(n=>typeof n==='string'||!nodes(n).some(c=>txt(c).trim()==='± 1 MM'))
  const projectSection=sections.find(n=>n.section==='UITGELICHT PROJECT')
  const panel=nodes(projectSection).at(-1);const copy=nodes(panel)[0]
  if(copy)copy.children=copy.children.filter(n=>typeof n==='string'||!n.attrs.style?.includes('grid-template-columns'))
  tag(copy,'a').forEach(a=>tag(a,'span').forEach(span=>{span.attrs.style='color: #fff'}))
  const faqSection=sections.find(n=>n.section==='FAQ')
  tag(faqSection,'details').forEach(n=>{delete n.attrs.open})
 }
 if(page==='over-ons') {
  source.children=source.children.filter(n=>n!==sections[3])
 }
 if(page==='diensten') {
  nodes(sections[1]).forEach((row,i)=>{
   const service=cms.diensten?.[i];if(!service)return
   const content=nodes(row).find(n=>!(n.attrs.class || '').split(' ').includes('ph'))
   content?.children.push({tag:'a',attrs:{class:'btn reference-service-link',href:`/diensten/${service.slug || service.id}`,'aria-label':`${language==='en'?'View service':'Bekijk de dienst'}: ${stripHtml(service.title || '')}`,style:'align-self: flex-start; margin-top: 24px'},children:[language==='en'?'View service ':'Bekijk de dienst ',{tag:'span',attrs:{'aria-hidden':'true'},children:['→']}]})
  })
 }
 return source
}
