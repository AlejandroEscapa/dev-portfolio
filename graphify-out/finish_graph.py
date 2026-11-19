import json, re, subprocess
from pathlib import Path
from datetime import datetime, timezone
from collections import Counter
from graphify.cache import save_semantic_cache
from graphify.build import build_from_json
from graphify.cluster import cluster, score_all
from graphify.analyze import god_nodes, surprising_connections, suggest_questions
from graphify.report import generate
from graphify.export import to_json
from graphify.diagnostics import diagnose_extraction, format_diagnostic_report
from graphify.detect import save_manifest
from graphify.cli import _stamped_manifest_files

root=Path.cwd(); out=root/'graphify-out'
def read(name): return json.loads((out/name).read_text(encoding='utf-8'))
def write(name,value): (out/name).write_text(json.dumps(value,ensure_ascii=False,indent=2),encoding='utf-8')
d=read('.graphify_detect.json'); ast=read('.graphify_ast.json')
chunks=[]
for i in range(93):
    x=read(f'.graphify_chunk_{i:02}.json')
    assert isinstance(x.get('nodes'),list) and isinstance(x.get('edges'),list),i
    assert isinstance(x.get('hyperedges',[]),list),i
    chunks.append(x)
coverage={k:v for x in chunks for k,v in x.get('coverage',{}).items()}
for f in d['files']['document']:
    total=len(Path(f).read_text(encoding='utf-8').splitlines())
    assert coverage.get(f,-1)>=total,(f,coverage.get(f),total)
sem={k:[item for x in chunks for item in x.get(k,[])] for k in ['nodes','edges','hyperedges']}
for key in ['nodes','edges']:
    for item in sem[key]: item.setdefault('_origin','semantic')
sem.update(input_tokens=0,output_tokens=0)
write('.graphify_semantic.json',sem)
files=[f for k in ('document','paper','image') for f in d['files'][k]]
save_semantic_cache(sem['nodes'],sem['edges'],sem['hyperedges'],root=str(root),allowed_source_files=files,prompt_file='C:/Users/aleja/.codex/skills/graphify/references/extraction-spec.md')
nodes={n['id']:n for n in ast['nodes']}
for n in sem['nodes']: nodes.setdefault(n['id'],n)
edges=ast['edges']+sem['edges']
# Explicit file inventory makes unsupported syntax and binary assets navigable.
# It records presence and literal references, without claiming semantic coverage.
paths=subprocess.check_output(['git','ls-files'],text=True,encoding='utf-8').splitlines()
excluded=('.agents/','.claude/','.codex/','.impeccable/','.taste-skill/','.taste-skill-local-before-pull/','.v2c/')
paths=[f for f in paths if not f.startswith(excluded) and (root/f).is_file()]
def file_id(f): return 'inventory_'+re.sub(r'[^\w]','_',f.casefold())
for f in paths:
    nodes[file_id(f)]={'id':file_id(f),'label':f,'file_type':'document','source_file':f,'source_location':None,'_origin':'inventory','coverage_kind':'file inventory; content only where separate extraction exists'}
for n in list(nodes.values()):
    f=n.get('source_file','')
    if Path(f).is_absolute():
        try: f=Path(f).relative_to(root).as_posix()
        except ValueError: continue
    f=f.replace('\\','/')
    if f in paths and n['id']!=file_id(f):
        edges.append({'source':file_id(f),'target':n['id'],'relation':'contains','confidence':'EXTRACTED','confidence_score':1.0,'source_file':f,'source_location':n.get('source_location'),'_origin':'inventory'})
for f in paths:
    if Path(f).suffix.lower() not in ('.ts','.tsx','.js','.mjs','.css','.html','.md','.json','.yml','.yaml'): continue
    text=(root/f).read_text(encoding='utf-8',errors='replace')
    for line_no,line in enumerate(text.splitlines(),1):
        for target in re.findall(r'["\x27`](/(?:images|icons|videos)/[^"\x27`\s]+)["\x27`]',line):
            dest='public'+target
            if dest in paths:
                edges.append({'source':file_id(f),'target':file_id(dest),'relation':'references','confidence':'EXTRACTED','confidence_score':1.0,'source_file':f,'source_location':f'L{line_no}','_origin':'inventory'})
        if f.endswith('.md'):
            for dest in re.findall(r'\[[^\]]*\]\(([^)#]+)(?:#[^)]*)?\)',line):
                if '://' in dest: continue
                resolved=(root/f).parent/dest
                try: rel=resolved.resolve().relative_to(root).as_posix()
                except ValueError: continue
                if rel in paths:
                    edges.append({'source':file_id(f),'target':file_id(rel),'relation':'references','confidence':'EXTRACTED','confidence_score':1.0,'source_file':f,'source_location':f'L{line_no}','_origin':'inventory'})
ex={'nodes':list(nodes.values()),'edges':edges,'hyperedges':sem['hyperedges'],'input_tokens':0,'output_tokens':0}
write('.graphify_extract.json',ex)
G=build_from_json(ex,root=str(root),directed=False)
assert G.number_of_nodes()>0
communities=cluster(G); cohesion=score_all(G,communities)
write('.graphify_analysis.json',{'communities':communities,'cohesion':cohesion,'gods':god_nodes(G),'surprises':surprising_connections(G,communities)})
write('.graphify_community_preview.json',{str(k):[{'id':n,'label':G.nodes[n].get('label',n)} for n in v[:30]] for k,v in communities.items()})
assert to_json(G,communities,str(out/'graph.json'))
health=diagnose_extraction(ex,directed=False,root=str(root))
write('coverage.json',{'files':len(paths),'detected':d['total_files'],'code_files':len(d['files']['code']),'documents':len(d['files']['document']),'images':len(d['files']['image']),'video_transcripts':0,'untranscribed_videos':d['files']['video'],'skipped_sensitive':d['skipped_sensitive'],'token_usage':'unavailable in agent tool; zero placeholders are not measured cost','health':health})
print(format_diagnostic_report(health))
print('Graph',G.number_of_nodes(),G.number_of_edges(),'communities',len(communities))
