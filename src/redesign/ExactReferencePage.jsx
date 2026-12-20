import { createElement, useState } from 'react'
import { Link, Outlet, useLocation, useParams, useSearchParams } from 'react-router-dom'
import styles from './reference-styles.json'
import brandLogo from '../assets/ferroworks-logo.png'
import navbarLogo from '../assets/ferroworks-logo-black.png'
import { api } from '../api/client'
import { useCms } from '../cms/CmsContext'
import { useLanguage } from '../i18n/LanguageContext'
import { sanitizeRichText } from '../components/RichTextContent'
import { bindReference } from './bindContent'
import { ActiveIn } from './DesignPage'
import { homeSections } from './homeSections'
import './exact-reference.css'
import './redesign.css'

const elements = node => node.children.filter(child => typeof child !== 'string')
const nodeText = node => typeof node === 'string' ? node : node.children.map(nodeText).join(' ')
const names = {class:'className',for:'htmlFor',viewbox:'viewBox','stroke-width':'strokeWidth','stroke-linecap':'strokeLinecap','stroke-linejoin':'strokeLinejoin',tabindex:'tabIndex'}
const toStyle = value => Object.fromEntries((value || '').split(';').filter(part => part.includes(':')).map(part => {const split=part.indexOf(':');return [part.slice(0,split).trim().replace(/-([a-z])/g,(_,c)=>c.toUpperCase()),part.slice(split+1).trim()]}))
const links = [['over ons','/over-ons'],['diensten','/diensten'],['projecten','/projecten'],['kwaliteit','/kwaliteit'],['blog','/blog'],['contact','/contact']]
function routeFor(node) {
 const href=node.attrs.href;const label=nodeText(node).toLowerCase().trim()
 if(href && href!=='#' && !href.endsWith('.html')) return href
 if(node.attrs['aria-label']==='FerroWorks home' || label==='home')return '/'
 if(href?.endsWith('.html')) {
  const filename=href.split('/').pop().toLowerCase()
  const routes={'home-v4.dc.html':'/','overons.dc.html':'/over-ons','diensten.dc.html':'/diensten','projecten.dc.html':'/projecten','kwaliteit.dc.html':'/kwaliteit','blog.dc.html':'/blog','contact.dc.html':'/contact'}
  if(routes[filename])return routes[filename]
 }
 if(label.includes('bekijk project') && !label.includes('projecten'))return '/projecten'
 return links.find(([text])=>label.includes(text))?.[1] || '/contact'
}
function Logo({footer=false}) {
 return <Link to="/" aria-label="FerroWorks home" className={footer?'reference-logo reference-logo-footer':'reference-logo'}><img src={footer?brandLogo:navbarLogo} alt="FerroWorks" width={footer?651:1981} height={footer?316:793}/></Link>
}
function prepareForm(node) {
 let field=0
 function walk(current) {
  if(typeof current==='string')return current
  const attributes={...current.attrs}
  if(current.tag==='input')attributes.name=attributes.type==='file'?'attachment':['naam','bedrijf','email','telefoon'][field++]
  return {...current,attrs:attributes,children:current.children.map(walk)}
 }
 return walk(node)
}
function ReferenceForm({node}) {
 const [status,setStatus]=useState('');const [error,setError]=useState('')
 async function submit(event) {
  event.preventDefault();if(status==='sending')return
  const form=event.currentTarget;const payload=new FormData(form);const subject=payload.get('onderwerp');payload.delete('onderwerp')
  if(subject && subject!=='Kies…')payload.set('bericht',`${subject}\n\n${payload.get('bericht')}`)
  if(!payload.get('attachment')?.size)payload.delete('attachment')
  setStatus('sending');setError('')
  try{await api.submitContact(payload);form.reset();setStatus('success')}catch(err){setStatus('');setError(err.message)}
 }
 const context={status}
 const prepared=prepareForm(node)
 return <form style={toStyle(node.attrs.style)} onSubmit={submit}>{prepared.children.map((child,i)=><ReferenceNode node={child} key={i} form={context}/>)}{error&&<p role="alert">{error}</p>}{status==='success'&&<p role="status">Bedankt! Je bericht is ontvangen.</p>}</form>
}
function ReferenceHeader({node}) {
 const [open,setOpen]=useState(false)
 const row=JSON.parse(JSON.stringify(node.children.find(n=>typeof n!=='string')))
 const button={tag:'button',attrs:{type:'button',class:'reference-menu-toggle','aria-expanded':open,'aria-controls':'reference-navigation',style:'font:600 15px Barlow,sans-serif;min-height:44px;padding:0 16px;border:1px solid #CFCFCA;background:#fff;color:#2E2F31;cursor:pointer'},children:[open?'Sluiten ×':'Menu ☰'],action:{type:'menu'}}
 row.children.splice(1,0,button)
 const navigation=row.children.find(n=>typeof n!=='string'&&n.tag==='nav')
 if(navigation)navigation.attrs.id='reference-navigation'
 return <header style={toStyle(node.attrs.style)} className="reference-header" data-menu-open={open}><ReferenceNode node={row} onAction={()=>setOpen(!open)}/></header>
}
export function ReferenceNode({node,form,footer=false,onAction}) {
 const { localizePath } = useLanguage()
 if(typeof node==='string')return node
 const {tag,attrs,children}=node
 if(tag==='img' && !attrs.src)return null
 if(tag==='header')return <ReferenceHeader node={node}/>
 if(tag==='script')return null
 if(tag==='form')return <ReferenceForm node={node}/>
 if(tag==='a' && attrs['aria-label']==='FerroWorks home')return <Logo/>
 if(footer && tag==='div' && elements(node).some(n=>n.tag==='span'&&nodeText(n)==='FW'))return <Logo footer/>
 const props={}
 for(const [key,value] of Object.entries(attrs))props[names[key]||key]=key==='style'?toStyle(value):value===null?true:value
 if(tag==='circle')props.style={...props.style,cx:Number(attrs.cx || 0),cy:Number(attrs.cy || 0),r:Number(attrs.r || 0),...(attrs.stroke?{stroke:attrs.stroke,strokeWidth:Number(attrs['stroke-width'] || 2.5),fill:'none'}:{}),...(attrs.fill?{fill:attrs.fill}:{})}
 if(tag==='svg' && attrs.width==='22' && attrs.height==='22')props.style={...props.style,width:22,height:22,minHeight:22,flex:'0 0 22px'}
 if(node.action)props.onClick=()=>onAction?.(node.action)
 if(node.mediaURL)props.style={...props.style,backgroundImage:`${tag==='section'?'linear-gradient(90deg,rgba(36,37,39,.78),rgba(36,37,39,.35)),':''}url(${JSON.stringify(node.mediaURL)})`,backgroundSize:'cover',backgroundPosition:'center'}
 if(form && tag==='input') {
  if(attrs.type==='file'){props.name='attachment';props.accept='.pdf,.dwg,.dxf,.jpg,.jpeg,.png'}
  else props.required=['naam','email'].includes(props.name)
 }
 if(form && tag==='textarea'){props.name='bericht';props.required=true}
 if(form && tag==='select')props.name='onderwerp'
 if(form && tag==='button'){props.type='submit';props.disabled=form.status==='sending'}
 const content=children.map((child,i)=><ReferenceNode key={i} node={child} form={form} footer={footer||tag==='footer'} onAction={onAction}/>)
 if(tag==='a') {
  const to=routeFor(node)
  if(to.startsWith('/')){delete props.href;return <Link {...props} to={localizePath(to)}>{content}</Link>}
  props.href=to
 }
 if(node.mediaURL && tag==='div' && (attrs.class || '').split(' ').includes('ph')) {
  props.style={...props.style,position:'relative',overflow:'hidden'}
  return createElement(tag,props,<img key="photo" src={node.mediaURL} alt={node.mediaAlt || ''} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover'}}/>,...content)
 }
 if(['input','br','hr','img','wbr'].includes(tag))return createElement(tag,props)
 if(node.richContent != null)return createElement(tag,{...props,dangerouslySetInnerHTML:{__html:sanitizeRichText(node.richContent)}})
 return createElement(tag,props,...content)
}
function pageFromPath(path) {
 if(/\/projecten\/.+|\/en\/projects\/.+/.test(path))return 'project-voorbeeld'
 if(/\/over-ons|\/en\/about/.test(path))return 'over-ons'
 if(/\/diensten|\/en\/services/.test(path))return 'diensten'
 if(/\/projecten|\/en\/projects/.test(path))return 'projecten'
 if(/\/kwaliteit|\/en\/quality/.test(path))return 'kwaliteit'
 if(/\/sectoren|\/en\/sectors/.test(path))return 'diensten'
 if(/\/blog/.test(path))return 'blog'
 if(/\/contact/.test(path))return 'contact'
 return 'home'
}
export function ReferenceLayout() {
 const {cms}=useCms()
 const {pathname}=useLocation();const page=pageFromPath(pathname);const source=bindReference(page,cms,{slug:pathname.split('/').pop()});const nodes=elements(source)
 const isContentDetail=/\/(diensten|services|blog|sectoren)\/[^/]+$/.test(pathname)
 const sharedCta=isContentDetail?elements(bindReference('over-ons',cms)).find(n=>n.section==='CONTACT'):null
 return <div className="fw-reference" style={toStyle(source.attrs.style)}><style>{styles[page]}</style><ReferenceNode node={nodes.find(n=>n.tag==='header')}/><main key={pathname}><Outlet/>{sharedCta&&<ReferenceNode node={sharedCta}/>}</main><ReferenceNode node={nodes.find(n=>n.tag==='footer')}/></div>
}
export default function ExactReferencePage({page='home'}) {
 const {language}=useLanguage()
 const {cms}=useCms();const {slug}=useParams();const [search,setSearch]=useSearchParams();const [slide,setSlide]=useState(0)
 const source=bindReference(page,cms,{slug,category:search.get('category') || 'Alles',slide,language})
 const onAction=action=>{
  if(action.type==='slide'&&action.count)setSlide(current=>(current+action.value+action.count)%action.count)
  if(action.type==='filter'){setSlide(0);const next=new URLSearchParams(search);if(action.value==='Alles')next.delete('category');else next.set('category',action.value);setSearch(next,{replace:true})}
 }
 const sections=elements(source).filter(n=>n.tag!=='header'&&n.tag!=='footer')
 if(page==='home') {
  return homeSections(source,cms).map(node=><HomeSection key={node.section} node={node} onAction={onAction}/>)
 }
 if(page==='diensten') return sections.map((node,i) => i === 3 ? <div className="fw-redesign" key="actief-in"><ActiveIn/></div> : <ReferenceNode key={i} node={node} onAction={onAction}/> )
 if(page==='project-voorbeeld') {
  const product=(cms.productPages || []).find(item => item.status === 'Gepubliceerd' && item.image && (item.projects || []).includes(slug))
  return sections.flatMap((node,i) => node.section === 'CONTACT' && product ? [<div key="product-link" className="reference-product-link"><Link to={product.path}>Bekijk {product.title.toLowerCase()} →</Link></div>,<ReferenceNode key={i} node={node} onAction={onAction}/>] : [<ReferenceNode key={i} node={node} onAction={onAction}/>])
 }
 return sections.map((node,i)=><ReferenceNode key={i} node={node} onAction={onAction}/>)
}

export function HomeSection({node,onAction}) {
 const content=<ReferenceNode node={node} onAction={onAction}/>
 return node.redesign?<div className="fw-redesign">{content}</div>:content
}
