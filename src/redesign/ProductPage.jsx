import { Link, useLocation } from 'react-router-dom'
import { useCms } from '../cms/CmsContext'
import { useLanguage } from '../i18n/LanguageContext'
import { stripHtml } from '../components/RichTextContent'
import './product-page.css'
import ProductArticle from './ProductArticle'

const published = page => page && !['concept', 'draft', 'offline'].includes(String(page.status || '').toLowerCase()) && page.image

export default function ProductPage() {
  const { cms } = useCms()
  const { pathname } = useLocation()
  const { localizePath } = useLanguage()
  const page = (cms.productPages || []).find(item => item.path === pathname)
  if (published(page) && page.faqTitle && Array.isArray(page.body)) return <ProductArticle page={page} site={cms.site}/>
  if (!published(page)) return <div className="product-page product-page-missing"><h1>Pagina niet gevonden</h1><Link to={localizePath('/sectoren')}>Terug naar overzicht →</Link></div>
  const projects = (cms.projecten || []).filter((item, index) => (page.projects || []).includes(item.slug || item.id || String(item.title || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')))
  return <article className="product-page">
    <div className="product-page-inner">
      <nav aria-label="Broodkruimel"><Link to={localizePath('/')}>Home</Link><span> / </span><Link to={localizePath(pathname.startsWith('/sectoren') ? '/sectoren' : '/diensten')}>{pathname.startsWith('/sectoren') ? 'Sectoren' : 'Diensten'}</Link><span> / {page.title}</span></nav>
      <div className="lbl">FerroWorks · Maatwerk in metaal</div>
      <h1>{page.title}</h1>
      <p className="product-page-lead">{stripHtml(page.intro)}</p>
      <img className="product-page-hero" src={page.image} alt={page.title} width="1200" height="650"/>
      <section><h2>Wat we maken</h2><ul>{(page.makes || []).map(item => <li key={item}>{item === 'Reparaties' ? <Link to={localizePath('/diensten/reparatie')}>{item} →</Link> : item}</li>)}</ul></section>
      {projects.length > 0 && <section><h2>Projecten</h2><div className="product-page-projects">{projects.map(project => <Link key={project.slug || project.title} to={localizePath('/projecten/' + (project.slug || project.id || String(project.title).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')))}>{project.image && <img src={project.image} alt="" loading="lazy"/>}<strong>{project.title}</strong><span>Bekijk project →</span></Link>)}</div></section>}
      <section><h2>Veelgestelde vragen</h2>{(page.faqs || []).map(item => <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}</section>
      <section className="product-page-quote"><h2>Bespreek je project</h2><p>Stuur je tekening, foto of vraag. We denken graag met je mee.</p><Link className="btn" to={localizePath('/contact')}>Vraag een offerte aan →</Link></section>
    </div>
  </article>
}
