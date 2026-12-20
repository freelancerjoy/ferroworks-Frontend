import {Fragment} from 'react'
import {Link} from 'react-router-dom'
import './product-article.css'

export default function ProductArticle({page:p,site}) {
  const sector=p.path.startsWith('/sectoren/')
  const phone=site.tel || '06 20 87 50 37'
  const button=<Link className="btn" to="/contact">{p.button} →</Link>
  const headings=p.body.flatMap((b,i)=>typeof b==='string' && b.startsWith('##')?[i]:[])
  const middle=headings[Math.ceil(headings.length/2)]
  return <article className="pa">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
      '@context':'https://schema.org','@type':'FAQPage',mainEntity:p.faqs.map(({q,a})=>({
        '@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}
      }))
    }).replace(/</g,'\\u003c')}}/>
    <header><div className="pa-grid">
      <div><nav><Link to="/">Home</Link> / <Link to={sector?'/sectoren':'/diensten'}>{sector?'Sectoren':'Diensten'}</Link> / {p.short}</nav>
      <h1>{p.title.slice(0,p.title.lastIndexOf(' '))} <span>{p.title.split(' ').at(-1)}</span></h1>
      <p>{p.intro}</p>{button}</div>
      <img src={p.image} alt={p.imageAlt || p.alts[0]}/></div></header>
    <div className="pa-grid">
      <div>{p.body.map((b,i)=><Fragment key={i}>
        {i===middle && p.photo2 && <img src={p.photo2} alt={p.photoAlt || p.alts[1] || p.title}/>}
        {Array.isArray(b)?<div className="pa-scroll"><table><thead><tr>{b[0].map((c,j)=><th scope="col" key={j}>{c}</th>)}</tr></thead>
          <tbody>{b.slice(1).map((r,k)=><tr key={k}>{r.map((c,j)=>j?<td key={j}>{c}</td>:<th scope="row" key={j}>{c}</th>)}</tr>)}</tbody></table></div>:
          b.startsWith('##')?<h2>{b.slice(2)}</h2>:<p>{b}</p>}
      </Fragment>)}
      {p.example && <><h2>Projectvoorbeeld</h2><p>{p.example}</p></>}
      <h2>{p.faqTitle}</h2>{p.faqs.map(({q,a})=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      <h2>Lees ook</h2>{p.links.map(([url,label])=><p key={url}><Link to={url}>{label} →</Link></p>)}{button}
      <h2>Werkgebied</h2><p>{p.area}</p></div>
      <aside><div><h3>{p.sidebar}</h3><p>Stuur je tekeningen, dan denken we met je mee en maken we een prijs.</p>{button}
      <a className="btn out" href={'tel:'+phone.replace(/[^+0-9]/g,'')}>{phone} →</a></div>
      <section><strong>Waarom FerroWorks</strong><br/>✓ Eén partij van tekening tot montage<br/>✓ EN 1090 EXC2 gecertificeerd<br/>✓ Eigen werkplaats in Boskoop</section></aside>
    </div>
  </article>
}
