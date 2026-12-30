// Låser frågorna i ovning-data-26.js mot brottskortens lagtext. Kör efter att frågorna har granskats mot ny lagtext:
//   node scripts/ovning26_hash.mjs        skriver om lawHash
//   node scripts/ovning26_hash.mjs --check  avslutar med fel om lagtexten på något kort har ändrats
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath,pathToFileURL} from 'node:url';
import {createRequire} from 'node:module';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),file=path.join(root,'ovning-data-26.js');
let chromium;try{({chromium}=await import('playwright'));}catch{({chromium}=createRequire('/')('playwright'));}
const b=await chromium.launch({args:['--no-sandbox']}),p=await b.newPage();
await p.goto(pathToFileURL(path.join(root,'index.html')).href);await p.waitForFunction(()=>window.BK_BOOT17?.ready===true,null,{timeout:60000});
const now=await p.evaluate(()=>{const by=Object.fromEntries(window.BK_APP17.crimes.map(c=>[c.id,c])),h=window.BK_OVNING26.hash;
 return Object.fromEntries(Object.keys(window.BK_OVNING_DATA26.sets).map(id=>[id,h(String(by[id].law||'').replace(/\s+/g,' ').trim()+'|'+by[id].penalty)]));});
const old=await p.evaluate(()=>window.BK_OVNING_DATA26.lawHash);await b.close();
if(process.argv.includes('--check')){
 const diff=Object.keys(now).filter(id=>old[id]!==now[id]);
 if(diff.length){console.error('Lagtext eller straffskala har ändrats sedan frågorna granskades: '+diff.join(', '));process.exit(1);}
 console.log('OK: frågorna för '+Object.keys(now).length+' brott är låsta mot kortens lagtext');
}else{
 const s=fs.readFileSync(file,'utf8'),out=s.replace(/lawHash:\{[^}]*\}/,'lawHash:'+JSON.stringify(now));
 if(out===s&&JSON.stringify(old)!==JSON.stringify(now))throw new Error('hittade inte lawHash');
 fs.writeFileSync(file,out);console.log('lawHash skriven för '+Object.keys(now).length+' brott');
}
