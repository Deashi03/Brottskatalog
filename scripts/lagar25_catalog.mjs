// Läser in katalogen i Node på samma sätt som appen, för build_lagar_25.mjs och v25_test.mjs.
import fs from 'node:fs';import vm from 'node:vm';import path from 'node:path';
export function loadCatalog(root){
 const read=p=>fs.readFileSync(path.join(root,p),'utf8'),html=read('index.html');
 const scripts=[...html.matchAll(/<script\s+src="([^"]+)"/g)].map(m=>m[1]);
 const inline=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
 const ctx=vm.createContext({window:{},console:{log(){},warn(){},error(){}}});
 for(const i of [1,2,3])vm.runInContext(inline[i],ctx);
 for(const s of scripts)if(fs.existsSync(path.join(root,s)))vm.runInContext(read(s),ctx,{filename:s});
 const W=ctx.window,D=W.BK_DATA;
 const crimes=D.crimes.filter(W.BK_CATALOG_SELECTION15.included)
  .concat((W.BK_TRAFFIC16.entries||[]).filter(c=>!D.crimes.some(x=>x.title.toLocaleLowerCase('sv')===c.title.toLocaleLowerCase('sv'))))
  .concat(W.BK_SPECIAL19.entries,W.BK_STAGES20.entries);
 crimes.forEach(W.BK_RUBRICERING19.apply);crimes.forEach(W.BK_ENHETLIGHET20.apply);W.BK_ENHETLIGHET20.categories(D.categories,crimes);
 return {W,crimes,base:crimes.filter(c=>!c.stageType),categories:D.categories,html,read};
}
