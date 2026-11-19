import { chromium } from '@playwright/test';
const b=await chromium.launch(); const p=await b.newPage();
await p.route('**/Index-*.js',async route=>{await new Promise(r=>setTimeout(r,2000));await route.continue()});
await p.goto('http://127.0.0.1:4178/',{waitUntil:'domcontentloaded'}); await p.keyboard.press('Tab'); await p.keyboard.press('Enter'); console.log('during',await p.evaluate(()=>document.activeElement?.outerHTML.slice(0,100))); await p.waitForTimeout(2500); console.log('after',await p.evaluate(()=>document.activeElement?.outerHTML.slice(0,100))); await b.close();
