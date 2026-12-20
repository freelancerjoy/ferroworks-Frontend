import { useState, useEffect } from 'react';
import { useCms } from '../cms/CmsContext';
import { bindReference } from '../redesign/bindContent';
import { api } from '../api/client';
import { createPortal } from 'react-dom';
import { homeSections } from '../redesign/homeSections';
import { HomeSection, ReferenceNode } from '../redesign/ExactReferencePage';
import referenceStyles from '../redesign/reference-styles.json';
import './homepage-editor.css';

export default function HomepageContentEditor({ page = 'home' }) {
  const { cms, updateCms, loading } = useCms();
  const [selected, select] = useState(0);
  const [changes, change] = useState({});
  const [message, status] = useState('');
  const [busy, saving] = useState(false);
  const [frame, setFrame] = useState(null);
  const [mobile, setMobile] = useState(false);
  const sectionKey = page === 'home' ? 'hero' : 'overOns';
  const [width,setWidth] = useState(0);
  const [canvas,setCanvas] = useState(null);
  useEffect(()=>{
    if (!canvas) return;
    const observer=new ResizeObserver(([entry])=>setWidth(entry.contentRect.width));
    observer.observe(canvas);
    return ()=>observer.disconnect();
  },[canvas]);
  const home=page==='home';
  const viewport=mobile?390:Math.max(1440,width);
  const scale=width?Math.min(1,width/viewport):1;
  const previewCms={...cms,[sectionKey]:{...cms[sectionKey],referenceContent:{...cms[sectionKey]?.referenceContent,...changes}}};
  const preview=bindReference(page,previewCms);
  const tree=bindReference(page,cms);
  const getSections=(source,data)=>home?homeSections(source,data):source.children.filter(n=>n?.tag==='section');
  const sections=getSections(tree,cms);
  const visible=getSections(preview,previewCms);
  function loadFrame(event){
    const doc=event.currentTarget.contentDocument;
    if (doc.documentElement.dataset.editorReady) return;
    doc.documentElement.dataset.editorReady='true';
    document.querySelectorAll('link[rel="stylesheet"],style[data-vite-dev-id]').forEach(el=>doc.head.appendChild(el.cloneNode(true)));
    setFrame(doc);
  }
  const section = sections[selected];
  const fields = [];
  function visit(node, path) {
    if (!node || typeof node !== 'object') return;
    path = node.editorPath ?? path;
    if (node.children?.length && node.children.every(c => typeof c === 'string') && node.children.join('').trim()) fields.push({ path, type: 'text', value: node.children.join('') });
    if (node.richContent != null) fields.push({ path, type: 'richContent', value: node.richContent });
    if (node.mediaURL != null || node.attrs?.src != null || node.attrs?.class?.split(' ').includes('ph')) fields.push({ path, type: node.tag === 'img' ? 'src' : 'mediaURL', value: node.mediaURL || node.attrs.src || '' });
    if (node.attrs?.href) fields.push({ path, type: 'href', value: node.attrs.href });
    node.children?.forEach((child, i) => {
      if (typeof child === 'string' && node.children.some(part => typeof part === 'object') && child.trim()) fields.push({ path: `${path}.${i}`, type: 'text-child', value: child });
      else visit(child, `${path}.${i}`);
    });
  }
  if (!loading && section) visit(section, String(tree.children.indexOf(section)));
  const set = (field, value) => change(prev => ({ ...prev, [`${field.path}:${field.type}`]: value }));
  async function save() {
    saving(true);
    const ok = await updateCms(sectionKey, { ...cms[sectionKey], referenceContent: { ...cms[sectionKey]?.referenceContent, ...changes } });
    if (ok) change({});
    status(ok ? 'Wijzigingen opgeslagen.' : 'Opslaan mislukt. Probeer opnieuw.');
    saving(false);
  }
  if (loading) return <p>Inhoud laden…</p>;
  return <div className="home-builder"><h1>{page === 'home' ? 'Homepage' : 'Over ons'} — visuele editor</h1><p>Kies een sectie in de preview. Wijzigingen verschijnen direct; klik op Opslaan om te publiceren.</p>
    <a href={page === 'home' ? '/' : '/over-ons'} target="_blank" rel="noreferrer">Pagina bekijken ↗</a>
    <div className="home-builder-grid"><nav className="home-builder-sections">{sections.map((s,i) => <button key={i} aria-current={selected===i?'step':undefined} onClick={() => {select(i);frame?.getElementById(`preview-section-${i}`)?.scrollIntoView({behavior:'smooth'});}}>{String(i+1).padStart(2,'0')} &nbsp; {page === 'home' ? (['Hero','Wie we zijn','Actief in','Uitgelicht project','Zo werken we','Opdrachtgevers','FAQ','Contact'][i] || s.section) : (['Intro','Ons verhaal','Tijdlijn','Ons team','Kernwaarden','Werkgebied','Contact & Michel'][i] || s.section)}</button>)}</nav>
    <div className="home-builder-canvas" ref={setCanvas}><div className="home-builder-toolbar"><button aria-pressed={!mobile} onClick={()=>setMobile(false)}>▣ Desktop</button><button aria-pressed={mobile} onClick={()=>setMobile(true)}>▯ Mobile</button><span>● LIVE PREVIEW</span></div><div style={{height:'72vh',overflow:'hidden'}}>
      <iframe title="Page live preview" style={{display:'block',width:viewport,maxWidth:'none',height:72/scale+'vh',transform:'scale('+scale+')',transformOrigin:'top left',border:0,background:'#fff'}} srcDoc="<!doctype html><html lang='nl'><head></head><body style='margin:0'></body></html>" onLoad={loadFrame}/>
    </div>
    {frame && createPortal(<>
      <style>{referenceStyles[page]}{'body{margin:0}.editor-section{cursor:pointer;scroll-margin-top:80px}.editor-section:hover,.editor-section.selected{outline:3px solid #f4073b;outline-offset:-3px}'}</style>
      <div className="fw-reference" onClickCapture={e=>e.preventDefault()}>
        {home && <ReferenceNode node={preview.children.find(n=>n.tag==='header')}/>}
        <main>{visible.map((node,i)=><div key={i} id={'preview-section-'+i} className={'editor-section '+(selected===i?'selected':'')} onClickCapture={e=>{e.stopPropagation();select(i)}}>
          <HomeSection node={node}/>
        </div>)}</main>
        {home && <ReferenceNode node={preview.children.find(n=>n.tag==='footer')}/>}
      </div>
    </>,frame.body)}</div>
    <aside key={selected} className="home-builder-fields"><h2>{section?.section}</h2><div style={{ display: 'grid', gap: 16, maxWidth: 850 }}>{fields.map(field => <label key={`${field.path}:${field.type}`} style={{ display: 'grid', gap: 6 }}>{field.type === 'href' ? 'Link' : ['src','mediaURL'].includes(field.type) ? 'Afbeelding URL / upload' : 'Tekst'}
      <textarea disabled={busy} rows={field.type === 'text' || field.type === 'richContent' ? 3 : 1} style={{ padding: 12, border: '1px solid #ccc', width: '100%' }} value={changes[`${field.path}:${field.type}`] ?? field.value} onChange={e => set(field,e.target.value)} />
      {['src','mediaURL'].includes(field.type) && <input type="file" disabled={busy} accept="image/*" onChange={async e => { const file=e.target.files?.[0]; if (!file) return; try { saving(true); const asset=await api.uploadCmsMedia(file); set(field,asset.publicUrl); status('Afbeelding geüpload. Klik op Opslaan.'); } catch(error) {status(error.message);} finally {saving(false);} }} />}
    </label>)}</div><button disabled={busy} onClick={save} style={{ marginTop: 24, padding: '14px 28px', background: '#F4073B', color: '#fff', border: 0 }}>{busy ? 'Bezig…' : 'Opslaan'}</button><p role="status">{message}</p></aside></div></div>;
}
