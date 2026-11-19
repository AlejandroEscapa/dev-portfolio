import { chromium } from '@playwright/test';
const b=await chromium.launch(); for(const w of [390,1440]){const p=await b.newPage({viewport:{width:w,height:900}});await p.goto('http://127.0.0.1:8080/projects/casahumedo',{waitUntil:'networkidle'});await p.screenshot({path:`.taste-skill/casa-no-summary-${w}.png`});await p.close()}await b.close();
