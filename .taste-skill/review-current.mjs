import { chromium } from '@playwright/test';
const b=await chromium.launch();
for (const width of [390,1440]) {const p=await b.newPage({viewport:{width,height:900}}); for (const [name,path] of [['archive','/projects'],['case','/projects/gamevision']]) {await p.goto('http://127.0.0.1:4179'+path,{waitUntil:'networkidle'}); await p.screenshot({path:`.taste-skill/${name}-${width}.png`,fullPage:true});} await p.close();} await b.close();
