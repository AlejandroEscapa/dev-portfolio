import { readFileSync, readdirSync } from 'node:fs';
import { decodedMappings, TraceMap } from '@jridgewell/trace-mapping';
import { gzipSync } from 'node:zlib';
const dir='.taste-skill/analysis-build/assets/';
const mapname=readdirSync(dir).find(x=>/^index-.*\.js\.map$/.test(x));
const map=JSON.parse(readFileSync(dir+mapname,'utf8'));
const lines=readFileSync(dir+mapname.slice(0,-4),'utf8').split('\n');
const parts={};
for(const [i,segs] of decodedMappings(new TraceMap(map)).entries()) for(let j=0;j<segs.length;j++) {const seg=segs[j]; if(seg.length<4)continue; const source=map.sources[seg[1]]; let key='project'; if(source.includes('node_modules/')) { const tail=source.split('node_modules/')[1]; key=tail.startsWith('@')?tail.split('/').slice(0,2).join('/'):tail.split('/')[0]; } (parts[key]??=[]).push(lines[i].slice(seg[0],segs[j+1]?.[0]??lines[i].length)); }
console.log(Object.entries(parts).map(([name,v])=>({name,bytes:v.join('').length,gzip:gzipSync(v.join('')).length})).sort((a,b)=>b.gzip-a.gzip).slice(0,12));
