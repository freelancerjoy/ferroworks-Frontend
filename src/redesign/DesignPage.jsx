import { createElement, useEffect, useState } from 'react'
import { sectorTarget } from './homeSections'
import { useNavigate, Link, Outlet, useLocation, useParams, useSearchParams } from 'react-router-dom'
import templates from './templates.json'
import { useCms } from '../cms/CmsContext'
import { useLanguage } from '../i18n/LanguageContext'
import { api } from '../api/client'
import RichTextContent, { stripHtml } from '../components/RichTextContent'
import { getProjects, PROJECT_IMAGES } from '../pages/ProjectenPage'
import { DEFAULT_CMS } from '../cms/defaultContent'
import brandLogo from '../assets/ferroworks-logo.png'
import michelPhoto from '../assets/michel.jpg'
import heroImage from '../assets/hero-background.jpeg'
import workshop from '../assets/about/about-us1.jpeg'
import detailImage from '../assets/about/about-us2.jpeg'
import teamImage from '../assets/about/about-us3.jpeg'
import industryImage from '../assets/past work/Offshore-constructie-300x190.webp'
import './reference.css'
import './redesign.css'

const text = n => typeof n === 'string' ? n : (n?.children || []).map(text).join(' ')
const children = n => (n?.children || []).filter(c => typeof c !== 'string')
const attrs = { class: 'className', for: 'htmlFor', tabindex: 'tabIndex', colspan: 'colSpan', rowspan: 'rowSpan', autocomplete: 'autoComplete', viewbox: 'viewBox', 'stroke-width': 'strokeWidth', 'stroke-linecap': 'strokeLinecap', 'stroke-linejoin': 'strokeLinejoin' }
function styleObject(css = '') {
  return Object.fromEntries(css.split(';').filter(x => x.includes(':')).map(x => {
    const i = x.indexOf(':'); return [x.slice(0,i).trim().replace(/-([a-z])/g, (_,c) => c.toUpperCase()), x.slice(i+1).trim()]
  }))
}
const routeNames = [['over ons','/over-ons'],['diensten','/diensten'],['projecten','/projecten'],['kwaliteit','/kwaliteit'],['blog','/blog'],['contact','/contact'],['privacy','/privacy-policy'],['voorwaarden','/algemene-voorwaarden']]
function destination(label, href) {
  const s = label.toLowerCase().trim()
  if (s === 'home' || s.includes('ferro works')) return '/'
  if (/engineering|ontwerp/.test(s) && s.length < 70) return '/diensten/engineering'
  if (/productie|bewerking/.test(s) && s.length < 70) return '/diensten/productie'
  if (/montage/.test(s) && s.length < 40) return '/diensten/montage'
  if (/reparatie|onderhoud/.test(s) && s.length < 60) return '/diensten/reparatie'
  if (href && href !== '#' && !href.endsWith('.html')) return href
  if (/offerte|tekening|bespreek|bericht|vraag|bel ons|download/.test(s)) return '/contact'
  if (/project/.test(s) && !/projecten/.test(s)) return '/projecten'
  return routeNames.find(([name]) => s.includes(name))?.[1] || '/contact'
}
function Photo({ src, alt, className = '', style }) {
  return <div className={`fw-photo ${className}`} style={style}><img src={src || workshop} alt={alt || 'Metaalmaatwerk uit de werkplaats van FerroWorks'} loading="lazy" /></div>
}
function Template({ node, page = 'home', path = '0' }) {
  const { cms } = useCms()
  const { localizePath } = useLanguage()
  if (typeof node === 'string') {
    if (node.trim() === '06 20 87 50 37') return cms.site?.tel || node
    if (/^info@ferro\.works$/.test(node.trim())) return cms.site?.email || node
    if (/^Rijneveld/.test(node.trim())) return cms.site?.adres || node
    return node.replace(/\[AANVULLEN[^\]]*\]/g, '').replace(/\[DATUM\]/g, '').replace(/\[NAAM\]/g, 'FerroWorks')
  }
  if (!node) return null
  const { tag, attrs: a, children: contents } = node
  const props = {}
  for (const [k,v] of Object.entries(a)) props[attrs[k] || k] = k === 'style' ? styleObject(v) : v === null ? true : v
  if (tag === 'script') return null
  if (tag === 'div' && children(node).some(c => c.attrs?.class === 'tile')) return <Services compact />
  if (tag === 'a' && /Download/.test(text(node))) return <Link {...props} to={localizePath('/contact')}>{text(node).replace(/Download.*$/, 'Opvragen →')}</Link>
  if (tag === 'h1' && page === 'home' && cms.hero?.line1 && cms.hero.line1 !== DEFAULT_CMS.hero.line1) return <h1 {...props}>{cms.hero.line1}</h1>
  if (tag === 'p' && page === 'home' && text(node).startsWith('Van tekening tot montage.') && cms.hero?.subtitle && cms.hero.subtitle !== DEFAULT_CMS.hero.subtitle) return <p {...props}>{cms.hero.subtitle}</p>
  if (tag === 'h1' && page !== 'home') {
    const key = { 'over-ons':'about', diensten:'services', projecten:'projects', blog:'blog', contact:'contactPage', kwaliteit:'quality' }[page]
    const custom = (cms.pages || []).find(p => p.key === key)
    const original = (DEFAULT_CMS.pages || []).find(p => p.key === key)
    if(custom?.heroTitle && custom.heroTitle !== original?.heroTitle) return <h1 {...props}>{custom.heroTitle}</h1>
  }
  if (tag === 'header') return <Header />
  if (tag === 'footer') return <Footer />
  if (tag === 'form') return <ContactForm style={props.style} />
  if (tag === 'a') {
    let href = destination(text(node), a.href)
    if (href.startsWith('tel:')) href = `tel:${(cms.site?.tel || '+31620875037').replace(/[^+\d]/g,'')}`
    if (href.startsWith('mailto:')) href = `mailto:${cms.site?.email || 'info@ferro.works'}`
    if (href.startsWith('/')) return <Link {...props} to={localizePath(href)}>{contents.map((n,i) => <Template key={i} node={n} page={page} path={`${path}.${i}`} />)}</Link>
    props.href = href
  }
  if (a.class?.split(' ').includes('ph')) {
    const caption = contents.filter(n => typeof n === 'string').join(' ')
    if (/^KAART:/i.test(caption.trim())) {
      const address = cms.site?.adres || 'Rijneveld 83A, 2771 XW Boskoop'
      return <div className="fw-location-map" style={props.style}><iframe title="Locatie FerroWorks in Boskoop" src={`https://maps.google.com/maps?q=${encodeURIComponent(address)}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade"/><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`} target="_blank" rel="noopener noreferrer">{address} — Route bekijken ↗</a></div>
    }
    const isHero = tag === 'section'
    const photo = /michel/i.test(caption) ? michelPhoto : /richard|team|eigenaar/i.test(caption) ? teamImage : /detail|lasnaad|verbinding/i.test(caption) ? workshop : /tekening|model/i.test(caption) ? detailImage : workshop
    props.style = {...props.style, backgroundImage:'none', backgroundColor:'#242527', position:props.style?.position || 'relative', overflow:'hidden'}
    props.className = 'fw-photo-slot'
    return createElement(tag, props, <img className="fw-slot-image" src={isHero ? cms.hero?.image || heroImage : photo} alt={isHero ? '' : 'FerroWorks — staal, RVS en aluminium'} loading={isHero ? 'eager' : 'lazy'} />, isHero && <div className="fw-hero-shade" />, contents.filter(n => typeof n !== 'string' && !/FOTO:/.test(text(n))).map((n,i) => <Template key={i} node={n} page={page} path={`${path}.${i}`} />))
  }
  // Replace the reference's labelled photo notes, which are not public content.
  if (typeof contents?.[0] === 'string' && /^FOTO:/.test(contents[0].trim())) return null
  return createElement(tag, props, ...contents.map((n,i) => <Template key={i} node={n} page={page} path={`${path}.${i}`} />))
}
export function Header() {
  const { cms } = useCms()
  const { localizePath } = useLanguage()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  return <header className="fw-header"><div className="fw-container fw-nav"><Link to={localizePath('/')} className="fw-brand" aria-label="FerroWorks home"><img className="fw-brand-image" src={brandLogo} alt="FerroWorks" width="651" height="316"/></Link><button className="fw-menu" aria-expanded={open} aria-controls="fw-navigation" onClick={() => setOpen(!open)}>{open ? 'Sluiten ×' : 'Menu ☰'}</button><nav id="fw-navigation" className={open ? 'is-open' : ''} aria-label="Hoofdnavigatie">{routeNames.slice(0,6).map(([label,url]) => <Link key={url} to={localizePath(url)} aria-current={pathname === localizePath(url) ? 'page' : undefined} onClick={() => setOpen(false)}>{label.charAt(0).toUpperCase()+label.slice(1)}</Link>)}</nav><div className="fw-nav-contact"><a href="tel:+31620875037">{cms.site?.tel || '06 20 87 50 37'}</a><Link to={localizePath('/contact')} className="btn">Neem contact op</Link></div></div></header>
}
export function Footer() {
  const { cms } = useCms(); const { localizePath } = useLanguage(); const site = cms.site || {}
  return <footer className="fw-footer"><div className="fw-container fw-footer-grid"><div><Link to={localizePath('/')} className="fw-brand" aria-label="FerroWorks home"><img className="fw-brand-image" src={brandLogo} alt="FerroWorks" width="651" height="316"/></Link><p>Staalbouw & metaalmaatwerk.<br/>Van tekening tot montage.</p></div><div><h3>FerroWorks</h3>{routeNames.slice(0,6).map(([label,url]) => <Link key={url} to={localizePath(url)}>{label.charAt(0).toUpperCase()+label.slice(1)}</Link>)}</div><div><h3>Contact</h3><p>{site.adres || 'Rijneveld 83a, 2771 XW Boskoop'}</p><a href="tel:+31620875037">{site.tel || '06 20 87 50 37'}</a><a href={`mailto:${site.email || 'info@ferro.works'}`}>{site.email || 'info@ferro.works'}</a></div></div><div className="fw-container fw-footer-bottom"><span>© {new Date().getFullYear()} FerroWorks</span><div><Link to={localizePath('/privacy-policy')}>Privacyverklaring</Link><Link to={localizePath('/algemene-voorwaarden')}>Algemene voorwaarden</Link></div></div></footer>
}
export function DesignLayout() {
  const { pathname } = useLocation()
  return <div className="fw-redesign"><a className="fw-skip" href="#main-content">Naar inhoud</a><Header/><main id="main-content" key={pathname}><Outlet/></main><Footer/></div>
}
function ContactForm({ style }) {
  const [status,setStatus] = useState(''); const [error,setError] = useState(''); const [file,setFile] = useState('')
  async function submit(e) {
    e.preventDefault(); if (status === 'sending') return
    const form = e.currentTarget; const data = new FormData(form)
    const attachment = data.get('attachment')
    if (attachment?.size > 10*1024*1024) { setError('De bijlage mag maximaal 10 MB zijn.'); return }
    if (!attachment?.size) data.delete('attachment')
    const kind = data.get('onderwerp'); data.delete('onderwerp')
    if (kind) data.set('bericht', `Onderwerp: ${kind}\n\n${data.get('bericht')}`)
    setStatus('sending'); setError('')
    try { await api.submitContact(data); setStatus('success'); form.reset(); setFile('') }
    catch (err) { setStatus(''); setError(err.message || 'Versturen mislukt. Probeer het opnieuw.') }
  }
  return <form className="fw-contact-form" style={style} onSubmit={submit}><div className="lbl">Vertel ons over je project</div><h2 className="h2">Waar kunnen we mee helpen?</h2><p>Stuur je tekening of vraag. We denken graag met je mee.</p><div className="fw-form-grid">{[['naam','Naam','text',true,'name'],['bedrijf','Bedrijf','text',false,'organization'],['email','E-mailadres','email',true,'email'],['telefoon','Telefoon','tel',false,'tel']].map(([name,label,type,required,autoComplete]) => <label key={name}>{label}{required && ' *'}<input name={name} type={type} required={required} autoComplete={autoComplete}/></label>)}</div><label>Waar gaat je vraag over?<select name="onderwerp"><option value="">Kies…</option>{['Balkon','Hekwerk / balustrade','Trap','Constructiewerk','Reparatie & onderhoud','Anders'].map(s => <option key={s}>{s}</option>)}</select></label><label>Je bericht *<textarea name="bericht" rows={5} required/></label><label className="fw-upload">Tekening of foto toevoegen<input name="attachment" type="file" accept=".pdf,.dwg,.dxf,.jpg,.jpeg,.png" onChange={e => setFile(e.target.files[0]?.name || '')}/><small>{file || 'PDF, DWG, DXF, JPG of PNG · maximaal 10 MB'}</small></label><button className="btn" disabled={status === 'sending'} type="submit">{status === 'sending' ? 'Bezig met versturen…' : 'Verstuur bericht →'}</button>{error && <p role="alert" className="fw-error">{error}</p>}{status === 'success' && <p role="status" className="fw-success">Bedankt! Je bericht is ontvangen. We nemen contact met je op.</p>}</form>
}
function Cta() {
 const source = children(templates.home).find(n => n.section === 'CONTACT')
 return <Template node={source}/>
}
function Filters({ items, active, onChange }) { return <div className="fw-filters" aria-label="Filter op categorie">{items.map(s => <button key={s} type="button" className={active === s ? 'active' : ''} aria-pressed={active === s} onClick={() => onChange(s)}>{s}</button>)}</div> }
function ProjectCard({ project, index }) { const { localizePath } = useLanguage(); return <article className="fw-card"><Link to={localizePath(`/projecten/${project.slug}`)} className="fw-card-media"><Photo src={project.image || PROJECT_IMAGES[index % PROJECT_IMAGES.length]} alt={project.title}/><span className="fw-tag">{project.category}</span></Link><div className="fw-card-body"><h2><Link to={localizePath(`/projecten/${project.slug}`)}>{project.title}</Link></h2><div className="mono">{project.regio}</div><p>{stripHtml(project.excerpt)}</p><Link className="btn" to={localizePath(`/projecten/${project.slug}`)}>Bekijk project →</Link></div></article> }
function Projects({ featured = false }) {
  const { cms } = useCms(); const { localizePath } = useLanguage(); const [params,setParams] = useSearchParams(); const [slide,setSlide] = useState(0)
  const all = getProjects(cms); const active = params.get('category') || 'Alles'; const categories = ['Alles',...new Set(all.map(p => p.category))]; const list = all.filter(p => active === 'Alles' || p.category === active); const current = list[slide % (list.length || 1)]
  const filter = s => { setSlide(0); const next = new URLSearchParams(params); if(s === 'Alles') next.delete('category'); else next.set('category',s); setParams(next,{replace:true}) }
  return <section className="fw-container fw-section"><div className="fw-section-heading"><div>{featured && <div className="lbl">Wat we maken</div>}{!featured && <h1>Projecten</h1>}</div>{featured && <div className="fw-slide-controls"><span>{list.length ? (slide % list.length)+1 : 0} / {list.length}</span><button aria-label="Vorig project" disabled={!list.length} onClick={() => setSlide((slide+list.length-1)%list.length)}>←</button><button aria-label="Volgend project" disabled={!list.length} onClick={() => setSlide((slide+1)%list.length)}>→</button></div>}</div><Filters items={categories} active={active} onChange={filter}/>{featured && current ? <div className="fw-featured"><div className="fw-featured-copy"><div className="mono">{current.category} · {current.regio}</div><h2>{current.title}</h2><p>{stripHtml(current.excerpt)}</p><Link to={localizePath(`/projecten/${current.slug}`)}>Bekijk het project <span>→</span></Link></div><Photo src={current.image || PROJECT_IMAGES[slide % PROJECT_IMAGES.length]} alt={current.title}/></div> : <div className="fw-card-grid">{list.map((p,i) => <ProjectCard key={p.slug} project={p} index={i}/>)}</div>}{!list.length && <p role="status">Geen projecten in deze categorie.</p>}</section>
}
const sectorCards = [
  { title: 'Utiliteit en woningbouw', image: PROJECT_IMAGES[0], intro: 'Kies wat je zoekt', anchor: 'utiliteit-en-woningbouw', items: ['Staalconstructies', 'Balkons', 'Trappen', 'Hekwerken'] },
  { title: 'Industrie', image: industryImage, anchor: 'industrie', items: ['TIG-laswerk', 'Machineframes', 'Seriewerk', 'Reparaties'] },
  { title: 'Scheepsbouw', anchor: 'scheepsbouw', items: ['Aluminium decking', 'Railingwerk', 'Storage-uitrusting'] },
]
export function WhoWeAre() {
 const { localizePath } = useLanguage()
 return <section className="fw-container fw-home-about"><div><div className="lbl">Wie we zijn</div><h2>Precisie uit de<br/>jachtbouw</h2></div><div><p>FerroWorks is een metaalbedrijf uit Boskoop. We maken staalconstructies, balkons, trappen en hekwerken op maat, en laswerk in RVS en aluminium.</p><p>In de jachtbouw leerden we nauwkeurig werken, en dat doen we nog steeds. We denken vooraf met je mee en blijven betrokken tot het staat.</p><Link to={localizePath('/over-ons')}>Meer over ons <span>→</span></Link></div></section>
}
export function ActiveIn() {
 const { localizePath } = useLanguage()
 const { cms } = useCms()
 const cards = sectorCards.map((card, index) => index === 0 ? { ...card, image: getProjects(cms)[0]?.image || card.image } : card)

 return <section className="fw-container fw-home-sectors"><div className="lbl">Actief in</div><div className="fw-home-section-title"><h2>Bouw, industrie en scheepsbouw</h2><p>Maatwerk in staal, RVS en aluminium.</p></div><div className="fw-home-sector-grid">{cards.map((card, index) => <article key={card.title}><div className={`fw-home-sector-photo ${card.image ? '' : 'is-placeholder'}`}>{card.image && <img src={card.image} alt="" loading="lazy"/>}<div><h3>{card.title}</h3>{index === 0 ? <span>{card.intro}</span> : <Link to={localizePath(`/sectoren/${card.anchor}`)}>Lees meer →</Link>}</div></div><ul>{card.items.map((item,j) => <li key={item}><Link to={localizePath(sectorTarget(card.anchor,j))}>{item}<span>→</span></Link></li>)}</ul></article>)}</div></section>
}
export function HowWeWork() {
 const { localizePath } = useLanguage()
 const steps = [
  { title:'Engineering & Ontwerp', description:'Van eerste schets tot goedgekeurde productietekening', image:detailImage },
  { title:'Productie & Bewerking', description:'Zagen, lasersnijden, zetten en gecertificeerd laswerk in eigen werkplaats', image:workshop },
  { title:'Montage en reparatie op locatie', description:'Plaatsen, lassen en herstellen', image:PROJECT_IMAGES[1] },
 ]
 return <section className="fw-home-process"><div className="fw-container"><div className="lbl">Van tekening tot montage</div><div className="fw-home-section-title"><h2>Zo werken we</h2><p>Eén partij voor het hele traject. Je kunt ons voor één stap inschakelen, of voor alles.</p></div><div className="fw-home-steps">{steps.map((step,i) => <article key={step.title}><div className="fw-home-step-photo"><img src={step.image} alt="" loading="lazy"/><span>{String(i+1).padStart(2,'0')}</span></div><h3>{step.title}</h3><p>{step.description}</p></article>)}</div><div className="fw-home-credentials"><div><h3>EN 1090</h3><p>EXC2 en CE-markering voor constructief staal.</p></div><div><h3>VCA</h3><p>Veilig en volgens de regels werken op de bouwplaats.</p></div><div><h3>Metaalunie</h3><p>Lid, met heldere afspraken over levering en garantie.</p></div></div><Link className="btn" to={localizePath('/kwaliteit')}>Meer over kwaliteit →</Link></div></section>
}
function Blog() {
 const { cms } = useCms(); const { localizePath } = useLanguage(); const [params,setParams] = useSearchParams(); const active = params.get('category') || 'Alles'
 const posts = (cms.blogPosts || cms.blog || []).filter(p => p.isPublished !== false && !['draft','concept','Concept'].includes(p.status)); const list = posts.filter(p => active === 'Alles' || (p.category || 'Kennis') === active)
 return <section className="fw-container fw-section"><Filters items={['Alles',...new Set(posts.map(p => p.category || 'Kennis'))]} active={active} onChange={s => {const next = new URLSearchParams(params); if(s==='Alles') next.delete('category'); else next.set('category',s); setParams(next,{replace:true})}}/><div className="fw-blog-grid">{list.map((p,i) => <Link className={`fw-card ${i===0 ? 'fw-blog-featured' : ''}`} key={p.slug || p.id || i} to={localizePath(`/blog/${p.slug || p.id}`)}><Photo src={p.image || PROJECT_IMAGES[i % PROJECT_IMAGES.length]} alt={p.title}/><div className="fw-card-body"><div className="mono">{p.category || 'Kennis'}{p.date ? ` · ${p.date}` : ''}</div><h2>{p.title}</h2><p>{stripHtml(p.excerpt || p.desc || p.description || '')}</p><span className="fw-read">Lees artikel →</span></div></Link>)}</div>{!list.length && <p role="status">Er zijn nog geen artikelen in deze categorie.</p>}</section>
}
function Services({ compact = false }) {
 const { cms } = useCms(); const { localizePath } = useLanguage(); const allServices = cms.diensten || []
 const ordered = ['engineering','productie','montage','reparatie'].map(id => allServices.find(s => (s.slug || s.id) === id)).filter(Boolean)
 const services = compact && ordered.length === 4 ? ordered : allServices
 if(compact) return <div className="fw-service-tiles">{services.slice(0,4).map((service,i) => <Link key={service.id || i} className="tile" to={localizePath(`/diensten/${service.slug || service.id}`)}><Photo src={service.image || [PROJECT_IMAGES[0],workshop,PROJECT_IMAGES[1],heroImage][i]} alt={service.title}/><div className="bar"><div className="fw-service-number">{String(i+1).padStart(2,'0')}</div><h3>{service.title}</h3><p>{stripHtml(service.subtitle || service.excerpt || '')}</p></div></Link>)}</div>
 return <section className="fw-container">{services.map((service,i) => <article className={`fw-service-row ${i%2 ? 'reverse' : ''}`} key={service.id || i}><Photo src={service.image || [PROJECT_IMAGES[0],workshop,PROJECT_IMAGES[1],heroImage][i%4]} alt={service.title}/><div><span className="fw-service-number">{String(i+1).padStart(2,'0')}</span><h2>{service.title}</h2><p>{stripHtml(service.excerpt || service.subtitle || '')}</p>{service.checklist && <ul>{service.checklist.split('\n').map(t => <li key={t}><span aria-hidden="true">✓</span>{t}</li>)}</ul>}<Link className="fw-read" to={localizePath(`/diensten/${service.slug || service.id}`)}>Meer over deze dienst →</Link></div></article>)}</section>
}
function Faq() {
 const { cms } = useCms(); const source = templates.home.children.find(n => typeof n !== 'string' && n.section === 'FAQ')
 const faqs = cms.faq || cms.faqs
 if(!Array.isArray(faqs) || !faqs.length) return <Template node={source}/>
 return <section className="fw-container fw-section fw-faq"><div><div className="lbl">FAQ</div><h2>Veelgestelde vragen</h2></div><div>{faqs.map((f,i) => <details key={i}><summary>{f.q || f.question}</summary><p>{f.a || f.answer}</p></details>)}</div></section>
}
export default function DesignPage({ page = 'home' }) {
 const source = templates[page] || templates.home
 if (page === 'home') {
  const sections = children(source)
  const named = name => sections.find(n => n.section === name)
  return <><Template node={named('HERO')} page="home"/><WhoWeAre/><ActiveIn/><Projects featured/><HowWeWork/><Template node={named('OPDRACHTGEVERS')} page="home"/><Faq/><Cta/></>
 }
 return <>{children(source).filter(n => n.tag !== 'header' && n.tag !== 'footer').map((n,i) => {
  if(n.section === 'CONTACT') return <Cta key={i}/>
  if(page === 'diensten' && i === 1) return <Services key={i}/>
  if(page === 'home' && n.section === 'FAQ') return <Faq key={i}/>
  if(page === 'home' && n.section === 'UITGELICHT PROJECT') return <Projects key={i} featured/>
  if(page === 'projecten' && n.section === 'PROJECTEN') return <Projects key={i}/>
  if(page === 'blog' && i > 0) return i === 1 ? <Blog key={i}/> : null
  return <Template key={i} node={n} page={page}/>
 })}</>
}
function ProjectReferenceDetail({ project }) {
 const { cms } = useCms(); const { localizePath } = useLanguage()
 const related = getProjects(cms).filter(p => p.slug !== project.slug).slice(0,3)
 const gallery = (Array.isArray(project.gallery) ? project.gallery : Array.isArray(project.images) ? project.images : []).map(p => typeof p === 'string' ? {src:p} : {src:p.url || p.src || p.image,alt:p.alt}).filter(p => p.src)
 const facts = [['Locatie',project.regio],['Categorie',project.category],['Materiaal',project.materiaal || project.material],['Opdrachtgever',project.opdrachtgever || project.client],['Scope',project.scope]].filter(([,value]) => value)
 return <>
  <section className="fw-container fw-project-hero">
   <nav className="fw-breadcrumb" aria-label="Broodkruimel"><Link to={localizePath('/')}>Home</Link><span>/</span><Link to={localizePath('/projecten')}>Projecten</Link><span>/</span><span>{project.title}</span></nav>
   <span className="fw-project-category">{project.category}</span><h1>{project.title}</h1>
   <Photo src={project.image || PROJECT_IMAGES[0]} alt={project.title}/>
  </section>
  <section className="fw-container fw-project-overview"><article><div className="lbl">Over dit project</div><h2>{project.subtitle || project.title}</h2><RichTextContent content={project.body || project.excerpt}/></article><aside><h2>Projectgegevens</h2><dl>{facts.map(([label,value]) => <div key={label}><dt className="mono">{label}</dt><dd>{value}</dd></div>)}</dl><Link className="btn" to={localizePath('/contact')}>Vergelijkbaar project? &rarr;</Link></aside></section>
  {gallery.length > 0 && <section className="fw-container fw-project-gallery" aria-label="Projectfotos">{gallery.map((photo,i) => <Photo key={i} src={photo.src} alt={photo.alt || `${project.title} - detail ${i+1}`}/>)}</section>}
  {related.length > 0 && <section className="fw-container fw-section"><div className="fw-section-heading"><div><div className="lbl">Meer projecten</div><h2>Bekijk ook</h2></div><Link className="btn" to={localizePath('/projecten')}>Alle projecten &rarr;</Link></div><div className="fw-related-grid">{related.map((p,i) => <ProjectCard key={p.slug} project={p} index={i}/>)}</div></section>}
  <Cta/>
 </>
}
export function DesignDetail({ type }) {
 const { cms } = useCms(); const { slug } = useParams(); const { localizePath } = useLanguage()
 const project = type === 'project'; const service = type === 'service'; const collection = project ? getProjects(cms) : service ? cms.diensten || [] : cms.blogPosts || cms.blog || []
 const item = collection.find(p => String(p.slug || p.id) === slug)
 const back = project ? '/projecten' : service ? '/diensten' : '/blog'
 if(project && item) return <ProjectReferenceDetail project={item}/>
 if(!item) return <section className="fw-container fw-section"><h1>Niet gevonden</h1><p>Deze pagina is niet beschikbaar.</p><Link className="btn" to={localizePath(back)}>Terug naar overzicht →</Link></section>
 return <><section className="fw-container fw-section fw-detail"><Link className="fw-read" to={localizePath(back)}>← Terug naar overzicht</Link><div className="lbl">{item.category || (service ? 'Onze diensten' : 'Kennis & praktijk')}</div><h1>{item.title}</h1><p className="fw-intro">{stripHtml(item.excerpt || item.subtitle || item.desc || '')}</p><Photo src={item.image || PROJECT_IMAGES[0]} alt={item.title}/><div className="fw-detail-body">{Array.isArray(item.body) ? item.body.map((block,i) => <div key={i}>{block.heading && <h2>{block.heading}</h2>}<RichTextContent content={block.text || block.content || ''}/></div>) : <RichTextContent content={item.body || item.description || item.desc || item.excerpt || ''}/ >}{item.checklist && <ul>{item.checklist.split('\n').map(s => <li key={s}>{s}</li>)}</ul>}</div></section><Cta/></>
}

export function DesignSupplement({ sectors = false }) {
 const { cms } = useCms(); const { pathname, hash } = useLocation(); const { localizePath } = useLanguage()
 const navigate = useNavigate()
 useEffect(() => {
   if (!sectors || !hash) return
   if (pathname === '/sectoren' && ['#industrie','#scheepsbouw'].includes(hash)) {
     navigate('/sectoren/'+hash.slice(1), { replace:true })
     return
   }
   document.getElementById(hash.slice(1))?.scrollIntoView()
 }, [sectors, pathname, hash, navigate])
 const canonical = pathname.replace('/en/terms-and-conditions','/algemene-voorwaarden').replace('/en/privacy-policy','/privacy-policy')
 const config = (cms.pages || []).find(p => p.path === canonical) || {}
 const title = sectors ? 'Actief in jouw sector.' : config.heroTitle || config.name || 'Pagina niet gevonden'
 const sourceSectors = cms.sectoren || []
 const design = sourceSectors.find(item => item.id === 'architectuur')
 const sectorList = [
  sourceSectors.find(item => ['bouw','utiliteit-en-woningbouw'].includes(item.id)),
  sourceSectors.find(item => item.id === 'industrie'),
  sourceSectors.find(item => ['maritiem','scheepsbouw'].includes(item.id)),
 ].filter(Boolean).map((item, i) => i === 0 ? { ...item, naam: 'Utiliteit en woningbouw', items: [item.items, design?.items].filter(Boolean).join('\n') } : i === 2 ? { ...item, naam: 'Scheepsbouw', intro: 'Voor scheepsbouw en maritieme toepassingen maken we onderdelen in staal, RVS en aluminium. We denken mee over uitvoering en montage.' } : item)
 return <><section className="fw-supplement-hero"><div className="fw-container"><div className="lbl">FerroWorks · Boskoop</div><h1>{title}</h1><p>{sectors ? 'Staal, RVS en aluminium op maat. Van ontwerp en engineering tot montage op locatie.' : config.heroSubtitle || config.metaDescription}</p></div></section><section className="fw-container fw-section">{sectors ? <div className="fw-service-grid">{sectorList.map((sector,i) => <article id={i === 0 ? "utiliteit-en-woningbouw" : i === 1 ? "industrie" : "scheepsbouw"} className="fw-card fw-sector-card" key={sector.id || i}>{i === 2 && !sector.image ? <div className="fw-photo fw-sector-photo-pending"><span>Scheepsbouw</span><small>Projectfoto volgt</small></div> : <Photo src={sector.image || PROJECT_IMAGES[i%PROJECT_IMAGES.length]} alt={sector.naam || sector.title}/>}<div className="fw-card-body"><div className="lbl">{String(i+1).padStart(2,'0')}</div><h2>{sector.naam || sector.title}</h2><p>{stripHtml(sector.intro || sector.omschrijving || sector.tagline || sector.desc || '')}</p>{sector.items && <ul>{sector.items.split('\n').map(t => <li key={t}>{t}</li>)}</ul>}<Link className="fw-read" to={localizePath('/contact')}>Bespreek je project →</Link></div></article>)}</div> : <article className="fw-legal"><RichTextContent content={config.body || 'Neem contact op voor meer informatie.'}/>{config.pdfUrl && <a className="btn" href={config.pdfUrl} target="_blank" rel="noopener noreferrer">{config.pdfLabel || 'Bekijk document'} ↗</a>}</article>}</section><Cta/></>
}



