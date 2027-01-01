/* Brottskatalog 3.0 – nya frågor till Lär dig brotten. Läggs till frågorna i ovning-data-26.js.
 *
 * T(id, källa, fel, exempel) – typexempel. fel = {bokstav: [brotts-id eller text, varför det inte stämmer]}. Ett exempel är
 *   [k, nivå, situationen, varför rätt svar är rätt, 'abc' = vilka tre felaktiga alternativ, källa om den avviker].
 *   ”Vilket brott?” läggs till om situationen inte slutar med en fråga.
 * I(id, källa, fel, exempel) – situationer där inget brott är rätt svar. [nivå, situationen, 'Inget brott, …', förklaring, 'abc', källa].
 * R(id, nivå, fråga, rätta, felaktiga, källa) – flervalsfråga om rekvisit. rätta = texter eller [text, förklaring], felaktiga = [text, förklaring].
 * X(id, början av frågetexten, ny frågetext, ändringar) – skriver om en befintlig fråga. S(id, början) – stryker den.
 *
 * Regler (scripts/v28_innehall_test.mjs kontrollerar dem som går att kontrollera):
 *  – Varje brott har 3–10 typexempel där brottet självt är rätt svar, och minst två rekvisitfrågor. Snittet är ungefär sex typexempel.
 *  – Gråzoner får bara användas när en domstol har prövat dem (k = p). Egna exempel (k = e) är klara fall.
 *  – Övningens exempel får inte vara samma som brottskortets.
 *  – Skenrekvisit: en omständighet som saknar rättslig betydelse får inte framhävas som om den avgjorde saken. Är den ett avsiktligt
 *    villospår säger förklaringen det. Samma skenrekvisit får inte återkomma i ett brotts exempel utan att ett annat visar motsatsen. */
(()=>{
const D=window.BK_OVNING_DATA26,sets=D.sets,fel30=[];
const get=id=>sets[id]||(fel30.push('okänt brott: '+id),[]);
const fraga=q=>/\?$/.test(q)?q:q+' Vilket brott?';
const alt=(id,W,s)=>[...s].map(k=>W[k]||(fel30.push(id+': alternativ '+k+' saknas'),['?','?']));
const T=(id,s,W,xs)=>{for(const[k,n,q,why,f,src]of xs)get(id).push({t:'typ',k,n,q:fraga(q),a:[['@'+id,why],...alt(id,W,f)],s:src||s});};
const I=(id,s,W,xs)=>{for(const[n,q,r,why,f,src]of xs)get(id).push({t:'grans',n,q:/\?$/.test(q)?q:q+' Hur ska gärningen bedömas?',a:[[r,why],...alt(id,W,f)],s:src||s});};
const R=(id,n,q,ok,no,s)=>get(id).push({t:'rekv',n,m:1,q,a:ok.map(x=>Array.isArray(x)?[x[0],x[1],1]:[x,'Det följer av '+s.split(';')[0]+'.',1]).concat(no.map(x=>[x[0],x[1],0])),s});
const hitta=(id,p)=>{const q=get(id).find(x=>x.q.startsWith(p));if(!q)fel30.push(id+': hittar inte ”'+p+'”');return q;};
const X=(id,p,q,o={})=>{const x=hitta(id,p);if(x){x.q=fraga(q);Object.assign(x,o);}};
const S=(id,p)=>{const x=hitta(id,p);if(x)sets[id]=sets[id].filter(y=>y!==x);};

//@@NYTT@@
D.fel30=fel30;D.checked='2027-01-01';
})();
