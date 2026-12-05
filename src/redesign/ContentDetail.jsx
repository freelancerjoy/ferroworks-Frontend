import { Link, useParams } from 'react-router-dom'
import { useCms } from '../cms/CmsContext'
import { useLanguage } from '../i18n/LanguageContext'
import RichTextContent, { stripHtml } from '../components/RichTextContent'
import workshop from '../assets/hero-background.jpeg'
import './content-detail.css'

const bullets = value => Array.isArray(value) ? value : String(value || '').split('\n').filter(Boolean)
function Body({value}) {
 if(!Array.isArray(value))return /<[a-z][\s\S]*>/i.test(value || '') ? <RichTextContent content={value || ''}/> : String(value || '').split(/\n\s*\n/).filter(Boolean).map((paragraph,i)=><p key={i}>{paragraph}</p>)
 return value.map((block,i)=>{
  if(typeof block==='string')return <p key={i}>{block}</p>
  const title=block.heading || block.title
  if(block.type==='h2')return <h2 key={i}>{block.text}</h2>
  if(block.type==='quote' || block.quote)return <blockquote key={i}>{block.quote || block.text}</blockquote>
  if(block.type==='list')return <ul key={i}>{bullets(block.items).map((s,j)=><li key={j}>{s}</li>)}</ul>
  return <section key={i}>{title&&<h2>{title}</h2>}<RichTextContent content={block.text || block.content || ''}/>{block.bullets&&<ul>{bullets(block.bullets).map((s,j)=><li key={j}>{s}</li>)}</ul>}</section>
 })
}
export default function ContentDetail({type='service'}) {
 const {cms}=useCms();const {slug}=useParams();const {localizePath}=useLanguage();const service=type==='service'
 const records=service?cms.diensten || []:cms.blogPosts?.length?cms.blogPosts:cms.blog || []
 const item=records.find(p=>String(p.slug || p.id)===slug && (service || !['concept','draft'].includes(String(p.status).toLowerCase())))
 const overview=service?'/diensten':'/blog';const overviewLabel=service?'Diensten':'Blog';const site=cms.site || {};const related=records.filter(p=>p!==item && !['concept','draft'].includes(String(p.status).toLowerCase())).slice(0,3)
 if(!item)return <div className="cd-shell cd-missing"><div className="lbl">FerroWorks</div><h1>Pagina niet gevonden</h1><Link className="btn" to={localizePath(overview)}>Terug naar {overviewLabel.toLowerCase()} →</Link></div>
 const checklist=bullets(item.checklist);const lead=item.subtitle || item.excerpt || item.desc || '';const image=item.image || workshop
 return <div className={`content-detail ${service?'is-service':'is-article'}`}>
  <div className="cd-shell"><nav className="cd-breadcrumb" aria-label="Broodkruimel"><Link to={localizePath('/')}>Home</Link><span>/</span><Link to={localizePath(overview)}>{overviewLabel}</Link><span>/</span><span>{item.title}</span></nav></div>
  <header className="cd-hero"><div className="cd-shell cd-hero-grid"><div className="cd-hero-copy"><div className="lbl">{service?`Onze expertise${item.nr ? ` · ${item.nr}`:''}`:item.category || 'Kennis & praktijk'}</div><h1>{item.title}</h1><p>{stripHtml(lead)}</p>{service?<Link className="btn" to={localizePath('/contact')}>Bespreek je project <span aria-hidden="true">↗</span></Link>:<div className="cd-meta">{[item.date,item.readTime].filter(Boolean).join(' · ')}</div>}</div><figure className="cd-hero-image"><img src={image} alt={item.title} width="960" height="760" fetchPriority="high"/><figcaption><span>FERROWORKS</span><span>{service?'Van tekening tot montage':item.category || 'Kennis & praktijk'}</span></figcaption></figure></div></header>
  <div className="cd-shell cd-layout"><article className="cd-article"><div className="lbl">{service?'Over deze dienst':'Het artikel'}</div><h2>{service?item.subtitle || item.title:item.title}</h2><Body value={item.body || item.sections || item.description || item.excerpt || item.desc}/>{checklist.length>0&&<section className="cd-scope"><h2>Wat we voor je doen</h2><ul>{checklist.map((line,i)=><li key={i}><span aria-hidden="true">✓</span>{line}</li>)}</ul></section>}</article>
   <aside className="cd-sidebar"><div className="cd-contact"><div className="lbl">Direct contact</div><h2>Jouw project.<br/>Onze expertise.</h2><p>Een vraag over {service?'deze dienst':'dit onderwerp'}? Bespreek het met ons.</p><Link className="btn" to={localizePath('/contact')}>Neem contact op →</Link>{site.tel&&<a className="cd-phone" href={`tel:${site.tel.replace(/[^+\d]/g,'')}`}>{site.tel}</a>}{site.email&&<a className="cd-email" href={`mailto:${site.email}`}>{site.email}</a>}</div><nav className="cd-side-nav" aria-label={overviewLabel}><h3>{service?'Onze diensten':'Meer artikelen'}</h3>{records.filter(p=>!['concept','draft'].includes(String(p.status).toLowerCase())).map((p,i)=><Link key={p.slug || p.id || i} aria-current={p===item?'page':undefined} to={localizePath(`${overview}/${p.slug || p.id}`)}><span>{p.title}</span><span aria-hidden="true">↗</span></Link>)}</nav></aside>
  </div>
  {related.length>0&&<section className="cd-related"><div className="cd-shell"><div className="cd-related-heading"><div><div className="lbl">Verder ontdekken</div><h2>{service?'Ook voor jouw project':'Lees ook'}</h2></div><Link to={localizePath(overview)}>Alle {overviewLabel.toLowerCase()} ↗</Link></div><div className="cd-related-grid">{related.map((p,i)=><Link className="cd-related-card" key={p.slug || p.id || i} to={localizePath(`${overview}/${p.slug || p.id}`)}><span className="cd-card-number">{service?p.nr || String(i+1).padStart(2,'0'):p.category || 'Artikel'}</span><h3>{p.title}</h3><p>{stripHtml(p.subtitle || p.excerpt || p.desc || '')}</p><span className="cd-card-link">{service?'Bekijk dienst':'Lees artikel'} <span aria-hidden="true">↗</span></span></Link>)}</div></div></section>}
 </div>
}
