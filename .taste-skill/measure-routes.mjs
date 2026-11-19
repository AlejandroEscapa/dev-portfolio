import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
const browser = await chromium.launch({headless:true});
for (const route of ['/', '/projects', '/projects/gamevision']) {
 const page = await browser.newPage();
 const paths = new Set();
 page.on('response', r => { const u = new URL(r.url()); if (u.pathname.startsWith('/assets/') && u.pathname.endsWith('.js')) paths.add(u.pathname); });
 await page.goto('http://127.0.0.1:4178'+route, {waitUntil:'networkidle'});
 const files = [...paths].map(p => ({file:p.split('/').pop(), gzip:gzipSync(readFileSync('dist'+p)).length}));
 console.log(JSON.stringify({route,files,total:files.reduce((sum,x)=>sum+x.gzip,0)}));
 await page.close();
}
await browser.close();
