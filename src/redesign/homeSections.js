export function sectorTarget(id,index) {
  if (id==='utiliteit-en-woningbouw') return ['/diensten/staalconstructies','/diensten/balkons','/diensten/trappen','/diensten/hekwerken'][index]
  if (id==='industrie' && index===3) return '/diensten/reparatie'
  return '/sectoren/'+id
}

import { getProjects, PROJECT_IMAGES } from '../pages/ProjectenPage'
import workshop from '../assets/about/about-us1.jpeg'
import drawing from '../assets/about/about-us2.jpeg'
import industry from '../assets/past work/Offshore-constructie-300x190.webp'

// Stable field names keep homepage edits independent of the legacy template order.
export function homeSections(source, cms) {
  const saved = cms.hero?.referenceContent || {}
  const node = (tag, attrs, ...children) => ({tag, attrs, children})
  const div = (name, ...children) => node('div', {class:name}, ...children)
  function field(id, tag, text, attrs={}) {
    const path = 'home.' + id
    for (const key of ['href','src']) {
      if (key in attrs) attrs[key] = saved[path+':'+key] ?? attrs[key]
    }
    return {...node(tag, attrs, ...(tag==='img'?[]:[saved[path+':text'] ?? text])), editorPath:path}
  }
  const image = (id,src) => field(id,'img','',{src,alt:'',loading:'lazy'})
  const link = (id,text,href,cls='') => field(id,'a',text,{href,class:cls})
  const title = (id,label,heading,description) => [
    field(id+'Label','div',label,{class:'lbl'}),
    div('fw-home-section-title',field(id+'Title','h2',heading),field(id+'Intro','p',description))
  ]
  const section = (section,cls,...children) => ({
    ...node('section',{class:cls},...children),section,redesign:true
  })
  const about = section('Wie we zijn','fw-container fw-home-about',
    div('',field('aboutLabel','div','Wie we zijn',{class:'lbl'}),
      field('aboutTitle','h2','Precisie uit de\njachtbouw',{style:'white-space:pre-line'})),
    div('',field('aboutIntro','p','FerroWorks is een metaalbedrijf uit Boskoop. We maken staalconstructies, balkons, trappen en hekwerken op maat, en laswerk in RVS en aluminium.'),
      field('aboutBody','p','In de jachtbouw leerden we nauwkeurig werken, en dat doen we nog steeds. We denken vooraf met je mee en blijven betrokken tot het staat.'),
      link('aboutLink','Meer over ons →','/over-ons')))
  const sectors = [
    ['Utiliteit en woningbouw',getProjects(cms)[0]?.image || PROJECT_IMAGES[0],'utiliteit-en-woningbouw',['Staalconstructies','Balkons','Trappen','Hekwerken']],
    ['Industrie',industry,'industrie',['TIG-laswerk','Machineframes','Seriewerk','Reparaties']],
    ['Scheepsbouw','','scheepsbouw',['Aluminium decking','Railingwerk','Storage-uitrusting']]
  ]
  const active = section('Actief in','fw-container fw-home-sectors',
    ...title('sectors','Actief in','Bouw, industrie en scheepsbouw','Maatwerk in staal, RVS en aluminium.'),
    div('fw-home-sector-grid',...sectors.map(([name,src,id,items],i)=>{
      const photo=image(id+'Image',src)
      const url='/sectoren/'+id
      return node('article',{},
        div('fw-home-sector-photo'+(photo.attrs.src?'':' is-placeholder'),photo,
          div('',field(id+'Title','h3',name),i?link(id+'Link','Lees meer →',url):field(id+'Intro','span','Kies wat je zoekt'))),
        node('ul',{},...items.map((item,j)=>node('li',{},link(id+j,item,sectorTarget(id,j))))))
    })))
  const steps=[
    ['Engineering & Ontwerp','Van eerste schets tot goedgekeurde productietekening',drawing],
    ['Productie & Bewerking','Zagen, lasersnijden, zetten en gecertificeerd laswerk in eigen werkplaats',workshop],
    ['Montage en reparatie op locatie','Plaatsen, lassen en herstellen',PROJECT_IMAGES[1]]
  ]
  const credentials=[['EN 1090','EXC2 en CE-markering voor constructief staal.'],['VCA','Veilig en volgens de regels werken op de bouwplaats.'],['Metaalunie','Lid, met heldere afspraken over levering en garantie.']]
  const process=section('Zo werken we','fw-home-process',div('fw-container',
    ...title('process','Van tekening tot montage','Zo werken we','Eén partij voor het hele traject. Je kunt ons voor één stap inschakelen, of voor alles.'),
    div('fw-home-steps',...steps.map(([name,description,src],i)=>node('article',{},
      div('fw-home-step-photo',image('stepImage'+i,src),field('stepNumber'+i,'span','0'+(i+1))),
      field('stepTitle'+i,'h3',name),field('stepText'+i,'p',description)))),
    div('fw-home-credentials',...credentials.map(([name,description],i)=>div('',field('certTitle'+i,'h3',name),field('certText'+i,'p',description)))),
    link('qualityLink','Meer over kwaliteit →','/kwaliteit','btn')))
  const named = name => source.children.find(n=>n.section===name)
  return [named('HERO'),about,active,named('UITGELICHT PROJECT'),process,named('OPDRACHTGEVERS'),named('FAQ'),named('CONTACT')]
}
