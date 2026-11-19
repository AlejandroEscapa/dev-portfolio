import json,re
from pathlib import Path
root=Path.cwd(); out=root/'graphify-out'
files=json.loads((out/'.graphify_detect.json').read_text(encoding='utf-8'))['files']['document']
nodes={}; edges=[]; coverage={}
def norm(x): return re.sub(r'[^\w]','_',x.casefold())
def stem(p): return norm(str(Path(p).relative_to(root).with_suffix('')).replace('\\','/'))
def node(p,entity,label,typ='concept',loc=None,rationale=None,url=None):
    ident=stem(p)+'_'+norm(entity)
    n=dict(id=ident,label=label,file_type=typ,source_file=p,source_location=loc,source_url=url,captured_at=None,author=None,contributor=None)
    if rationale:n['rationale']=rationale
    nodes.setdefault(ident,n)
    return ident
def edge(p,a,b,loc=None,relation='references',confidence='EXTRACTED',score=1.0):
    if a!=b: edges.append(dict(source=a,target=b,relation=relation,confidence=confidence,confidence_score=score,source_file=p,source_location=loc,weight=1.0))
texts={p:Path(p).read_text(encoding='utf-8') for p in files}; docs={}
for p,t in texts.items():
    coverage[p]=len(t.splitlines())
    title=next((l.lstrip('# ').strip() for l in t.splitlines() if l.startswith('# ')),Path(p).name)
    docs[p]=node(p,'document',title,'document','document')
    for line in t.splitlines():
        if line.startswith('## '):
            title=line[3:].strip(); sid=node(p,title,title,'concept',title);edge(p,docs[p],sid,title)
byrel={str(Path(p).relative_to(root)).replace('\\','/'):p for p in files}
for p,t in texts.items():
    for label,target in re.findall(r'\[([^]]+)\]\(([^)]+)\)',t):
        if target.startswith('http'):
            tid=node(p,target,label,'document','external citation',url=target);edge(p,docs[p],tid,'external citation','cites')
        else:
            resolved=str((Path(p).parent/target.split('#')[0]).resolve())
            if resolved in docs:edge(p,docs[p],docs[resolved],'document link')
def concept(rel,entity,label,heading,rationale=None):
    p=byrel[rel];i=node(p,entity,label,'rationale' if rationale else 'concept',heading,rationale);edge(p,docs[p],i,heading);return i
ag=byrel['AGENTS.md'];de=byrel['DESIGN.md'];co=byrel['docs/content/CONTENT.md'];mp=byrel['docs/CODEBASE-MAP.md'];rd=byrel['docs/design/2026-11-11-roadmap-anti-slop.md'];ev=byrel['docs/design/2026-11-13-matriz-evidencia-casos.md'];mr=byrel['docs/media-review/README.md'];ix=byrel['index.html'];ro=byrel['public/robots.txt']
privacy=concept('AGENTS.md','media_approval','Explicit review of new media','Content, privacy, and assets','Existing media does not grant blanket permission to publish additional media.')
tokens=concept('AGENTS.md','design_tokens','Source design tokens','Design and accessibility','JSON tokens are authoritative; generated CSS and TypeScript must be regenerated, not manually edited.')
locale=concept('AGENTS.md','bilingual_copy','Synchronized English and Spanish copy','Content, privacy, and assets')
mail=concept('AGENTS.md','mailto_draft','Contact form prepares mailto draft','Project','There is no backend or automatic message sending.')
a11y=concept('AGENTS.md','accessibility','Keyboard, focus, 320px and reduced motion','Design and accessibility')
release=concept('AGENTS.md','release_authorization','Release authorization boundary','Release boundary','Authorization for the historical redesign does not authorize future releases.')
editorial=concept('DESIGN.md','editorial_direction','Porcelain and petroleum editorial design','Dirección','Work, media and career content carry the visual hierarchy; decoration should not compete.')
typeid=concept('DESIGN.md','typography_roles','Shared semantic typography roles','Escala tipográfica compartida — 15 de noviembre de 2026','Space Grotesk headings and Geist body preserve shared scale rather than local display clamps.')
flow=concept('DESIGN.md','project_flow','Discover, compare, deepen','Flujo de proyectos consolidado','Home filters, archive compares, detail deepens without mandatory intermediate navigation.')
experience=concept('DESIGN.md','experience_chapters','Two independently collapsible experience chapters','Composición actual','Both start open; current software work is featured and previous experience compact.')
media=concept('DESIGN.md','selective_framing','Selective card and detail image framing','Medios y encuadres','A common frame does not justify global zoom or cutting brands and controls.')
route=concept('docs/CODEBASE-MAP.md','contextual_return','Contextual detail return and scroll restoration','Rutas y composición','Direct project links fall back to archive; home and archive origins preserve navigation context.')
filters=concept('docs/CODEBASE-MAP.md','platform_filters','Platform filter stored in home URL','Rutas y composición')
gallery=concept('docs/CODEBASE-MAP.md','project_gallery','Project galleries with keyboard and video controls','Responsabilidades')
legacy=concept('docs/CODEBASE-MAP.md','legacy_components','Legacy components may remain unmounted','Responsabilidades','Check consumers before reusing or deleting former desktop-shell components.')
verify=concept('docs/CODEBASE-MAP.md','verification_limits','Local verification is distinct from deployment','Estado y entrada al trabajo','Build and unit tests do not establish visual, accessibility or production completeness.')
for a,b,p,l in [(typeid,tokens,de,'Implementación y valores'),(flow,filters,de,'Flujo de proyectos consolidado'),(flow,route,de,'Flujo de proyectos consolidado'),(gallery,media,mp,'Responsabilidades'),(verify,release,mp,'Estado y entrada al trabajo')]:edge(p,a,b,l)
anchors=[(mp,'src/components/RouteScroll.tsx','RouteScroll',route),(mp,'src/components/ProjectGallery.tsx','ProjectGallery',gallery),(mp,'src/components/Experience.tsx','Experience',experience),(ag,'src/lib/contact-mailto.ts','contactMailto',mail),(mp,'src/context/LanguageContext.tsx','LanguageProvider',locale)]
for p,path,symbol,parent in anchors:
    ident=norm(str(Path(path).with_suffix('')))+'_'+norm(symbol)
    nodes[ident]=dict(id=ident,label=symbol,file_type='code',source_file=p,source_location='Responsabilidades' if p==mp else 'Project',source_url=None,captured_at=None,author=None,contributor=None,rationale='Symbol explicitly referenced by project documentation; structural definition belongs to the AST tier.')
    edge(p,parent,ident,nodes[ident]['source_location'])
source=concept('docs/content/CONTENT.md','content_provenance','Approved content provenance','Procedencia y alcance','Approval of public summaries does not establish execution of every function or authorize private work material.')
wms=concept('docs/content/CONTENT.md','wms_scope','Maintenance of third-party WMS','Procedencia y alcance','Do not claim original authorship or add WMS as a separate portfolio case.')
edge(co,source,privacy,'Medios')
cases=[('gamevision','GameVision','Android academic app; Kotlin/Compose, RAWG, MVVM and Clean Architecture; real-service execution not established.'),('matchvision','MatchVision','iOS academic app; SwiftUI, Firebase and API-Football; inspect profile privacy and do not infer iOS execution.'),('bd_peliculas','BD Películas','SQLite movie catalog, incremental CSV import and enrichment; previous personal-data finding and third-party posters require review.'),('casa_humedo','Casa Húmedo','Personal restaurant concept, not an operational commercial reservation service.'),('sync_app','Sync App','Android development; rule-based analysis, fictitious showcase data and planned AI coaching are separate.'),('copiloto_cerebro','Copiloto + Cerebro','Professional investigation assistance and separate personal knowledge; human supervision and publication scope need documentation.'),('ae_agent_harness','AE Agent Harness','Documentary AI-specialist framework in development; conceptual illustrations do not establish cross-platform compatibility.')]
caseids={}
for ent,label,rat in cases:
    cid=concept('docs/content/CONTENT.md',ent,label,'Matriz inicial por proyecto',rat);caseids[ent]=cid
    eid=concept('docs/design/2026-11-13-matriz-evidencia-casos.md',ent,label+' evidence, 13 November','Estado por caso',rat)
    edge(ev,eid,cid,'Estado por caso');edge(ev,eid,privacy,'Estado por caso')
    if ent in ['gamevision','matchvision']:
        url='https://github.com/AlejandroEscapa/'+('GameVisionTFM/blob/master/README.md' if ent=='gamevision' else 'MatchVisionTFM/blob/main/README.md')
        sid=node(ev,url,label+' public README','document','Estado por caso',url=url);edge(ev,eid,sid,'Estado por caso','cites')
importid=concept('docs/design/2026-11-13-matriz-evidencia-casos.md','incremental_import','CSV blanks preserve existing enrichment','Decisiones para la fase siguiente','BD Películas documents a specific behavior rather than an invented generic technical challenge.')
edge(ev,importid,caseids['bd_peliculas'],'Decisiones para la fase siguiente')
for ent,label,case in [('ae_illustrations','Conceptual specialist illustrations','ae_agent_harness'),('movie_demo','Synthetic movie ratings demo','bd_peliculas'),('game_emulator','GameVision emulator without real services','gamevision'),('sync_showcase','Sync fictitious showcase metrics','sync_app')]:
    mid=concept('docs/media-review/README.md',ent,label,'Imágenes para revisión');edge(mr,mid,caseids[case],'Imágenes para revisión');edge(mr,mid,privacy,'Imágenes para revisión')
pending=concept('docs/design/2026-11-11-roadmap-anti-slop.md','variable_story','Variable project story blocks remain pending','1 · Fichas específicas — pendiente','ProjectStory still fixes three features and detail count by project ID; complete or omit placeholders.')
perf=concept('docs/design/2026-11-11-roadmap-anti-slop.md','javascript_budget','JavaScript gzip budget exceeded','7 · Verificación integral — pendiente','88,760 bytes exceed 81,920 bytes; passing build is insufficient to close performance.')
e2e=concept('docs/design/2026-11-11-roadmap-anti-slop.md','chromium_missing','Playwright browser installation blocks 33 tests','7 · Verificación integral — pendiente','One HTTP metadata test passes; unavailable Chromium is not evidence of 33 UI defects.')
for a in [pending,perf,e2e]:edge(rd,a,verify,'7 · Verificación integral — pendiente')
identity=node(ix,'person','Alejandro Olivares Escapa','concept','application/ld+json');edge(ix,docs[ix],identity,'application/ld+json')
canonical=node(ix,'canonical_domain','https://aoe-dev.vercel.app/','concept','head canonical',url='https://aoe-dev.vercel.app/');edge(ix,identity,canonical,'head canonical')
fallback=node(ix,'noscript_contact','Bilingual no-JavaScript contact fallback','concept','noscript');edge(ix,docs[ix],fallback,'noscript');edge(ix,fallback,mail,'noscript')
robots=node(ro,'crawler_access','All crawlers allowed at root','concept','User-agent: * / Allow: /');edge(ro,docs[ro],robots,'User-agent: * / Allow: /');edge(ro,robots,canonical,'User-agent: * / Allow: /',confidence='INFERRED',score=.85)
result=dict(nodes=list(nodes.values()),edges=edges,hyperedges=[],input_tokens=0,output_tokens=0,coverage=coverage)
p=out/'.graphify_chunk_00.json';p.write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf-8');print(len(nodes),'nodes',len(edges),'edges',len(coverage),'files');print(p)
