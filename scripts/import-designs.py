from html.parser import HTMLParser
from pathlib import Path
import json,re
class Parser(HTMLParser):
 def __init__(self):
  super().__init__(convert_charrefs=True); self.root={'tag':'root','attrs':{},'children':[]}; self.stack=[self.root]; self.section=''
 def handle_comment(self,data):
  if data.strip().isupper(): self.section=data.strip()
 def handle_starttag(self,tag,attrs):
  n={'tag':tag,'attrs':dict(attrs),'children':[]}
  if tag in ('section','header','footer'): n['section']=self.section
  self.stack[-1]['children'].append(n)
  if tag not in ('meta','link','br','hr','img','input','source','wbr'): self.stack.append(n)
 def handle_endtag(self,tag):
  for i in range(len(self.stack)-1,0,-1):
   if self.stack[i]['tag']==tag: self.stack=self.stack[:i]; break
 def handle_data(self,data):
  if data.strip(): self.stack[-1]['children'].append(data)
def find(n,tag):
 if isinstance(n,str): return None
 if n['tag']==tag:return n
 for c in n['children']:
  x=find(c,tag)
  if x:return x
out={}
for f in Path('html').glob('*.html'):
 p=Parser();p.feed(f.read_text(encoding='utf-8'))
 body=find(p.root,'body'); wrapper=next(c for c in body['children'] if isinstance(c,dict))
 key=re.sub(r' \(1\)$','','-'.join(f.stem.split('-')[1:]))
 out[key]=wrapper
 css='\n'.join(re.findall(r'<style>(.*?)</style>',f.read_text(encoding='utf-8'),re.S)) if key=='home' else locals().get('css','')
Path('frontend/src/redesign/templates.json').write_text(json.dumps(out,ensure_ascii=False,separators=(',',':')),encoding='utf-8')
# Source CSS is scoped so it cannot change the admin application.
source=Path('html/ferroworks-home.html').read_text(encoding='utf-8')
css='\n'.join(re.findall(r'<style>(.*?)</style>',source,re.S))
css=re.sub(r'(^|})([^{}]+)\{',lambda m:m[1]+', '.join('.fw-redesign '+s.strip() for s in m[2].split(','))+'{',css)
Path('frontend/src/redesign/reference.css').write_text(css,encoding='utf-8')

# Preserve each reference page's own styles for the exact reference renderer.
page_styles = {}
for source_file in Path('html').glob('*.html'):
 key = re.sub(r' \(1\)$', '', '-'.join(source_file.stem.split('-')[1:]))
 raw_css = '\n'.join(re.findall(r'<style>(.*?)</style>', source_file.read_text(encoding='utf-8'), re.S))
 def scope_reference(match):
  selectors = [('.fw-reference' if selector.strip() == 'body' else '.fw-reference ' + selector.strip()) for selector in match[2].split(',')]
  return match[1] + ', '.join(selectors) + '{'
 page_styles[key] = re.sub(r'(^|})([^{}]+)\{', scope_reference, raw_css)
Path('frontend/src/redesign/reference-styles.json').write_text(json.dumps(page_styles, ensure_ascii=False), encoding='utf-8')
