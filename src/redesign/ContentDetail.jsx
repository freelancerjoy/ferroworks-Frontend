import { Link, useParams } from 'react-router-dom'
import { useCms } from '../cms/CmsContext'
import { useLanguage } from '../i18n/LanguageContext'
import RichTextContent, { stripHtml } from '../components/RichTextContent'
import workshop from '../assets/hero-background.jpeg'
import './content-detail.css'

const bullets = value => Array.isArray(value) ? value : String(value || '').split('\n').filter(Boolean)
function LinkedText({value,links=[],localizePath}) {
 const matches=links.filter(link=>link.text&&link.url).sort((a,b)=>b.text.length-a.text.length)
 if(!matches.length)return value
 const pattern=new RegExp(`(${matches.map(link=>link.text.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')})`,'gi')
 return String(value).split(pattern).map((part,i)=>{const match=matches.find(link=>link.text.toLowerCase()===part.toLowerCase());return match?<Link key={i} to={localizePath(match.url)}>{part}</Link>:part})
}
function Body({value,links,localizePath,photo,photoAlt}) {
 if(!Array.isArray(value))return /<[a-z][\s\S]*>/i.test(value || '') ? <RichTextContent content={value || ''}/> : String(value || '').split(/\n\s*\n/).filter(Boolean).map((paragraph,i)=><p key={i}>{paragraph}</p>)
 return value.flatMap((block,i)=>{
  const output=[]
  if(photo && i===Math.floor(value.length/2))output.push(<figure className="cd-inline-photo" key="inline-photo"><img src={photo} alt={photoAlt || 'Metaalwerk van FerroWorks'}/><figcaption>{photoAlt || 'Metaalwerk van FerroWorks'}</figcaption></figure>)
  if(block.type==='table')return [...output,<table key={i}><thead><tr>{block.headers.map((cell,j)=><th key={j}>{cell}</th>)}</tr></thead><tbody>{block.rows.map((row,j)=><tr key={j}>{row.map((cell,k)=><td key={k}>{cell}</td>)}</tr>)}</tbody></table>]
  if(typeof block==='string')return [...output,<p key={i}><LinkedText value={block} links={links} localizePath={localizePath}/></p>]
  const title=block.heading || block.title
  if(block.type==='h2')return [...output,<h2 key={i}>{block.text}</h2>]
  if(block.type==='quote' || block.quote)return [...output,<blockquote key={i}>{block.quote || block.text}</blockquote>]
  if(block.type==='list')return [...output,<ul key={i}>{bullets(block.items).map((s,j)=><li key={j}>{s}</li>)}</ul>]
  return [...output,<section key={i}>{title&&<h2>{title}</h2>}{links?.length?<p><LinkedText value={block.text || block.content || ''} links={links} localizePath={localizePath}/></p>:<RichTextContent content={block.text || block.content || ''}/ >}{block.bullets&&<ul>{bullets(block.bullets).map((s,j)=><li key={j}>{s}</li>)}</ul>}</section>]
 })
}
export default function ContentDetail({type='service',allowDraft=false}) {
 const {cms}=useCms();const {slug}=useParams();const {localizePath}=useLanguage();const service=type==='service'
 const records=service?cms.diensten || []:cms.blog || []
 const item=records.find(p=>String(p.slug || p.id)===slug && (service || allowDraft || (p.isPublished !== false && !['concept','draft'].includes(String(p.status).toLowerCase()))))
 const overview=service?'/diensten':'/blog';const overviewLabel=service?'Diensten':'Blog';const site=cms.site || {};const available=records.filter(p=>p!==item && (allowDraft || (p.isPublished!==false && !['concept','draft'].includes(String(p.status).toLowerCase()))));const related=item?.related?.length?item.related.map(path=>available.find(p=>path===`/blog/${p.slug || p.id}`)).filter(Boolean):available.slice(0,3);const relatedService=!service&&item?.links?.map(link=>(cms.productPages||[]).find(entry=>link.url===entry.path)||(cms.diensten||[]).find(entry=>link.url===`/diensten/${entry.slug||entry.id}`)).find(Boolean)
 if(!item)return <div className="cd-shell cd-missing"><div className="lbl">FerroWorks</div><h1>Pagina niet gevonden</h1><Link className="btn" to={localizePath(overview)}>Terug naar {overviewLabel.toLowerCase()} →</Link></div>
 const checklist=bullets(item.checklist);const lead=item.subtitle || item.excerpt || item.desc || '';const image=item.image || workshop
 return <div className={`content-detail ${service?'is-service':'is-article'}`}>
  <div className="cd-shell"><nav className="cd-breadcrumb" aria-label="Broodkruimel"><Link to={localizePath('/')}>Home</Link><span>/</span><Link to={localizePath(overview)}>{overviewLabel}</Link><span>/</span><span>{item.title}</span></nav></div>
  <header className="cd-hero"><div className="cd-shell cd-hero-grid"><div className="cd-hero-copy"><div className="lbl">{service?`Onze expertise${item.nr ? ` · ${item.nr}`:''}`:item.category || 'Kennis & praktijk'}</div><h1>{item.title}</h1>{!service&&<div className="cd-meta">{[item.date,item.author&&`Door ${item.author}, FerroWorks`,item.readTime].filter(Boolean).join(' · ')}</div>}<p>{stripHtml(lead)}</p>{service&&<Link className="btn" to={localizePath('/contact')}>Bespreek je project <span aria-hidden="true">↗</span></Link>}</div><figure className="cd-hero-image"><img src={image} alt={item.image ? item.imageAlt || item.title : 'Metaalbewerking in de werkplaats'} width="960" height="760" fetchPriority="high"/><figcaption><span>FERROWORKS</span><span>{service?'Van tekening tot montage':item.category || 'Kennis & praktijk'}</span></figcaption></figure></div></header>
  <div className="cd-shell cd-layout"><article className="cd-article">{service&&<><div className="lbl">Over deze dienst</div><h2>{item.subtitle || item.title}</h2></>}<Body value={item.body || item.sections || item.description || item.excerpt || item.desc} links={item.links} localizePath={localizePath} photo={!service&&item.photoDescription?image:item.photo2} photoAlt={item.image ? item.imageAlt : 'Metaalbewerking in de werkplaats'}/>{item.faq?.length>0&&<section className="cd-faq"><h2>Veelgestelde vragen</h2>{item.faq.map((entry,i)=><details key={i}><summary>{entry.q}</summary><p>{entry.a}</p></details>)}</section>}{item.cta?.title&&<section className="cd-article-cta"><h2>{item.cta.title}</h2><p>{item.cta.text}</p><Link className="btn" to={localizePath(item.cta.url || '/contact')}>{item.cta.button} →</Link></section>}{checklist.length>0&&<section className="cd-scope"><h2>Wat we voor je doen</h2><ul>{checklist.map((line,i)=><li key={i}><span aria-hidden="true">✓</span>{line}</li>)}</ul></section>}</article>
   <aside className="cd-sidebar"><div className="cd-contact"><h2>{service?'Jouw project. Onze expertise.':'Vraag over je project?'}</h2><p>{service?'Bespreek je project met ons.':'Stuur je tekening, dan denken we mee en maken we een prijs.'}</p><Link className="btn" to={localizePath('/contact')}>{service?'Neem contact op':'Stuur je tekening'} →</Link>{site.tel&&<a className="cd-phone" href={`tel:${site.tel.replace(/[^+\d]/g,'')}`}>{site.tel} →</a>}</div>{service?<nav className="cd-side-nav" aria-label={overviewLabel}><h3>Onze diensten</h3>{available.slice(0,5).map((p,i)=><Link key={p.slug||p.id||i} to={localizePath(`${overview}/${p.slug||p.id}`)}>{p.title}</Link>)}</nav>:<div className="cd-why"><h3>Waarom FerroWorks</h3><ul><li>Één partij van tekening tot montage</li><li>EN 1090 EXC2 gecertificeerd</li><li>Eigen werkplaats in Boskoop</li></ul></div>}</aside>
  </div>
  {(related.length>0||relatedService)&&<section className="cd-related"><div className="cd-shell"><div className="cd-related-heading"><div><h2>{service?'Ook voor jouw project':'Lees ook'}</h2></div></div><div className="cd-related-grid">{[...related.map(p=>({p,path:allowDraft?`/admin/blog/${p.slug||p.id}/preview`:`${overview}/${p.slug||p.id}`,label:service?'Dienst':'Blog'})),...(relatedService?[{p:relatedService,path:relatedService.path||`/diensten/${relatedService.slug||relatedService.id}`,label:'Dienst'}]:[])].slice(0,3).map(({p,path,label},i)=><Link className="cd-related-card" key={path||i} to={localizePath(path)}><img src={p.image||image} alt={p.imageAlt||p.title}/><div className="cd-related-card-copy"><span className="cd-card-number">{label}</span><h3>{p.title}</h3></div></Link>)}</div></div></section>}
 </div>
}
